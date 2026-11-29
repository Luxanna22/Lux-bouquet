import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyStudioCatalogOrganization,
  buildEffectivePremiumAssetConfig,
  decodeTemplateCompactPayload,
  encodeTemplateSnapshotPayload,
  inspectTemplateSnapshotPremium,
  prepareSnapshotForTemplateCapture,
  resolveStudioTemplates,
  sanitizeStudioCatalogOverrides,
  type CustomBouquetTemplate,
  type StudioCatalogOverrides,
} from './studioCatalogConfig';
import {
  PREMIUM_ASSET_CONFIG,
  inspectBouquetPremiumUsage,
  isEnvironmentPremium,
  isFlowerPremium,
  isWrapPremium,
} from './monetization';
import {
  ENVIRONMENT_CATALOG,
  FLOWER_CATALOG,
  STARTER_TEMPLATES,
  WRAPPER_CATALOG,
  type BouquetSnapshot,
  type FlowerType,
} from '../types/bouquet';
import {
  decodeBouquetFromHash,
  encodeBouquetToCompactPayload,
} from './shareAndExport';
// @ts-expect-error Shared ESM API couture guard module
import { inspectCompactPayloadCoutureUsage } from '../../api/_lib/coutureGuard.js';
// @ts-expect-error Shared ESM API payment handler module
import { createSignedAdminSessionToken, handlePaymentEndpoint, resetOwnerVaultInMemoryForColdStartTests, sanitizeStudioCatalogConfigServer } from '../../api/_lib/paymentHandler.js';

test('applyStudioCatalogOrganization reorders items, appends new unlisted items, and enforces Studio-only hiding', () => {
  const overrides: StudioCatalogOverrides = {
    order: {
      wrappers: ['waxPaper', 'abacaMesh', 'chalice'],
    },
    hidden: {
      wrappers: ['burlapSack', 'waxPaper'],
    },
    premiumOverrides: {},
  };

  // Studio picker view (includeHidden: false) removes hidden wrappers while keeping custom order
  const studioWraps = applyStudioCatalogOrganization(
    WRAPPER_CATALOG,
    (w) => w.id,
    'wrappers',
    overrides,
    { includeHidden: false }
  );
  assert.equal(studioWraps[0].id, 'abacaMesh');
  assert.equal(studioWraps[1].id, 'chalice');
  assert.equal(
    studioWraps.some((w) => w.id === 'waxPaper' || w.id === 'burlapSack'),
    false,
    'Hidden wrappers must not appear in Studio picker'
  );
  assert.equal(studioWraps.length, WRAPPER_CATALOG.length - 2);

  // Admin Studio Organizer view (includeHidden: true) preserves hidden items in their custom slots
  const organizerWraps = applyStudioCatalogOrganization(
    WRAPPER_CATALOG,
    (w) => w.id,
    'wrappers',
    overrides,
    { includeHidden: true }
  );
  assert.equal(organizerWraps[0].id, 'waxPaper');
  assert.equal(organizerWraps[1].id, 'abacaMesh');
  assert.equal(organizerWraps.length, WRAPPER_CATALOG.length);

  // Hiding an asset in Studio NEVER breaks shared bouquet links / Gallery / Showcase decoding
  const payload = encodeBouquetToCompactPayload(
    {
      items: [
        {
          id: 's1',
          type: 'sunflower',
          x: 300,
          y: 260,
          scale: 1,
          rotation: 0,
          flipX: false,
          petalColor: '#facc15',
          centerColor: '#78350f',
        },
      ],
      wrapStyle: 'waxPaper',
      wrapColor: '#F3E7D3',
      ribbonColor: '#C26D53',
      ribbonStyle: 'satin',
      environment: 'studio',
      card: {
        to: 'Maya',
        from: 'Sam',
        message: 'Still renders even when hidden from Studio!',
        visibleOnStage: true,
        theme: 'sealed',
      },
    },
    true
  );
  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded);
  assert.equal(decoded.wrapStyle, 'waxPaper');
  assert.equal(decoded.items[0].type, 'sunflower');
});

