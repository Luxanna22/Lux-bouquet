import { BouquetPose, DEFAULT_BOUQUET_POSE, typeWrapStyle } from '../types/bouquet';

// Main SVG canvas viewBox: "-24 0 648 680" -> x in [-24, 624], y in [0, 680]
export const STAGE_VIEWBOX_MIN_X = -24;
export const STAGE_VIEWBOX_MAX_X = 624;
export const STAGE_VIEWBOX_MIN_Y = 0;
export const STAGE_VIEWBOX_MAX_Y = 680;

// Full-canvas draggable center bounds (matches the visible main canvas frame)
export const STAGE_DRAG_MIN_X = -16;
export const STAGE_DRAG_MAX_X = 616;
export const STAGE_DRAG_MIN_Y = 12;
export const STAGE_DRAG_MAX_Y = 668;

// Bouquet local transform pivot (matches BouquetStage.tsx bouquetTransform)
export const BOUQUET_POSE_PIVOT_X = 300;
export const BOUQUET_POSE_PIVOT_Y = 380;

export const ITEM_LOCAL_COORD_MIN = -1200;
export const ITEM_LOCAL_COORD_MAX = 1800;

export interface WrapperHorizontalSlice {
  y: number;
  minX: number;
  maxX: number;
}

export interface WrapperContainmentProfile {
  /** Top Y where the wrapper's outer left/right containment walls begin */
  rimY: number;
  /** Bottom Y limit of the wrapper's front silhouette */
  bottomY: number;
  /** Piecewise-linear outer silhouette slices ordered monotonically from rimY to bottomY */
  slices: readonly WrapperHorizontalSlice[];
}

/**
 * Exact audited front/back SVG containment envelopes across all 21 bouquet wrappers
 * in `BouquetStage.tsx` (in bouquet-local coordinates centered around x = 300).
 */
