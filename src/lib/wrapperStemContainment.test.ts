import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { WRAPPER_CATALOG, typeWrapStyle } from '../types/bouquet';
import {
  WRAPPER_CONTAINMENT_PROFILES,
  getWrapperBottomClipY,
  getWrapperHorizontalBoundsAtY,
  isItemInWrapperFootprint,
  computeWrapperTuckedStemLength,
  getWrapperStemAllowedRegionPath,
  computeInverseItemTransform,
  itemLocalToBouquetCoords,
  bouquetToItemLocalCoords,
} from './stageCanvasBounds';
import { FlowerRenderer } from '../components/flowers/FlowerRenderer';

const ALL_21_WRAPPERS: typeWrapStyle[] = [
  'kraft',
  'tissue',
  'chalice',
  'basket',
  'vintage',
  'lace',
  'celestial',
  'vase',
  'plain',
  'hatbox',
  'cloche',
  'koreanmesh',
  'waxPaper',
  'crepeFan',
  'burlapSack',
  'abacaMesh',
  'snowNet',
  'pearlTulle',
  'ginghamLace',
  'corsetSilk',
  'chinoiserieUrn',
];

function parsePathVertices(pathD: string): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];
  const re = /[ML]\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(pathD)) !== null) {
    pts.push({ x: Number(m[1]), y: Number(m[2]) });
  }
  return pts;
}

function isPointInPolygon(px: number, py: number, poly: Array<{ x: number; y: number }>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

test('all 21 WRAPPER_CATALOG wrappers have audited containment profiles with valid monotonic slices', () => {
  const catalogIds = WRAPPER_CATALOG.map((w) => w.id);
  assert.equal(catalogIds.length, 21);
  assert.equal(new Set(catalogIds).size, 21);

  for (const wrapStyle of ALL_21_WRAPPERS) {
    assert.ok(catalogIds.includes(wrapStyle), `Expected '${wrapStyle}' in WRAPPER_CATALOG`);
    const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle];
    assert.ok(profile, `Missing containment profile for '${wrapStyle}'`);
    assert.equal(profile.slices[0].y, profile.rimY, `${wrapStyle} first slice must start at rimY`);
    assert.equal(
      profile.slices[profile.slices.length - 1].y,
      profile.bottomY,
      `${wrapStyle} last slice must end at bottomY`
    );
    assert.equal(getWrapperBottomClipY(wrapStyle), profile.bottomY);

    for (let i = 0; i < profile.slices.length; i++) {
      const s = profile.slices[i];
      assert.ok(s.maxX - s.minX >= 80, `${wrapStyle} slice ${i} must have realistic interior width`);
      if (i > 0) {
        assert.ok(
          s.y > profile.slices[i - 1].y,
          `${wrapStyle} slice Y must strictly increase (${profile.slices[i - 1].y} -> ${s.y})`
        );
      }
    }
  }
});

test('waxPaper ("MARCHÉ FLORAL") left-edge (x=228, y=395) and right-edge vertical long stems (1.45) never poke outside diagonal cone walls', () => {
  for (const itemX of [228, 372]) {
    const inFootprint = isItemInWrapperFootprint({
      itemX,
      itemY: 395,
      itemScale: 1,
      itemRotation: 0,
      requestedStemLength: 1.45,
      wrapStyle: 'waxPaper',
    });
    assert.equal(inFootprint, true, `x=${itemX}, y=395 must be inside waxPaper footprint`);

    const tucked = computeWrapperTuckedStemLength({
      itemX,
      itemY: 395,
      itemScale: 1,
      itemRotation: 0,
      requestedStemLength: 1.45,
      wrapStyle: 'waxPaper',
    });

    assert.ok(
      tucked > 0.25 && tucked < 0.55,
      `Expected waxPaper edge stem at x=${itemX} to tuck cleanly (~0.44), got ${tucked}`
    );

    // Check rendered RoseSVG stem tip (originY = 18, base end = 155)
    const renderedLocalTipY = 18 + (155 - 18) * tucked;
    const tipWorld = itemLocalToBouquetCoords(0, renderedLocalTipY, {
      itemX,
      itemY: 395,
      itemScale: 1,
      itemRotation: 0,
    });
    const boundsAtTip = getWrapperHorizontalBoundsAtY('waxPaper', tipWorld.y);
    assert.ok(
      tipWorld.x >= boundsAtTip.minX + 5 && tipWorld.x <= boundsAtTip.maxX - 5,
      `Stem tip (${tipWorld.x}, ${tipWorld.y}) must stay safely inside waxPaper walls [${boundsAtTip.minX}, ${boundsAtTip.maxX}]`
    );
    assert.ok(tipWorld.y <= getWrapperBottomClipY('waxPaper') - 6);
  }
});

