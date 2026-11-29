import {
  BouquetLockMode,
  BouquetSnapshot,
  CanvasEnvironment,
  DEFAULT_BOUQUET_LOCK,
  DEFAULT_BOUQUET_POSE,
  DEFAULT_VOICE_KEEPSAKE,
  ENVIRONMENT_CATALOG,
  FLOWER_CATALOG,
  FlowerType,
  PHOTO_FRAME_CATALOG,
  PhotoFrameStyle,
  RIBBON_STYLE_CATALOG,
  RibbonStyle,
  STARTER_TEMPLATES,
  typeWrapStyle,
  VOICE_KEEPSAKE_CATALOG,
  VoiceKeepsakeStyle,
  WRAPPER_CATALOG,
} from '../types/bouquet';
import {
  decodeBouquetFromHash,
  encodeBouquetToCompactPayload,
} from './shareAndExport';

export type StudioCatalogCategory =
  | 'flowers'
  | 'fillers'
  | 'others'
  | 'seasonal'
  | 'wrappers'
  | 'ribbons'
  | 'environments'
  | 'voices'
  | 'photos';

export interface CustomBouquetTemplate {
  id: string; // e.g. 'tpl_...' sanitized [a-zA-Z0-9_-]{2,48}
  name: string; // max 48 chars
  subtitle: string; // max 90 chars
  badgeColor: string; // #RRGGBB
  compactPayload: string; // encoded via encodeBouquetToCompactPayload(snapshot), max 16000 chars
  createdAt?: string;
}

export interface StudioCatalogOverrides {
  /** Custom display order per category (asset IDs). New/unlisted catalog items append automatically. */
  order: Partial<Record<StudioCatalogCategory, string[]>>;
  /** Asset IDs hidden from the Studio creator picker ONLY. Never affects Gallery, Showcase, Vault, or Shared Links. */
  hidden: Partial<Record<StudioCatalogCategory, string[]>>;
  /** Explicit per-asset Premium (true = Couture) or Free (false = Free) overrides layered over default config. */
  premiumOverrides: Partial<Record<StudioCatalogCategory, Record<string, boolean>>>;
  /** Owner-created custom bouquet templates persisted inside studioCatalogConfig (up to 40). */
  customTemplates?: CustomBouquetTemplate[];
  /** Template IDs (built-in or custom) hidden from the Studio template picker. */
  hiddenTemplates?: string[];
  /** Ordered list of built-in + custom template IDs. */
  templateOrder?: string[];
  /** Optional ISO timestamp from last owner update. */
  updatedAt?: string;
}

