import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { useBouquetStore } from '../store/useBouquetStore';
import {
  encodeBouquetToCompactPayload,
  decodeBouquetFromHash,
  getShortCodeFromPathname,
  MAX_UPLOAD_IMAGE_BYTES,
  detectImageMagicBytes,
  validateUploadedImageFile,
} from './shareAndExport';
import {
  getLiveStudioCatalogCounts,
  buildLiveSchemaJsonLd,
  detectInitialSeoRoute,
} from './seoMeta';
import {
  PHOTO_FRAME_CATALOG,
  ENVIRONMENT_CATALOG,
  FLOWER_CATALOG,
  WRAPPER_CATALOG,
  RIBBON_STYLE_CATALOG,
  VOICE_KEEPSAKE_CATALOG,
  STARTER_TEMPLATES,
  DEFAULT_BOUQUET_POSE,
  getEffectiveItemPlane,
  doBouquetItemsVisuallyOverlap,
  FlowerType,
  VoiceKeepsakeStyle,
} from '../types/bouquet';
import { renderToStaticMarkup } from 'react-dom/server';
import React from 'react';
import { FlowerRenderer } from '../components/flowers/FlowerRenderer';
import {
  getActiveSeasonalEvent,
  isSeasonalCategoryAvailable,
  getAvailableSeasonalCatalog,
} from './seasonalCalendar';
import {
  isFlowerPremium,
  isWrapPremium,
  isRibbonPremium,
  isEnvironmentPremium,
  isVoiceStylePremium,
  inspectBouquetPremiumUsage,
} from './monetization';
import {
  computeHandTiedStemGeometry,
  computeClocheStemGeometry,
} from './bouquetBloomPhysics';
import {
  STAGE_DRAG_MIN_X,
  STAGE_DRAG_MAX_X,
  STAGE_DRAG_MIN_Y,
  STAGE_DRAG_MAX_Y,
  bouquetLocalToSvgCoords,
  svgToBouquetLocalCoords,
  clampBouquetLocalPointToStage,
  computeWrapperTuckedStemLength,
} from './stageCanvasBounds';
// @ts-expect-error Shared ESM API security guard module
import { checkRateLimit, resetRateLimitStoreForTests, sanitizeJsonValue, isSuspiciousBotRequest, readSafeJsonBody } from '../../api/_lib/securityGuard.js';
// @ts-expect-error Shared ESM API couture guard module
import { inspectCompactPayloadCoutureUsage } from '../../api/_lib/coutureGuard.js';

test('PHOTO_FRAME_CATALOG (6), WRAPPER_CATALOG (21), ENVIRONMENT_CATALOG (19), VOICE_KEEPSAKE_CATALOG (10), and FLOWER_CATALOG (91) provide unique designs with Free-first ordering and 20 Others attachments', () => {
  assert.equal(PHOTO_FRAME_CATALOG.length, 6);
  assert.equal(WRAPPER_CATALOG.length, 21);
  assert.equal(ENVIRONMENT_CATALOG.length, 19);
  assert.equal(VOICE_KEEPSAKE_CATALOG.length, 10);
  assert.equal(FLOWER_CATALOG.length, 91);
  const photoIds = new Set(PHOTO_FRAME_CATALOG.map((p) => p.id));
  const wrapIds = new Set(WRAPPER_CATALOG.map((w) => w.id));
  const envIds = new Set(ENVIRONMENT_CATALOG.map((e) => e.id));
  const voiceIds = new Set(VOICE_KEEPSAKE_CATALOG.map((v) => v.id));
  const flowerIds = new Set(FLOWER_CATALOG.map((f) => f.type));
  assert.equal(photoIds.size, 6);
  assert.equal(wrapIds.size, 21);
  assert.equal(envIds.size, 19);
  assert.equal(voiceIds.size, 10);
  assert.equal(flowerIds.size, 91);

  const expectedVoiceStyles: VoiceKeepsakeStyle[] = [
    'mixtape',
    'vinyl',
    'plushie',
    'musicbox',
    'locket',
    'shell',
    'birdcage',
    'bottle',
    'harp',
    'globe',
  ];
  for (const vs of expectedVoiceStyles) {
    assert.equal(voiceIds.has(vs), true, `Missing voice style '${vs}'`);
    assert.equal(isVoiceStylePremium(vs), true, `Expected voice style '${vs}' to be Couture`);
  }

  const others = FLOWER_CATALOG.filter((f) => Boolean(f.isOther));
  const seasonals = FLOWER_CATALOG.filter((f) => Boolean(f.isSeasonal));
  assert.equal(others.length, 20);
  assert.equal(seasonals.length, 12);

  // Verify 'sun' is prominently placed in the first 3 Free Others items, and new Couture sun assets exist
  assert.equal(others[2].type, 'sun');
  assert.equal(isFlowerPremium('sun'), false);
  assert.equal(isFlowerPremium('gildedSunburst'), true);
  assert.equal(isFlowerPremium('sunbeamSuncatcher'), true);

  const expectedNewOthers: FlowerType[] = [
    'sittingDog',
    'lovelyCats',
    'moon',
    'sun',
    'gildedSunburst',
    'sunbeamSuncatcher',
    'star',
    'clouds',
    'chocolates',
    'ringInABox',
  ];
  for (const otherType of expectedNewOthers) {
    const entry = FLOWER_CATALOG.find((f) => f.type === otherType);
    assert.ok(entry, `Missing '${otherType}' in FLOWER_CATALOG`);
    assert.equal(entry.isOther, true);
  }

  // Verify default wrapper is Tulip Organza ('chalice') and default bouquet scale is slightly smaller (0.86)
  assert.equal(WRAPPER_CATALOG[0].id, 'chalice');
  assert.equal(DEFAULT_BOUQUET_POSE.scale, 0.86);

  // Verify Seasonal Free (5 items: hellebore, crystalSnowflake, candyCanePick, sleighBellsPick, gingerbreadHeart) vs Couture (7 items)
  assert.equal(isFlowerPremium('hellebore'), false);
  assert.equal(isFlowerPremium('crystalSnowflake'), false);
  assert.equal(isFlowerPremium('candyCanePick'), false);
  assert.equal(isFlowerPremium('sleighBellsPick'), false);
  assert.equal(isFlowerPremium('gingerbreadHeart'), false);
  assert.equal(isFlowerPremium('poinsettia'), true);
  assert.equal(isFlowerPremium('hollyBerries'), true);
  assert.equal(isFlowerPremium('mistletoeBough'), true);
  assert.equal(isFlowerPremium('amaryllis'), true);
  assert.equal(isFlowerPremium('frostedPinecone'), true);
  assert.equal(isFlowerPremium('glassOrnament'), true);
  assert.equal(isFlowerPremium('cinnamonStarAnise'), true);

  // Verify Free-first ordering across Focal Blooms, Fillers, Wrappers, Ribbons, Backgrounds, Others, and Seasonal
  const focals = FLOWER_CATALOG.filter(
    (f) => !f.isFoliage && !f.isFiller && !f.isOther && !f.isSeasonal
  );
  assert.equal(focals.length, 41);
  const focalFlags = focals.map((f) => isFlowerPremium(f.type));
  assert.deepEqual(focalFlags, [...focalFlags].sort((a, b) => Number(a) - Number(b)));
  const fillers = FLOWER_CATALOG.filter(
    (f) => Boolean(f.isFoliage || f.isFiller) && !f.isOther && !f.isSeasonal
  );
  const fillerFlags = fillers.map((f) => isFlowerPremium(f.type));
  assert.deepEqual(fillerFlags, [...fillerFlags].sort((a, b) => Number(a) - Number(b)));
  const wrapFlags = WRAPPER_CATALOG.map((w) => isWrapPremium(w.id));
  assert.deepEqual(wrapFlags, [...wrapFlags].sort((a, b) => Number(a) - Number(b)));
  const ribbonFlags = RIBBON_STYLE_CATALOG.map((r) => isRibbonPremium(r.id));
  assert.deepEqual(ribbonFlags, [...ribbonFlags].sort((a, b) => Number(a) - Number(b)));
  const envFlags = ENVIRONMENT_CATALOG.map((e) => isEnvironmentPremium(e.id));
  assert.deepEqual(envFlags, [...envFlags].sort((a, b) => Number(a) - Number(b)));
  const othersFlags = others.map((o) => isFlowerPremium(o.type));
  assert.deepEqual(othersFlags, [...othersFlags].sort((a, b) => Number(a) - Number(b)));
  const seasonalFlags = seasonals.map((s) => isFlowerPremium(s.type));
  assert.deepEqual(seasonalFlags, [...seasonalFlags].sort((a, b) => Number(a) - Number(b)));

  // Verify 8 Philippine Botanicals & Upward Cup/Spire Flowers tier classification (5 Free + 3 Couture)
  for (const freeBloom of ['sampaguita', 'ylangYlang', 'crocus', 'hyacinth', 'gladiolus'] as const) {
    assert.equal(isFlowerPremium(freeBloom), false, `Expected '${freeBloom}' to be Free`);
  }
  for (const coutureBloom of ['walingWaling', 'medinilla', 'parrotTulip'] as const) {
    assert.equal(isFlowerPremium(coutureBloom), true, `Expected '${coutureBloom}' to be Couture`);
  }

  // Verify new Couture flowers and backgrounds
  assert.equal(isFlowerPremium('auroraGardenia'), true);
  assert.equal(isFlowerPremium('velvetBaccara'), true);
  assert.equal(isFlowerPremium('imperialFritillaria'), true);
  assert.equal(isFlowerPremium('julietAustinRose'), true);
  assert.equal(isFlowerPremium('lunariaHonesty'), true);
  assert.equal(isFlowerPremium('cosmos'), false);
  assert.equal(isEnvironmentPremium('crystalPalace'), true);
  assert.equal(isEnvironmentPremium('midnightNoel'), true);
  assert.equal(isEnvironmentPremium('blushSilk'), false);
  assert.equal(isEnvironmentPremium('botanicalArch'), false);
  assert.equal(isEnvironmentPremium('nordicSnow'), false);

  // Verify 3 new Free wraps + 6 new Couture wraps + 2 new Free environments + 3 new Couture environments
  for (const freeWrap of ['waxPaper', 'crepeFan', 'burlapSack'] as const) {
    assert.equal(isWrapPremium(freeWrap), false, `Expected '${freeWrap}' to be Free`);
  }
  for (const coutureWrap of [
    'abacaMesh',
    'snowNet',
    'pearlTulle',
    'ginghamLace',
    'corsetSilk',
    'chinoiserieUrn',
  ] as const) {
    assert.equal(isWrapPremium(coutureWrap), true, `Expected '${coutureWrap}' to be Couture`);
  }
  for (const freeEnv of ['champagneSilk', 'terracottaWall'] as const) {
    assert.equal(isEnvironmentPremium(freeEnv), false, `Expected '${freeEnv}' to be Free`);
  }
  for (const coutureEnv of ['lavenderSilk', 'parisBalcony', 'sakuraBreeze'] as const) {
    assert.equal(isEnvironmentPremium(coutureEnv), true, `Expected '${coutureEnv}' to be Couture`);
  }
});