test('long stems (1.45) across all 19 wrapped/vessel styles stay tucked inside side walls and bottom for center, left, right, and tilted poses', () => {
  const wrappedStyles = ALL_21_WRAPPERS.filter((w) => w !== 'plain' && w !== 'cloche');

  for (const wrapStyle of wrappedStyles) {
    const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle];
    const testY = Math.min(profile.rimY + 42, profile.bottomY - 120);
    const { minX, maxX } = getWrapperHorizontalBoundsAtY(wrapStyle, testY);

    const poses = [
      { label: 'center-low', x: 300, y: profile.bottomY - 110, scale: 1.15, rotation: 0 },
      { label: 'left-edge-vertical', x: Math.round(minX + 18), y: testY, scale: 1.0, rotation: 0 },
      { label: 'right-edge-vertical', x: Math.round(maxX - 18), y: testY, scale: 1.0, rotation: 0 },
      { label: 'tilted-across-right', x: 265, y: testY - 10, scale: 1.1, rotation: -36 },
      { label: 'tilted-across-left', x: 335, y: testY - 10, scale: 1.1, rotation: 36 },
    ];

    for (const pose of poses) {
      const effective = computeWrapperTuckedStemLength({
        itemX: pose.x,
        itemY: pose.y,
        itemScale: pose.scale,
        itemRotation: pose.rotation,
        requestedStemLength: 1.45,
        wrapStyle,
      });

      assert.ok(effective >= 0 && effective <= 1.45, `${wrapStyle} ${pose.label}: valid range`);

      if (effective > 0.02) {
        // Sample along the entire rendered stem from originY=18 to tip (18 + 137 * effective)
        for (const frac of [0.25, 0.5, 0.75, 1.0]) {
          const ly = 18 + (155 - 18) * effective * frac;
          const pt = itemLocalToBouquetCoords(0, ly, {
            itemX: pose.x,
            itemY: pose.y,
            itemScale: pose.scale,
            itemRotation: pose.rotation,
          });
          assert.ok(
            pt.y <= profile.bottomY - 3,
            `${wrapStyle} ${pose.label} (frac=${frac}): y=${pt.y.toFixed(1)} exceeded bottomY=${profile.bottomY}`
          );
          if (pt.y >= profile.rimY) {
            const b = getWrapperHorizontalBoundsAtY(wrapStyle, pt.y);
            assert.ok(
              pt.x >= b.minX + 2 && pt.x <= b.maxX - 2,
              `${wrapStyle} ${pose.label} (frac=${frac}): x=${pt.x.toFixed(1)} poked outside [${b.minX.toFixed(1)}, ${b.maxX.toFixed(1)}] at y=${pt.y.toFixed(1)}`
            );
          }
        }
      }
    }
  }
});

test('inward-angled edge & canopy blooms enter wrappers naturally while floating outer-stage blooms keep full 1.45 stems', () => {
  // Inward-tilted bloom on left edge of waxPaper (-35 deg angles stem down-right into cone)
  const inwardWax = computeWrapperTuckedStemLength({
    itemX: 175,
    itemY: 395,
    itemScale: 1,
    itemRotation: -35,
    requestedStemLength: 1.2,
    wrapStyle: 'waxPaper',
  });
  assert.ok(inwardWax >= 0.85, `Expected inward-angled stem to enter waxPaper freely, got ${inwardWax}`);

  // Canopy bloom tilted into narrow ceramic vase mouth
  const inwardVase = computeWrapperTuckedStemLength({
    itemX: 145,
    itemY: 290,
    itemScale: 1,
    itemRotation: -30,
    requestedStemLength: 1.45,
    wrapStyle: 'vase',
  });
  assert.ok(inwardVase >= 0.8, `Expected tilted canopy stem to enter vase mouth, got ${inwardVase}`);

  // Floating outside-wrapper blooms anywhere on outer canvas keep full stems across all 21 styles
  const floatingPlacements = [
    { x: 40, y: 580, scale: 1.4, rotation: 0 },
    { x: 38, y: 210, scale: 1.0, rotation: 0 },
    { x: 562, y: 240, scale: 1.0, rotation: 0 },
    { x: 548, y: 510, scale: 1.2, rotation: -8 },
    { x: 300, y: 642, scale: 1.0, rotation: 0 },
  ];

  for (const wrapStyle of ALL_21_WRAPPERS) {
    for (const fp of floatingPlacements) {
      assert.equal(
        isItemInWrapperFootprint({
          itemX: fp.x,
          itemY: fp.y,
          itemScale: fp.scale,
          itemRotation: fp.rotation,
          requestedStemLength: 1.45,
          wrapStyle,
        }),
        false,
        `Floating bloom (${fp.x}, ${fp.y}) should not be inside '${wrapStyle}' footprint`
      );
      assert.equal(
        computeWrapperTuckedStemLength({
          itemX: fp.x,
          itemY: fp.y,
          itemScale: fp.scale,
          itemRotation: fp.rotation,
          requestedStemLength: 1.45,
          wrapStyle,
        }),
        1.45,
        `Floating bloom (${fp.x}, ${fp.y}) must keep full 1.45 stem in '${wrapStyle}'`
      );
    }
  }
});