export interface StudioCatalogCategoryMeta {
  id: StudioCatalogCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const STUDIO_CATALOG_CATEGORIES: StudioCatalogCategoryMeta[] = [
  {
    id: 'flowers',
    label: 'Focal Blooms',
    shortLabel: 'Blooms',
    description: 'Primary roses, peonies, lilies, orchids & signature stems in the Studio picker.',
  },
  {
    id: 'fillers',
    label: 'Foliage & Fillers',
    shortLabel: 'Fillers',
    description: 'Greenery, eucalyptus, fern, baby’s breath & airy accent sprays.',
  },
  {
    id: 'others',
    label: 'Charms & Keepsakes',
    shortLabel: 'Accents',
    description: 'Butterflies, hearts, pets, celestial icons & romantic gift picks.',
  },
  {
    id: 'seasonal',
    label: 'Seasonal Holiday',
    shortLabel: 'Seasonal',
    description: 'Holiday blooms, holly, snowflakes & festive winter picks.',
  },
  {
    id: 'wrappers',
    label: 'Wraps & Vessels',
    shortLabel: 'Wraps',
    description: 'Bouquet papers, tulle, nets, vases, hatboxes, baskets & hand-tied.',
  },
  {
    id: 'ribbons',
    label: 'Ribbons & Ties',
    shortLabel: 'Ribbons',
    description: 'Satin bows, lace, velvet, pearls, chains & silk finishes.',
  },
  {
    id: 'environments',
    label: 'Backgrounds',
    shortLabel: 'Vibes',
    description: 'Studio lighting backdrops, silk drapes, arches & scenic vibes.',
  },
  {
    id: 'voices',
    label: 'Voice Keepsakes',
    shortLabel: 'Voice',
    description: 'Recordable cassette, vinyl, plushie, music box & locket charms.',
  },
  {
    id: 'photos',
    label: 'Photo Frames',
    shortLabel: 'Photos',
    description: 'Instant polaroid, postage stamp, cameo & botanical glass frames.',
  },
];

export const EMPTY_STUDIO_CATALOG_OVERRIDES: StudioCatalogOverrides = {
  order: {},
  hidden: {},
  premiumOverrides: {},
  customTemplates: [],
  hiddenTemplates: [],
  templateOrder: [],
};

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
export const MAX_CUSTOM_TEMPLATES = 40;
const VALID_TEMPLATE_ID_REGEX = /^[a-zA-Z0-9_-]{2,48}$/;
const VALID_HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
const VALID_COMPACT_PAYLOAD_REGEX = /^[#a-zA-Z0-9_~.&=*!@+/-]{4,16000}$/;

export function getCategoryAllowedIds(category: StudioCatalogCategory): string[] {
  switch (category) {
    case 'flowers':
      return FLOWER_CATALOG.filter(
        (f) => !f.isFoliage && !f.isFiller && !f.isOther && !f.isSeasonal
      ).map((f) => f.type);
    case 'fillers':
      return FLOWER_CATALOG.filter(
        (f) => Boolean(f.isFoliage || f.isFiller) && !f.isOther && !f.isSeasonal
      ).map((f) => f.type);
    case 'others':
      return FLOWER_CATALOG.filter((f) => Boolean(f.isOther)).map((f) => f.type);
    case 'seasonal':
      return FLOWER_CATALOG.filter((f) => Boolean(f.isSeasonal)).map((f) => f.type);
    case 'wrappers':
      return WRAPPER_CATALOG.map((w) => w.id);
    case 'ribbons':
      return RIBBON_STYLE_CATALOG.map((r) => r.id);
    case 'environments':
      return ENVIRONMENT_CATALOG.map((e) => e.id);
    case 'voices':
      return VOICE_KEEPSAKE_CATALOG.map((v) => v.id);
    case 'photos':
      return [...PHOTO_FRAME_CATALOG.map((p) => p.id), 'raw'];
    default:
      return [];
  }
}

export function sanitizeStudioCatalogOverrides(raw: unknown): StudioCatalogOverrides {
  const result: StudioCatalogOverrides = {
    order: {},
    hidden: {},
    premiumOverrides: {},
    customTemplates: [],
    hiddenTemplates: [],
    templateOrder: [],
  };

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return result;
  }

  const src = raw as Record<string, unknown>;
  const rawOrder =
    src.order && typeof src.order === 'object' && !Array.isArray(src.order)
      ? (src.order as Record<string, unknown>)
      : {};
  const rawHidden =
    src.hidden && typeof src.hidden === 'object' && !Array.isArray(src.hidden)
      ? (src.hidden as Record<string, unknown>)
      : {};
  const rawPremium =
    src.premiumOverrides &&
    typeof src.premiumOverrides === 'object' &&
    !Array.isArray(src.premiumOverrides)
      ? (src.premiumOverrides as Record<string, unknown>)
      : {};

  for (const catMeta of STUDIO_CATALOG_CATEGORIES) {
    const cat = catMeta.id;
    const allowedSet = new Set(getCategoryAllowedIds(cat));

    const orderList = rawOrder[cat];
    if (Array.isArray(orderList)) {
      const seen = new Set<string>();
      const cleaned: string[] = [];
      for (const entry of orderList) {
        if (typeof entry !== 'string' || FORBIDDEN_KEYS.has(entry)) continue;
        if (!allowedSet.has(entry) || seen.has(entry)) continue;
        seen.add(entry);
        cleaned.push(entry);
      }
      if (cleaned.length > 0) {
        result.order[cat] = cleaned;
      }
    }

    const hiddenList = rawHidden[cat];
    if (Array.isArray(hiddenList)) {
      const seen = new Set<string>();
      const cleaned: string[] = [];
      for (const entry of hiddenList) {
        if (typeof entry !== 'string' || FORBIDDEN_KEYS.has(entry)) continue;
        if (!allowedSet.has(entry) || seen.has(entry)) continue;
        seen.add(entry);
        cleaned.push(entry);
      }
      if (cleaned.length > 0) {
        result.hidden[cat] = cleaned;
      }
    }

    const premMap = rawPremium[cat];
    if (premMap && typeof premMap === 'object' && !Array.isArray(premMap)) {
      const cleanedMap: Record<string, boolean> = Object.create(null);
      let count = 0;
      for (const [k, v] of Object.entries(premMap as Record<string, unknown>)) {
        if (FORBIDDEN_KEYS.has(k) || !allowedSet.has(k)) continue;
        if (typeof v !== 'boolean') continue;
        cleanedMap[k] = v;
        count += 1;
      }
      if (count > 0) {
        result.premiumOverrides[cat] = { ...cleanedMap };
      }
    }
  }

  if (Array.isArray(src.customTemplates)) {
    const seenIds = new Set<string>();
    const cleanedCustomTemplates: CustomBouquetTemplate[] = [];
    for (const rawEntry of src.customTemplates) {
      if (cleanedCustomTemplates.length >= MAX_CUSTOM_TEMPLATES) break;
      if (!rawEntry || typeof rawEntry !== 'object' || Array.isArray(rawEntry)) continue;
      const entry = rawEntry as Record<string, unknown>;
      const id = typeof entry.id === 'string' ? entry.id.trim() : '';
      if (!id || FORBIDDEN_KEYS.has(id) || !VALID_TEMPLATE_ID_REGEX.test(id) || seenIds.has(id)) {
        continue;
      }
      const name = typeof entry.name === 'string' ? entry.name.trim().slice(0, 48) : '';
      if (!name) continue;
      const subtitle =
        typeof entry.subtitle === 'string' ? entry.subtitle.trim().slice(0, 90) : '';
      const rawBadge = typeof entry.badgeColor === 'string' ? entry.badgeColor.trim() : '';
      const badgeColor = VALID_HEX_COLOR_REGEX.test(rawBadge) ? rawBadge : '#B4846C';
      const compactPayload =
        typeof entry.compactPayload === 'string' ? entry.compactPayload.trim() : '';
      if (
        compactPayload.length < 4 ||
        compactPayload.length > 16000 ||
        !VALID_COMPACT_PAYLOAD_REGEX.test(compactPayload)
      ) {
        continue;
      }
      seenIds.add(id);
      const cleanedTpl: CustomBouquetTemplate = {
        id,
        name,
        subtitle,
        badgeColor,
        compactPayload,
      };
      if (typeof entry.createdAt === 'string' && entry.createdAt.trim().length > 0) {
        cleanedTpl.createdAt = entry.createdAt.trim().slice(0, 64);
      }
      cleanedCustomTemplates.push(cleanedTpl);
    }
    result.customTemplates = cleanedCustomTemplates;
  }

  if (Array.isArray(src.hiddenTemplates)) {
    const seen = new Set<string>();
    const cleanedHidden: string[] = [];
    for (const rawId of src.hiddenTemplates.slice(0, 120)) {
      if (typeof rawId !== 'string') continue;
      const id = rawId.trim();
      if (!id || FORBIDDEN_KEYS.has(id) || !VALID_TEMPLATE_ID_REGEX.test(id) || seen.has(id)) {
        continue;
      }
      seen.add(id);
      cleanedHidden.push(id);
    }
    result.hiddenTemplates = cleanedHidden;
  }

  if (Array.isArray(src.templateOrder)) {
    const seen = new Set<string>();
    const cleanedOrder: string[] = [];
    for (const rawId of src.templateOrder.slice(0, 120)) {
      if (typeof rawId !== 'string') continue;
      const id = rawId.trim();
      if (!id || FORBIDDEN_KEYS.has(id) || !VALID_TEMPLATE_ID_REGEX.test(id) || seen.has(id)) {
        continue;
      }
      seen.add(id);
      cleanedOrder.push(id);
    }
    result.templateOrder = cleanedOrder;
  }

  if (typeof src.updatedAt === 'string' && src.updatedAt.trim().length > 0) {
    result.updatedAt = src.updatedAt.trim().slice(0, 64);
  }

  return result;
}

export interface MinimalPremiumAssetConfig {
  flowers: FlowerType[];
  wraps: typeWrapStyle[];
  ribbons: RibbonStyle[];
  environments?: CanvasEnvironment[];
  photoStyles?: PhotoFrameStyle[];
  voiceStyles: VoiceKeepsakeStyle[];
  lockModes?: BouquetLockMode[];
  freeCardNoteMaxChars?: number;
}

function applyBooleanOverrides<T extends string>(
  baseList: readonly T[],
  overrideMaps: Array<Record<string, boolean> | undefined>,
  allowedSet: Set<string>
): T[] {
  const active = new Set<string>(baseList);
  for (const map of overrideMaps) {
    if (!map) continue;
    for (const [id, isPrem] of Object.entries(map)) {
      if (FORBIDDEN_KEYS.has(id) || !allowedSet.has(id)) continue;
      if (isPrem) {
        active.add(id);
      } else {
        active.delete(id);
      }
    }
  }
  return Array.from(active) as T[];
}

/**
 * Merges Owner Studio Organizer premium/free overrides cleanly onto a base PremiumAssetConfig.
 */
export function buildEffectivePremiumAssetConfig<T extends MinimalPremiumAssetConfig>(
  baseConfig: T,
  overrides: StudioCatalogOverrides = EMPTY_STUDIO_CATALOG_OVERRIDES
): T {
  const prem = overrides?.premiumOverrides || {};
  const hasAnyOverride =
    Boolean(prem.flowers) ||
    Boolean(prem.fillers) ||
    Boolean(prem.others) ||
    Boolean(prem.seasonal) ||
    Boolean(prem.wrappers) ||
    Boolean(prem.ribbons) ||
    Boolean(prem.environments) ||
    Boolean(prem.voices) ||
    Boolean(prem.photos);

  if (!hasAnyOverride) {
    return baseConfig;
  }

  const allFlowerIds = new Set(FLOWER_CATALOG.map((f) => f.type));
  const allWrapIds = new Set(WRAPPER_CATALOG.map((w) => w.id));
  const allRibbonIds = new Set(RIBBON_STYLE_CATALOG.map((r) => r.id));
  const allEnvIds = new Set(ENVIRONMENT_CATALOG.map((e) => e.id));
  const allVoiceIds = new Set(VOICE_KEEPSAKE_CATALOG.map((v) => v.id));
  const allPhotoIds = new Set<string>([...PHOTO_FRAME_CATALOG.map((p) => p.id), 'raw']);

  return {
    ...baseConfig,
    flowers: applyBooleanOverrides<FlowerType>(
      baseConfig.flowers,
      [prem.flowers, prem.fillers, prem.others, prem.seasonal],
      allFlowerIds
    ),
    wraps: applyBooleanOverrides<typeWrapStyle>(baseConfig.wraps, [prem.wrappers], allWrapIds),
    ribbons: applyBooleanOverrides<RibbonStyle>(baseConfig.ribbons, [prem.ribbons], allRibbonIds),
    environments: applyBooleanOverrides<CanvasEnvironment>(
      baseConfig.environments || [],
      [prem.environments],
      allEnvIds
    ),
    voiceStyles: applyBooleanOverrides<VoiceKeepsakeStyle>(
      baseConfig.voiceStyles,
      [prem.voices],
      allVoiceIds
    ),
    photoStyles: applyBooleanOverrides<PhotoFrameStyle>(
      baseConfig.photoStyles || [],
      [prem.photos],
      allPhotoIds
    ),
  };
}

/**
 * Applies custom display ordering and (optionally) Studio-only visibility filtering to any catalog list.
 * When `includeHidden` is true (e.g., inside the Admin Studio Organizer), hidden items remain present.
 * When `includeHidden` is false (default, for Studio creator pickers), hidden items are omitted.
 * Note: Gallery, Showcase, Vault, and Recipient Shared Links never call this filter, so existing bouquets always render intact.
 */
export function applyStudioCatalogOrganization<T>(
  items: readonly T[],
  getId: (item: T) => string,
  category: StudioCatalogCategory,
  overrides: StudioCatalogOverrides = EMPTY_STUDIO_CATALOG_OVERRIDES,
  options: { includeHidden?: boolean } = {}
): T[] {
  const customOrder = overrides?.order?.[category] || [];
  const hiddenSet = new Set(overrides?.hidden?.[category] || []);
  const includeHidden = Boolean(options.includeHidden);

  const byId = new Map<string, T>();
  for (const item of items) {
    byId.set(getId(item), item);
  }

  const ordered: T[] = [];
  const seen = new Set<string>();

  for (const id of customOrder) {
    const match = byId.get(id);
    if (!match || seen.has(id)) continue;
    seen.add(id);
    if (!includeHidden && hiddenSet.has(id)) continue;
    ordered.push(match);
  }

  for (const item of items) {
    const id = getId(item);
    if (seen.has(id)) continue;
    seen.add(id);
    if (!includeHidden && hiddenSet.has(id)) continue;
    ordered.push(item);
  }

  return ordered;
}

export function isItemHiddenInStudio(
  category: StudioCatalogCategory,
  id: string,
  overrides: StudioCatalogOverrides = EMPTY_STUDIO_CATALOG_OVERRIDES
): boolean {
  const hidden = overrides?.hidden?.[category];
  return Array.isArray(hidden) ? hidden.includes(id) : false;
}

// ============================================================================
// CUSTOM TEMPLATE ENCODING, DECODING & AUTOMATIC PREMIUM TIER DETECTION
// ============================================================================

export interface BuiltInTemplateEntry {
  id: string;
  name: string;
  subtitle: string;
  badgeColor: string;
  snapshot: BouquetSnapshot;
}

export interface TemplatePremiumInspection {
  isPremium: boolean;
  premiumAssetLabels: string[];
}

export interface ResolvedStudioTemplate {
  id: string;
  name: string;
  subtitle: string;
  badgeColor: string;
  snapshot: BouquetSnapshot;
  isCustom: boolean;
  isHidden: boolean;
  isPremium: boolean;
  premiumAssetLabels: string[];
  stemCount: number;
  compactPayload?: string;
  createdAt?: string;
}

const DEFAULT_TEMPLATE_NOTE =
  'Every petal in this bouquet holds a reason why you make my world brighter.';

const WRAPPER_SUMMARY_PHRASE: Record<string, string> = {
  kraft: 'warm kraft',
  tissue: 'soft tissue',
  chalice: 'organza wrap',
  basket: 'woven basket',
  vintage: 'parisian paper',
  lace: 'eyelet lace',
  celestial: 'celestial wrap',
  vase: 'ceramic vase',
  plain: 'hand-tied stems',
  hatbox: 'velvet hatbox',
  cloche: 'glass cloche',
  koreanmesh: 'cloud mesh',
  waxPaper: 'market wax paper',
  crepeFan: 'crepe fan wrap',
  burlapSack: 'jute pocket',
  abacaMesh: 'abaca mesh',
  snowNet: 'snowy net wrap',
  pearlTulle: 'pearl tulle',
  ginghamLace: 'gingham lace',
  corsetSilk: 'silk corset',
  chinoiserieUrn: 'porcelain urn',
};

/**
 * Generates a concise, natural floral summary from a bouquet snapshot's actual blooms
 * and wrapper (e.g., "Sunflowers, tulips & eucalyptus in woven basket").
 */
export function generateTemplateAutoSubtitle(snapshot: BouquetSnapshot): string {
  const visibleItems = (snapshot.items || []).filter((i) => !i.hidden);
  if (visibleItems.length === 0) {
    return 'Custom floral arrangement';
  }

  const counts = new Map<string, { label: string; count: number; isFocal: boolean }>();
  for (const item of visibleItems) {
    if (item.photoStyle) continue;
    const meta = FLOWER_CATALOG.find((m) => m.type === item.type);
    const rawLabel = (meta?.shortName || meta?.name || item.type).trim();
    const isFocal = Boolean(meta && !meta.isFoliage && !meta.isFiller && !meta.isOther);
    const existing = counts.get(item.type);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(item.type, { label: rawLabel, count: 1, isFocal });
    }
  }