test('seasonalCalendar only exposes the Seasonal category during active or upcoming event windows', () => {
  // November 12 and December 24 are inside the Christmas & Winter Holidays window (Oct 25 – Jan 6)
  const novDate = new Date('2026-11-12T12:00:00Z');
  const decDate = new Date('2026-12-24T12:00:00Z');
  const janDate = new Date('2027-01-03T12:00:00Z');
  assert.equal(isSeasonalCategoryAvailable(novDate), true);
  assert.equal(getActiveSeasonalEvent(novDate)?.id, 'christmas_holiday');
  assert.equal(getAvailableSeasonalCatalog(decDate).length, 12);
  assert.equal(getAvailableSeasonalCatalog(janDate).length, 12);

  // Mid-summer non-event date (July 15) hides the Seasonal category
  const julyDate = new Date('2026-07-15T12:00:00Z');
  assert.equal(isSeasonalCategoryAvailable(julyDate), false);
  assert.equal(getActiveSeasonalEvent(julyDate), null);
  assert.equal(getAvailableSeasonalCatalog(julyDate).length, 0);
});

test('shareAndExport losslessly encodes and decodes all new flowers, others (including gildedSunburst & sunbeamSuncatcher), couture voices, seasonal designs, backgrounds, and layerPlane', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();
  assert.equal(useBouquetStore.getState().wrapStyle, 'chalice');
  store.addFlower('cosmos');
  store.addFlower('velvetBaccara');
  store.addFlower('monarchButterfly');
  store.addFlower('ribbonBowPick');
  store.addFlower('sittingDog');
  store.addFlower('lovelyCats');
  store.addFlower('moon');
  store.addFlower('sun');
  store.addFlower('gildedSunburst');
  store.addFlower('sunbeamSuncatcher');
  store.addFlower('star');
  store.addFlower('clouds');
  store.addFlower('chocolates');
  store.addFlower('ringInABox');
  store.addFlower('poinsettia');
  store.addFlower('cinnamonStarAnise');
  // Move monarchButterfly inside the bouquet wrapper and cosmos behind the back wrapper
  const itemsBefore = useBouquetStore.getState().items;
  const butterfly = itemsBefore.find((i) => i.type === 'monarchButterfly')!;
  const cosmos = itemsBefore.find((i) => i.type === 'cosmos')!;
  const sittingDog = itemsBefore.find((i) => i.type === 'sittingDog')!;
  const ringInABox = itemsBefore.find((i) => i.type === 'ringInABox')!;
  assert.equal(getEffectiveItemPlane(butterfly), 'front');
  assert.equal(getEffectiveItemPlane(sittingDog), 'front');
  assert.equal(getEffectiveItemPlane(ringInABox), 'front');
  store.moveItemLayer(butterfly.id, 'back'); // 'front' -> 'inside'
  store.moveItemLayer(cosmos.id, 'back'); // 'inside' -> 'back'
  store.setEnvironment('midnightNoel');
  store.updateVoice({ style: 'harp', visibleOnStage: true, title: 'Celestial' });

  const state = useBouquetStore.getState();
  const payload = encodeBouquetToCompactPayload(
    {
      items: state.items,
      wrapStyle: state.wrapStyle,
      wrapColor: state.wrapColor,
      ribbonColor: state.ribbonColor,
      ribbonStyle: state.ribbonStyle,
      environment: state.environment,
      bouquetPose: state.bouquetPose,
      card: state.card,
      voice: state.voice,
      lock: state.lock,
    },
    true
  );

  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded);
  assert.equal(decoded.environment, 'midnightNoel');
  assert.equal(decoded.wrapStyle, 'chalice');
  assert.equal(decoded.voice?.style, 'harp');
  assert.equal(decoded.voice?.title, 'Celestial');
  const decButterfly = decoded.items.find((i) => i.type === 'monarchButterfly')!;
  const decCosmos = decoded.items.find((i) => i.type === 'cosmos')!;
  const decBow = decoded.items.find((i) => i.type === 'ribbonBowPick')!;
  const decDog = decoded.items.find((i) => i.type === 'sittingDog')!;
  const decCats = decoded.items.find((i) => i.type === 'lovelyCats')!;
  const decMoon = decoded.items.find((i) => i.type === 'moon')!;
  const decSun = decoded.items.find((i) => i.type === 'sun')!;
  const decGildedSun = decoded.items.find((i) => i.type === 'gildedSunburst')!;
  const decSuncatcher = decoded.items.find((i) => i.type === 'sunbeamSuncatcher')!;
  const decStar = decoded.items.find((i) => i.type === 'star')!;
  const decClouds = decoded.items.find((i) => i.type === 'clouds')!;
  const decChocolates = decoded.items.find((i) => i.type === 'chocolates')!;
  const decRing = decoded.items.find((i) => i.type === 'ringInABox')!;
  assert.equal(getEffectiveItemPlane(decButterfly), 'inside');
  assert.equal(getEffectiveItemPlane(decCosmos), 'back');
  assert.equal(getEffectiveItemPlane(decBow), 'front');
  assert.equal(getEffectiveItemPlane(decDog), 'front');
  assert.equal(getEffectiveItemPlane(decCats), 'front');
  assert.equal(getEffectiveItemPlane(decMoon), 'front');
  assert.equal(getEffectiveItemPlane(decSun), 'front');
  assert.equal(getEffectiveItemPlane(decGildedSun), 'front');
  assert.equal(getEffectiveItemPlane(decSuncatcher), 'front');
  assert.equal(getEffectiveItemPlane(decStar), 'front');
  assert.equal(getEffectiveItemPlane(decClouds), 'front');
  assert.equal(getEffectiveItemPlane(decChocolates), 'front');
  assert.equal(getEffectiveItemPlane(decRing), 'front');
});