test('getWrapperStemAllowedRegionPath and computeInverseItemTransform clip curved stems/leaves below rimY while keeping upper canopy 100% open and flower petals unclipped', () => {
  for (const wrapStyle of ALL_21_WRAPPERS) {
    if (wrapStyle === 'plain' || wrapStyle === 'cloche') continue;
    const profile = WRAPPER_CONTAINMENT_PROFILES[wrapStyle];
    const poly = parsePathVertices(getWrapperStemAllowedRegionPath(wrapStyle, 2));
    assert.ok(poly.length >= 8, `Expected valid polygon vertices for ${wrapStyle}`);

    // Above rimY: completely wide open across the entire stage
    assert.equal(isPointInPolygon(80, profile.rimY - 25, poly), true);
    assert.equal(isPointInPolygon(300, 120, poly), true);
    assert.equal(isPointInPolygon(520, profile.rimY - 25, poly), true);

    // Inside wrapper mid-height: allowed
    const midY = (profile.rimY + profile.bottomY) * 0.5;
    assert.equal(isPointInPolygon(300, midY, poly), true);

    // Outside left & right tapered walls at mid-height: clipped!
    const midBounds = getWrapperHorizontalBoundsAtY(wrapStyle, midY);
    assert.equal(isPointInPolygon(midBounds.minX - 4, midY, poly), false);
    assert.equal(isPointInPolygon(midBounds.maxX + 4, midY, poly), false);

    // Below wrapper bottomY: clipped!
    assert.equal(isPointInPolygon(300, profile.bottomY + 2, poly), false);
  }

  // Verify forward/inverse item transform exact round-trip (including flipX, scale, rotation)
  const itemPose = {
    itemX: 228,
    itemY: 395,
    itemScale: 1.25,
    itemRotation: -27,
    flipX: true,
  };
  const invStr = computeInverseItemTransform(itemPose);
  assert.ok(invStr.includes('scale(') && invStr.includes('rotate(27)') && invStr.includes('translate(-228, -395)'));

  const localSample = { x: -28, y: 74 }; // Side leaf tip in local FlowerRenderer space
  const worldSample = itemLocalToBouquetCoords(localSample.x, localSample.y, itemPose);
  const backToLocal = bouquetToItemLocalCoords(worldSample.x, worldSample.y, itemPose);
  assert.ok(Math.abs(backToLocal.x - localSample.x) < 1e-6);
  assert.ok(Math.abs(backToLocal.y - localSample.y) < 1e-6);

  // Verify FlowerRenderer applies stemClipPath ONLY to BotanicalStemGroup and NEVER to petals
  const svgMarkup = renderToStaticMarkup(
    React.createElement(FlowerRenderer, {
      type: 'rose',
      petalColor: '#E11D48',
      centerColor: '#FDE047',
      stemLength: 0.85,
      stemClipPath: 'url(#test-stem-clip)',
    })
  );
  assert.ok(
    svgMarkup.includes('data-botanical-stem-clip="true" clip-path="url(#test-stem-clip)"'),
    'stemClipPath must wrap BotanicalStemGroup'
  );
  const clipOccurrences = svgMarkup.split('clip-path=').length - 1;
  assert.equal(clipOccurrences, 1, 'clip-path must appear strictly once (on stem group only, never petals)');
});