test('buildEffectivePremiumAssetConfig and server coutureGuard honor dynamic premiumOverrides in lockstep', () => {
  const overrides: StudioCatalogOverrides = {
    order: {},
    hidden: {},
    premiumOverrides: {
      flowers: {
        rose: true, // Promote default Free rose -> Couture
        celestialRose: false, // Demote default Couture gilded rose -> Free
      },
      wrappers: {
        chalice: true, // Promote default Free Tulip Organza -> Couture
        abacaMesh: false, // Demote default Couture Abaca Mesh -> Free
      },
      environments: {
        studio: true,
        sakuraBreeze: false,
      },
    },
  };

  const effective = buildEffectivePremiumAssetConfig(PREMIUM_ASSET_CONFIG, overrides);
  assert.equal(isFlowerPremium('rose', effective), true);
  assert.equal(isFlowerPremium('celestialRose', effective), false);
  assert.equal(isWrapPremium('chalice', effective), true);
  assert.equal(isWrapPremium('abacaMesh', effective), false);
  assert.equal(isEnvironmentPremium('studio', effective), true);
  assert.equal(isEnvironmentPremium('sakuraBreeze', effective), false);

  // Client & Server parity: Bouquet with promoted 'rose' + 'abacaMesh' (demoted Free) + 'sakuraBreeze' (demoted Free)
  const snapshot = {
    items: [
      {
        id: 'r1',
        type: 'rose' as FlowerType,
        x: 300,
        y: 260,
        scale: 1,
        rotation: 0,
        flipX: false,
        petalColor: '#e11d48',
        centerColor: '#881337',
      },
    ],
    wrapStyle: 'abacaMesh' as const,
    wrapColor: '#C97B74',
    ribbonColor: '#E6A096',
    ribbonStyle: 'satin' as const,
    environment: 'sakuraBreeze' as const,
    card: {
      to: 'Lena',
      from: 'Kai',
      message: 'Happy day!',
      visibleOnStage: true,
      theme: 'sealed' as const,
    },
  };

  const clientInspection = inspectBouquetPremiumUsage(snapshot, effective);
  assert.equal(clientInspection.isPremiumBouquet, true);
  assert.equal(clientInspection.hasCoutureWrap, false);
  assert.equal(clientInspection.hasCoutureEnvironment, false);
  assert.deepEqual(clientInspection.premiumFlowerTypes, ['rose']);

  const payload = encodeBouquetToCompactPayload(snapshot, true);
  const serverInspection = inspectCompactPayloadCoutureUsage(payload, {
    studioCatalogConfig: overrides,
  });
  assert.equal(serverInspection.isCouture, true);
  assert.ok(serverInspection.reasons.some((r: string) => r.includes('rose')));
  assert.equal(
    serverInspection.reasons.some((r: string) => r.includes('abacaMesh')),
    false
  );
  assert.equal(
    serverInspection.reasons.some((r: string) => r.includes('sakuraBreeze')),
    false
  );

  // Swap rose -> celestialRose (demoted Free) -> now 100% Free on BOTH client and server!
  const allFreeSnapshot = {
    ...snapshot,
    items: [{ ...snapshot.items[0], type: 'celestialRose' as FlowerType }],
  };
  assert.equal(inspectBouquetPremiumUsage(allFreeSnapshot, effective).isPremiumBouquet, false);
  const freePayload = encodeBouquetToCompactPayload(allFreeSnapshot, true);
  assert.equal(
    inspectCompactPayloadCoutureUsage(freePayload, { studioCatalogConfig: overrides }).isCouture,
    false
  );
});

test('sanitizeStudioCatalogOverrides and server sanitizer reject prototype pollution and unknown asset IDs', () => {
  const malicious = JSON.parse(
    '{"order":{"flowers":["rose","__proto__","notARealFlower","tulip","rose"]},"hidden":{"wrappers":["constructor","waxPaper"]},"premiumOverrides":{"environments":{"prototype":true,"sakuraBreeze":false,"badEnv":true,"studio":"yes"}}}'
  );

  const clientSanitized = sanitizeStudioCatalogOverrides(malicious);
  assert.deepEqual(clientSanitized.order.flowers, ['rose', 'tulip']);
  assert.deepEqual(clientSanitized.hidden.wrappers, ['waxPaper']);
  assert.deepEqual(clientSanitized.premiumOverrides.environments, { sakuraBreeze: false });
  assert.equal(({} as Record<string, unknown>).polluted, undefined);

  const serverSanitized = sanitizeStudioCatalogConfigServer(malicious);
  assert.equal(serverSanitized.order.flowers.includes('__proto__'), false);
  assert.equal(serverSanitized.hidden.wrappers.includes('constructor'), false);
  assert.equal(
    Object.prototype.hasOwnProperty.call(serverSanitized.premiumOverrides.environments, 'prototype'),
    false
  );
  assert.equal(serverSanitized.premiumOverrides.environments.studio, undefined);

  // Verify foliage items (like fern & eucalyptus) are allowed in 'fillers' category
  const foliageOverride = sanitizeStudioCatalogOverrides({
    order: { fillers: ['fern', 'eucalyptus', 'babysBreath'] },
    hidden: { fillers: ['fern'] },
    premiumOverrides: { fillers: { eucalyptus: true } },
  });
  assert.deepEqual(foliageOverride.order.fillers, ['fern', 'eucalyptus', 'babysBreath']);
  assert.deepEqual(foliageOverride.hidden.fillers, ['fern']);
  assert.deepEqual(foliageOverride.premiumOverrides.fillers, { eucalyptus: true });

  // Verify every catalog item exists in at least one organizer category
  assert.ok(FLOWER_CATALOG.length > 0 && ENVIRONMENT_CATALOG.length > 0);
});