test('useBouquetStore supports photocards, environment, bouquetPose, and 4-way fast layering across planes (back, down, up, front)', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();

  // Add two flowers ('inside' plane) and one photocard ('front' overlay plane)
  store.addFlower('rose');
  store.addFlower('tulip');
  store.addPhotoCard('polaroid', 'data:image/jpeg;base64,abc123');

  let state = useBouquetStore.getState();
  assert.equal(state.items.length, 3);
  // Anchor positions deterministically so overlap stepping is tested reliably
  store.updateItem(state.items[0].id, { x: 300, y: 300, rotation: 0, scale: 1 });
  store.updateItem(state.items[1].id, { x: 312, y: 305, rotation: 0, scale: 1 });
  store.updateItem(state.items[2].id, { x: 304, y: 302, rotation: 0, scale: 1 });
  state = useBouquetStore.getState();
  const [rose, tulip, photo] = state.items;
  assert.equal(photo.photoStyle, 'polaroid');
  assert.equal(photo.photoDataUrl, 'data:image/jpeg;base64,abc123');
  assert.equal(getEffectiveItemPlane(photo), 'front');

  // Test 4-way fast layering: move photocard from 'front' overlay into 'inside' bouquet plane at index 0
  store.moveItemLayer(photo.id, 'back');
  state = useBouquetStore.getState();
  assert.equal(state.items[0].id, photo.id);
  assert.equal(getEffectiveItemPlane(state.items[0]), 'inside');

  // Move photocard forward one step (index 0 -> index 1)
  store.moveItemLayer(photo.id, 'up');
  state = useBouquetStore.getState();
  assert.equal(state.items[1].id, photo.id);

  // Move photocard back one step (index 1 -> index 0)
  store.moveItemLayer(photo.id, 'down');
  state = useBouquetStore.getState();
  assert.equal(state.items[0].id, photo.id);

  // Move photocard to Most Front (index 0 -> index 2 and transitions from 'inside' back to 'front' overlay)
  store.moveItemLayer(photo.id, 'front');
  state = useBouquetStore.getState();
  assert.equal(state.items[2].id, photo.id);
  assert.equal(getEffectiveItemPlane(state.items[2]), 'front');
  assert.equal(state.items[0].id, rose.id);
  assert.equal(state.items[1].id, tulip.id);

  // Test environment and whole-bouquet pose updates
  store.setEnvironment('meadow');
  store.updateBouquetPose({ x: 325, y: 365, scale: 1.18, rotation: -12 });
  state = useBouquetStore.getState();
  assert.equal(state.environment, 'meadow');
  assert.equal(state.bouquetPose.x, 325);
  assert.equal(state.bouquetPose.y, 365);
  assert.equal(state.bouquetPose.scale, 1.18);
  assert.equal(state.bouquetPose.rotation, -12);

  // Reset bouquet pose restores default centered pose
  store.resetBouquetPose();
  state = useBouquetStore.getState();
  assert.deepEqual(state.bouquetPose, DEFAULT_BOUQUET_POSE);
});

test('shareAndExport round-trips environment, bouquetPose, and photocard keepsakes cleanly', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();
  store.addFlower('peony');
  store.addPhotoCard('cameo', 'data:image/jpeg;base64,xyz987');
  const photoId = useBouquetStore.getState().selectedId!;
  store.updateItem(photoId, { photoCaption: 'Forever & Always' });
  store.setEnvironment('paper');
  store.updateBouquetPose({ x: 312, y: 372, scale: 1.12, rotation: 8 });

  const state = useBouquetStore.getState();
  const payload = encodeBouquetToCompactPayload(
    {
      items: state.items,
      wrapStyle: state.wrapStyle,
      wrapColor: state.wrapColor,
      ribbonColor: state.ribbonColor,
      ribbonStyle: state.ribbonStyle,
      environment: state.environment,
      bouquetPose: state.bouquetPose,
      card: state.card,
      voice: state.voice,
      lock: state.lock,
    },
    true
  );

  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded);
  assert.equal(decoded.environment, 'paper');
  assert.deepEqual(decoded.bouquetPose, { x: 312, y: 372, scale: 1.12, rotation: 8 });
  assert.equal(decoded.items.length, 2);
  const decodedPhoto = decoded.items.find((i) => i.photoStyle === 'cameo');
  assert.ok(decodedPhoto);
  assert.equal(decodedPhoto.photoCaption, 'Forever & Always');
  assert.equal(decodedPhoto.photoDataUrl, 'data:image/jpeg;base64,xyz987');
  assert.equal(Boolean(decodedPhoto.clippedToBouquet), false);
});

test('frameless raw photo upload, clippedToBouquet toggle, and expanded attachment scales round-trip cleanly', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();

  // Default voice keepsake scale is 1.0 (100%)
  assert.equal(useBouquetStore.getState().voice.scale, 1.0);

  // Add a frameless 'raw' photo (default unclipped attachment) and a clipped polaroid
  store.addPhotoCard('raw', 'data:image/png;base64,rawpic');
  const rawPhoto = useBouquetStore.getState().items.find((i) => i.photoStyle === 'raw')!;
  assert.ok(rawPhoto);
  assert.equal(rawPhoto.photoCaption, '');
  assert.equal(Boolean(rawPhoto.clippedToBouquet), false);

  store.addPhotoCard('polaroid', 'data:image/png;base64,polpic');
  const polPhoto = useBouquetStore.getState().items.find((i) => i.photoStyle === 'polaroid')!;
  store.updateItem(polPhoto.id, { clippedToBouquet: true, scale: 2.35 });
  store.updateCard({ scale: 2.15, visibleOnStage: true });
  store.updateVoice({ scale: 2.1, visibleOnStage: true });

  const state = useBouquetStore.getState();
  const payload = encodeBouquetToCompactPayload(
    {
      items: state.items,
      wrapStyle: state.wrapStyle,
      wrapColor: state.wrapColor,
      ribbonColor: state.ribbonColor,
      ribbonStyle: state.ribbonStyle,
      environment: state.environment,
      bouquetPose: state.bouquetPose,
      card: state.card,
      voice: state.voice,
      lock: state.lock,
    },
    true
  );

  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded);
  const decRaw = decoded.items.find((i) => i.photoStyle === 'raw')!;
  const decPol = decoded.items.find((i) => i.photoStyle === 'polaroid')!;
  assert.ok(decRaw);
  assert.equal(decRaw.photoCaption, '');
  assert.equal(Boolean(decRaw.clippedToBouquet), false);
  assert.ok(decPol);
  assert.equal(Boolean(decPol.clippedToBouquet), true);
  assert.ok(decPol.scale >= 2.2);
  assert.equal(decoded.card.scale, 2.15);
  assert.equal(decoded.voice?.scale, 2.1);
});