  const ranked = Array.from(counts.values()).sort((a, b) => {
    if (a.isFocal !== b.isFocal) return a.isFocal ? -1 : 1;
    return b.count - a.count;
  });

  const topNames = ranked.slice(0, 3).map((entry, idx) => {
    const lbl = entry.label;
    return idx === 0 ? lbl : lbl.toLowerCase();
  });

  let bloomsPhrase = '';
  if (topNames.length === 1) {
    bloomsPhrase = topNames[0];
  } else if (topNames.length === 2) {
    bloomsPhrase = `${topNames[0]} & ${topNames[1]}`;
  } else if (topNames.length >= 3) {
    bloomsPhrase = `${topNames[0]}, ${topNames[1]} & ${topNames[2]}`;
  }

  const wrapPhrase =
    WRAPPER_SUMMARY_PHRASE[snapshot.wrapStyle || ''] ||
    WRAPPER_CATALOG.find((w) => w.id === snapshot.wrapStyle)?.label.toLowerCase() ||
    '';

  if (bloomsPhrase && wrapPhrase) {
    const combined =
      snapshot.wrapStyle === 'plain'
        ? `${bloomsPhrase}, hand-tied`
        : `${bloomsPhrase} in ${wrapPhrase}`;
    return combined.slice(0, 90);
  }
  return (bloomsPhrase || (wrapPhrase ? `Arranged in ${wrapPhrase}` : 'Custom floral arrangement')).slice(0, 90);
}