export const WRAPPER_CONTAINMENT_PROFILES: Record<typeWrapStyle, WrapperContainmentProfile> = {
  kraft: {
    rimY: 260,
    bottomY: 616,
    slices: [
      { y: 260, minX: 90, maxX: 510 },
      { y: 390, minX: 135, maxX: 465 },
      { y: 445, minX: 154, maxX: 446 },
      { y: 456, minX: 182, maxX: 418 },
      { y: 512, minX: 195, maxX: 405 },
      { y: 515, minX: 224, maxX: 376 },
      { y: 616, minX: 239, maxX: 361 },
    ],
  },
  tissue: {
    rimY: 238,
    bottomY: 616,
    slices: [
      { y: 238, minX: 76, maxX: 524 },
      { y: 312, minX: 114, maxX: 486 },
      { y: 364, minX: 120, maxX: 480 },
      { y: 412, minX: 145, maxX: 455 },
      { y: 454, minX: 184, maxX: 416 },
      { y: 486, minX: 234, maxX: 366 },
      { y: 616, minX: 252, maxX: 348 },
    ],
  },
  chalice: {
    rimY: 215,
    bottomY: 616,
    slices: [
      { y: 215, minX: 105, maxX: 495 },
      { y: 298, minX: 127, maxX: 473 },
      { y: 374, minX: 153, maxX: 447 },
      { y: 441, minX: 182, maxX: 418 },
      { y: 505, minX: 218, maxX: 382 },
      { y: 616, minX: 229, maxX: 371 },
    ],
  },
  basket: {
    rimY: 416,
    bottomY: 596,
    slices: [
      { y: 416, minX: 148, maxX: 452 },
      { y: 438, minX: 162, maxX: 438 },
      { y: 596, minX: 208, maxX: 392 },
    ],
  },
  vintage: {
    rimY: 265,
    bottomY: 616,
    slices: [
      { y: 265, minX: 108, maxX: 482 },
      { y: 295, minX: 130, maxX: 468 },
      { y: 485, minX: 192, maxX: 408 },
      { y: 616, minX: 252, maxX: 348 },
    ],
  },
  lace: {
    rimY: 265,
    bottomY: 616,
    slices: [
      { y: 265, minX: 96, maxX: 504 },
      { y: 376, minX: 185, maxX: 415 },
      { y: 380, minX: 172, maxX: 428 },
      { y: 616, minX: 244, maxX: 356 },
    ],
  },
  celestial: {
    rimY: 250,
    bottomY: 616,
    slices: [
      { y: 250, minX: 95, maxX: 505 },
      { y: 286, minX: 122, maxX: 478 },
      { y: 488, minX: 190, maxX: 410 },
      { y: 616, minX: 250, maxX: 350 },
    ],
  },
  vase: {
    rimY: 400,
    bottomY: 610,
    slices: [
      { y: 400, minX: 198, maxX: 402 },
      { y: 414, minX: 206, maxX: 394 },
      { y: 436, minX: 208, maxX: 392 },
      { y: 495, minX: 200, maxX: 400 },
      { y: 555, minX: 202, maxX: 398 },
      { y: 598, minX: 216, maxX: 384 },
      { y: 610, minX: 224, maxX: 376 },
    ],
  },
  plain: {
    rimY: 448,
    bottomY: 650,
    slices: [
      { y: 448, minX: 250, maxX: 350 },
      { y: 650, minX: 250, maxX: 350 },
    ],
  },
  hatbox: {
    rimY: 396,
    bottomY: 616,
    slices: [
      { y: 396, minX: 170, maxX: 430 },
      { y: 420, minX: 179, maxX: 421 },
      { y: 616, minX: 188, maxX: 412 },
    ],
  },
  cloche: {
    rimY: 276,
    bottomY: 560,
    slices: [
      { y: 276, minX: 132, maxX: 468 },
      { y: 560, minX: 132, maxX: 468 },
    ],
  },
  koreanmesh: {
    rimY: 245,
    bottomY: 616,
    slices: [
      { y: 245, minX: 88, maxX: 512 },
      { y: 424, minX: 226, maxX: 374 },
      { y: 488, minX: 206, maxX: 394 },
      { y: 616, minX: 238, maxX: 362 },
    ],
  },
  waxPaper: {
    rimY: 238,
    bottomY: 610,
    slices: [
      { y: 238, minX: 122, maxX: 472 },
      { y: 363, minX: 174, maxX: 426 },
      { y: 422, minX: 186, maxX: 418 },
      { y: 500, minX: 232, maxX: 368 },
      { y: 610, minX: 244, maxX: 356 },
    ],
  },
  crepeFan: {
    rimY: 272,
    bottomY: 602,
    slices: [
      { y: 272, minX: 82, maxX: 518 },
      { y: 356, minX: 141, maxX: 459 },
      { y: 488, minX: 234, maxX: 366 },
      { y: 602, minX: 176, maxX: 424 },
    ],
  },
  burlapSack: {
    rimY: 252,
    bottomY: 610,
    slices: [
      { y: 252, minX: 134, maxX: 466 },
      { y: 366, minX: 160, maxX: 440 },
      { y: 504, minX: 212, maxX: 388 },
      { y: 610, minX: 238, maxX: 362 },
    ],
  },
  abacaMesh: {
    rimY: 262,
    bottomY: 616,
    slices: [
      { y: 262, minX: 66, maxX: 534 },
      { y: 340, minX: 82, maxX: 518 },
      { y: 412, minX: 86, maxX: 514 },
      { y: 488, minX: 226, maxX: 374 },
      { y: 545, minX: 216, maxX: 384 },
      { y: 616, minX: 246, maxX: 354 },
    ],
  },
  snowNet: {
    rimY: 278,
    bottomY: 616,
    slices: [
      { y: 278, minX: 72, maxX: 528 },
      { y: 392, minX: 182, maxX: 418 },
      { y: 404, minX: 174, maxX: 426 },
      { y: 492, minX: 244, maxX: 356 },
      { y: 590, minX: 180, maxX: 420 },
      { y: 616, minX: 252, maxX: 348 },
    ],
  },
  pearlTulle: {
    rimY: 248,
    bottomY: 616,
    slices: [
      { y: 248, minX: 92, maxX: 508 },
      { y: 350, minX: 112, maxX: 488 },
      { y: 420, minX: 154, maxX: 446 },
      { y: 488, minX: 216, maxX: 384 },
      { y: 616, minX: 198, maxX: 402 },
    ],
  },
  ginghamLace: {
    rimY: 244,
    bottomY: 616,
    slices: [
      { y: 244, minX: 104, maxX: 496 },
      { y: 370, minX: 188, maxX: 412 },
      { y: 376, minX: 162, maxX: 438 },
      { y: 496, minX: 218, maxX: 382 },
      { y: 616, minX: 236, maxX: 364 },
    ],
  },
  corsetSilk: {
    rimY: 230,
    bottomY: 588,
    slices: [
      { y: 230, minX: 112, maxX: 488 },
      { y: 326, minX: 128, maxX: 472 },
      { y: 384, minX: 164, maxX: 436 },
      { y: 498, minX: 226, maxX: 374 },
      { y: 588, minX: 248, maxX: 352 },
    ],
  },
  chinoiserieUrn: {
    rimY: 406,
    bottomY: 610,
    slices: [
      { y: 406, minX: 188, maxX: 412 },
      { y: 430, minX: 210, maxX: 390 },
      { y: 442, minX: 216, maxX: 384 },
      { y: 495, minX: 190, maxX: 410 },
      { y: 550, minX: 200, maxX: 400 },
      { y: 598, minX: 226, maxX: 374 },
      { y: 610, minX: 218, maxX: 382 },
    ],
  },
};