test('image upload security enforces 5MB file size limit, raster MIME/extension allowlist, and binary magic-byte header verification against disguised files', async () => {
  assert.equal(MAX_UPLOAD_IMAGE_BYTES, 5 * 1024 * 1024);

  // 1. Magic byte detection for genuine PNG, JPEG, WEBP, GIF vs disguised HTML/SVG/EXE/PDF
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const jpegBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 0]);
  const gifBytes = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0, 0, 0, 0, 0, 0]);
  const webpBytes = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
  ]);
  const disguisedHtmlBytes = new TextEncoder().encode('<!DOCTYPE html><script>alert(1)</script>');
  const disguisedExeBytes = new Uint8Array([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00, 0, 0, 0, 0]);

  assert.equal(detectImageMagicBytes(pngBytes), 'image/png');
  assert.equal(detectImageMagicBytes(jpegBytes), 'image/jpeg');
  assert.equal(detectImageMagicBytes(gifBytes), 'image/gif');
  assert.equal(detectImageMagicBytes(webpBytes), 'image/webp');
  assert.equal(detectImageMagicBytes(disguisedHtmlBytes), null);
  assert.equal(detectImageMagicBytes(disguisedExeBytes), null);

  // 2. Rejects oversized files (> 5 MB)
  const oversizedFile = {
    name: 'huge-photo.jpg',
    type: 'image/jpeg',
    size: MAX_UPLOAD_IMAGE_BYTES + 1024,
    slice: () => new Blob([jpegBytes]),
  } as unknown as File;
  const oversizedRes = await validateUploadedImageFile(oversizedFile);
  assert.equal(oversizedRes.valid, false);
  assert.match(oversizedRes.error || '', /too large/i);

  // 3. Rejects non-raster extensions/MIMEs (e.g., .svg, .exe, .pdf, .html)
  const svgFile = {
    name: 'xss.svg',
    type: 'image/svg+xml',
    size: 512,
    slice: () => new Blob([disguisedHtmlBytes]),
  } as unknown as File;
  const svgRes = await validateUploadedImageFile(svgFile);
  assert.equal(svgRes.valid, false);
  assert.match(svgRes.error || '', /Unsupported file format/i);

  // 4. Rejects disguised script/HTML renamed to .jpg with spoofed image/jpeg MIME type
  const spoofedJpgFile = {
    name: 'evil-payload.jpg',
    type: 'image/jpeg',
    size: 256,
    slice: () => new Blob([disguisedHtmlBytes]),
  } as unknown as File;
  const spoofedRes = await validateUploadedImageFile(spoofedJpgFile);
  assert.equal(spoofedRes.valid, false);
  assert.match(spoofedRes.error || '', /not a genuine .* image/i);

  // 5. Accepts genuine PNG file with valid magic header and size
  const validPngFile = {
    name: 'memories.png',
    type: 'image/png',
    size: 2048,
    slice: () => new Blob([pngBytes]),
  } as unknown as File;
  const validRes = await validateUploadedImageFile(validPngFile);
  assert.equal(validRes.valid, true);
  assert.equal(validRes.detectedMime, 'image/png');
});

test('API securityGuard enforces sliding-window IP rate limiting, prototype-pollution sanitization, honeypot bot blocking, and payload byte caps', async () => {
  resetRateLimitStoreForTests();

  // 1. Sliding-window rate limiter blocks flood after maxRequests
  const now = 1_700_000_000_000;
  for (let i = 0; i < 3; i++) {
    const r = checkRateLimit({
      ip: '203.0.113.42',
      bucket: 'test_bucket',
      maxRequests: 3,
      windowMs: 60_000,
      nowMs: now + i * 100,
    });
    assert.equal(r.allowed, true);
  }
  const blocked = checkRateLimit({
    ip: '203.0.113.42',
    bucket: 'test_bucket',
    maxRequests: 3,
    windowMs: 60_000,
    nowMs: now + 500,
  });
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSec >= 59);

  // 2. Prototype pollution & null-byte sanitization
  const maliciousPayload = JSON.parse(
    '{"name":"Alice\\u0000Bob","__proto__":{"polluted":true},"constructor":{"prototype":{"hacked":true}}}'
  );
  const sanitized = sanitizeJsonValue(maliciousPayload);
  assert.equal(sanitized.name, 'AliceBob');
  assert.equal(Object.prototype.hasOwnProperty.call(sanitized, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(sanitized, 'constructor'), false);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);

  // 3. Automated scanner User-Agent & honeypot detection
  const scannerReq = { headers: { 'user-agent': 'sqlmap/1.7.2#stable' } };
  assert.equal(isSuspiciousBotRequest(scannerReq, {}).suspicious, true);
  const honeypotReq = { headers: { 'user-agent': 'Mozilla/5.0' } };
  assert.equal(
    isSuspiciousBotRequest(honeypotReq, { name: 'Bot', website_url: 'http://spam.example' }).suspicious,
    true
  );
  assert.equal(
    isSuspiciousBotRequest(honeypotReq, { name: 'Real User', message: 'Hello!' }).suspicious,
    false
  );

  // 4. Payload size limiter blocks oversized JSON bodies with HTTP 413
  const oversizedReq = {
    headers: { 'content-length': '50000' },
    body: { data: 'x'.repeat(50_000) },
  };
  const bodyCheck = await readSafeJsonBody(oversizedReq, 4096);
  assert.equal(bodyCheck.ok, false);
  assert.equal(bodyCheck.status, 413);
});