/**
 * Decodes a compact template payload (supports `#b=...`, `#g=...`, `#bouquet=...`, or raw payload without `#b=`).
 */
export function decodeTemplateCompactPayload(compactPayload: string): BouquetSnapshot | null {
  if (typeof compactPayload !== 'string') return null;
  const trimmed = compactPayload.trim();
  if (!trimmed) return null;
  const hashIdx = trimmed.indexOf('#');
  const candidate = hashIdx >= 0 ? trimmed.slice(hashIdx) : trimmed;
  const normalizedHash =
    candidate.startsWith('#b=') ||
    candidate.startsWith('#g=') ||
    candidate.startsWith('#bouquet=')
      ? candidate
      : candidate.startsWith('b=') || candidate.startsWith('g=')
      ? `#${candidate}`
      : `#b=${candidate}`;

  const decoded = decodeBouquetFromHash(normalizedHash);
  if (!decoded || !Array.isArray(decoded.items) || decoded.items.length === 0) {
    return null;
  }
  return decoded;
}

/**
 * Strips personal voice recordings, private locks, and personal sender/recipient names
 * while preserving the arrangement stems, wrap, ribbon, environment, pose, and card theme.
 */
export function prepareSnapshotForTemplateCapture(snapshot: BouquetSnapshot): BouquetSnapshot {
  const cleanedItems = (snapshot.items || []).map((item) => ({
    ...item,
    locked: false,
    // Strip private uploaded photo pixels while preserving photocard frame layout if any
    ...(item.photoDataUrl ? { photoDataUrl: undefined } : {}),
  }));

  return {
    items: cleanedItems,
    wrapStyle: snapshot.wrapStyle || 'chalice',
    wrapColor: snapshot.wrapColor || '#EDE0F5',
    ribbonColor: snapshot.ribbonColor || '#C084FC',
    ribbonStyle: snapshot.ribbonStyle || 'satin',
    environment: snapshot.environment || 'studio',
    bouquetPose: snapshot.bouquetPose
      ? { ...DEFAULT_BOUQUET_POSE, ...snapshot.bouquetPose }
      : { ...DEFAULT_BOUQUET_POSE },
    card: {
      to: '',
      from: '',
      message: DEFAULT_TEMPLATE_NOTE,
      visibleOnStage: snapshot.card?.visibleOnStage ?? true,
      theme: snapshot.card?.theme || 'sealed',
      customBg: snapshot.card?.customBg,
      customAccent: snapshot.card?.customAccent,
      x: snapshot.card?.x ?? 410,
      y: snapshot.card?.y ?? 525,
      scale: snapshot.card?.scale ?? 0.72,
      rotation: snapshot.card?.rotation ?? 0,
    },
    voice: {
      ...DEFAULT_VOICE_KEEPSAKE,
      ...(snapshot.voice || {}),
      visibleOnStage: false,
      audioDataUrl: null,
      durationSec: 0,
      duration: 0,
    },
    lock: {
      ...DEFAULT_BOUQUET_LOCK,
      mode: 'none',
      unlockAtIso: '',
      passcodeAnswer: '',
    },
  };
}