export function getWrapperBottomClipY(wrapStyle: typeWrapStyle): number {
  const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle] || WRAPPER_CONTAINMENT_PROFILES.kraft;
  return profile.bottomY;
}

export function getWrapperHorizontalBoundsAtY(
  wrapStyle: typeWrapStyle,
  y: number
): { minX: number; maxX: number } {
  const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle] || WRAPPER_CONTAINMENT_PROFILES.kraft;
  const { slices } = profile;
  if (y <= slices[0].y) {
    return { minX: slices[0].minX, maxX: slices[0].maxX };
  }
  const last = slices[slices.length - 1];
  if (y >= last.y) {
    return { minX: last.minX, maxX: last.maxX };
  }
  for (let i = 0; i < slices.length - 1; i++) {
    const s0 = slices[i];
    const s1 = slices[i + 1];
    if (y >= s0.y && y <= s1.y) {
      const span = s1.y - s0.y;
      if (span <= 1e-6) {
        return { minX: Math.max(s0.minX, s1.minX), maxX: Math.min(s0.maxX, s1.maxX) };
      }
      const t = (y - s0.y) / span;
      return {
        minX: s0.minX + (s1.minX - s0.minX) * t,
        maxX: s0.maxX + (s1.maxX - s0.maxX) * t,
      };
    }
  }
  return { minX: last.minX, maxX: last.maxX };
}

/**
 * Forward transform: bouquet-local (x, y) -> main SVG canvas viewBox (x, y).
 * Mirrors SVG transform:
 *   translate(pose.x, pose.y) rotate(pose.rotation) scale(pose.scale) translate(-300, -380)
 */