test('getLiveStudioCatalogCounts, buildLiveSchemaJsonLd sitelinks, and static SEO files stay synchronized with FLOWER_CATALOG', () => {
  const counts = getLiveStudioCatalogCounts();
  assert.equal(counts.focalBloomCount, 41);
  assert.equal(counts.fillerStemCount, 18);
  assert.equal(counts.botanicalStemCount, 59);
  assert.equal(counts.otherAccentCount, 20);
  assert.equal(counts.seasonalCount, 12);
  assert.equal(counts.totalCatalogCount, 91);
  assert.equal(counts.wrapperCount, 21);
  assert.equal(counts.ribbonCount, 12);
  assert.equal(counts.voiceKeepsakeCount, 10);
  assert.equal(counts.photoFrameCount, 6);
  assert.equal(counts.environmentCount, 19);

  // Verify Sitelinks routes & short-code reservation
  assert.equal(detectInitialSeoRoute('/studio'), 'studio');
  assert.equal(detectInitialSeoRoute('/create'), 'studio');
  assert.equal(detectInitialSeoRoute('/create-bouquet'), 'studio');
  assert.equal(detectInitialSeoRoute('/garland'), 'garland');
  assert.equal(detectInitialSeoRoute('/creations'), 'garland');
  assert.equal(getShortCodeFromPathname('/studio'), null);
  assert.equal(getShortCodeFromPathname('/create'), null);
  assert.equal(getShortCodeFromPathname('/create-bouquet'), null);
  assert.equal(getShortCodeFromPathname('/garland'), null);

  // Verify Schema.org JSON-LD includes SiteNavigationElement sitelinks and live stem count
  const schema = buildLiveSchemaJsonLd(counts);
  const sitelinks = schema['@graph'].filter(
    (node: { '@type'?: string }) => node['@type'] === 'SiteNavigationElement'
  );
  assert.equal(sitelinks.length, 4);
  assert.equal(sitelinks[0].name, 'Create a Bouquet');
  assert.equal(sitelinks[0].url, 'https://www.sendabouquet.online/studio');
  assert.equal(sitelinks[1].name, 'Shared Creations');
  assert.equal(sitelinks[1].url, 'https://www.sendabouquet.online/garland');

  // Verify static SEO files reflect the live botanicalStemCount (59) and have no stale 51/36/31 stem copy
  const rootDir = process.cwd();
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  const webmanifest = fs.readFileSync(path.join(rootDir, 'public/site.webmanifest'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');

  assert.ok(indexHtml.includes(`Arrange ${counts.botanicalStemCount} botanical stems`));
  assert.ok(!indexHtml.includes('51 botanical'));
  assert.ok(!indexHtml.includes('36 botanical'));
  assert.ok(sitemapXml.includes(`Arrange ${counts.botanicalStemCount} botanical stems`));
  assert.ok(webmanifest.includes(`${counts.botanicalStemCount} botanical stems`));
  assert.ok(llmsTxt.includes(`${counts.botanicalStemCount} Botanical Stems`));
});

test('doBouquetItemsVisuallyOverlap detects head, stem, and non-overlapping flower geometry accurately', () => {
  const baseFlower = {
    type: 'daisy' as FlowerType,
    scale: 1,
    rotation: 0,
    flipX: false,
    petalColor: '#FFFFFF',
    centerColor: '#FACC15',
    stemLength: 1,
    layerPlane: 'inside' as const,
    clippedToBouquet: true,
  };

  const greenLeft = { ...baseFlower, id: 'green', x: 245, y: 260 };
  const pinkOverlapping = { ...baseFlower, id: 'pink', x: 222, y: 274 };
  const whiteFarRight = { ...baseFlower, id: 'white', x: 385, y: 265 };
  const lowerUnderGreenStem = { ...baseFlower, id: 'lower', x: 245, y: 390 };
  const clippedShortStemLeft = { ...baseFlower, id: 'short-stem', x: 245, y: 210, stemLength: 0.25 };
  const stemlessAccent = {
    ...baseFlower,
    id: 'butterfly',
    type: 'monarchButterfly' as FlowerType,
    x: 245,
    y: 210,
    layerPlane: 'front' as const,
    clippedToBouquet: false,
  };

  assert.equal(doBouquetItemsVisuallyOverlap(pinkOverlapping, greenLeft, 'kraft'), true);
  assert.equal(doBouquetItemsVisuallyOverlap(pinkOverlapping, whiteFarRight, 'kraft'), false);
  // Full stem on greenLeft (y=260 + ~155 = 415) touches lower flower head at y=390
  assert.equal(doBouquetItemsVisuallyOverlap(greenLeft, lowerUnderGreenStem, 'kraft'), true);
  // Short stem (0.25 -> ~54px) at y=210 stops around y=264, well above y=390
  assert.equal(doBouquetItemsVisuallyOverlap(clippedShortStemLeft, lowerUnderGreenStem, 'kraft'), false);
  // Stemless accent at y=210 does not have a stem reaching y=390
  assert.equal(doBouquetItemsVisuallyOverlap(stemlessAccent, lowerUnderGreenStem, 'kraft'), false);
});

test('moveItemLayer steps 1 overlapping flower at a time in 20-flower bouquets and crosses planes cleanly', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();
  store.setWrapStyle('kraft');

  // 1. Green daisy on the left at index 0
  store.addFlower('daisy');
  const greenId = useBouquetStore.getState().selectedId!;
  store.updateItem(greenId, {
    x: 245,
    y: 265,
    rotation: -6,
    scale: 1,
    petalColor: '#34D399',
    stemLength: 1,
  });

  // 2. 18 white daisies clustered on the right side (indices 1..18, not overlapping left daisies)
  const whiteIds: string[] = [];
  for (let i = 0; i < 18; i += 1) {
    store.addFlower('daisy');
    const id = useBouquetStore.getState().selectedId!;
    whiteIds.push(id);
    store.updateItem(id, {
      x: 375 + (i % 3) * 18,
      y: 235 + Math.floor(i / 3) * 16,
      rotation: 8,
      scale: 0.95,
      petalColor: '#FFFFFF',
      stemLength: 0.9,
    });
  }

  // 3. Pink daisy on the left overlapping Green daisy at index 19
  store.addFlower('daisy');
  const pinkId = useBouquetStore.getState().selectedId!;
  store.updateItem(pinkId, {
    x: 222,
    y: 278,
    rotation: -10,
    scale: 1,
    petalColor: '#F472B6',
    stemLength: 0.55,
  });

  assert.equal(useBouquetStore.getState().items.length, 20);
  assert.equal(useBouquetStore.getState().items[19].id, pinkId);

  // Single click "Send Back 1 Layer" jumps Pink past all 18 non-overlapping White daisies directly behind Green
  store.moveItemLayer(pinkId, 'down');
  let items = useBouquetStore.getState().items;
  assert.equal(items[0].id, pinkId);
  assert.equal(items[1].id, greenId);
  assert.equal(getEffectiveItemPlane(items[0]), 'inside');

  // Single click "Bring Forward 1 Layer" jumps Pink directly back in front of Green
  store.moveItemLayer(pinkId, 'up');
  items = useBouquetStore.getState().items;
  assert.equal(items[0].id, greenId);
  assert.equal(items[1].id, pinkId);
  assert.equal(getEffectiveItemPlane(items[1]), 'inside');

  // Cluster check: add a 3rd overlapping left flower (purple) at top, step down 1 overlapping flower per click
  store.addFlower('daisy');
  const purpleId = useBouquetStore.getState().selectedId!;
  store.updateItem(purpleId, {
    x: 234,
    y: 270,
    rotation: -4,
    scale: 1,
    petalColor: '#C084FC',
  });
  store.moveItemLayer(purpleId, 'down');
  items = useBouquetStore.getState().items;
  // Purple should move immediately behind Pink (index 1), still in front of Green (index 0)
  assert.equal(items.findIndex((i) => i.id === purpleId), 1);
  assert.equal(items.findIndex((i) => i.id === pinkId), 2);

  // Next 'down' puts Purple behind Green (index 0)
  store.moveItemLayer(purpleId, 'down');
  items = useBouquetStore.getState().items;
  assert.equal(items.findIndex((i) => i.id === purpleId), 0);

  // Next 'down' on Purple (now at backmost of 'inside') transitions plane from 'inside' -> 'back'
  store.moveItemLayer(purpleId, 'down');
  items = useBouquetStore.getState().items;
  assert.equal(getEffectiveItemPlane(items[0]), 'back');

  // Promote Pink to Most Front ('front') and verify stemLength is preserved on 'front' plane
  store.moveItemLayer(pinkId, 'front');
  items = useBouquetStore.getState().items;
  const pinkFront = items.find((i) => i.id === pinkId)!;
  assert.equal(getEffectiveItemPlane(pinkFront), 'front');
  assert.equal(pinkFront.stemLength, 0.55);

  // One click 'down' on Pink in 'front' tucks it into the top of 'inside' (not skipping past 'inside')
  store.moveItemLayer(pinkId, 'down');
  items = useBouquetStore.getState().items;
  const pinkInside = items.find((i) => i.id === pinkId)!;
  assert.equal(getEffectiveItemPlane(pinkInside), 'inside');
  assert.equal(items[items.length - 1].id, pinkId);
});

test('exiting a public or PIN-locked shared creation completely wipes stems, note, voice, lock, and undo history', () => {
  const store = useBouquetStore.getState();

  // Simulate opening a PIN-locked public shared creation (without unlocking it)
  store.loadSnapshot(
    {
      items: [
        {
          id: 'shared-rose-1',
          type: 'velvetBaccara',
          layerPlane: 'inside',
          clippedToBouquet: true,
          x: 300,
          y: 280,
          scale: 1.15,
          rotation: -8,
          flipX: false,
          petalColor: '#9f1239',
          centerColor: '#fde047',
        },
        {
          id: 'shared-photo-1',
          type: 'rose',
          photoStyle: 'polaroid',
          photoDataUrl: 'data:image/jpeg;base64,PRIVATE_PHOTO_DATA',
          photoCaption: 'Secret Trip',
          layerPlane: 'front',
          clippedToBouquet: false,
          x: 320,
          y: 340,
          scale: 1,
          rotation: 6,
          flipX: false,
          petalColor: '#FFFDF9',
          centerColor: '#B4846C',
        },
      ],
      wrapStyle: 'hatbox',
      wrapColor: '#9F1239',
      ribbonStyle: 'goldchain',
      ribbonColor: '#F59E0B',
      environment: 'velvetSalon',
      bouquetPose: { x: 18, y: -12, scale: 1.12, rotation: 5 },
      card: {
        to: 'Private Recipient',
        from: 'Private Sender',
        message: 'Top secret personal love letter that must never leak to studio!',
        visibleOnStage: true,
        theme: 'midnight',
        customBg: '#111827',
        customAccent: '#F59E0B',
        x: 380,
        y: 500,
        scale: 0.9,
        rotation: 12,
      },
      voice: {
        style: 'vinyl',
        visibleOnStage: true,
        title: 'Secret Voice Note',
        primaryColor: '#8B5A2B',
        accentColor: '#D4AF37',
        audioDataUrl: 'data:audio/webm;base64,PRIVATE_VOICE_AUDIO',
        durationSec: 24,
        x: 200,
        y: 510,
        scale: 1.1,
        rotation: -5,
      },
      lock: {
        mode: 'passcode',
        passcodeType: 'pin',
        unlockAtIso: '',
        questionPrompt: 'Our anniversary MMDD',
        passcodeAnswer: '0419',
      },
    },
    { isSharedView: true }
  );

  assert.equal(useBouquetStore.getState().isSharedViewSnapshot, true);
  assert.equal(useBouquetStore.getState().past.length, 0);

  // Simulate clicking "Craft Yours" or "Back" -> resets studio canvas (even if preserveHistory: true is accidentally passed!)
  store.clearBouquet({ preserveHistory: true });

  const afterClear = useBouquetStore.getState();
  assert.equal(afterClear.items.length, 0);
  assert.equal(afterClear.isSharedViewSnapshot, false);
  assert.equal(afterClear.wrapStyle, 'chalice');
  assert.equal(afterClear.environment, 'studio');
  assert.equal(afterClear.card.to, '');
  assert.equal(afterClear.card.from, '');
  assert.equal(
    afterClear.card.message,
    'Every petal in this bouquet holds a reason why you make my world brighter.'
  );
  assert.equal(afterClear.card.theme, 'sealed');
  assert.equal(afterClear.card.customBg, undefined);
  assert.equal(afterClear.card.customAccent, undefined);
  assert.equal(Boolean(afterClear.voice.audioDataUrl), false);
  assert.equal(afterClear.voice.visibleOnStage, false);
  assert.equal(afterClear.lock.mode, 'none');
  assert.equal(afterClear.lock.passcodeAnswer, '');
  // Undo stack MUST be empty so clicking Undo / Ctrl+Z can never resurrect the shared creation
  assert.equal(afterClear.past.length, 0);
  assert.equal(afterClear.future.length, 0);

  // Calling undo() must be a complete no-op and leave everything clean
  store.undo();
  const afterUndo = useBouquetStore.getState();
  assert.equal(afterUndo.items.length, 0);
  assert.equal(afterUndo.card.to, '');
  assert.equal(afterUndo.card.from, '');
  assert.equal(Boolean(afterUndo.voice.audioDataUrl), false);
  assert.equal(afterUndo.lock.mode, 'none');
});

test('creator-owned Start Over in Studio resets card note cleanly while preserving Undo for their own work', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();
  store.addFlower('rose');
  store.updateCard({ to: 'Mom', from: 'Alex', message: 'Happy Birthday Mom!' });

  // Creator clicks Start Over in Studio (preserveHistory: true on non-shared canvas)
  store.clearBouquet({ preserveHistory: true });
  const cleared = useBouquetStore.getState();
  assert.equal(cleared.items.length, 0);
  assert.equal(cleared.card.to, '');
  assert.equal(cleared.card.from, '');
  assert.equal(cleared.past.length > 0, true);

  // Creator can still undo their own accidental Start Over
  store.undo();
  const undone = useBouquetStore.getState();
  assert.equal(undone.items.length, 1);
  assert.equal(undone.card.to, 'Mom');
  assert.equal(undone.card.message, 'Happy Birthday Mom!');
});