/**
 * Encodes a bouquet snapshot into a compact template payload string (`<= 16000` chars, stripped of `#b=` prefix).
 */
export function encodeTemplateSnapshotPayload(
  snapshot: BouquetSnapshot,
  options: { sanitizePrivateFields?: boolean } = { sanitizePrivateFields: true }
): string {
  const target = options.sanitizePrivateFields
    ? prepareSnapshotForTemplateCapture(snapshot)
    : snapshot;
  const fullHash = encodeBouquetToCompactPayload(target, false);
  return fullHash.replace(/^#[bg]=/, '');
}

/**
 * Automatically inspects a template's BouquetSnapshot against `effectivePremiumConfig`.
 * Whenever ANY flower, wrap, ribbon, background, photo frame, voice style, lock, or extended note
 * in the template is Couture under `effectivePremiumConfig`, returns `isPremium: true` + `premiumAssetLabels`.
 */
export function inspectTemplateSnapshotPremium(
  snapshot: BouquetSnapshot,
  effectivePremiumConfig: MinimalPremiumAssetConfig
): TemplatePremiumInspection {
  const labels: string[] = [];
  const seenLabels = new Set<string>();
  const pushLabel = (lbl: string) => {
    const trimmed = lbl.trim();
    if (!trimmed || seenLabels.has(trimmed)) return;
    seenLabels.add(trimmed);
    labels.push(trimmed);
  };

  const visibleItems = (snapshot.items || []).filter((i) => !i.hidden);
  const premFlowerSet = new Set<string>(effectivePremiumConfig.flowers || []);
  const premPhotoSet = new Set<string>(effectivePremiumConfig.photoStyles || []);
  const premWrapSet = new Set<string>(effectivePremiumConfig.wraps || []);
  const premRibbonSet = new Set<string>(effectivePremiumConfig.ribbons || []);
  const premEnvSet = new Set<string>(effectivePremiumConfig.environments || []);
  const premVoiceSet = new Set<string>(effectivePremiumConfig.voiceStyles || []);
  const premLockSet = new Set<string>(
    effectivePremiumConfig.lockModes || ['countdown', 'passcode']
  );
  const freeCardNoteMax = effectivePremiumConfig.freeCardNoteMaxChars ?? 560;

  const seenFlowerTypes = new Set<string>();
  const seenPhotoStyles = new Set<string>();

  for (const stem of visibleItems) {
    if (stem.photoStyle) {
      if (premPhotoSet.has(stem.photoStyle) && !seenPhotoStyles.has(stem.photoStyle)) {
        seenPhotoStyles.add(stem.photoStyle);
        const photoMeta = PHOTO_FRAME_CATALOG.find((p) => p.id === stem.photoStyle);
        pushLabel(photoMeta?.label || 'Photo Keepsake');
      }
      continue;
    }
    if (premFlowerSet.has(stem.type) && !seenFlowerTypes.has(stem.type)) {
      seenFlowerTypes.add(stem.type);
      const flowerMeta = FLOWER_CATALOG.find((m) => m.type === stem.type);
      pushLabel(flowerMeta?.name || stem.type);
    }
  }

  if (snapshot.wrapStyle && premWrapSet.has(snapshot.wrapStyle)) {
    const wrapMeta = WRAPPER_CATALOG.find((w) => w.id === snapshot.wrapStyle);
    pushLabel(wrapMeta?.label || `${snapshot.wrapStyle} wrap`);
  }

  if (
    snapshot.wrapStyle !== 'plain' &&
    snapshot.ribbonStyle &&
    premRibbonSet.has(snapshot.ribbonStyle)
  ) {
    const ribbonMeta = RIBBON_STYLE_CATALOG.find((r) => r.id === snapshot.ribbonStyle);
    pushLabel(ribbonMeta?.label || `${snapshot.ribbonStyle} ribbon`);
  }

  if (snapshot.environment && premEnvSet.has(snapshot.environment)) {
    const envMeta = ENVIRONMENT_CATALOG.find((e) => e.id === snapshot.environment);
    pushLabel(envMeta?.label || `${snapshot.environment} background`);
  }

  if (
    snapshot.voice &&
    (snapshot.voice.visibleOnStage ||
      Boolean(snapshot.voice.audioDataUrl && snapshot.voice.audioDataUrl.trim().length > 0)) &&
    premVoiceSet.has(snapshot.voice.style)
  ) {
    const voiceMeta = VOICE_KEEPSAKE_CATALOG.find((v) => v.id === snapshot.voice?.style);
    pushLabel(voiceMeta?.label || 'Voice Keepsake');
  }

  if (
    snapshot.card &&
    snapshot.card.visibleOnStage !== false &&
    (snapshot.card.message || '').trim().length > freeCardNoteMax
  ) {
    pushLabel('Extended Card Note');
  }

  const lockMode = snapshot.lock?.mode || 'none';
  if (lockMode !== 'none' && premLockSet.has(lockMode)) {
    pushLabel(lockMode === 'countdown' ? 'Time-Capsule Date Lock' : 'Secret Hint Lock');
  }

  return {
    isPremium: labels.length > 0,
    premiumAssetLabels: labels,
  };
}

/**
 * Resolves all built-in + custom templates in custom display order, with Studio-only hiding
 * and live automatic Couture/Free tier detection against `effectivePremiumConfig`.
 */
export function resolveStudioTemplates(
  builtInTemplates: readonly BuiltInTemplateEntry[] = STARTER_TEMPLATES,
  overrides: StudioCatalogOverrides = EMPTY_STUDIO_CATALOG_OVERRIDES,
  effectivePremiumConfig: MinimalPremiumAssetConfig,
  options: { includeHidden?: boolean } = {}
): ResolvedStudioTemplate[] {
  const includeHidden = Boolean(options.includeHidden);
  const hiddenSet = new Set<string>(overrides?.hiddenTemplates || []);
  const customOrder = overrides?.templateOrder || [];

  const byId = new Map<string, ResolvedStudioTemplate>();
  const baseSequence: ResolvedStudioTemplate[] = [];

  for (const tpl of builtInTemplates) {
    if (!tpl?.id || byId.has(tpl.id)) continue;
    const inspection = inspectTemplateSnapshotPremium(tpl.snapshot, effectivePremiumConfig);
    const resolved: ResolvedStudioTemplate = {
      id: tpl.id,
      name: tpl.name,
      subtitle: tpl.subtitle,
      badgeColor: tpl.badgeColor || '#B4846C',
      snapshot: tpl.snapshot,
      isCustom: false,
      isHidden: hiddenSet.has(tpl.id),
      isPremium: inspection.isPremium,
      premiumAssetLabels: inspection.premiumAssetLabels,
      stemCount: (tpl.snapshot.items || []).filter((i) => !i.hidden).length,
    };
    byId.set(tpl.id, resolved);
    baseSequence.push(resolved);
  }

  for (const custom of overrides?.customTemplates || []) {
    if (!custom?.id || byId.has(custom.id)) continue;
    const decoded = decodeTemplateCompactPayload(custom.compactPayload);
    if (!decoded) continue;
    const inspection = inspectTemplateSnapshotPremium(decoded, effectivePremiumConfig);
    const resolved: ResolvedStudioTemplate = {
      id: custom.id,
      name: custom.name,
      subtitle: custom.subtitle.trim() || generateTemplateAutoSubtitle(decoded),
      badgeColor: custom.badgeColor || '#B4846C',
      snapshot: decoded,
      isCustom: true,
      isHidden: hiddenSet.has(custom.id),
      isPremium: inspection.isPremium,
      premiumAssetLabels: inspection.premiumAssetLabels,
      stemCount: (decoded.items || []).filter((i) => !i.hidden).length,
      compactPayload: custom.compactPayload,
      createdAt: custom.createdAt,
    };
    byId.set(custom.id, resolved);
    baseSequence.push(resolved);
  }

  const ordered: ResolvedStudioTemplate[] = [];
  const seen = new Set<string>();

  for (const id of customOrder) {
    const match = byId.get(id);
    if (!match || seen.has(id)) continue;
    seen.add(id);
    if (!includeHidden && match.isHidden) continue;
    ordered.push(match);
  }

  for (const item of baseSequence) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    if (!includeHidden && item.isHidden) continue;
    ordered.push(item);
  }

  return ordered;
}