export function bouquetLocalToSvgCoords(
  localX: number,
  localY: number,
  pose: BouquetPose = DEFAULT_BOUQUET_POSE
): { x: number; y: number } {
  const scale = pose.scale || 1;
  const rad = ((pose.rotation || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const sx = (localX - BOUQUET_POSE_PIVOT_X) * scale;
  const sy = (localY - BOUQUET_POSE_PIVOT_Y) * scale;
  return {
    x: pose.x + sx * cos - sy * sin,
    y: pose.y + sx * sin + sy * cos,
  };
}

/**
 * Inverse transform: main SVG canvas viewBox (x, y) -> bouquet-local (x, y).
 */
export function svgToBouquetLocalCoords(
  svgX: number,
  svgY: number,
  pose: BouquetPose = DEFAULT_BOUQUET_POSE
): { x: number; y: number } {
  const scale = pose.scale || 1;
  const dx = (svgX - pose.x) / scale;
  const dy = (svgY - pose.y) / scale;
  const rad = ((-pose.rotation || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return {
    x: BOUQUET_POSE_PIVOT_X + dx * cos - dy * sin,
    y: BOUQUET_POSE_PIVOT_Y + dx * sin + dy * cos,
  };
}

/**
 * Clamps a bouquet-local drag coordinate against the FULL main SVG canvas frame
 * (`viewBox="-24 0 648 680"`) rather than a smaller wrapper-local box, so flowers
 * and accents can always be placed anywhere on the visible canvas regardless of
 * how the bouquet wrapper is scaled, shifted, or rotated.
 */
export function clampBouquetLocalPointToStage(
  localX: number,
  localY: number,
  pose: BouquetPose = DEFAULT_BOUQUET_POSE
): { x: number; y: number } {
  const svgPt = bouquetLocalToSvgCoords(localX, localY, pose);
  const clampedSvgX = Math.max(STAGE_DRAG_MIN_X, Math.min(STAGE_DRAG_MAX_X, svgPt.x));
  const clampedSvgY = Math.max(STAGE_DRAG_MIN_Y, Math.min(STAGE_DRAG_MAX_Y, svgPt.y));
  const backLocal = svgToBouquetLocalCoords(clampedSvgX, clampedSvgY, pose);
  return {
    x: Math.max(ITEM_LOCAL_COORD_MIN, Math.min(ITEM_LOCAL_COORD_MAX, Math.round(backLocal.x))),
    y: Math.max(ITEM_LOCAL_COORD_MIN, Math.min(ITEM_LOCAL_COORD_MAX, Math.round(backLocal.y))),
  };
}

/**
 * Forward transform from FlowerRenderer local coords -> bouquet-local coords.
 * Mirrors `<g transform="translate(itemX, itemY) rotate(itemRotation) scale(sx, sy)">`.
 */
export function itemLocalToBouquetCoords(
  localX: number,
  localY: number,
  params: {
    itemX: number;
    itemY: number;
    itemScale: number;
    itemRotation: number;
    flipX?: boolean;
  }
): { x: number; y: number } {
  const safeScale = Math.max(0.05, Math.abs(params.itemScale || 1));
  const sx = params.flipX ? -safeScale : safeScale;
  const sy = safeScale;
  const rad = ((params.itemRotation || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const x1 = localX * sx;
  const y1 = localY * sy;
  return {
    x: params.itemX + x1 * cos - y1 * sin,
    y: params.itemY + x1 * sin + y1 * cos,
  };
}

/**
 * Inverse transform from bouquet-local coords -> FlowerRenderer local coords.
 */
export function bouquetToItemLocalCoords(
  bouquetX: number,
  bouquetY: number,
  params: {
    itemX: number;
    itemY: number;
    itemScale: number;
    itemRotation: number;
    flipX?: boolean;
  }
): { x: number; y: number } {
  const safeScale = Math.max(0.05, Math.abs(params.itemScale || 1));
  const sx = params.flipX ? -safeScale : safeScale;
  const sy = safeScale;
  const dx = bouquetX - params.itemX;
  const dy = bouquetY - params.itemY;
  const rad = (-(params.itemRotation || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const rx = dx * cos - dy * sin;
  const ry = dx * sin + dy * cos;
  return {
    x: rx / sx,
    y: ry / sy,
  };
}

/**
 * Exact inverse SVG `transform` attribute string mapping bouquet-local coordinates
 * into a `<FlowerRenderer>`'s local coordinate system for `<clipPath clipPathUnits="userSpaceOnUse">`.
 */
export function computeInverseItemTransform(params: {
  itemX: number;
  itemY: number;
  itemScale: number;
  itemRotation: number;
  flipX?: boolean;
}): string {
  const safeScale = Math.max(0.05, Math.abs(params.itemScale || 1));
  const sx = params.flipX ? -safeScale : safeScale;
  const sy = safeScale;
  const invSx = Number((1 / sx).toFixed(6));
  const invSy = Number((1 / sy).toFixed(6));
  const negRot = -(params.itemRotation || 0);
  const negX = -(params.itemX || 0);
  const negY = -(params.itemY || 0);
  return `scale(${invSx}, ${invSy}) rotate(${negRot}) translate(${negX}, ${negY})`;
}

/**
 * Builds the bouquet-local SVG `<path d="...">` for stem-only clipping (`BotanicalStemGroup`):
 * - Wide open above `rimY` (`x` in `[-2000, 2600]`, `y` in `[-2000, rimY]`) so upper stems
 *   in the floral canopy above the wrapper opening are 100% visible.
 * - Below `rimY`, traces the wrapper's exact tapered outer silhouette (inset by `insetPx`
 *   so anti-aliased green strokes/leaves never bleed past the wrapper edge) down to
 *   `bottomY - insetPx`, and blocks everything below `bottomY - insetPx`.
 */
export function getWrapperStemAllowedRegionPath(
  wrapStyle: typeWrapStyle,
  insetPx = 2
): string {
  const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle] || WRAPPER_CONTAINMENT_PROFILES.kraft;
  const { rimY, bottomY, slices } = profile;
  const inset = Math.max(0, insetPx);
  const maxAllowedY = bottomY - inset;

  const commands: string[] = [
    'M -2000,-2000',
    'L 2600,-2000',
    `L 2600,${rimY}`,
  ];

  // Right wall downward from rimY to maxAllowedY
  for (let i = 0; i < slices.length; i++) {
    const s = slices[i];
    const y = Number(Math.min(s.y, maxAllowedY).toFixed(1));
    const rightX = Number((s.maxX - inset).toFixed(1));
    commands.push(`L ${rightX},${y}`);
  }

  // Left wall upward from maxAllowedY back to rimY
  for (let i = slices.length - 1; i >= 0; i--) {
    const s = slices[i];
    const y = Number(Math.min(s.y, maxAllowedY).toFixed(1));
    const leftX = Number((s.minX + inset).toFixed(1));
    commands.push(`L ${leftX},${y}`);
  }

  commands.push(`L -2000,${rimY}`, 'Z');
  return commands.join(' ');
}

const STEM_ORIGIN_Y = 20;
const STEM_SPAN_PX = 148; // Botanical stems reach local y ~= 165-168 at stemLength = 1
const SIDE_SAFE_MARGIN_PX = 8;
const SIDE_RAW_MARGIN_PX = 2.5;
const BOTTOM_SAFE_MARGIN_PX = 6;

/**
 * Determines whether an `'inside'`-plane bloom belongs to the bouquet wrapper arrangement
 * (so its lower stem should be tucked/clipped inside the wrapper) versus an independent
 * bloom intentionally placed outside on the outer stage canvas.
 */
export function isItemInWrapperFootprint(params: {
  itemX: number;
  itemY: number;
  itemScale?: number;
  itemRotation?: number;
  requestedStemLength?: number;
  wrapStyle: typeWrapStyle;
  wrapperBottomClipY?: number;
}): boolean {
  const {
    itemX,
    itemY,
    itemScale = 1,
    itemRotation = 0,
    requestedStemLength = 1,
    wrapStyle,
    wrapperBottomClipY,
  } = params;

  if (wrapStyle === 'plain' || wrapStyle === 'cloche') {
    return false;
  }

  const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle];
  if (!profile) return false;

  const effectiveBottomY = wrapperBottomClipY ?? profile.bottomY;
  if (itemY >= effectiveBottomY - 4 || itemY < -260) {
    return false;
  }

  // 1. Head sits inside or directly on the side rim of the wrapper below/at rimY
  if (itemY >= profile.rimY) {
    const { minX, maxX } = getWrapperHorizontalBoundsAtY(wrapStyle, itemY);
    if (itemX >= minX - 24 && itemX <= maxX + 24) {
      return true;
    }
  } else if (itemY >= profile.rimY - 26) {
    // Perched right on the upper lip of a vessel/cone so flower petals overlap rimY
    const { minX: rimMinX, maxX: rimMaxX } = profile.slices[0];
    if (itemX >= rimMinX - 20 && itemX <= rimMaxX + 20) {
      return true;
    }
  }

  // 2. Check whether the stem trajectory enters the wrapper silhouette
  const safeScale = Math.max(0.25, Math.abs(itemScale || 1));
  const rad = ((itemRotation || 0) * Math.PI) / 180;
  const sinRot = Math.sin(rad);
  const cosRot = Math.cos(rad);
  const probeMaxS = Math.max(1, Math.min(1.45, requestedStemLength));
  const PROBE_STEPS = 24;

  for (let i = 0; i <= PROBE_STEPS; i++) {
    const s = (probeMaxS * i) / PROBE_STEPS;
    const localY = STEM_ORIGIN_Y + STEM_SPAN_PX * s;
    const wx = itemX - localY * safeScale * sinRot;
    const wy = itemY + localY * safeScale * cosRot;
    if (wy >= profile.rimY && wy <= effectiveBottomY) {
      const { minX, maxX } = getWrapperHorizontalBoundsAtY(wrapStyle, wy);
      if (wx >= minX - 8 && wx <= maxX + 8) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Keeps lower stems of flowers tucked *inside* any of the 21 wrappers/vases/baskets/urns
 * from poking out past tapered left/right diagonal walls OR underneath the bottom edge —
 * without ever clipping flower heads, petals, or any bloom placed outside the wrapper footprint.
 */
export function computeWrapperTuckedStemLength(params: {
  itemX: number;
  itemY: number;
  itemScale: number;
  itemRotation: number;
  requestedStemLength: number;
  wrapStyle: typeWrapStyle;
  wrapperBottomClipY?: number;
}): number {
  const {
    itemX,
    itemY,
    itemScale,
    itemRotation,
    requestedStemLength,
    wrapStyle,
    wrapperBottomClipY,
  } = params;

  if (wrapStyle === 'plain' || wrapStyle === 'cloche') {
    return requestedStemLength;
  }

  if (requestedStemLength <= 0) {
    return 0;
  }

  if (
    !isItemInWrapperFootprint({
      itemX,
      itemY,
      itemScale,
      itemRotation,
      requestedStemLength,
      wrapStyle,
      wrapperBottomClipY,
    })
  ) {
    return requestedStemLength;
  }

  const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle];
  const effectiveBottomY = wrapperBottomClipY ?? profile.bottomY;
  const safeBottomY = effectiveBottomY - BOTTOM_SAFE_MARGIN_PX;

  const safeScale = Math.max(0.25, Math.abs(itemScale || 1));
  const rad = ((itemRotation || 0) * Math.PI) / 180;
  const sinRot = Math.sin(rad);
  const cosRot = Math.cos(rad);

  const evalRay = (s: number) => {
    const localY = STEM_ORIGIN_Y + STEM_SPAN_PX * s;
    const wx = itemX - localY * safeScale * sinRot;
    const wy = itemY + localY * safeScale * cosRot;
    return { wx, wy };
  };

  const isInSafeWall = (wx: number, wy: number) => {
    if (wy < profile.rimY) return true;
    const { minX, maxX } = getWrapperHorizontalBoundsAtY(wrapStyle, wy);
    return wx >= minX + SIDE_SAFE_MARGIN_PX && wx <= maxX - SIDE_SAFE_MARGIN_PX;
  };

  const isInRawWall = (wx: number, wy: number) => {
    if (wy < profile.rimY) return true;
    const { minX, maxX } = getWrapperHorizontalBoundsAtY(wrapStyle, wy);
    return wx >= minX + SIDE_RAW_MARGIN_PX && wx <= maxX - SIDE_RAW_MARGIN_PX;
  };

  const maxS = Math.min(1.45, requestedStemLength);
  const startPt = evalRay(0);
  if (startPt.wy > safeBottomY) {
    return 0;
  }

  const STEPS = 72;
  const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
    const s = (maxS * i) / STEPS;
    const { wx, wy } = evalRay(s);
    return {
      s,
      wx,
      wy,
      belowBottom: wy > safeBottomY,
      aboveRim: wy < profile.rimY,
      inSafe: wy <= safeBottomY && isInSafeWall(wx, wy),
      inRaw: wy <= safeBottomY && isInRawWall(wx, wy),
    };
  });

  const everEntersWrapperWall = samples.some(
    (pt) => !pt.aboveRim && !pt.belowBottom && pt.inRaw
  );
  const allAboveRim = samples.every((pt) => pt.aboveRim && !pt.belowBottom);
  if (allAboveRim) {
    return requestedStemLength;
  }

  const binaryRefine = (loS: number, hiS: number, predicate: (s: number) => boolean): number => {
    let lo = loS;
    let hi = hiS;
    for (let iter = 0; iter < 18; iter++) {
      const mid = (lo + hi) * 0.5;
      if (predicate(mid)) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return lo;
  };

  const willEnterSafeWithoutLeavingRaw = (fromIdx: number): boolean => {
    for (let k = fromIdx + 1; k <= STEPS; k++) {
      const pt = samples[k];
      if (pt.belowBottom || !pt.inRaw) return false;
      if (!pt.aboveRim && pt.inSafe) return true;
    }
    return false;
  };

  let enteredSafeInterior = false;
  let prevValidS = 0;
  let hasAnyValidSample = false;

  for (let i = 0; i <= STEPS; i++) {
    const pt = samples[i];

    if (pt.belowBottom) {
      if (!hasAnyValidSample) return 0;
      const clamped = binaryRefine(prevValidS, pt.s, (s) => {
        const p = evalRay(s);
        return p.wy <= safeBottomY && (enteredSafeInterior ? isInSafeWall(p.wx, p.wy) : isInRawWall(p.wx, p.wy));
      });
      return Math.min(requestedStemLength, Number(clamped.toFixed(3)));
    }

    if (pt.aboveRim) {
      hasAnyValidSample = true;
      prevValidS = pt.s;
      continue;
    }

    // Below or at rimY: check tapered wrapper walls
    if (!everEntersWrapperWall) {
      // Bloom perched on outer lip whose stem crosses rimY outside the wrapper mouth
      if (!hasAnyValidSample) return 0;
      const clamped = binaryRefine(prevValidS, pt.s, (s) => evalRay(s).wy < profile.rimY);
      return Math.min(requestedStemLength, Number(clamped.toFixed(3)));
    }

    if (pt.inSafe) {
      enteredSafeInterior = true;
      hasAnyValidSample = true;
      prevValidS = pt.s;
      continue;
    }

    if (enteredSafeInterior) {
      const clamped = binaryRefine(prevValidS, pt.s, (s) => {
        const p = evalRay(s);
        return p.wy <= safeBottomY && isInSafeWall(p.wx, p.wy);
      });
      return Math.min(requestedStemLength, Number(clamped.toFixed(3)));
    }

    // Not yet in safe interior: allow inward-angled stems passing cleanly through rim margin into safe interior
    if (pt.inRaw && willEnterSafeWithoutLeavingRaw(i)) {
      hasAnyValidSample = true;
      prevValidS = pt.s;
      continue;
    }

    // Stem grazes or exits outer wall without ever reaching safe interior
    if (!hasAnyValidSample) return 0;
    const clamped = binaryRefine(prevValidS, pt.s, (s) => {
      const p = evalRay(s);
      return p.wy < profile.rimY;
    });
    return Math.min(requestedStemLength, Number(clamped.toFixed(3)));
  }

  return requestedStemLength;
}