test('share payload preserves blank optional sender instead of injecting legacy default', () => {
  const payload = encodeBouquetToCompactPayload(
    {
      items: [
        {
          id: 'r1',
          type: 'rose',
          x: 300,
          y: 260,
          scale: 1,
          rotation: 0,
          flipX: false,
          petalColor: '#f43f5e',
          centerColor: '#be123c',
        },
      ],
      wrapStyle: 'chalice',
      wrapColor: '#EDE0F5',
      ribbonColor: '#C084FC',
      ribbonStyle: 'satin',
      environment: 'studio',
      card: {
        to: 'Maya',
        from: '',
        message: 'Thinking of you today!',
        visibleOnStage: true,
        theme: 'sealed',
        x: 410,
        y: 525,
        scale: 0.72,
        rotation: 0,
      },
    },
    true
  );
  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded);
  assert.equal(decoded.card.to, 'Maya');
  assert.equal(decoded.card.from, '');
});

test('all 9 new wrappers and 5 new backgrounds round-trip through share codec and match server coutureGuard parity', () => {
  const newWraps = [
    'waxPaper',
    'crepeFan',
    'burlapSack',
    'abacaMesh',
    'snowNet',
    'pearlTulle',
    'ginghamLace',
    'corsetSilk',
    'chinoiserieUrn',
  ] as const;

  const newEnvs = [
    'champagneSilk',
    'terracottaWall',
    'lavenderSilk',
    'parisBalcony',
    'sakuraBreeze',
  ] as const;

  const baseCard = {
    to: 'Claire',
    from: 'Jules',
    message: 'For you',
    visibleOnStage: true,
    theme: 'sealed' as const,
    x: 410,
    y: 525,
    scale: 0.72,
    rotation: 0,
  };
  const baseRose = [
    {
      id: 'r1',
      type: 'rose' as FlowerType,
      x: 300,
      y: 260,
      scale: 1,
      rotation: 0,
      flipX: false,
      petalColor: '#f43f5e',
      centerColor: '#be123c',
    },
  ];

  for (const w of newWraps) {
    const payload = encodeBouquetToCompactPayload(
      {
        items: baseRose,
        wrapStyle: w,
        wrapColor: '#C97B74',
        ribbonColor: '#E6A096',
        ribbonStyle: 'satin',
        environment: 'studio',
        card: baseCard,
      },
      true
    );
    const decoded = decodeBouquetFromHash(payload);
    assert.ok(decoded, `Failed to decode wrap '${w}'`);
    assert.equal(decoded.wrapStyle, w);

    const serverCheck = inspectCompactPayloadCoutureUsage(payload);
    assert.equal(
      serverCheck.isCouture,
      isWrapPremium(w),
      `Server/client Couture parity mismatch for wrap '${w}'`
    );
  }

  for (const env of newEnvs) {
    const payload = encodeBouquetToCompactPayload(
      {
        items: baseRose,
        wrapStyle: 'chalice',
        wrapColor: '#EDE0F5',
        ribbonColor: '#C084FC',
        ribbonStyle: 'satin',
        environment: env,
        card: baseCard,
      },
      true
    );
    const decoded = decodeBouquetFromHash(payload);
    assert.ok(decoded, `Failed to decode environment '${env}'`);
    assert.equal(decoded.environment, env);

    const serverCheck = inspectCompactPayloadCoutureUsage(payload);
    assert.equal(
      serverCheck.isCouture,
      isEnvironmentPremium(env),
      `Server/client Couture parity mismatch for environment '${env}'`
    );
  }
});

test('computeHandTiedStemGeometry builds dynamic species-harmonized Dutch-spiral stems and skips front accents/photos', () => {
  assert.deepEqual(computeHandTiedStemGeometry([]), []);

  const curves = computeHandTiedStemGeometry([
    {
      id: 'rose-1',
      type: 'rose',
      x: 240,
      y: 250,
      scale: 1.05,
      rotation: -14,
      flipX: false,
      petalColor: '#e11d48',
      centerColor: '#9f1239',
      layerPlane: 'inside',
    },
    {
      id: 'lav-1',
      type: 'lavender',
      x: 356,
      y: 238,
      scale: 0.95,
      rotation: 12,
      flipX: false,
      petalColor: '#a78bfa',
      centerColor: '#7c3aed',
      layerPlane: 'inside',
    },
    {
      id: 'pampas-1',
      type: 'pampas',
      x: 300,
      y: 220,
      scale: 1.0,
      rotation: 2,
      flipX: false,
      petalColor: '#e7d5bc',
      centerColor: '#c4ab89',
      layerPlane: 'back',
    },
    {
      id: 'butterfly-skip',
      type: 'monarchButterfly',
      x: 320,
      y: 240,
      scale: 0.9,
      rotation: 0,
      flipX: false,
      petalColor: '#f97316',
      centerColor: '#1c1917',
      layerPlane: 'front',
    },
    {
      id: 'photo-skip',
      type: 'rose',
      photoStyle: 'polaroid',
      photoDataUrl: 'data:image/png;base64,abc',
      x: 310,
      y: 310,
      scale: 1,
      rotation: 0,
      flipX: false,
      petalColor: '#fff',
      centerColor: '#000',
      layerPlane: 'inside',
    },
  ]);

  assert.equal(curves.length, 3);
  const roseStem = curves.find((c) => c.itemId === 'rose-1')!;
  const lavStem = curves.find((c) => c.itemId === 'lav-1')!;
  const pampasStem = curves.find((c) => c.itemId === 'pampas-1')!;

  assert.ok(roseStem && lavStem && pampasStem);
  // Lavender is slender & silvery-sage; rose is sturdier garden green; pampas is warm dried straw
  assert.ok(lavStem.strokeWidth < roseStem.strokeWidth);
  assert.notEqual(lavStem.strokeColor, roseStem.strokeColor);
  assert.notEqual(pampasStem.strokeColor, roseStem.strokeColor);

  for (const c of curves) {
    assert.ok(c.pathD.includes(',504 '), 'Every stem must cinch cleanly through ribbon waist y=504');
    assert.ok(c.tipCx >= 266 && c.tipCx <= 334, `Tip X (${c.tipCx}) must stay in natural stem cone`);
    assert.ok(c.tipCy >= 580 && c.tipCy <= 612, `Tip Y (${c.tipCy}) must stay neatly trimmed`);
  }
});