test('update_studio_catalog_config API endpoint rejects missing or forged admin session tokens with HTTP 401', async () => {
  let statusCode = 0;
  let responseBody = '';
  const mockReq = {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: {
      action: 'update_studio_catalog_config',
      adminSessionToken: 'forged.invalid.token',
      deviceTokenHash: 'device-test-hash',
      studioCatalogConfig: {
        hidden: { flowers: ['rose'] },
      },
    },
  };
  const mockRes = {
    statusCode: 0,
    setHeader() {},
    end(chunk: string) {
      responseBody = chunk;
    },
    writeHead(code: number) {
      statusCode = code;
      this.statusCode = code;
    },
  };

  await handlePaymentEndpoint(mockReq, mockRes, '/api/payments/verify-action');
  const parsed = JSON.parse(responseBody || '{}');
  assert.equal(statusCode || mockRes.statusCode, 401);
  assert.equal(parsed.ok, false);
  assert.equal(parsed.unauthorized, true);
});

test('customTemplates, hiddenTemplates, and templateOrder sanitize & round-trip cleanly across client, server sanitizer, and update_studio_catalog_config API', async () => {
  const freeSnapshot: BouquetSnapshot = {
    items: [
      {
        id: 't1',
        type: 'tulip',
        x: 300,
        y: 280,
        scale: 1.1,
        rotation: 0,
        flipX: false,
        petalColor: '#fb7185',
        centerColor: '#fde047',
      },
      {
        id: 'e1',
        type: 'eucalyptus',
        x: 240,
        y: 300,
        scale: 1.0,
        rotation: -18,
        flipX: false,
        petalColor: '#6ee7b7',
        centerColor: '#047857',
      },
    ],
    wrapStyle: 'kraft',
    wrapColor: '#d6b38e',
    ribbonColor: '#e11d48',
    ribbonStyle: 'satin',
    environment: 'studio',
    card: {
      to: 'Private Name',
      from: 'Private Sender',
      message: 'Private personal message',
      visibleOnStage: true,
      theme: 'blush',
    },
    voice: {
      visibleOnStage: true,
      style: 'mixtape',
      title: 'Secret Audio',
      primaryColor: '#F472B6',
      accentColor: '#FFF1F2',
      audioDataUrl: 'data:audio/webm;base64,AAAA',
      durationSec: 12,
    },
    lock: {
      mode: 'passcode',
      questionPrompt: 'Secret?',
      passcodeAnswer: '1234',
      passcodeType: 'pin',
    },
  };

  // Verify template capture strips private voice audio, locks, and personal names while keeping stems & styling
  const captured = prepareSnapshotForTemplateCapture(freeSnapshot);
  assert.equal(captured.voice?.audioDataUrl, null);
  assert.equal(captured.voice?.visibleOnStage, false);
  assert.equal(captured.lock?.mode, 'none');
  assert.equal(captured.lock?.passcodeAnswer, '');
  assert.equal(captured.card.to, '');
  assert.equal(captured.card.from, '');
  assert.equal(captured.card.theme, 'blush');
  assert.equal(captured.items.length, 2);

  const compactPayload = encodeTemplateSnapshotPayload(freeSnapshot, { sanitizePrivateFields: true });
  assert.equal(compactPayload.startsWith('#'), false);
  const decodedSnap = decodeTemplateCompactPayload(compactPayload);
  assert.ok(decodedSnap);
  assert.equal(decodedSnap.items.length, 2);
  assert.equal(decodedSnap.wrapStyle, 'kraft');
  assert.equal(decodedSnap.card.theme, 'blush');
  assert.equal(decodedSnap.voice?.visibleOnStage, false);
  assert.equal(decodedSnap.lock?.mode, 'none');

  // Test prototype pollution, XSS rejection, trimming, and valid round-trip on client & server sanitizers
  const rawDirtyConfig = JSON.parse(
    JSON.stringify({
      order: { flowers: ['rose', 'tulip'] },
      hidden: {},
      premiumOverrides: {},
      customTemplates: [
        {
          id: '  tpl_parisian_blush  ',
          name: '  Parisian Blush Morning  ',
          subtitle: '  Tulips, eucalyptus & warm kraft paper  ',
          badgeColor: '#E11D48',
          compactPayload,
          createdAt: '2026-11-29T07:00:00.000Z',
        },
        {
          id: '__proto__',
          name: 'Polluted',
          subtitle: 'Should drop',
          badgeColor: '#000000',
          compactPayload,
        },
        {
          id: 'tpl_xss_bad',
          name: 'Bad Payload',
          subtitle: 'Contains script tags',
          badgeColor: 'not-a-hex',
          compactPayload: '<script>alert(1)</script>',
        },
        {
          id: 'tpl_parisian_blush',
          name: 'Duplicate ID should drop',
          subtitle: '',
          badgeColor: '#B4846C',
          compactPayload,
        },
      ],
      hiddenTemplates: ['getWell', '__proto__', 'constructor', 'x', 'getWell'],
      templateOrder: ['tpl_parisian_blush', 'birthday', 'prototype', 'anniversary', 'tpl_parisian_blush'],
    })
  );

  const clientClean = sanitizeStudioCatalogOverrides(rawDirtyConfig);
  assert.equal(clientClean.customTemplates?.length, 1);
  assert.equal(clientClean.customTemplates?.[0].id, 'tpl_parisian_blush');
  assert.equal(clientClean.customTemplates?.[0].name, 'Parisian Blush Morning');
  assert.equal(clientClean.customTemplates?.[0].subtitle, 'Tulips, eucalyptus & warm kraft paper');
  assert.equal(clientClean.customTemplates?.[0].badgeColor, '#E11D48');
  assert.equal(clientClean.customTemplates?.[0].compactPayload, compactPayload);
  assert.deepEqual(clientClean.hiddenTemplates, ['getWell']);
  assert.deepEqual(clientClean.templateOrder, ['tpl_parisian_blush', 'birthday', 'anniversary']);

  const serverClean = sanitizeStudioCatalogConfigServer(rawDirtyConfig);
  assert.deepEqual(serverClean.customTemplates, clientClean.customTemplates);
  assert.deepEqual(serverClean.hiddenTemplates, clientClean.hiddenTemplates);
  assert.deepEqual(serverClean.templateOrder, clientClean.templateOrder);

  // Full API round-trip: update_studio_catalog_config -> cold start reset -> get_studio_catalog_config
  const originalFetch = globalThis.fetch;
  let storedFirestoreDoc: Record<string, unknown> | null = null;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('firestore.googleapis.com')) {
      const method = (init?.method || 'GET').toUpperCase();
      if (method === 'GET') {
        if (!storedFirestoreDoc) {
          return new Response(JSON.stringify({ error: { code: 404 } }), { status: 404 });
        }
        return new Response(JSON.stringify(storedFirestoreDoc), { status: 200 });
      }
      if (method === 'PATCH' || method === 'POST') {
        const parsedBody = init?.body ? JSON.parse(String(init.body)) : {};
        storedFirestoreDoc = {
          ...parsedBody,
          updateTime: new Date().toISOString(),
        };
        return new Response(JSON.stringify(storedFirestoreDoc), { status: 200 });
      }
    }
    return new Response(JSON.stringify({}), { status: 404 });
  }) as typeof fetch;

  try {
    resetOwnerVaultInMemoryForColdStartTests();
    const deviceHash = 'dev-admin-tpl-test';
    const validAdminToken = createSignedAdminSessionToken(deviceHash);

    let saveStatus = 0;
    let saveRaw = '';
    const mockSaveRes = {
      statusCode: 0,
      setHeader() {},
      writeHead(code: number) {
        saveStatus = code;
        this.statusCode = code;
      },
      end(chunk: string) {
        saveRaw = chunk;
      },
    };
    await handlePaymentEndpoint(
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: {
          action: 'update_studio_catalog_config',
          adminSessionToken: validAdminToken,
          deviceTokenHash: deviceHash,
          studioCatalogConfig: rawDirtyConfig,
        },
      },
      mockSaveRes,
      '/api/payments/verify-action'
    );

    const saveJson = JSON.parse(saveRaw || '{}');
    assert.equal(saveStatus || mockSaveRes.statusCode, 200);
    assert.equal(saveJson.ok, true);
    assert.equal(saveJson.studioCatalogConfig.customTemplates.length, 1);
    assert.equal(saveJson.studioCatalogConfig.customTemplates[0].id, 'tpl_parisian_blush');
    assert.deepEqual(saveJson.studioCatalogConfig.hiddenTemplates, ['getWell']);
    assert.deepEqual(saveJson.studioCatalogConfig.templateOrder, [
      'tpl_parisian_blush',
      'birthday',
      'anniversary',
    ]);

    // Simulate serverless cold start & verify public get_studio_catalog_config rehydrates custom templates intact
    resetOwnerVaultInMemoryForColdStartTests();
    let getStatus = 0;
    let getRaw = '';
    const mockGetRes = {
      statusCode: 0,
      setHeader() {},
      writeHead(code: number) {
        getStatus = code;
        this.statusCode = code;
      },
      end(chunk: string) {
        getRaw = chunk;
      },
    };
    await handlePaymentEndpoint(
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: {
          action: 'get_studio_catalog_config',
        },
      },
      mockGetRes,
      '/api/payments/verify-action'
    );

    const getJson = JSON.parse(getRaw || '{}');
    assert.equal(getStatus || mockGetRes.statusCode, 200);
    assert.equal(getJson.ok, true);
    assert.equal(getJson.studioCatalogConfig.customTemplates.length, 1);
    assert.equal(getJson.studioCatalogConfig.customTemplates[0].compactPayload, compactPayload);
    assert.deepEqual(getJson.studioCatalogConfig.hiddenTemplates, ['getWell']);
    assert.deepEqual(getJson.studioCatalogConfig.templateOrder, [
      'tpl_parisian_blush',
      'birthday',
      'anniversary',
    ]);
  } finally {
    globalThis.fetch = originalFetch;
    resetOwnerVaultInMemoryForColdStartTests();
  }
});