// ============================================================================
// REACTIVE CLIENT STORE FOR LIVE STUDIO CATALOG OVERRIDES
// ============================================================================

const LOCAL_STORAGE_KEY = 'sendabouquet_studio_catalog_overrides_v1';

let liveStudioCatalogOverrides: StudioCatalogOverrides = (() => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const cached = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        return sanitizeStudioCatalogOverrides(JSON.parse(cached));
      }
    }
  } catch {
    // Ignore storage access failures in private/sandboxed browsers
  }
  return EMPTY_STUDIO_CATALOG_OVERRIDES;
})();

const listeners = new Set<(next: StudioCatalogOverrides) => void>();

export function getLiveStudioCatalogOverrides(): StudioCatalogOverrides {
  return liveStudioCatalogOverrides;
}

export function setLiveStudioCatalogOverrides(next: unknown): StudioCatalogOverrides {
  const sanitized = sanitizeStudioCatalogOverrides(next);
  liveStudioCatalogOverrides = sanitized;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitized));
    }
  } catch {
    // Ignore storage quota/access issues
  }
  listeners.forEach((fn) => {
    try {
      fn(sanitized);
    } catch {
      // Ignore individual subscriber errors
    }
  });
  return sanitized;
}

export function subscribeStudioCatalogOverrides(
  listener: (next: StudioCatalogOverrides) => void
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

let inflightCatalogFetch: Promise<StudioCatalogOverrides> | null = null;

export async function fetchStudioCatalogOverridesFromServer(
  options: { force?: boolean } = {}
): Promise<StudioCatalogOverrides> {
  if (inflightCatalogFetch && !options.force) {
    return inflightCatalogFetch;
  }
  inflightCatalogFetch = (async () => {
    try {
      const res = await fetch('/api/payments/verify-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'get_studio_catalog_config' }),
      });
      if (!res.ok) return liveStudioCatalogOverrides;
      const data = await res.json();
      if (data?.ok && data.studioCatalogConfig) {
        return setLiveStudioCatalogOverrides(data.studioCatalogConfig);
      }
    } catch {
      // Keep cached or default catalog config when offline
    } finally {
      inflightCatalogFetch = null;
    }
    return liveStudioCatalogOverrides;
  })();
  return inflightCatalogFetch;
}