test('computeHandTiedStemGeometry and computeClocheStemGeometry scale stem thickness proportionally with flower scale and adjust lower tail via stemLength', () => {
  const sampleItems = [
    {
      id: 'tulip-small',
      type: 'tulip' as FlowerType,
      x: 240,
      y: 260,
      scale: 0.65,
      rotation: -10,
      flipX: false,
      petalColor: '#fb7185',
      centerColor: '#f43f5e',
      layerPlane: 'inside' as const,
      stemLength: 0.25,
    },
    {
      id: 'tulip-med',
      type: 'tulip' as FlowerType,
      x: 300,
      y: 250,
      scale: 1.0,
      rotation: 0,
      flipX: false,
      petalColor: '#fb7185',
      centerColor: '#f43f5e',
      layerPlane: 'inside' as const,
      stemLength: 1.0,
    },
    {
      id: 'tulip-giant',
      type: 'tulip' as FlowerType,
      x: 360,
      y: 245,
      scale: 1.9,
      rotation: 14,
      flipX: false,
      petalColor: '#fb7185',
      centerColor: '#f43f5e',
      layerPlane: 'inside' as const,
      stemLength: 1.25,
    },
  ];

  const plainCurves = computeHandTiedStemGeometry(sampleItems);
  assert.equal(plainCurves.length, 3);
  const pSmall = plainCurves.find((c) => c.itemId === 'tulip-small')!;
  const pMed = plainCurves.find((c) => c.itemId === 'tulip-med')!;
  const pGiant = plainCurves.find((c) => c.itemId === 'tulip-giant')!;

  // Stem width scales proportionally with flower scale (larger blooms get sturdier stems)
  assert.ok(pSmall.strokeWidth < pMed.strokeWidth, 'Small bloom should have thinner stem than medium bloom');
  assert.ok(pMed.strokeWidth < pGiant.strokeWidth, 'Giant bloom should have sturdier stem than medium bloom');

  // Lower stem tail responds to stemLength without touching bloom head
  assert.ok(pSmall.tipCy < pMed.tipCy, 'Short stemLength should produce shorter exposed stem tail');
  assert.ok(pMed.tipCy < pGiant.tipCy, 'Extended stemLength should produce longer exposed stem tail');

  // Glass Cloche uses matching proportional dynamic stem geometry
  const clocheCurves = computeClocheStemGeometry(sampleItems);
  assert.equal(clocheCurves.length, 3);
  const cSmall = clocheCurves.find((c) => c.itemId === 'tulip-small')!;
  const cMed = clocheCurves.find((c) => c.itemId === 'tulip-med')!;
  const cGiant = clocheCurves.find((c) => c.itemId === 'tulip-giant')!;
  assert.ok(cSmall.strokeWidth < cMed.strokeWidth);
  assert.ok(cMed.strokeWidth < cGiant.strokeWidth);
  assert.ok(cSmall.tipCy < cGiant.tipCy);
});

test('clampBouquetLocalPointToStage aligns draggable area with full main canvas even when bouquetPose is scaled down, shifted, or rotated', () => {
  // Default pose has scale 0.86 — dragging to the bottom-left and top-right canvas corners must reach the full stage bounds
  const scaledPose = { x: 300, y: 380, scale: 0.65, rotation: 0 };
  const targetBottomLeftLocal = svgToBouquetLocalCoords(STAGE_DRAG_MIN_X, STAGE_DRAG_MAX_Y, scaledPose);
  const clampedBottomLeft = clampBouquetLocalPointToStage(
    targetBottomLeftLocal.x - 100,
    targetBottomLeftLocal.y + 100,
    scaledPose
  );
  const svgBottomLeft = bouquetLocalToSvgCoords(clampedBottomLeft.x, clampedBottomLeft.y, scaledPose);
  assert.ok(Math.abs(svgBottomLeft.x - STAGE_DRAG_MIN_X) <= 1, `Expected svgX near ${STAGE_DRAG_MIN_X}, got ${svgBottomLeft.x}`);
  assert.ok(Math.abs(svgBottomLeft.y - STAGE_DRAG_MAX_Y) <= 1, `Expected svgY near ${STAGE_DRAG_MAX_Y}, got ${svgBottomLeft.y}`);
  // Notice bouquet-local X is negative and Y > 680 because bouquet is scaled to 0.65x
  assert.ok(clampedBottomLeft.x < 0, 'Local X should extend below 0 to reach the main canvas left edge');
  assert.ok(clampedBottomLeft.y > 680, 'Local Y should extend beyond 680 to reach the main canvas bottom edge');

  // Shifted + tilted pose still maps exact canvas corners
  const tiltedPose = { x: 360, y: 330, scale: 0.72, rotation: -18 };
  const targetTopRightLocal = svgToBouquetLocalCoords(STAGE_DRAG_MAX_X, STAGE_DRAG_MIN_Y, tiltedPose);
  const clampedTopRight = clampBouquetLocalPointToStage(
    targetTopRightLocal.x + 150,
    targetTopRightLocal.y - 150,
    tiltedPose
  );
  const svgTopRight = bouquetLocalToSvgCoords(clampedTopRight.x, clampedTopRight.y, tiltedPose);
  assert.ok(svgTopRight.x >= STAGE_DRAG_MIN_X - 1 && svgTopRight.x <= STAGE_DRAG_MAX_X + 1);
  assert.ok(svgTopRight.y >= STAGE_DRAG_MIN_Y - 1 && svgTopRight.y <= STAGE_DRAG_MAX_Y + 1);
});

test('computeWrapperTuckedStemLength tucks stems inside wrapper bases without affecting blooms placed outside the wrapper', () => {
  // Normal flower high in bouquet is unaffected
  assert.equal(
    computeWrapperTuckedStemLength({
      itemX: 300,
      itemY: 290,
      itemScale: 1,
      itemRotation: 0,
      requestedStemLength: 1,
      wrapStyle: 'abacaMesh',
      wrapperBottomClipY: 618,
    }),
    1
  );

  // Flower tucked low inside basket has ONLY its stem shortened so it never pokes beneath the base
  const tucked = computeWrapperTuckedStemLength({
    itemX: 300,
    itemY: 490,
    itemScale: 1,
    itemRotation: 0,
    requestedStemLength: 1,
    wrapStyle: 'basket',
    wrapperBottomClipY: 596,
  });
  assert.ok(tucked > 0.3 && tucked < 0.7, `Expected tucked stem ratio ~0.54, got ${tucked}`);

  // Lily placed at bottom-left of canvas (outside wrapper X footprint) is never trimmed
  assert.equal(
    computeWrapperTuckedStemLength({
      itemX: 40,
      itemY: 580,
      itemScale: 1.5,
      itemRotation: 0,
      requestedStemLength: 1,
      wrapStyle: 'abacaMesh',
      wrapperBottomClipY: 618,
    }),
    1
  );
});