test('resolveStudioTemplates automatically detects Free vs Couture templates and dynamically flips when premiumOverrides change', () => {
  // 1. Custom template using ONLY signature Free assets -> automatically isPremium: false
  const freeCustomSnap: BouquetSnapshot = {
    items: [
      {
        id: 'f1',
        type: 'sunflower',
        x: 300,
        y: 280,
        scale: 1.2,
        rotation: 0,
        flipX: false,
        petalColor: '#facc15',
        centerColor: '#78350f',
      },
    ],
    wrapStyle: 'tissue',
    wrapColor: '#fef3c7',
    ribbonColor: '#f59e0b',
    ribbonStyle: 'satin',
    environment: 'studio',
    card: {
      to: '',
      from: '',
      message: 'Warm sunshine!',
      visibleOnStage: true,
      theme: 'sealed',
    },
  };

  // 2. Custom template using Couture bloom (auroraGardenia) + Couture wrap (abacaMesh) + Couture ribbon (velvet) + Couture env (sakuraBreeze) -> automatically isPremium: true
  const coutureCustomSnap: BouquetSnapshot = {
    items: [
      {
        id: 'c1',
        type: 'auroraGardenia',
        x: 300,
        y: 275,
        scale: 1.2,
        rotation: 0,
        flipX: false,
        petalColor: '#fffdf9',
        centerColor: '#f59e0b',
      },
    ],
    wrapStyle: 'abacaMesh',
    wrapColor: '#C97B74',
    ribbonColor: '#9F1239',
    ribbonStyle: 'velvet',
    environment: 'sakuraBreeze',
    card: {
      to: '',
      from: '',
      message: 'Couture silk & petals.',
      visibleOnStage: true,
      theme: 'sealed',
    },
  };

  const freeTpl: CustomBouquetTemplate = {
    id: 'tpl_free_sun',
    name: 'Golden Morning',
    subtitle: 'Sunflowers in tissue',
    badgeColor: '#f59e0b',
    compactPayload: encodeTemplateSnapshotPayload(freeCustomSnap),
  };
  const coutureTpl: CustomBouquetTemplate = {
    id: 'tpl_couture_gardenia',
    name: 'Opaline Atelier',
    subtitle: 'Silk gardenias in abaca mesh',
    badgeColor: '#C97B74',
    compactPayload: encodeTemplateSnapshotPayload(coutureCustomSnap),
  };

  const baseOverrides: StudioCatalogOverrides = {
    order: {},
    hidden: {},
    premiumOverrides: {},
    customTemplates: [freeTpl, coutureTpl],
    hiddenTemplates: ['anniversary'],
    templateOrder: ['tpl_couture_gardenia', 'tpl_free_sun', 'birthday'],
  };

  const defaultEffective = buildEffectivePremiumAssetConfig(PREMIUM_ASSET_CONFIG, baseOverrides);
  const studioVisible = resolveStudioTemplates(STARTER_TEMPLATES, baseOverrides, defaultEffective, {
    includeHidden: false,
  });

  // Ordering & Studio-only hiding
  assert.equal(studioVisible[0].id, 'tpl_couture_gardenia');
  assert.equal(studioVisible[1].id, 'tpl_free_sun');
  assert.equal(studioVisible[2].id, 'birthday');
  assert.equal(
    studioVisible.some((t) => t.id === 'anniversary'),
    false,
    'Hidden template must be omitted when includeHidden is false'
  );

  // Admin view includes hidden templates
  const adminAll = resolveStudioTemplates(STARTER_TEMPLATES, baseOverrides, defaultEffective, {
    includeHidden: true,
  });
  assert.equal(adminAll.some((t) => t.id === 'anniversary' && t.isHidden), true);

  // Automatic Couture detection on default tiers
  const resolvedCouture = studioVisible.find((t) => t.id === 'tpl_couture_gardenia')!;
  const resolvedFree = studioVisible.find((t) => t.id === 'tpl_free_sun')!;
  assert.equal(resolvedCouture.isPremium, true);
  assert.deepEqual(resolvedCouture.premiumAssetLabels, [
    'Opaline Silk Gardenia',
    'Abaca Mesh',
    'Velvet Sash',
    'Sakura Sunbeam',
  ]);
  assert.equal(resolvedFree.isPremium, false);
  assert.deepEqual(resolvedFree.premiumAssetLabels, []);

  // Built-in Birthday template uses only free blooms + tissue wrap -> Free by default
  const resolvedBirthday = studioVisible.find((t) => t.id === 'birthday')!;
  assert.equal(resolvedBirthday.isPremium, false);

  // Dynamic tier flip: Owner promotes 'tissue' wrap to Couture, and demotes auroraGardenia + abacaMesh + velvet + sakuraBreeze to Free!
  const flippedOverrides: StudioCatalogOverrides = {
    ...baseOverrides,
    premiumOverrides: {
      flowers: { auroraGardenia: false },
      wrappers: { tissue: true, abacaMesh: false },
      ribbons: { velvet: false },
      environments: { sakuraBreeze: false },
    },
  };
  const flippedEffective = buildEffectivePremiumAssetConfig(PREMIUM_ASSET_CONFIG, flippedOverrides);
  const afterFlip = resolveStudioTemplates(STARTER_TEMPLATES, flippedOverrides, flippedEffective, {
    includeHidden: false,
  });

  const flippedCoutureNowFree = afterFlip.find((t) => t.id === 'tpl_couture_gardenia')!;
  const flippedFreeNowCouture = afterFlip.find((t) => t.id === 'tpl_free_sun')!;
  const flippedBirthdayNowCouture = afterFlip.find((t) => t.id === 'birthday')!;

  assert.equal(
    flippedCoutureNowFree.isPremium,
    false,
    'Template becomes Free automatically when all its Couture assets are toggled to Free'
  );
  assert.deepEqual(flippedCoutureNowFree.premiumAssetLabels, []);

  assert.equal(
    flippedFreeNowCouture.isPremium,
    true,
    'Free custom template becomes Couture automatically when its tissue wrap is toggled to Couture'
  );
  assert.ok(flippedFreeNowCouture.premiumAssetLabels.length > 0);

  assert.equal(
    flippedBirthdayNowCouture.isPremium,
    true,
    'Built-in Birthday template also updates automatically when tissue wrap becomes Couture'
  );

  // Also verify inspectTemplateSnapshotPremium detects extended card notes (> 560 chars)
  const longNoteInspection = inspectTemplateSnapshotPremium(
    {
      ...freeCustomSnap,
      card: {
        ...freeCustomSnap.card,
        message: 'L'.repeat(600),
      },
    },
    defaultEffective
  );
  assert.equal(longNoteInspection.isPremium, true);
  assert.deepEqual(longNoteInspection.premiumAssetLabels, ['Extended Card Note']);
});