test('shareAndExport losslessly preserves full-canvas corner coordinates outside 0..600 x 0..680 without breaking coutureGuard', () => {
  const store = useBouquetStore.getState();
  store.clearBouquet();
  store.setWrapStyle('kraft');
  store.updateBouquetPose({ x: 300, y: 380, scale: 0.65, rotation: 0 }, false);
  store.addFlower('lily');
  const lily = useBouquetStore.getState().items[0];
  store.updateItem(lily.id, { x: -165, y: 745, scale: 1.5, rotation: -12 }, false);

  const state = useBouquetStore.getState();
  const payload = encodeBouquetToCompactPayload(
    {
      items: state.items,
      wrapStyle: state.wrapStyle,
      wrapColor: state.wrapColor,
      ribbonColor: state.ribbonColor,
      ribbonStyle: state.ribbonStyle,
      environment: state.environment,
      bouquetPose: state.bouquetPose,
      card: state.card,
      voice: state.voice,
      lock: state.lock,
    },
    true
  );

  const decoded = decodeBouquetFromHash(payload);
  assert.ok(decoded, 'Decoded bouquet should not be null');
  assert.equal(decoded.items.length, 1);
  assert.equal(decoded.items[0].type, 'lily');
  assert.equal(decoded.items[0].x, -165);
  assert.equal(decoded.items[0].y, 745);

  // Ensure coutureGuard does NOT misclassify the free lily with extended coordinates as a photo keepsake
  const guardReport = inspectCompactPayloadCoutureUsage(payload);
  assert.equal(guardReport.reasons.length, 0, `Unexpected couture reasons: ${guardReport.reasons.join(', ')}`);
});

test('Crepe Fan and other closed/wrapped styles never render the legacy exposed green stem bundle over the lower skirt', () => {
  const stageSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/BouquetStage.tsx'),
    'utf8'
  );
  // The legacy 5-line static lower green stem bundle must not exist to bleed over Crepe Fan / sheer wrappers
  assert.equal(
    stageSource.includes('d="M288,490 L264,612"'),
    false,
    'Legacy lower green stem bundle should not be rendered on wrapped sleeves'
  );
  // Crepe Fan flared lower skirt must be rendered in the FRONT layer (after STYLE 14 FRONT) so real flower stems stay behind it
  const frontMarkerIdx = stageSource.indexOf('STYLE 14 FRONT: CREPE FAN');
  const skirtPathIdx = stageSource.indexOf(
    'd="M236,488 L174,602 Q208,618 242,606 Q272,622 300,608 Q328,622 358,606 Q392,618 426,602 L364,488 Z"'
  );
  assert.ok(frontMarkerIdx > 0, 'Expected STYLE 14 FRONT: CREPE FAN marker');
  assert.ok(
    skirtPathIdx > frontMarkerIdx,
    'Crepe Fan flared lower skirt must reside in the front wrapper layer, not the back layer'
  );
});

test('all 8 Philippine botanicals & upward cup/spire flowers render SVG cleanly, round-trip via compact codec, and maintain Couture parity (plus Starter Templates @1..@6)', () => {
  const newBotanicals = [
    'sampaguita',
    'ylangYlang',
    'walingWaling',
    'medinilla',
    'crocus',
    'hyacinth',
    'gladiolus',
    'parrotTulip',
  ] as const;

  const baseCard = {
    to: 'Laya',
    from: 'Mateo',
    message: 'Gathered for you',
    visibleOnStage: true,
    theme: 'sealed' as const,
    x: 410,
    y: 525,
    scale: 0.72,
    rotation: 0,
  };

  for (const flowerType of newBotanicals) {
    // 1. Verify SVG rendering & color reactivity + BotanicalStemGroup isolation
    const svgWithStem = renderToStaticMarkup(
      React.createElement(
        'svg',
        null,
        React.createElement(FlowerRenderer, {
          type: flowerType,
          petalColor: '#123456',
          centerColor: '#abcdef',
          hideStem: false,
          stemLength: 1,
        })
      )
    );
    assert.ok(svgWithStem.includes('#123456'), `Expected '${flowerType}' SVG to apply petalColor`);
    assert.ok(svgWithStem.includes('#abcdef'), `Expected '${flowerType}' SVG to apply centerColor`);
    assert.ok(
      svgWithStem.includes('data-botanical-stem="true"'),
      `Expected '${flowerType}' SVG to wrap stem in BotanicalStemGroup`
    );

    const svgHiddenStem = renderToStaticMarkup(
      React.createElement(
        'svg',
        null,
        React.createElement(FlowerRenderer, {
          type: flowerType,
          petalColor: '#123456',
          centerColor: '#abcdef',
          hideStem: true,
        })
      )
    );
    assert.equal(
      svgHiddenStem.includes('data-botanical-stem="true"'),
      false,
      `Expected '${flowerType}' hideStem=true to omit lower stem while keeping petals`
    );
    assert.ok(svgHiddenStem.includes('#123456'));

    // 2. Verify compact payload round-trip & client/server Couture parity
    const meta = FLOWER_CATALOG.find((m) => m.type === flowerType)!;
    assert.ok(meta, `Missing catalog entry for '${flowerType}'`);

    const payload = encodeBouquetToCompactPayload(
      {
        items: [
          {
            id: `nb-${flowerType}`,
            type: flowerType,
            x: 296,
            y: 274,
            scale: 1.14,
            rotation: -12,
            flipX: false,
            petalColor: meta.defaultPetalColor,
            centerColor: meta.defaultCenterColor,
          },
        ],
        wrapStyle: 'chalice',
        wrapColor: '#EDE0F5',
        ribbonColor: '#C084FC',
        ribbonStyle: 'satin',
        environment: 'studio',
        card: baseCard,
      },
      true
    );

    const decoded = decodeBouquetFromHash(payload);
    assert.ok(decoded, `Failed to decode compact payload for '${flowerType}'`);
    assert.equal(decoded.items.length, 1);
    assert.equal(decoded.items[0].type, flowerType);
    assert.equal(decoded.items[0].petalColor.toLowerCase(), meta.defaultPetalColor.toLowerCase());
    assert.equal(decoded.items[0].centerColor.toLowerCase(), meta.defaultCenterColor.toLowerCase());

    const serverCheck = inspectCompactPayloadCoutureUsage(payload);
    assert.equal(
      serverCheck.isCouture,
      isFlowerPremium(flowerType),
      `Server/client Couture mismatch for '${flowerType}'`
    );
  }

  // 3. Verify STARTER_TEMPLATES preserves indices 0..3 (@1..@4) and adds manilaGarden (Free) & royalArchipelago (Couture)
  assert.deepEqual(
    STARTER_TEMPLATES.slice(0, 4).map((t) => t.id),
    ['birthday', 'anniversary', 'getWell', 'thankYou']
  );
  const manilaTpl = STARTER_TEMPLATES.find((t) => t.id === 'manilaGarden');
  const royalTpl = STARTER_TEMPLATES.find((t) => t.id === 'royalArchipelago');
  assert.ok(manilaTpl, 'Expected manilaGarden starter template');
  assert.ok(royalTpl, 'Expected royalArchipelago starter template');

  assert.equal(inspectBouquetPremiumUsage(manilaTpl.snapshot).isPremiumBouquet, false);
  assert.equal(inspectBouquetPremiumUsage(royalTpl.snapshot).isPremiumBouquet, true);

  const manilaPayload = encodeBouquetToCompactPayload(manilaTpl.snapshot, true);
  const royalPayload = encodeBouquetToCompactPayload(royalTpl.snapshot, true);
  assert.equal(inspectCompactPayloadCoutureUsage(manilaPayload).isCouture, false);
  assert.equal(inspectCompactPayloadCoutureUsage(royalPayload).isCouture, true);
  assert.equal(decodeBouquetFromHash(manilaPayload)?.items.length, manilaTpl.snapshot.items.length);
  assert.equal(decodeBouquetFromHash(royalPayload)?.items.length, royalTpl.snapshot.items.length);
});



