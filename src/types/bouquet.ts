// ============================================================================
// MODULE 1: types/bouquet.ts — CORE DATA STRUCTURES & DEFAULTS
// ============================================================================

export type FlowerType =
  | 'rose'
  | 'tulip'
  | 'sunflower'
  | 'daisy'
  | 'lily'
  | 'peony'
  | 'orchid'
  | 'carnation'
  | 'ranunculus'
  | 'anemone'
  | 'dahlia'
  | 'iris'
  | 'camellia'
  | 'lotus'
  | 'callalily'
  | 'poppy'
  | 'sweetpea'
  | 'freesia'
  | 'celestialRose'
  | 'crystalOrchid'
  | 'luminaPeony'
  | 'lavender'
  | 'hydrangea'
  | 'babysBreath'
  | 'eucalyptus'
  | 'fern'
  | 'cherryBlossom'
  | 'waxflower'
  | 'billyButtons'
  | 'oliveBranch'
  | 'monstera'
  | 'pampas'
  | 'queenanneslace'
  | 'astilbe'
  | 'gildedFern'
  | 'starlightGypsophila'
  // 10 New Free Flowers
  | 'cosmos'
  | 'magnolia'
  | 'hibiscus'
  | 'zinnia'
  | 'forgetMeNot'
  | 'lilyOfTheValley'
  | 'marigold'
  | 'morningGlory'
  | 'plumeria'
  | 'delphinium'
  // 5 New Couture (Premium) Flowers
  | 'auroraGardenia'
  | 'velvetBaccara'
  | 'imperialFritillaria'
  | 'julietAustinRose'
  | 'lunariaHonesty'
  // 8 Philippine Heritage Botanicals & Upward Cup/Spire Flowers (5 Free + 3 Couture)
  | 'sampaguita'
  | 'ylangYlang'
  | 'walingWaling'
  | 'medinilla'
  | 'crocus'
  | 'hyacinth'
  | 'gladiolus'
  | 'parrotTulip'
  // 20 'Others' Category Designs (Butterflies, Hearts, Sparkles, Pets, Celestial & Romantic Gifts)
  | 'monarchButterfly'
  | 'crystalButterfly'
  | 'velvetHeartPick'
  | 'doubleHeartCharm'
  | 'starburstSparkle'
  | 'cupidArrowPick'
  | 'lovebirdPerch'
  | 'waxSealCrest'
  | 'fairyLightGarland'
  | 'ribbonBowPick'
  | 'sittingDog'
  | 'lovelyCats'
  | 'moon'
  | 'sun'
  | 'star'
  | 'clouds'
  | 'chocolates'
  | 'ringInABox'
  | 'gildedSunburst'
  | 'sunbeamSuncatcher'
  // 12 'Seasonal' Category Designs (Christmas & Winter Holiday Wonderland)
  | 'poinsettia'
  | 'hollyBerries'
  | 'mistletoeBough'
  | 'amaryllis'
  | 'hellebore'
  | 'frostedPinecone'
  | 'crystalSnowflake'
  | 'candyCanePick'
  | 'glassOrnament'
  | 'gingerbreadHeart'
  | 'sleighBellsPick'
  | 'cinnamonStarAnise';

export type CardTheme =
  | 'sealed'
  | 'cream'
  | 'blush'
  | 'lavender'
  | 'sage'
  | 'sky'
  | 'midnight'
  | 'terracotta';

export interface CardThemePalette {
  id: CardTheme;
  label: string;
  shapeName: string;
  bg: string;
  border: string;
  inner: string;
  seal: string;
  title: string;
  body: string;
  sign: string;
  rule: string;
}

export const CARD_THEME_CATALOG: CardThemePalette[] = [
  {
    id: 'sealed',
    label: 'Sealed Letter',
    shapeName: 'Unopened Wax-Sealed Envelope',
    bg: '#FFFDF7',
    border: '#D6B38E',
    inner: '#B4846C',
    seal: '#E11D48',
    title: '#1C1917',
    body: '#292524',
    sign: '#78716C',
    rule: 'rgba(180, 132, 108, 0.18)'
  },
  {
    id: 'cream',
    label: 'Stitched Tag',
    shapeName: 'Classic Stitched Tag',
    bg: '#FEF3C7',
    border: '#D97706',
    inner: '#B4846C',
    seal: '#B4846C',
    title: '#1C1917',
    body: '#292524',
    sign: '#78716C',
    rule: 'rgba(180, 132, 108, 0.18)'
  },
  {
    id: 'blush',
    label: 'Scallop Lace',
    shapeName: 'Scalloped Lace Card',
    bg: '#FCE7F3',
    border: '#F472B6',
    inner: '#E11D48',
    seal: '#E11D48',
    title: '#831843',
    body: '#9D174D',
    sign: '#BE185D',
    rule: 'rgba(225, 29, 72, 0.14)'
  },
  {
    id: 'lavender',
    label: 'Cathedral Arch',
    shapeName: 'Arched Bell Note',
    bg: '#EDE9FE',
    border: '#A78BFA',
    inner: '#7C3AED',
    seal: '#7C3AED',
    title: '#3B0764',
    body: '#4C1D95',
    sign: '#6D28D9',
    rule: 'rgba(124, 58, 237, 0.14)'
  },
  {
    id: 'sage',
    label: 'Botanical Frame',
    shapeName: 'Chamfered Leaf Plaque',
    bg: '#ECFDF5',
    border: '#6EE7B7',
    inner: '#059669',
    seal: '#047857',
    title: '#064E3B',
    body: '#065F46',
    sign: '#047857',
    rule: 'rgba(5, 150, 105, 0.14)'
  },
  {
    id: 'sky',
    label: 'Folded Scroll',
    shapeName: 'Parchment Scroll Note',
    bg: '#F0F9FF',
    border: '#7DD3FC',
    inner: '#0284C7',
    seal: '#0369A1',
    title: '#0C4A6E',
    body: '#075985',
    sign: '#0369A1',
    rule: 'rgba(2, 132, 199, 0.14)'
  },
  {
    id: 'terracotta',
    label: 'Dovetail Banner',
    shapeName: 'Notched Pennant Tag',
    bg: '#FFF7ED',
    border: '#FDBA74',
    inner: '#C2410C',
    seal: '#EA580C',
    title: '#7C2D12',
    body: '#9A3412',
    sign: '#C2410C',
    rule: 'rgba(194, 65, 12, 0.14)'
  },
  {
    id: 'midnight',
    label: 'Starlit Plaque',
    shapeName: 'Celestial Filigree Card',
    bg: '#1E293B',
    border: '#F59E0B',
    inner: '#FBBF24',
    seal: '#D97706',
    title: '#FEF3C7',
    body: '#F1F5F9',
    sign: '#FCD34D',
    rule: 'rgba(251, 191, 36, 0.18)'
  }
];

export const CARD_COLOR_SWATCHES: string[] = [
  '#FEF3C7',
  '#FCE7F3',
  '#EDE9FE',
  '#ECFDF5',
  '#F0F9FF',
  '#FFF7ED',
  '#FFFFFF',
  '#FFE4E6',
  '#F3E8FF',
  '#FEF9C3',
  '#E0E7FF',
  '#F5F5F4',
  '#1E293B',
  '#292524'
];

function adjustHexBrightness(hex: string, delta: number): string {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return hex;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((num >> 16) & 0xff) + delta);
  const g = clamp(((num >> 8) & 0xff) + delta);
  const b = clamp((num & 0xff) + delta);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function getCardThemePalette(
  theme: CardTheme,
  customBg?: string,
  customAccent?: string
): CardThemePalette {
  const base = CARD_THEME_CATALOG.find((t) => t.id === theme) || CARD_THEME_CATALOG[0];
  let result: CardThemePalette = base;

  if (customBg && /^#[0-9A-Fa-f]{6}$/.test(customBg.trim())) {
    const clean = customBg.trim();
    const r = parseInt(clean.slice(1, 3), 16);
    const g = parseInt(clean.slice(3, 5), 16);
    const b = parseInt(clean.slice(5, 7), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    if (lum < 0.42) {
      result = {
        ...base,
        bg: clean,
        border: adjustHexBrightness(clean, 65),
        inner: '#FBBF24',
        seal: '#D97706',
        title: '#FEF3C7',
        body: '#F8FAFC',
        sign: '#FDE68A',
        rule: 'rgba(251, 191, 36, 0.2)'
      };
    } else {
      result = {
        ...base,
        bg: clean,
        border: adjustHexBrightness(clean, -42),
        inner: adjustHexBrightness(clean, -78),
        seal: adjustHexBrightness(clean, -68),
        title: '#1C1917',
        body: '#292524',
        sign: '#57534E',
        rule: 'rgba(120, 113, 108, 0.16)'
      };
    }
  }

  if (customAccent && /^#[0-9A-Fa-f]{6}$/.test(customAccent.trim())) {
    const cleanAccent = customAccent.trim();
    result = {
      ...result,
      border: cleanAccent,
      inner: cleanAccent,
      seal: cleanAccent
    };
  }

  return result;
}

export type RibbonStyle =
  | 'satin'
  | 'lace'
  | 'corset'
  | 'double'
  | 'waxCord'
  | 'organza'
  | 'velvet'
  | 'chiffon'
  | 'goldchain'
  | 'raffia'
  | 'pearlStrand'
  | 'celestialSilk';

export const RIBBON_STYLE_CATALOG: {
  id: RibbonStyle;
  label: string;
  subtitle: string;
  defaultHex: string;
}[] = [
  // Free Ribbons First
  { id: 'satin', label: 'Satin Bow', subtitle: 'Classic tailored loops', defaultHex: '#E11D48' },
  { id: 'lace', label: 'Eyelet Lace', subtitle: 'Scalloped bridal lace & pearl', defaultHex: '#F472B6' },
  { id: 'corset', label: 'Corset Tie', subtitle: 'Criss-cross ribbon waist', defaultHex: '#BE185D' },
  { id: 'double', label: 'Rosette Bow', subtitle: 'Multi-loop Parisian bow', defaultHex: '#EC4899' },
  // Couture Ribbons After
  { id: 'waxCord', label: 'Twine & Seal', subtitle: 'Artisan cord & wax emblem', defaultHex: '#B4846C' },
  { id: 'pearlStrand', label: 'Akoya Pearl', subtitle: 'Lustrous pearl strands & starburst', defaultHex: '#F59E0B' },
  { id: 'celestialSilk', label: 'Star Silk', subtitle: '24k gold filigree & crystal drops', defaultHex: '#EC4899' },
  { id: 'organza', label: 'Chiffon Veil', subtitle: 'Billowy translucent veil', defaultHex: '#F9A8D4' },
  { id: 'velvet', label: 'Velvet Sash', subtitle: 'Draped sash & pearl clasp', defaultHex: '#9F1239' },
  { id: 'chiffon', label: 'Silk Fringe', subtitle: 'Frayed raw-edge silk drape', defaultHex: '#D48C70' },
  { id: 'goldchain', label: 'Gold Chain', subtitle: 'Golden links & heart charm', defaultHex: '#D97706' },
  { id: 'raffia', label: 'Raffia Tie', subtitle: 'Woven palm knot & dried sprig', defaultHex: '#C69C6D' }
];

export type typeWrapStyle =
  | 'kraft'
  | 'tissue'
  | 'chalice'
  | 'basket'
  | 'vintage'
  | 'lace'
  | 'celestial'
  | 'vase'
  | 'plain'
  | 'hatbox'
  | 'cloche'
  | 'koreanmesh'
  | 'waxPaper'
  | 'crepeFan'
  | 'burlapSack'
  | 'abacaMesh'
  | 'snowNet'
  | 'pearlTulle'
  | 'ginghamLace'
  | 'corsetSilk'
  | 'chinoiserieUrn';
export type WrapStyle = typeWrapStyle;

export const WRAPPER_CATALOG: {
  id: typeWrapStyle;
  label: string;
  defaultHex: string;
  defaultRibbon: string;
}[] = [
  // Free Wrappers First (Tulip Organza default first)
  { id: 'chalice', label: 'Tulip Organza', defaultHex: '#EDE0F5', defaultRibbon: '#C084FC' },
  { id: 'kraft', label: 'Origami Kraft', defaultHex: '#C8B9AE', defaultRibbon: '#F5F5F4' },
  { id: 'tissue', label: 'Petal Wrap', defaultHex: '#FFD1DC', defaultRibbon: '#E11D48' },
  { id: 'basket', label: 'Wicker Basket', defaultHex: '#C69C6D', defaultRibbon: '#D97706' },
  { id: 'vintage', label: 'Newsprint', defaultHex: '#EFE6D5', defaultRibbon: '#B4846C' },
  { id: 'lace', label: 'Eyelet Lace', defaultHex: '#FFF5F7', defaultRibbon: '#F472B6' },
  { id: 'celestial', label: 'Starlit Noir', defaultHex: '#1E293B', defaultRibbon: '#F59E0B' },
  { id: 'plain', label: 'Hand-Tied', defaultHex: '#D6B38E', defaultRibbon: '#E11D48' },
  { id: 'waxPaper', label: 'Deli Wax', defaultHex: '#F3E7D3', defaultRibbon: '#C26D53' },
  { id: 'crepeFan', label: 'Crepe Fan', defaultHex: '#FAD6C8', defaultRibbon: '#D97757' },
  { id: 'burlapSack', label: 'Jute Pocket', defaultHex: '#D6B892', defaultRibbon: '#8C624C' },
  // Couture Wrappers After
  { id: 'vase', label: 'Ceramic Vase', defaultHex: '#E7DCD1', defaultRibbon: '#B4846C' },
  { id: 'hatbox', label: 'Velvet Hatbox', defaultHex: '#9F1239', defaultRibbon: '#F59E0B' },
  { id: 'cloche', label: 'Glass Cloche', defaultHex: '#D6B38E', defaultRibbon: '#E11D48' },
  { id: 'koreanmesh', label: 'Korean Mesh', defaultHex: '#F3E8FF', defaultRibbon: '#EC4899' },
  { id: 'abacaMesh', label: 'Abaca Mesh', defaultHex: '#C97B74', defaultRibbon: '#E6A096' },
  { id: 'snowNet', label: 'Snow Web Net', defaultHex: '#C8BCE8', defaultRibbon: '#DB2777' },
  { id: 'pearlTulle', label: 'Pearl Tulle', defaultHex: '#FCE7F3', defaultRibbon: '#F472B6' },
  { id: 'ginghamLace', label: 'Gingham Broderie', defaultHex: '#E9C5CE', defaultRibbon: '#B94A68' },
  { id: 'corsetSilk', label: 'Corset Silk', defaultHex: '#7F1D3A', defaultRibbon: '#F59E0B' },
  { id: 'chinoiserieUrn', label: 'Willow Porcelain', defaultHex: '#F3F7FC', defaultRibbon: '#2563EB' }
];

export type PhotoFrameStyle =
  | 'raw'
  | 'polaroid'
  | 'stamp'
  | 'cameo'
  | 'film'
  | 'pressed'
  | 'arch';

export interface PhotoFrameMeta {
  id: PhotoFrameStyle;
  label: string;
  shortLabel: string;
  subtitle: string;
  defaultFrameColor: string;
  defaultAccentColor: string;
  defaultCaption: string;
}

export const PHOTO_FRAME_CATALOG: PhotoFrameMeta[] = [
  {
    id: 'polaroid',
    label: 'Instant Polaroid',
    shortLabel: 'Polaroid',
    subtitle: 'Classic instant film & tape',
    defaultFrameColor: '#FFFDF9',
    defaultAccentColor: '#D6B38E',
    defaultCaption: 'Forever moment'
  },
  {
    id: 'stamp',
    label: 'Postage Stamp',
    shortLabel: 'Postage',
    subtitle: 'Perforated airmail keepsake',
    defaultFrameColor: '#FAF3EB',
    defaultAccentColor: '#B4846C',
    defaultCaption: 'PAR AVION'
  },
  {
    id: 'cameo',
    label: 'Lace Cameo',
    shortLabel: 'Cameo',
    subtitle: 'Scalloped oval & ribbon bow',
    defaultFrameColor: '#FCE7F3',
    defaultAccentColor: '#E11D48',
    defaultCaption: 'My dearest'
  },
  {
    id: 'film',
    label: 'Vintage Film',
    shortLabel: '35mm Film',
    subtitle: 'Cinema sprocket strip',
    defaultFrameColor: '#292524',
    defaultAccentColor: '#F59E0B',
    defaultCaption: 'BLOOM 400'
  },
  {
    id: 'pressed',
    label: 'Botanical Glass',
    shortLabel: 'Herbarium',
    subtitle: 'Brass octagon & pressed leaf',
    defaultFrameColor: '#FEF9EE',
    defaultAccentColor: '#D97706',
    defaultCaption: 'Spec. No. 1'
  },
  {
    id: 'arch',
    label: 'Cathedral Arch',
    shortLabel: 'Arch Frame',
    subtitle: 'Gilded gallery arch',
    defaultFrameColor: '#F5F0EB',
    defaultAccentColor: '#8C624C',
    defaultCaption: 'Souvenir'
  }
];

export type CanvasEnvironment =
  | 'studio'
  | 'paper'
  | 'meadow'
  | 'sunlit'
  | 'linen'
  | 'blushSilk'
  | 'botanicalArch'
  | 'nordicSnow'
  | 'champagneSilk'
  | 'terracottaWall'
  | 'starlit'
  | 'aurora'
  | 'velvetSalon'
  | 'opalMist'
  | 'crystalPalace'
  | 'midnightNoel'
  | 'lavenderSilk'
  | 'parisBalcony'
  | 'sakuraBreeze';

export interface CanvasEnvironmentMeta {
  id: CanvasEnvironment;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const ENVIRONMENT_CATALOG: CanvasEnvironmentMeta[] = [
  {
    id: 'studio',
    label: 'Warm Studio',
    shortLabel: 'Studio',
    subtitle: 'Clean editorial arch'
  },
  {
    id: 'paper',
    label: 'Pressed Paper',
    shortLabel: 'Paper',
    subtitle: 'Handmade cotton deckle grain'
  },
  {
    id: 'meadow',
    label: 'Soft Meadow',
    shortLabel: 'Meadow',
    subtitle: 'Minimal grass & wildflower mist'
  },
  {
    id: 'sunlit',
    label: 'Sunlit Window',
    shortLabel: 'Sunlit',
    subtitle: 'Golden-hour window shadow'
  },
  {
    id: 'linen',
    label: 'Woven Linen',
    shortLabel: 'Linen',
    subtitle: 'Fine raw flax canvas weave'
  },
  {
    id: 'blushSilk',
    label: 'Rosewater Silk',
    shortLabel: 'Rose Silk',
    subtitle: 'Draped ballet-pink charmeuse folds'
  },
  {
    id: 'botanicalArch',
    label: 'Glass Conservatory',
    shortLabel: 'Greenhouse',
    subtitle: 'Victorian glasshouse arch & mist'
  },
  {
    id: 'nordicSnow',
    label: 'Winter Snowfall',
    shortLabel: 'Snowfall',
    subtitle: 'Soft frost halo & drifting snow motes'
  },
  {
    id: 'champagneSilk',
    label: 'Champagne Silk',
    shortLabel: 'Champagne',
    subtitle: 'Warm ivory charmeuse folds & satin sheen'
  },
  {
    id: 'terracottaWall',
    label: 'Sunlit Plaster',
    shortLabel: 'Plaster',
    subtitle: 'Mediterranean clay wall & dappled leaf shadow'
  },
  {
    id: 'aurora',
    label: 'Gilded Aurora',
    shortLabel: 'Aurora',
    subtitle: 'Prism light rays & 24k gold dust'
  },
  {
    id: 'velvetSalon',
    label: 'Royal Filigree',
    shortLabel: 'Filigree',
    subtitle: 'Gilded cathedral arch & stardust'
  },
  {
    id: 'opalMist',
    label: 'Opaline Sunbeam',
    shortLabel: 'Opaline',
    subtitle: 'Mother-of-pearl silk & halo'
  },
  {
    id: 'starlit',
    label: 'Evening Glow',
    shortLabel: 'Evening',
    subtitle: 'Soft twilight & stardust motes'
  },
  {
    id: 'crystalPalace',
    label: 'Versailles Crystal',
    shortLabel: 'Versailles',
    subtitle: 'Chandelier prisms & gilded rococo arch'
  },
  {
    id: 'midnightNoel',
    label: 'Midnight Noel',
    shortLabel: 'Noel Pine',
    subtitle: 'Festive pine garland, baubles & snow'
  },
  {
    id: 'lavenderSilk',
    label: 'Lilac Silk & Pearls',
    shortLabel: 'Lilac Silk',
    subtitle: 'Wisteria satin waves & floating pearl bokeh'
  },
  {
    id: 'parisBalcony',
    label: 'Parisian Balcony',
    shortLabel: 'Balcony',
    subtitle: 'Wrought-iron terrace at rosy twilight'
  },
  {
    id: 'sakuraBreeze',
    label: 'Sakura Sunbeam',
    shortLabel: 'Sakura',
    subtitle: 'Misty dawn rays & drifting cherry petals'
  }
];

export interface BouquetPose {
  x: number; // SVG viewBox center X (default 300)
  y: number; // SVG viewBox center Y (default 386)
  scale: number; // 0.45 .. 2.2 (default 0.86)
  rotation: number; // degrees -90 .. 90 (default 0)
}

export const DEFAULT_BOUQUET_POSE: BouquetPose = {
  x: 300,
  y: 386,
  scale: 0.86,
  rotation: 0
};

export type BouquetLayerPlane = 'back' | 'inside' | 'front';

export interface BouquetItem {
  id: string;
  type: FlowerType;
  x: number; // SVG viewBox X (0..600)
  y: number; // SVG viewBox Y (0..680)
  scale: number; // 0.3 .. 2.8
  rotation: number; // degrees -180..180
  flipX: boolean;
  petalColor: string;
  centerColor: string;
  stemLength?: number; // 0.15 .. 1.35 (1.0 default)
  locked?: boolean;
  hidden?: boolean;
  photoStyle?: PhotoFrameStyle;
  photoDataUrl?: string;
  photoCaption?: string;
  clippedToBouquet?: boolean;
  layerPlane?: BouquetLayerPlane;
}

export function getEffectiveItemPlane(item: BouquetItem): BouquetLayerPlane {
  if (item.layerPlane === 'back' || item.layerPlane === 'inside' || item.layerPlane === 'front') {
    return item.layerPlane;
  }
  if (item.photoStyle) {
    return item.clippedToBouquet ? 'inside' : 'front';
  }
  const meta = FLOWER_CATALOG.find((m) => m.type === item.type);
  if (meta?.isOther) {
    return item.clippedToBouquet ? 'inside' : 'front';
  }
  if (item.clippedToBouquet === false) {
    return 'front';
  }
  return 'inside';
}

export function getStageItemDisplayTransform(item: BouquetItem, wrap: typeWrapStyle) {
  if (
    wrap !== 'cloche' ||
    getEffectiveItemPlane(item) === 'front' ||
    (item.photoStyle && !item.clippedToBouquet)
  ) {
    return {
      x: item.x,
      y: item.y,
      scale: item.scale,
      rotation: item.rotation,
    };
  }
  // When placed inside the Glass Cloche (bell jar), softly gather the arrangement
  // into the crystal dome interior so blooms never collide with or pass through the glass walls
  const dx = item.x - 300;
  const dy = item.y - 295;
  return {
    x: Math.round(300 + dx * 0.64),
    y: Math.round(Math.max(198, Math.min(392, 295 + dy * 0.7))),
    scale: Number((item.scale * 0.82).toFixed(3)),
    rotation: Math.round(item.rotation * 0.72),
  };
}

interface Point2D {
  x: number;
  y: number;
}

function pointToSegmentDistSq(p: Point2D, a: Point2D, b: Point2D): number {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const lenSq = vx * vx + vy * vy;
  if (lenSq <= 1e-6) {
    const dx = p.x - a.x;
    const dy = p.y - a.y;
    return dx * dx + dy * dy;
  }
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / lenSq));
  const projX = a.x + t * vx;
  const projY = a.y + t * vy;
  const dx = p.x - projX;
  const dy = p.y - projY;
  return dx * dx + dy * dy;
}

function segmentsMinDistSq(a1: Point2D, a2: Point2D, b1: Point2D, b2: Point2D): number {
  const ccw = (p1: Point2D, p2: Point2D, p3: Point2D) =>
    (p3.y - p1.y) * (p2.x - p1.x) - (p2.y - p1.y) * (p3.x - p1.x);
  const d1 = ccw(a1, a2, b1);
  const d2 = ccw(a1, a2, b2);
  const d3 = ccw(b1, b2, a1);
  const d4 = ccw(b1, b2, a2);
  if (
    ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
    ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))
  ) {
    return 0;
  }
  return Math.min(
    pointToSegmentDistSq(a1, b1, b2),
    pointToSegmentDistSq(a2, b1, b2),
    pointToSegmentDistSq(b1, a1, a2),
    pointToSegmentDistSq(b2, a1, a2)
  );
}

function getItemVisualCollisionShape(item: BouquetItem, wrap: typeWrapStyle) {
  const disp = getStageItemDisplayTransform(item, wrap);
  const meta = FLOWER_CATALOG.find((m) => m.type === item.type);
  const scale = Math.max(0.25, disp.scale || 1);
  const rad = ((disp.rotation || 0) * Math.PI) / 180;
  const sinR = Math.sin(rad);
  const cosR = Math.cos(rad);
  // Head center matches FlowerRenderer local (0, -6) rotated around item pivot
  const headCenter: Point2D = {
    x: disp.x + 6 * scale * sinR,
    y: disp.y - 6 * scale * cosR,
  };
  const headRadius = (item.photoStyle ? 56 : 46) * scale;
  const hasStem =
    !item.photoStyle &&
    !meta?.isOther &&
    !(wrap === 'cloche' && getEffectiveItemPlane(item) !== 'front');
  if (!hasStem) {
    return { headCenter, headRadius, stemStart: null, stemEnd: null, stemRadius: 0 };
  }
  const stemRatio = Math.max(0.15, Math.min(1.35, item.stemLength ?? 1));
  const localStemBottom = Math.min(155, Math.max(18, Math.round(18 + 145 * stemRatio)));
  const stemStart: Point2D = { x: disp.x, y: disp.y };
  const stemEnd: Point2D = {
    x: disp.x - localStemBottom * scale * sinR,
    y: disp.y + localStemBottom * scale * cosR,
  };
  return {
    headCenter,
    headRadius,
    stemStart,
    stemEnd,
    stemRadius: 15 * scale,
  };
}

export function doBouquetItemsVisuallyOverlap(
  itemA: BouquetItem,
  itemB: BouquetItem,
  wrap: typeWrapStyle
): boolean {
  const a = getItemVisualCollisionShape(itemA, wrap);
  const b = getItemVisualCollisionShape(itemB, wrap);

  const headDistSq =
    (a.headCenter.x - b.headCenter.x) ** 2 + (a.headCenter.y - b.headCenter.y) ** 2;
  if (headDistSq <= (a.headRadius + b.headRadius) ** 2) return true;

  if (b.stemStart && b.stemEnd) {
    if (
      pointToSegmentDistSq(a.headCenter, b.stemStart, b.stemEnd) <=
      (a.headRadius + b.stemRadius) ** 2
    ) {
      return true;
    }
  }
  if (a.stemStart && a.stemEnd) {
    if (
      pointToSegmentDistSq(b.headCenter, a.stemStart, a.stemEnd) <=
      (b.headRadius + a.stemRadius) ** 2
    ) {
      return true;
    }
  }
  if (a.stemStart && a.stemEnd && b.stemStart && b.stemEnd) {
    if (
      segmentsMinDistSq(a.stemStart, a.stemEnd, b.stemStart, b.stemEnd) <=
      (a.stemRadius + b.stemRadius) ** 2
    ) {
      return true;
    }
  }
  return false;
}

export interface GreetingCardData {
  to: string;
  from: string;
  message: string;
  visibleOnStage: boolean;
  theme: CardTheme;
  customBg?: string;
  customAccent?: string;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  locked?: boolean;
}

export type VoiceKeepsakeStyle =
  | 'mixtape'
  | 'vinyl'
  | 'plushie'
  | 'musicbox'
  | 'locket'
  | 'shell'
  | 'birdcage'
  | 'bottle'
  | 'harp'
  | 'globe';

export interface VoiceKeepsakeMeta {
  id: VoiceKeepsakeStyle;
  label: string;
  shortLabel: string;
  subtitle: string;
  defaultPrimary: string;
  defaultAccent: string;
  defaultTitle: string;
}

export const VOICE_KEEPSAKE_CATALOG: VoiceKeepsakeMeta[] = [
  {
    id: 'mixtape',
    label: 'Love Mixtape',
    shortLabel: 'Mixtape',
    subtitle: 'Gilded rose-quartz cassette',
    defaultPrimary: '#F472B6',
    defaultAccent: '#FFF1F2',
    defaultTitle: 'Side A ♥'
  },
  {
    id: 'vinyl',
    label: 'Vintage Vinyl',
    shortLabel: 'Vinyl',
    subtitle: 'Antique brass horn gramophone',
    defaultPrimary: '#8B5A2B',
    defaultAccent: '#D4AF37',
    defaultTitle: 'Our Song'
  },
  {
    id: 'plushie',
    label: 'Voice Plushie',
    shortLabel: 'Plushie',
    subtitle: 'Heirloom teddy holding heart',
    defaultPrimary: '#D6A87C',
    defaultAccent: '#F43F5E',
    defaultTitle: 'Press Me ♥'
  },
  {
    id: 'musicbox',
    label: 'Music Box',
    shortLabel: 'Music Box',
    subtitle: 'Rococo ballerina keepsake',
    defaultPrimary: '#93C5FD',
    defaultAccent: '#FDE68A',
    defaultTitle: 'Lullaby'
  },
  {
    id: 'locket',
    label: 'Heart Locket',
    shortLabel: 'Locket',
    subtitle: '24k guilloché enamel pendant',
    defaultPrimary: '#F59E0B',
    defaultAccent: '#FFE4E6',
    defaultTitle: 'Always'
  },
  {
    id: 'shell',
    label: 'Pearl Conch Shell',
    shortLabel: 'Pearl Shell',
    subtitle: 'Opaline Venus shell & glowing pearl',
    defaultPrimary: '#F9A8D4',
    defaultAccent: '#FFFDF9',
    defaultTitle: 'Ocean Whisper'
  },
  {
    id: 'birdcage',
    label: 'Gilded Songbird',
    shortLabel: 'Songbird',
    subtitle: 'Filigree gold cage & nightingale',
    defaultPrimary: '#F59E0B',
    defaultAccent: '#FDA4AF',
    defaultTitle: 'Sweet Melody'
  },
  {
    id: 'bottle',
    label: 'Message in a Bottle',
    shortLabel: 'Sea Bottle',
    subtitle: 'Wax-sealed crystal bottle & scroll',
    defaultPrimary: '#7DD3FC',
    defaultAccent: '#E11D48',
    defaultTitle: 'Drifting Note'
  },
  {
    id: 'harp',
    label: 'Celestial Lyre Harp',
    shortLabel: 'Golden Harp',
    subtitle: 'Winged 24k lyre & golden strings',
    defaultPrimary: '#FBBF24',
    defaultAccent: '#FFFBEB',
    defaultTitle: 'Heavenly Chord'
  },
  {
    id: 'globe',
    label: 'Enchanted Rose Globe',
    shortLabel: 'Rose Globe',
    subtitle: 'Crystal snow globe & stardust',
    defaultPrimary: '#FB7185',
    defaultAccent: '#FDE68A',
    defaultTitle: 'Our Little World'
  }
];

export interface VoiceKeepsakeData {
  visibleOnStage: boolean;
  style: VoiceKeepsakeStyle;
  title: string;
  primaryColor: string;
  accentColor: string;
  audioDataUrl?: string | null;
  durationSec: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
}

export const DEFAULT_VOICE_KEEPSAKE: VoiceKeepsakeData = {
  visibleOnStage: false,
  style: 'mixtape',
  title: 'Side A ♥',
  primaryColor: '#F472B6',
  accentColor: '#FFF1F2',
  audioDataUrl: undefined,
  durationSec: 0,
  duration: 0,
  x: 185,
  y: 525,
  scale: 1.0,
  rotation: 0
};

export type BouquetLockMode = 'none' | 'countdown' | 'passcode';
export type BouquetPasscodeType = 'pin' | 'word';

export interface BouquetLockConfig {
  mode: BouquetLockMode;
  unlockAtIso?: string;
  questionPrompt?: string;
  passcodeAnswer?: string;
  passcodeType?: BouquetPasscodeType;
}

export const DEFAULT_BOUQUET_LOCK: BouquetLockConfig = {
  mode: 'none',
  unlockAtIso: '',
  questionPrompt: 'The special date we first met',
  passcodeAnswer: ''
};

export interface RecipientReactionOption {
  id: string;
  label: string;
  symbol: string;
}

export const RECIPIENT_REACTIONS: RecipientReactionOption[] = [
  { id: 'loved', label: 'Loved every petal', symbol: '♥' },
  { id: 'touched', label: 'Touched my heart', symbol: '✦' },
  { id: 'made_my_day', label: 'Made my whole day', symbol: '☀' },
  { id: 'sweet', label: 'So deeply sweet', symbol: '✿' }
];

export interface SavedVaultBouquet {
  code: string;
  to: string;
  from: string;
  createdAt: string;
  shareUrl: string;
  lockMode?: BouquetLockMode;
  hasVoice?: boolean;
  recipientName?: string;
  senderName?: string;
  flowerCount?: number;
  isPremium?: boolean;
  retentionDays?: number;
  isDraft?: boolean;
  draftPayload?: string;
  pinToShowcase?: boolean;
}

export interface BouquetSnapshot {
  items: BouquetItem[];
  wrapStyle: typeWrapStyle;
  wrapColor: string;
  ribbonColor: string;
  ribbonStyle?: RibbonStyle;
  card: GreetingCardData;
  voice?: VoiceKeepsakeData;
  lock?: BouquetLockConfig;
  environment?: CanvasEnvironment;
  bouquetPose?: BouquetPose;
}

export interface FlowerCatalogMeta {
  type: FlowerType;
  name: string;
  shortName: string;
  subtitle: string;
  defaultPetalColor: string;
  defaultCenterColor: string;
  defaultScale: number;
  isFoliage?: boolean;
  isFiller?: boolean;
  isOther?: boolean;
  isSeasonal?: boolean;
}

export const FLOWER_CATALOG: FlowerCatalogMeta[] = [
  // ==========================================================================
  // 1. FOCAL FLOWERS — FREE FIRST (24), COUTURE AFTER (17)
  // ==========================================================================
  {
    type: 'rose',
    name: 'Garden Rose',
    shortName: 'Rose',
    subtitle: 'Velvet classic bloom',
    defaultPetalColor: '#f43f5e',
    defaultCenterColor: '#be123c',
    defaultScale: 1.05
  },
  {
    type: 'peony',
    name: 'Blush Peony',
    shortName: 'Peony',
    subtitle: 'Lush ruffled layers',
    defaultPetalColor: '#fbcfe8',
    defaultCenterColor: '#f472b6',
    defaultScale: 1.15
  },
  {
    type: 'tulip',
    name: 'Dutch Tulip',
    shortName: 'Tulip',
    subtitle: 'Graceful spring cup',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.0
  },
  {
    type: 'lily',
    name: 'Stargazer Lily',
    shortName: 'Lily',
    subtitle: 'Star-shaped elegance',
    defaultPetalColor: '#fdf2f8',
    defaultCenterColor: '#f97316',
    defaultScale: 1.12
  },
  {
    type: 'sunflower',
    name: 'Golden Sunflower',
    shortName: 'Sunflower',
    subtitle: 'Warm sunlit rays',
    defaultPetalColor: '#facc15',
    defaultCenterColor: '#451a03',
    defaultScale: 1.15
  },
  {
    type: 'hydrangea',
    name: 'Cloud Hydrangea',
    shortName: 'Hydrangea',
    subtitle: 'Billowy cluster',
    defaultPetalColor: '#c4b5fd',
    defaultCenterColor: '#ede9fe',
    defaultScale: 1.18
  },
  {
    type: 'daisy',
    name: 'Chamomile Daisy',
    shortName: 'Daisy',
    subtitle: 'Sweet meadow charm',
    defaultPetalColor: '#ffffff',
    defaultCenterColor: '#eab308',
    defaultScale: 0.92
  },
  {
    type: 'orchid',
    name: 'Phalaenopsis Orchid',
    shortName: 'Orchid',
    subtitle: 'Exotic winged cascade',
    defaultPetalColor: '#f0abfc',
    defaultCenterColor: '#a21caf',
    defaultScale: 1.1
  },
  {
    type: 'carnation',
    name: 'Ruffled Carnation',
    shortName: 'Carnation',
    subtitle: 'Frilled clove petals',
    defaultPetalColor: '#fda4af',
    defaultCenterColor: '#e11d48',
    defaultScale: 1.04
  },
  {
    type: 'ranunculus',
    name: 'Persian Ranunculus',
    shortName: 'Ranunculus',
    subtitle: 'Spiral paper-thin layers',
    defaultPetalColor: '#fdba74',
    defaultCenterColor: '#ea580c',
    defaultScale: 1.06
  },
  {
    type: 'anemone',
    name: 'Poppy Anemone',
    shortName: 'Anemone',
    subtitle: 'Dark-eyed velvet bloom',
    defaultPetalColor: '#f8fafc',
    defaultCenterColor: '#1e1b4b',
    defaultScale: 1.06
  },
  {
    type: 'dahlia',
    name: 'Pompon Dahlia',
    shortName: 'Dahlia',
    subtitle: 'Geometric quilled sphere',
    defaultPetalColor: '#e11d48',
    defaultCenterColor: '#881337',
    defaultScale: 1.14
  },
  {
    type: 'cosmos',
    name: 'Garden Cosmos',
    shortName: 'Cosmos',
    subtitle: 'Pleated saucer petals',
    defaultPetalColor: '#f472b6',
    defaultCenterColor: '#facc15',
    defaultScale: 1.04
  },
  {
    type: 'magnolia',
    name: 'Empress Magnolia',
    shortName: 'Magnolia',
    subtitle: 'Sculpted ivory cup & bough',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#db2777',
    defaultScale: 1.12
  },
  {
    type: 'hibiscus',
    name: 'Tropical Hibiscus',
    shortName: 'Hibiscus',
    subtitle: 'Ruffled island trumpet',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.1
  },
  {
    type: 'zinnia',
    name: 'Queen Zinnia',
    shortName: 'Zinnia',
    subtitle: 'Multi-tiered fiesta rosette',
    defaultPetalColor: '#f97316',
    defaultCenterColor: '#facc15',
    defaultScale: 1.08
  },
  {
    type: 'marigold',
    name: 'Velvet Marigold',
    shortName: 'Marigold',
    subtitle: 'Crinkled saffron pompon',
    defaultPetalColor: '#f59e0b',
    defaultCenterColor: '#b45309',
    defaultScale: 1.06
  },
  {
    type: 'morningGlory',
    name: 'Morning Glory',
    shortName: 'Dayglory',
    subtitle: 'Star-rayed azure funnel',
    defaultPetalColor: '#38bdf8',
    defaultCenterColor: '#ffffff',
    defaultScale: 1.05
  },
  {
    type: 'plumeria',
    name: 'Island Plumeria',
    shortName: 'Plumeria',
    subtitle: 'Frangipani pinwheel bloom',
    defaultPetalColor: '#fffbeb',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.04
  },
  {
    type: 'sampaguita',
    name: 'Sampaguita Jasmine',
    shortName: 'Sampaguita',
    subtitle: 'Pure ivory star blossoms & buds',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#fef3c7',
    defaultScale: 1.06
  },
  {
    type: 'ylangYlang',
    name: 'Golden Ilang-Ilang',
    shortName: 'Ilang-Ilang',
    subtitle: 'Perfume-tree ribbon star bloom',
    defaultPetalColor: '#fde047',
    defaultCenterColor: '#a3e635',
    defaultScale: 1.08
  },
  {
    type: 'crocus',
    name: 'Spring Crocus',
    shortName: 'Crocus',
    subtitle: 'Upward chalice & saffron heart',
    defaultPetalColor: '#a855f7',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.0
  },
  {
    type: 'hyacinth',
    name: 'Dutch Hyacinth',
    shortName: 'Hyacinth',
    subtitle: 'Starry upright blossom cylinder',
    defaultPetalColor: '#818cf8',
    defaultCenterColor: '#fef08a',
    defaultScale: 1.08
  },
  {
    type: 'gladiolus',
    name: 'Gladiolus Spire',
    shortName: 'Gladiolus',
    subtitle: 'Ruffled sword-lily trumpet spire',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde68a',
    defaultScale: 1.14
  },
  // --- Couture Focal Flowers ---
  {
    type: 'celestialRose',
    name: 'Gilded Celestial Rose',
    shortName: 'Gold Rose',
    subtitle: '24k gold-rimmed velvet & starlight',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.16
  },
  {
    type: 'crystalOrchid',
    name: 'Crystal Moonbow Orchid',
    shortName: 'Moon Orchid',
    subtitle: 'Iridescent prism petals & diamond dew',
    defaultPetalColor: '#e9d5ff',
    defaultCenterColor: '#facc15',
    defaultScale: 1.15
  },
  {
    type: 'luminaPeony',
    name: 'Lumina Starlight Peony',
    shortName: 'Star Peony',
    subtitle: 'Glowing silk blush & golden halo',
    defaultPetalColor: '#fbcfe8',
    defaultCenterColor: '#fde68a',
    defaultScale: 1.18
  },
  {
    type: 'iris',
    name: 'Bearded Iris',
    shortName: 'Iris',
    subtitle: 'Royal cascading petals',
    defaultPetalColor: '#818cf8',
    defaultCenterColor: '#facc15',
    defaultScale: 1.12
  },
  {
    type: 'camellia',
    name: 'Japonica Camellia',
    shortName: 'Camellia',
    subtitle: 'Porcelain rosette bloom',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.06
  },
  {
    type: 'lotus',
    name: 'Sacred Lotus',
    shortName: 'Lotus',
    subtitle: 'Serene water blossom',
    defaultPetalColor: '#f9a8d4',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.14
  },
  {
    type: 'callalily',
    name: 'Sculptural Calla Lily',
    shortName: 'Calla Lily',
    subtitle: 'Architectural trumpet spathe',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#facc15',
    defaultScale: 1.12
  },
  {
    type: 'poppy',
    name: 'Icelandic Silk Poppy',
    shortName: 'Poppy',
    subtitle: 'Crinkled tissue-silk cup',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.08
  },
  {
    type: 'sweetpea',
    name: 'Fragrant Sweet Pea',
    shortName: 'Sweet Pea',
    subtitle: 'Fluttering butterfly petals',
    defaultPetalColor: '#e879f9',
    defaultCenterColor: '#fdf4ff',
    defaultScale: 1.04
  },
  {
    type: 'freesia',
    name: 'Bell Freesia Spray',
    shortName: 'Freesia',
    subtitle: 'Arching scented trumpets',
    defaultPetalColor: '#fde047',
    defaultCenterColor: '#f97316',
    defaultScale: 1.06
  },
  {
    type: 'auroraGardenia',
    name: 'Opaline Silk Gardenia',
    shortName: 'Gardenia',
    subtitle: 'Spiral ivory rosette & gold dew',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.14
  },
  {
    type: 'velvetBaccara',
    name: 'Noir Baccara Rose',
    shortName: 'Baccara',
    subtitle: 'Burgundy-noir velvet & 24k rim',
    defaultPetalColor: '#881337',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.14
  },
  {
    type: 'imperialFritillaria',
    name: 'Crown Imperial Bell',
    shortName: 'Crown Bell',
    subtitle: 'Royal pendant bells & pearl drops',
    defaultPetalColor: '#fb923c',
    defaultCenterColor: '#fde047',
    defaultScale: 1.15
  },
  {
    type: 'julietAustinRose',
    name: 'Juliet Cabbage Rose',
    shortName: 'Juliet Rose',
    subtitle: 'Quartered peach-blush couture bloom',
    defaultPetalColor: '#fdba74',
    defaultCenterColor: '#fb7185',
    defaultScale: 1.16
  },
  {
    type: 'walingWaling',
    name: 'Waling-Waling Orchid',
    shortName: 'Waling-Waling',
    subtitle: 'Tessellated Mindanao Vanda queen',
    defaultPetalColor: '#ec4899',
    defaultCenterColor: '#9333ea',
    defaultScale: 1.15
  },
  {
    type: 'medinilla',
    name: 'Kapa-Kapa Medinilla',
    shortName: 'Kapa-Kapa',
    subtitle: 'Rosy-coral bracts & pearl florets',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#fde047',
    defaultScale: 1.15
  },
  {
    type: 'parrotTulip',
    name: 'Couture Parrot Tulip',
    shortName: 'Parrot Tulip',
    subtitle: 'Scalloped flame-feathered goblet',
    defaultPetalColor: '#f43f5e',
    defaultCenterColor: '#fbbf24',
    defaultScale: 1.1
  },
  // ==========================================================================
  // 2. FILLERS & FOLIAGE — FREE FIRST (10), COUTURE AFTER (8)
  // ==========================================================================
  {
    type: 'lavender',
    name: 'French Lavender',
    shortName: 'Lavender',
    subtitle: 'Fragrant tall spikes',
    defaultPetalColor: '#a855f7',
    defaultCenterColor: '#6b21a8',
    defaultScale: 1.05,
    isFiller: true
  },
  {
    type: 'babysBreath',
    name: "Baby's Breath",
    shortName: 'Gypsophila',
    subtitle: 'Delicate cloud filler',
    defaultPetalColor: '#ffffff',
    defaultCenterColor: '#fef08a',
    defaultScale: 1.05,
    isFiller: true
  },
  {
    type: 'eucalyptus',
    name: 'Silver Dollar Eucalyptus',
    shortName: 'Eucalyptus',
    subtitle: 'Muted sage foliage',
    defaultPetalColor: '#6ee7b7',
    defaultCenterColor: '#047857',
    defaultScale: 1.1,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'fern',
    name: 'Woodland Fern',
    shortName: 'Fern',
    subtitle: 'Arching botanical frond',
    defaultPetalColor: '#4ade80',
    defaultCenterColor: '#15803d',
    defaultScale: 1.12,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'cherryBlossom',
    name: 'Sakura Blossom Branch',
    shortName: 'Sakura',
    subtitle: 'Spring cherry twig',
    defaultPetalColor: '#fbcfe8',
    defaultCenterColor: '#db2777',
    defaultScale: 1.12,
    isFiller: true
  },
  {
    type: 'waxflower',
    name: 'Sweet Waxflower',
    shortName: 'Waxflower',
    subtitle: 'Starry woody spray',
    defaultPetalColor: '#f5d0fe',
    defaultCenterColor: '#a21caf',
    defaultScale: 1.08,
    isFiller: true
  },
  {
    type: 'billyButtons',
    name: 'Billy Buttons',
    shortName: 'Craspedia',
    subtitle: 'Golden drumstick globes',
    defaultPetalColor: '#facc15',
    defaultCenterColor: '#ca8a04',
    defaultScale: 1.08,
    isFiller: true
  },
  {
    type: 'forgetMeNot',
    name: 'Forget-Me-Not Spray',
    shortName: 'Myosotis',
    subtitle: 'Dainty sky-blue cluster',
    defaultPetalColor: '#60a5fa',
    defaultCenterColor: '#fde047',
    defaultScale: 1.05,
    isFiller: true
  },
  {
    type: 'lilyOfTheValley',
    name: 'Lily of the Valley',
    shortName: 'May Bells',
    subtitle: 'Arching porcelain bell raceme',
    defaultPetalColor: '#ffffff',
    defaultCenterColor: '#86efac',
    defaultScale: 1.08,
    isFiller: true
  },
  {
    type: 'delphinium',
    name: 'Larkspur Delphinium',
    shortName: 'Delphinium',
    subtitle: 'Tall sapphire floral spire',
    defaultPetalColor: '#818cf8',
    defaultCenterColor: '#e0e7ff',
    defaultScale: 1.12,
    isFiller: true
  },
  // --- Couture Fillers & Foliage ---
  {
    type: 'gildedFern',
    name: '24k Gilded Maidenhair',
    shortName: 'Gold Fern',
    subtitle: 'Metallic champagne-gold fronds & sparkles',
    defaultPetalColor: '#fde68a',
    defaultCenterColor: '#d97706',
    defaultScale: 1.14,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'starlightGypsophila',
    name: 'Starlight Pearl Cloud',
    shortName: 'Pearl Cloud',
    subtitle: 'Glimmering Akoya pearls & diamond stars',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#facc15',
    defaultScale: 1.12,
    isFiller: true
  },
  {
    type: 'oliveBranch',
    name: 'Olive Branch',
    shortName: 'Olive',
    subtitle: 'Mediterranean silver bough',
    defaultPetalColor: '#86efac',
    defaultCenterColor: '#3f6212',
    defaultScale: 1.12,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'monstera',
    name: 'Tropical Monstera',
    shortName: 'Monstera',
    subtitle: 'Sculptural split leaf',
    defaultPetalColor: '#22c55e',
    defaultCenterColor: '#14532d',
    defaultScale: 1.14,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'pampas',
    name: 'Velvet Pampas Plume',
    shortName: 'Pampas',
    subtitle: 'Feathery champagne grass',
    defaultPetalColor: '#fde68a',
    defaultCenterColor: '#d97706',
    defaultScale: 1.15,
    isFoliage: true,
    isFiller: true
  },
  {
    type: 'queenanneslace',
    name: "Queen Anne's Lace",
    shortName: 'Laceflower',
    subtitle: 'Starry filigree canopy',
    defaultPetalColor: '#ffffff',
    defaultCenterColor: '#86efac',
    defaultScale: 1.08,
    isFiller: true
  },
  {
    type: 'astilbe',
    name: 'Feathered Astilbe',
    shortName: 'Astilbe',
    subtitle: 'Blush gossamer spire',
    defaultPetalColor: '#fda4af',
    defaultCenterColor: '#e11d48',
    defaultScale: 1.1,
    isFiller: true
  },
  {
    type: 'lunariaHonesty',
    name: 'Silver Dollar Moonwort',
    shortName: 'Moonwort',
    subtitle: 'Mother-of-pearl translucent coins',
    defaultPetalColor: '#f8fafc',
    defaultCenterColor: '#fde68a',
    defaultScale: 1.12,
    isFoliage: true,
    isFiller: true
  },
  // ==========================================================================
  // 3. 'OTHERS' ROMANTIC, WHIMSICAL & CELESTIAL ACCENTS (20 — FREE FIRST, COUTURE SECOND)
  // ==========================================================================
  {
    type: 'monarchButterfly',
    name: 'Swallowtail Butterfly',
    shortName: 'Butterfly',
    subtitle: 'Filigree winged flutter',
    defaultPetalColor: '#f472b6',
    defaultCenterColor: '#fde047',
    defaultScale: 0.96,
    isOther: true
  },
  {
    type: 'velvetHeartPick',
    name: 'Puffed Velvet Heart',
    shortName: 'Heart',
    subtitle: 'Quilted satin heart & bow',
    defaultPetalColor: '#e11d48',
    defaultCenterColor: '#fde68a',
    defaultScale: 0.95,
    isOther: true
  },
  {
    type: 'sun',
    name: 'Radiant Golden Sun',
    shortName: 'Sun',
    subtitle: 'Warm sunburst medallion & rays',
    defaultPetalColor: '#facc15',
    defaultCenterColor: '#ea580c',
    defaultScale: 1.02,
    isOther: true
  },
  {
    type: 'moon',
    name: 'Dreaming Crescent Moon',
    shortName: 'Moon',
    subtitle: 'Gilded crescent moon & starry filigree',
    defaultPetalColor: '#fde047',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.0,
    isOther: true
  },
  {
    type: 'star',
    name: 'Celestial Wishing Star',
    shortName: 'Star',
    subtitle: 'Faceted 5-point star & stardust trail',
    defaultPetalColor: '#fde047',
    defaultCenterColor: '#f59e0b',
    defaultScale: 0.98,
    isOther: true
  },
  {
    type: 'clouds',
    name: 'Dreamy Silver-Lined Clouds',
    shortName: 'Clouds',
    subtitle: 'Soft billowy clouds & pastel lining',
    defaultPetalColor: '#f0f9ff',
    defaultCenterColor: '#93c5fd',
    defaultScale: 1.04,
    isOther: true
  },
  {
    type: 'starburstSparkle',
    name: 'Celestial Sparkles',
    shortName: 'Sparkles',
    subtitle: 'Twinkling 8-point stars & pearls',
    defaultPetalColor: '#fde047',
    defaultCenterColor: '#fffdf9',
    defaultScale: 1.0,
    isOther: true
  },
  {
    type: 'cupidArrowPick',
    name: "Cupid's Gilded Arrow",
    shortName: 'Cupid',
    subtitle: 'Heart-tipped arrow & feathers',
    defaultPetalColor: '#f43f5e',
    defaultCenterColor: '#f59e0b',
    defaultScale: 1.02,
    isOther: true
  },
  {
    type: 'ribbonBowPick',
    name: 'Coquette Organza Bow',
    shortName: 'Silk Bow',
    subtitle: 'Fluttering bow & pearl drop',
    defaultPetalColor: '#f9a8d4',
    defaultCenterColor: '#e11d48',
    defaultScale: 0.96,
    isOther: true
  },
  {
    type: 'gildedSunburst',
    name: 'Solstice Gilded Sunburst',
    shortName: 'Gilded Sun',
    subtitle: '24k gold sunburst halo & pearls',
    defaultPetalColor: '#f59e0b',
    defaultCenterColor: '#fef3c7',
    defaultScale: 1.04,
    isOther: true
  },
  {
    type: 'sunbeamSuncatcher',
    name: 'Crystal Sun Suncatcher',
    shortName: 'Suncatcher',
    subtitle: 'Hanging solar prism & crystal drops',
    defaultPetalColor: '#fbbf24',
    defaultCenterColor: '#bae6fd',
    defaultScale: 1.04,
    isOther: true
  },
  {
    type: 'crystalButterfly',
    name: 'Blue Morpho Butterfly',
    shortName: 'Morpho',
    subtitle: 'Iridescent azure wings & sparkles',
    defaultPetalColor: '#38bdf8',
    defaultCenterColor: '#1e3a8a',
    defaultScale: 0.98,
    isOther: true
  },
  {
    type: 'doubleHeartCharm',
    name: 'Interlocked Twin Hearts',
    shortName: 'Twin Heart',
    subtitle: 'Linked rose & gold filigree hearts',
    defaultPetalColor: '#fb7185',
    defaultCenterColor: '#f59e0b',
    defaultScale: 0.96,
    isOther: true
  },
  {
    type: 'lovebirdPerch',
    name: 'Porcelain Lovebird',
    shortName: 'Lovebird',
    subtitle: 'Dove carrying a sealed love note',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#f472b6',
    defaultScale: 0.98,
    isOther: true
  },
  {
    type: 'waxSealCrest',
    name: 'Wax Seal Medallion',
    shortName: 'Wax Seal',
    subtitle: 'Stamped heart crest & ribbons',
    defaultPetalColor: '#be123c',
    defaultCenterColor: '#fde68a',
    defaultScale: 0.92,
    isOther: true
  },
  {
    type: 'fairyLightGarland',
    name: 'Firefly Fairy Lights',
    shortName: 'Fireflies',
    subtitle: 'Warm glowing micro-bulb strand',
    defaultPetalColor: '#fef08a',
    defaultCenterColor: '#d97706',
    defaultScale: 1.05,
    isOther: true
  },
  {
    type: 'sittingDog',
    name: 'Sitting Puppy Companion',
    shortName: 'Sitting Dog',
    subtitle: 'Loyal sitting pup with satin bow collar',
    defaultPetalColor: '#d97706',
    defaultCenterColor: '#e11d48',
    defaultScale: 1.0,
    isOther: true
  },
  {
    type: 'lovelyCats',
    name: 'Lovely Cuddling Cats',
    shortName: 'Lovely Cats',
    subtitle: 'Twin kittens with intertwined heart tails',
    defaultPetalColor: '#f97316',
    defaultCenterColor: '#fff7ed',
    defaultScale: 1.02,
    isOther: true
  },
  {
    type: 'chocolates',
    name: 'Heart Box of Chocolates',
    shortName: 'Chocolates',
    subtitle: 'Artisan bonbons & truffles in velvet box',
    defaultPetalColor: '#e11d48',
    defaultCenterColor: '#78350f',
    defaultScale: 1.02,
    isOther: true
  },
  {
    type: 'ringInABox',
    name: 'Diamond Ring in Velvet Box',
    shortName: 'Ring in a Box',
    subtitle: 'Sparkling solitaire ring in hinged box',
    defaultPetalColor: '#be123c',
    defaultCenterColor: '#fbbf24',
    defaultScale: 1.02,
    isOther: true
  },
  // ==========================================================================
  // 4. 'SEASONAL' DESIGNS — FREE FIRST (5), COUTURE AFTER (7)
  // Free: Snow Rose, Snowflake, Candy Cane, Jingle Bells, Gingerbread
  // ==========================================================================
  {
    type: 'hellebore',
    name: 'Christmas Snow Rose',
    shortName: 'Snow Rose',
    subtitle: 'Frosted winter hellebore & gold',
    defaultPetalColor: '#fff1f2',
    defaultCenterColor: '#fde047',
    defaultScale: 1.06,
    isSeasonal: true
  },
  {
    type: 'crystalSnowflake',
    name: 'Crystal Filigree Snowflake',
    shortName: 'Snowflake',
    subtitle: '6-point ice crystal & frost glints',
    defaultPetalColor: '#e0f2fe',
    defaultCenterColor: '#38bdf8',
    defaultScale: 0.98,
    isSeasonal: true
  },
  {
    type: 'candyCanePick',
    name: 'Peppermint Candy Cane',
    shortName: 'Candy Cane',
    subtitle: 'Striped cane & festive satin bow',
    defaultPetalColor: '#ef4444',
    defaultCenterColor: '#ffffff',
    defaultScale: 0.98,
    isSeasonal: true
  },
  {
    type: 'sleighBellsPick',
    name: 'Gilded Jingle Bells',
    shortName: 'Jingle Bells',
    subtitle: 'Twin brass bells & velvet bow',
    defaultPetalColor: '#f59e0b',
    defaultCenterColor: '#dc2626',
    defaultScale: 0.98,
    isSeasonal: true
  },
  {
    type: 'gingerbreadHeart',
    name: 'Iced Gingerbread Heart',
    shortName: 'Gingerbread',
    subtitle: 'Royal-icing piped cookie charm',
    defaultPetalColor: '#b45309',
    defaultCenterColor: '#fffdf9',
    defaultScale: 0.96,
    isSeasonal: true
  },
  // --- Couture Seasonal Designs ---
  {
    type: 'poinsettia',
    name: 'Velvet Poinsettia Star',
    shortName: 'Poinsettia',
    subtitle: 'Crimson Yuletide star bracts',
    defaultPetalColor: '#dc2626',
    defaultCenterColor: '#facc15',
    defaultScale: 1.14,
    isSeasonal: true
  },
  {
    type: 'hollyBerries',
    name: 'Holly & Winter Berries',
    shortName: 'Holly',
    subtitle: 'Glossy holly leaves & red berries',
    defaultPetalColor: '#ef4444',
    defaultCenterColor: '#15803d',
    defaultScale: 1.05,
    isSeasonal: true
  },
  {
    type: 'mistletoeBough',
    name: 'Kissing Mistletoe Bough',
    shortName: 'Mistletoe',
    subtitle: 'Snow-pearl berries & ribbon tie',
    defaultPetalColor: '#fffdf9',
    defaultCenterColor: '#4ade80',
    defaultScale: 1.06,
    isSeasonal: true
  },
  {
    type: 'amaryllis',
    name: 'Noel Striped Amaryllis',
    shortName: 'Amaryllis',
    subtitle: 'Candy-striped holiday trumpet',
    defaultPetalColor: '#e11d48',
    defaultCenterColor: '#ffffff',
    defaultScale: 1.14,
    isSeasonal: true
  },
  {
    type: 'frostedPinecone',
    name: 'Snow-Dusted Pinecone',
    shortName: 'Pinecone',
    subtitle: 'Noble fir needles & frosted cone',
    defaultPetalColor: '#92400e',
    defaultCenterColor: '#166534',
    defaultScale: 1.04,
    isSeasonal: true
  },
  {
    type: 'glassOrnament',
    name: 'Heirloom Glass Bauble',
    shortName: 'Bauble',
    subtitle: 'Gilded starburst ornament & cap',
    defaultPetalColor: '#e11d48',
    defaultCenterColor: '#fde047',
    defaultScale: 0.96,
    isSeasonal: true
  },
  {
    type: 'cinnamonStarAnise',
    name: 'Spiced Orange & Anise',
    shortName: 'Spice Pick',
    subtitle: 'Dried blood-orange & cinnamon',
    defaultPetalColor: '#ea580c',
    defaultCenterColor: '#78350f',
    defaultScale: 1.0,
    isSeasonal: true
  }
];

export const ROMANTIC_SWATCHES = [
  '#f43f5e', // Crimson Rose
  '#fb7185', // Coral Pink
  '#fbcfe8', // Soft Blush
  '#fdf2f8', // Pearl White
  '#ffffff', // Pure White
  '#fde047', // Buttercup Yellow
  '#facc15', // Sunflower Gold
  '#fb923c', // Peach Sorbet
  '#c084fc', // Orchid Purple
  '#c4b5fd', // Pastel Lavender
  '#93c5fd', // Hydrangea Blue
  '#6ee7b7', // Eucalyptus Sage
  '#4ade80', // Fern Leaf
  '#451a03'  // Espresso Seed Center
];

export const RIBBON_SWATCHES = [
  { name: 'Crimson Satin', hex: '#e11d48' },
  { name: 'Dusty Rose', hex: '#f472b6' },
  { name: 'Champagne Gold', hex: '#d97706' },
  { name: 'Lavender Silk', hex: '#9333ea' },
  { name: 'Sage Velvet', hex: '#059669' },
  { name: 'Midnight Navy', hex: '#1e3a8a' },
  { name: 'Ivory Lace', hex: '#f8fafc' },
  { name: 'Terracotta Rust', hex: '#c2410c' },
  { name: 'Sky Organza', hex: '#38bdf8' },
  { name: 'Espresso Ribbon', hex: '#451a03' },
  { name: 'Matcha Chiffon', hex: '#84cc16' },
  { name: 'Noir Velvet', hex: '#18181b' }
];

// ============================================================================

export interface StarterTemplate {
  id: string;
  name: string;
  subtitle: string;
  badgeColor: string;
  snapshot: BouquetSnapshot;
}

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'birthday',
    name: 'Birthday',
    subtitle: 'Sunflowers, tulips & confetti blooms',
    badgeColor: '#f59e0b',
    snapshot: {
      wrapStyle: 'tissue',
      wrapColor: '#fef3c7',
      ribbonColor: '#f59e0b',
      card: {
        to: 'Birthday Star',
        message: 'Wishing you sunshine, vibrant laughter, and blooms all year long!',
        from: 'With Love',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'bday-1', type: 'sunflower', x: 300, y: 280, scale: 1.35, rotation: 0, flipX: false, petalColor: '#fbbf24', centerColor: '#78350f' },
        { id: 'bday-2', type: 'tulip', x: 235, y: 310, scale: 1.15, rotation: -22, flipX: false, petalColor: '#fb7185', centerColor: '#f43f5e' },
        { id: 'bday-3', type: 'tulip', x: 365, y: 310, scale: 1.15, rotation: 22, flipX: true, petalColor: '#f472b6', centerColor: '#e11d48' },
        { id: 'bday-4', type: 'daisy', x: 200, y: 245, scale: 1.05, rotation: -35, flipX: false, petalColor: '#ffffff', centerColor: '#fbbf24' },
        { id: 'bday-5', type: 'daisy', x: 400, y: 245, scale: 1.05, rotation: 35, flipX: true, petalColor: '#ffffff', centerColor: '#fbbf24' },
        { id: 'bday-6', type: 'eucalyptus', x: 175, y: 330, scale: 1.1, rotation: -42, flipX: false, petalColor: '#6ee7b7', centerColor: '#059669' },
        { id: 'bday-7', type: 'eucalyptus', x: 425, y: 330, scale: 1.1, rotation: 42, flipX: true, petalColor: '#6ee7b7', centerColor: '#059669' },
        { id: 'bday-8', type: 'babysBreath', x: 300, y: 215, scale: 1.25, rotation: 0, flipX: false, petalColor: '#ffffff', centerColor: '#a7f3d0' }
      ]
    }
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    subtitle: 'Crimson velvet roses & silk bows',
    badgeColor: '#e11d48',
    snapshot: {
      wrapStyle: 'kraft',
      wrapColor: '#d6b38e',
      ribbonColor: '#e11d48',
      card: {
        to: 'My Soulmate',
        message: 'Every moment with you has felt like spring. Happy Anniversary!',
        from: 'Yours Forever',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'ann-1', type: 'rose', x: 300, y: 295, scale: 1.45, rotation: 0, flipX: false, petalColor: '#e11d48', centerColor: '#881337' },
        { id: 'ann-2', type: 'rose', x: 230, y: 290, scale: 1.2, rotation: -20, flipX: false, petalColor: '#be123c', centerColor: '#4c0519' },
        { id: 'ann-3', type: 'rose', x: 370, y: 290, scale: 1.2, rotation: 20, flipX: true, petalColor: '#be123c', centerColor: '#4c0519' },
        { id: 'ann-4', type: 'peony', x: 295, y: 230, scale: 1.3, rotation: 5, flipX: false, petalColor: '#fda4af', centerColor: '#f43f5e' },
        { id: 'ann-5', type: 'eucalyptus', x: 170, y: 260, scale: 1.2, rotation: -38, flipX: false, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'ann-6', type: 'eucalyptus', x: 430, y: 260, scale: 1.2, rotation: 38, flipX: true, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'ann-7', type: 'babysBreath', x: 220, y: 350, scale: 1.1, rotation: -15, flipX: false, petalColor: '#ffffff', centerColor: '#cbd5e1' },
        { id: 'ann-8', type: 'babysBreath', x: 380, y: 350, scale: 1.1, rotation: 15, flipX: true, petalColor: '#ffffff', centerColor: '#cbd5e1' }
      ]
    }
  },
  {
    id: 'getWell',
    name: 'Get Well',
    subtitle: 'Calming lavender & pure hydrangeas',
    badgeColor: '#8b5cf6',
    snapshot: {
      wrapStyle: 'tissue',
      wrapColor: '#ede9fe',
      ribbonColor: '#8b5cf6',
      card: {
        to: 'Dear Friend',
        message: 'Sending warm floral hugs and peaceful prayers for a speedy recovery.',
        from: 'Thinking of You',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'gw-1', type: 'hydrangea', x: 300, y: 265, scale: 1.35, rotation: 0, flipX: false, petalColor: '#a78bfa', centerColor: '#6d28d9' },
        { id: 'gw-2', type: 'lavender', x: 225, y: 275, scale: 1.25, rotation: -25, flipX: false, petalColor: '#c4b5fd', centerColor: '#5b21b6' },
        { id: 'gw-3', type: 'lavender', x: 375, y: 275, scale: 1.25, rotation: 25, flipX: true, petalColor: '#c4b5fd', centerColor: '#5b21b6' },
        { id: 'gw-4', type: 'daisy', x: 240, y: 345, scale: 1.05, rotation: -12, flipX: false, petalColor: '#ffffff', centerColor: '#fbbf24' },
        { id: 'gw-5', type: 'daisy', x: 360, y: 345, scale: 1.05, rotation: 12, flipX: true, petalColor: '#ffffff', centerColor: '#fbbf24' },
        { id: 'gw-6', type: 'fern', x: 175, y: 320, scale: 1.2, rotation: -40, flipX: false, petalColor: '#34d399', centerColor: '#065f46' },
        { id: 'gw-7', type: 'fern', x: 425, y: 320, scale: 1.2, rotation: 40, flipX: true, petalColor: '#34d399', centerColor: '#065f46' }
      ]
    }
  },
  {
    id: 'thankYou',
    name: 'Thank You',
    subtitle: 'Golden lilies & sweet peach peonies',
    badgeColor: '#ec4899',
    snapshot: {
      wrapStyle: 'celestial',
      wrapColor: '#fbcfe8',
      ribbonColor: '#f43f5e',
      card: {
        to: 'Someone Wonderful',
        message: 'Thank you from the bottom of my heart for your kindness and grace.',
        from: 'Gratefully Yours',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'ty-1', type: 'peony', x: 300, y: 260, scale: 1.35, rotation: 0, flipX: false, petalColor: '#f472b6', centerColor: '#fbbf24' },
        { id: 'ty-2', type: 'lily', x: 235, y: 285, scale: 1.2, rotation: -22, flipX: false, petalColor: '#fef08a', centerColor: '#d97706' },
        { id: 'ty-3', type: 'lily', x: 365, y: 285, scale: 1.2, rotation: 22, flipX: true, petalColor: '#fef08a', centerColor: '#d97706' },
        { id: 'ty-4', type: 'tulip', x: 265, y: 345, scale: 1.1, rotation: -10, flipX: false, petalColor: '#fb7185', centerColor: '#e11d48' },
        { id: 'ty-5', type: 'tulip', x: 335, y: 345, scale: 1.1, rotation: 10, flipX: true, petalColor: '#fb7185', centerColor: '#e11d48' },
        { id: 'ty-6', type: 'eucalyptus', x: 180, y: 290, scale: 1.15, rotation: -35, flipX: false, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'ty-7', type: 'eucalyptus', x: 420, y: 290, scale: 1.15, rotation: 35, flipX: true, petalColor: '#6ee7b7', centerColor: '#047857' }
      ]
    }
  },
  {
    id: 'manilaGarden',
    name: 'Manila Morning',
    subtitle: 'Sampaguita, ilang-ilang & spring cups',
    badgeColor: '#eab308',
    snapshot: {
      wrapStyle: 'waxPaper',
      wrapColor: '#f3e7d3',
      ribbonStyle: 'lace',
      ribbonColor: '#d97706',
      environment: 'sunlit',
      card: {
        to: 'Mahal Ko',
        message: 'Pure sampaguita and golden ilang-ilang gathered in warm morning light for you.',
        from: 'Always Yours',
        theme: 'cream',
        visibleOnStage: true
      },
      items: [
        { id: 'mg-1', type: 'eucalyptus', x: 182, y: 295, scale: 1.14, rotation: -36, flipX: false, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'mg-2', type: 'eucalyptus', x: 418, y: 295, scale: 1.14, rotation: 36, flipX: true, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'mg-3', type: 'hyacinth', x: 245, y: 232, scale: 1.08, rotation: -14, flipX: false, petalColor: '#818cf8', centerColor: '#fef08a' },
        { id: 'mg-4', type: 'hyacinth', x: 355, y: 232, scale: 1.08, rotation: 14, flipX: true, petalColor: '#818cf8', centerColor: '#fef08a' },
        { id: 'mg-5', type: 'ylangYlang', x: 300, y: 252, scale: 1.2, rotation: 0, flipX: false, petalColor: '#fde047', centerColor: '#a3e635' },
        { id: 'mg-6', type: 'sampaguita', x: 254, y: 302, scale: 1.16, rotation: -12, flipX: false, petalColor: '#fffdf9', centerColor: '#fef3c7' },
        { id: 'mg-7', type: 'sampaguita', x: 346, y: 302, scale: 1.16, rotation: 12, flipX: true, petalColor: '#fffdf9', centerColor: '#fef3c7' },
        { id: 'mg-8', type: 'tulip', x: 300, y: 334, scale: 1.14, rotation: 0, flipX: false, petalColor: '#fb7185', centerColor: '#fde047' },
        { id: 'mg-9', type: 'crocus', x: 214, y: 342, scale: 1.05, rotation: -24, flipX: false, petalColor: '#a855f7', centerColor: '#f59e0b' },
        { id: 'mg-10', type: 'crocus', x: 386, y: 342, scale: 1.05, rotation: 24, flipX: true, petalColor: '#a855f7', centerColor: '#f59e0b' }
      ]
    }
  },
  {
    id: 'royalArchipelago',
    name: 'Royal Archipelago',
    subtitle: 'Waling-waling, kapa-kapa & abaca mesh',
    badgeColor: '#db2777',
    snapshot: {
      wrapStyle: 'abacaMesh',
      wrapColor: '#c97b74',
      ribbonStyle: 'pearlStrand',
      ribbonColor: '#f59e0b',
      environment: 'champagneSilk',
      card: {
        to: 'Someone Extraordinary',
        message: 'Regal Mindanao orchids, rosy kapa-kapa bracts, and feathered tulips wrapped in woven abaca.',
        from: 'With Deepest Admiration',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'ra-1', type: 'gildedFern', x: 182, y: 288, scale: 1.15, rotation: -36, flipX: false, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ra-2', type: 'gildedFern', x: 418, y: 288, scale: 1.15, rotation: 36, flipX: true, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ra-3', type: 'gladiolus', x: 248, y: 220, scale: 1.16, rotation: -14, flipX: false, petalColor: '#fb7185', centerColor: '#fde68a' },
        { id: 'ra-4', type: 'gladiolus', x: 352, y: 220, scale: 1.16, rotation: 14, flipX: true, petalColor: '#fb7185', centerColor: '#fde68a' },
        { id: 'ra-5', type: 'walingWaling', x: 300, y: 268, scale: 1.28, rotation: 0, flipX: false, petalColor: '#ec4899', centerColor: '#9333ea' },
        { id: 'ra-6', type: 'medinilla', x: 230, y: 312, scale: 1.15, rotation: -18, flipX: false, petalColor: '#fb7185', centerColor: '#fde047' },
        { id: 'ra-7', type: 'medinilla', x: 370, y: 312, scale: 1.15, rotation: 18, flipX: true, petalColor: '#fb7185', centerColor: '#fde047' },
        { id: 'ra-8', type: 'parrotTulip', x: 268, y: 348, scale: 1.14, rotation: -8, flipX: false, petalColor: '#f43f5e', centerColor: '#fbbf24' },
        { id: 'ra-9', type: 'parrotTulip', x: 332, y: 348, scale: 1.14, rotation: 8, flipX: true, petalColor: '#f43f5e', centerColor: '#fbbf24' }
      ]
    }
  },
  {
    id: 'velvetHatbox',
    name: 'Velvet Soirée',
    subtitle: 'Juliet roses, velvet baccara & gilded fern in hatbox',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'hatbox',
      wrapColor: '#4c1d2c',
      ribbonStyle: 'velvet',
      ribbonColor: '#d97706',
      environment: 'velvetSalon',
      card: {
        to: 'My Dearest',
        message: 'Velvet blooms arranged in a keepsake hatbox for an unforgettable evening.',
        from: 'With All My Heart',
        theme: 'midnight',
        visibleOnStage: true
      },
      items: [
        { id: 'vh-1', type: 'gildedFern', x: 192, y: 295, scale: 1.1, rotation: -34, flipX: false, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'vh-2', type: 'gildedFern', x: 408, y: 295, scale: 1.1, rotation: 34, flipX: true, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'vh-3', type: 'starlightGypsophila', x: 245, y: 245, scale: 1.08, rotation: -16, flipX: false, petalColor: '#fef9c3', centerColor: '#f59e0b' },
        { id: 'vh-4', type: 'starlightGypsophila', x: 355, y: 245, scale: 1.08, rotation: 16, flipX: true, petalColor: '#fef9c3', centerColor: '#f59e0b' },
        { id: 'vh-5', type: 'velvetBaccara', x: 242, y: 306, scale: 1.22, rotation: -16, flipX: false, petalColor: '#881337', centerColor: '#4c0519' },
        { id: 'vh-6', type: 'velvetBaccara', x: 358, y: 306, scale: 1.22, rotation: 16, flipX: true, petalColor: '#881337', centerColor: '#4c0519' },
        { id: 'vh-7', type: 'julietAustinRose', x: 300, y: 274, scale: 1.32, rotation: 0, flipX: false, petalColor: '#fda4af', centerColor: '#fb7185' },
        { id: 'vh-8', type: 'julietAustinRose', x: 300, y: 342, scale: 1.18, rotation: 4, flipX: false, petalColor: '#fecdd3', centerColor: '#f43f5e' }
      ]
    }
  },
  {
    id: 'enchantedCloche',
    name: 'Enchanted Cloche',
    subtitle: 'Aurora gardenia & crystal orchids under glass dome',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'cloche',
      wrapColor: '#475569',
      ribbonStyle: 'celestialSilk',
      ribbonColor: '#f59e0b',
      environment: 'aurora',
      card: {
        to: 'For Always',
        message: 'Preserved blooms beneath a glass dome—timeless, quiet, and luminous.',
        from: 'Forever Yours',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'ec-1', type: 'gildedFern', x: 238, y: 356, scale: 0.96, rotation: -26, flipX: false, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ec-2', type: 'gildedFern', x: 362, y: 356, scale: 0.96, rotation: 26, flipX: true, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ec-3', type: 'starlightGypsophila', x: 300, y: 276, scale: 1.02, rotation: 0, flipX: false, petalColor: '#fef9c3', centerColor: '#f59e0b' },
        { id: 'ec-4', type: 'crystalOrchid', x: 256, y: 332, scale: 1.06, rotation: -14, flipX: false, petalColor: '#e9d5ff', centerColor: '#a855f7' },
        { id: 'ec-5', type: 'crystalOrchid', x: 344, y: 332, scale: 1.06, rotation: 14, flipX: true, petalColor: '#e9d5ff', centerColor: '#a855f7' },
        { id: 'ec-6', type: 'auroraGardenia', x: 300, y: 358, scale: 1.24, rotation: 0, flipX: false, petalColor: '#fffdf9', centerColor: '#fde68a' },
        { id: 'ec-7', type: 'celestialRose', x: 300, y: 422, scale: 1.08, rotation: 0, flipX: false, petalColor: '#f43f5e', centerColor: '#fda4af' }
      ]
    }
  },
  {
    id: 'seoulCloud',
    name: 'Seoul Cloud',
    subtitle: 'Lumina peonies, sweet peas & parrot tulips in cloud mesh',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'koreanmesh',
      wrapColor: '#fce7f3',
      ribbonStyle: 'organza',
      ribbonColor: '#f472b6',
      environment: 'opalMist',
      card: {
        to: 'Sweetest Soul',
        message: 'Airy petals and frosted cloud mesh wrapped just like a Seoul flower atelier.',
        from: 'Thinking of You',
        theme: 'blush',
        visibleOnStage: true
      },
      items: [
        { id: 'sc-1', type: 'eucalyptus', x: 185, y: 298, scale: 1.12, rotation: -34, flipX: false, petalColor: '#6ee7b7', centerColor: '#059669' },
        { id: 'sc-2', type: 'eucalyptus', x: 415, y: 298, scale: 1.12, rotation: 34, flipX: true, petalColor: '#6ee7b7', centerColor: '#059669' },
        { id: 'sc-3', type: 'sweetpea', x: 242, y: 240, scale: 1.1, rotation: -18, flipX: false, petalColor: '#fbcfe8', centerColor: '#ec4899' },
        { id: 'sc-4', type: 'sweetpea', x: 358, y: 240, scale: 1.1, rotation: 18, flipX: true, petalColor: '#fbcfe8', centerColor: '#ec4899' },
        { id: 'sc-5', type: 'luminaPeony', x: 300, y: 268, scale: 1.32, rotation: 0, flipX: false, petalColor: '#fbcfe8', centerColor: '#f472b6' },
        { id: 'sc-6', type: 'parrotTulip', x: 242, y: 318, scale: 1.14, rotation: -18, flipX: false, petalColor: '#fb7185', centerColor: '#fde047' },
        { id: 'sc-7', type: 'parrotTulip', x: 358, y: 318, scale: 1.14, rotation: 18, flipX: true, petalColor: '#fb7185', centerColor: '#fde047' },
        { id: 'sc-8', type: 'babysBreath', x: 300, y: 344, scale: 1.06, rotation: 0, flipX: false, petalColor: '#ffffff', centerColor: '#fef08a' }
      ]
    }
  },
  {
    id: 'bridalPearl',
    name: 'Bridal Pearl',
    subtitle: 'Gardenias, calla lilies & sampaguita in pearl tulle',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'pearlTulle',
      wrapColor: '#f8fafc',
      ribbonStyle: 'pearlStrand',
      ribbonColor: '#f8fafc',
      environment: 'champagneSilk',
      card: {
        to: 'My Forever',
        message: 'Ivory gardenias, sampaguita, and Akoya pearls tied for a timeless promise.',
        from: 'Yours Always',
        theme: 'cream',
        visibleOnStage: true
      },
      items: [
        { id: 'bp-1', type: 'oliveBranch', x: 188, y: 294, scale: 1.12, rotation: -34, flipX: false, petalColor: '#a7f3d0', centerColor: '#047857' },
        { id: 'bp-2', type: 'oliveBranch', x: 412, y: 294, scale: 1.12, rotation: 34, flipX: true, petalColor: '#a7f3d0', centerColor: '#047857' },
        { id: 'bp-3', type: 'callalily', x: 244, y: 238, scale: 1.15, rotation: -18, flipX: false, petalColor: '#fffdf9', centerColor: '#f59e0b' },
        { id: 'bp-4', type: 'callalily', x: 356, y: 238, scale: 1.15, rotation: 18, flipX: true, petalColor: '#fffdf9', centerColor: '#f59e0b' },
        { id: 'bp-5', type: 'auroraGardenia', x: 300, y: 274, scale: 1.3, rotation: 0, flipX: false, petalColor: '#fffdf9', centerColor: '#fef3c7' },
        { id: 'bp-6', type: 'sampaguita', x: 248, y: 326, scale: 1.14, rotation: -14, flipX: false, petalColor: '#fffdf9', centerColor: '#fef3c7' },
        { id: 'bp-7', type: 'sampaguita', x: 352, y: 326, scale: 1.14, rotation: 14, flipX: true, petalColor: '#fffdf9', centerColor: '#fef3c7' },
        { id: 'bp-8', type: 'starlightGypsophila', x: 300, y: 346, scale: 1.05, rotation: 0, flipX: false, petalColor: '#ffffff', centerColor: '#fde68a' }
      ]
    }
  },
  {
    id: 'atelierCorset',
    name: 'Atelier Corset',
    subtitle: 'Celestial roses, ranunculus & gilded fern in silk corset',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'corsetSilk',
      wrapColor: '#f5e6d8',
      ribbonStyle: 'corset',
      ribbonColor: '#9f1239',
      environment: 'champagneSilk',
      card: {
        to: 'Mon Amour',
        message: 'Laced in couture silk with crimson roses and golden fern fronds.',
        from: 'With Devotion',
        theme: 'sealed',
        visibleOnStage: true
      },
      items: [
        { id: 'ac-1', type: 'gildedFern', x: 188, y: 288, scale: 1.14, rotation: -36, flipX: false, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ac-2', type: 'gildedFern', x: 412, y: 288, scale: 1.14, rotation: 36, flipX: true, petalColor: '#fde68a', centerColor: '#d97706' },
        { id: 'ac-3', type: 'astilbe', x: 252, y: 230, scale: 1.1, rotation: -14, flipX: false, petalColor: '#fda4af', centerColor: '#be123c' },
        { id: 'ac-4', type: 'astilbe', x: 348, y: 230, scale: 1.1, rotation: 14, flipX: true, petalColor: '#fda4af', centerColor: '#be123c' },
        { id: 'ac-5', type: 'celestialRose', x: 300, y: 274, scale: 1.32, rotation: 0, flipX: false, petalColor: '#be123c', centerColor: '#fda4af' },
        { id: 'ac-6', type: 'ranunculus', x: 242, y: 316, scale: 1.15, rotation: -16, flipX: false, petalColor: '#fb7185', centerColor: '#9f1239' },
        { id: 'ac-7', type: 'ranunculus', x: 358, y: 316, scale: 1.15, rotation: 16, flipX: true, petalColor: '#fb7185', centerColor: '#9f1239' },
        { id: 'ac-8', type: 'velvetBaccara', x: 300, y: 342, scale: 1.16, rotation: 0, flipX: false, petalColor: '#9f1239', centerColor: '#4c0519' }
      ]
    }
  },
  {
    id: 'porcelainUrn',
    name: 'Blue Willow Urn',
    subtitle: 'Hydrangeas, delphiniums & iris in porcelain urn',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'chinoiserieUrn',
      wrapColor: '#eff6ff',
      ribbonStyle: 'satin',
      ribbonColor: '#1e3a8a',
      environment: 'paper',
      card: {
        to: 'Dearly Cherished',
        message: 'Cobalt porcelain filled with blue delphiniums, iris, and ivory peonies.',
        from: 'Warmest Wishes',
        theme: 'sky',
        visibleOnStage: true
      },
      items: [
        { id: 'pu-1', type: 'delphinium', x: 248, y: 215, scale: 1.16, rotation: -14, flipX: false, petalColor: '#60a5fa', centerColor: '#1d4ed8' },
        { id: 'pu-2', type: 'delphinium', x: 352, y: 215, scale: 1.16, rotation: 14, flipX: true, petalColor: '#60a5fa', centerColor: '#1d4ed8' },
        { id: 'pu-3', type: 'eucalyptus', x: 186, y: 295, scale: 1.1, rotation: -36, flipX: false, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'pu-4', type: 'eucalyptus', x: 414, y: 295, scale: 1.1, rotation: 36, flipX: true, petalColor: '#6ee7b7', centerColor: '#047857' },
        { id: 'pu-5', type: 'hydrangea', x: 300, y: 268, scale: 1.32, rotation: 0, flipX: false, petalColor: '#93c5fd', centerColor: '#eff6ff' },
        { id: 'pu-6', type: 'iris', x: 238, y: 314, scale: 1.12, rotation: -18, flipX: false, petalColor: '#3b82f6', centerColor: '#facc15' },
        { id: 'pu-7', type: 'iris', x: 362, y: 314, scale: 1.12, rotation: 18, flipX: true, petalColor: '#3b82f6', centerColor: '#facc15' },
        { id: 'pu-8', type: 'peony', x: 300, y: 342, scale: 1.2, rotation: 0, flipX: false, petalColor: '#fffdf9', centerColor: '#fef08a' }
      ]
    }
  },
  {
    id: 'winterGossamer',
    name: 'Winter Gossamer',
    subtitle: 'Camellias, lunaria & hyacinths in frosted snow net',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'snowNet',
      wrapColor: '#e2e8f0',
      ribbonStyle: 'chiffon',
      ribbonColor: '#94a3b8',
      environment: 'opalMist',
      card: {
        to: 'Winter Star',
        message: 'Silvery lunaria discs, snowy camellias, and frost-kissed hyacinths.',
        from: 'With Warmth',
        theme: 'sky',
        visibleOnStage: true
      },
      items: [
        { id: 'wg-1', type: 'lunariaHonesty', x: 200, y: 274, scale: 1.16, rotation: -30, flipX: false, petalColor: '#f8fafc', centerColor: '#cbd5e1' },
        { id: 'wg-2', type: 'lunariaHonesty', x: 400, y: 274, scale: 1.16, rotation: 30, flipX: true, petalColor: '#f8fafc', centerColor: '#cbd5e1' },
        { id: 'wg-3', type: 'hyacinth', x: 256, y: 232, scale: 1.1, rotation: -12, flipX: false, petalColor: '#93c5fd', centerColor: '#e0f2fe' },
        { id: 'wg-4', type: 'hyacinth', x: 344, y: 232, scale: 1.1, rotation: 12, flipX: true, petalColor: '#93c5fd', centerColor: '#e0f2fe' },
        { id: 'wg-5', type: 'camellia', x: 300, y: 282, scale: 1.26, rotation: 0, flipX: false, petalColor: '#fffdf9', centerColor: '#fde68a' },
        { id: 'wg-6', type: 'queenanneslace', x: 242, y: 332, scale: 1.08, rotation: -16, flipX: false, petalColor: '#f8fafc', centerColor: '#cbd5e1' },
        { id: 'wg-7', type: 'queenanneslace', x: 358, y: 332, scale: 1.08, rotation: 16, flipX: true, petalColor: '#f8fafc', centerColor: '#cbd5e1' },
        { id: 'wg-8', type: 'camellia', x: 300, y: 346, scale: 1.12, rotation: 0, flipX: false, petalColor: '#e0f2fe', centerColor: '#fbbf24' }
      ]
    }
  },
  {
    id: 'provenceGingham',
    name: 'Provence Gingham',
    subtitle: 'Lavender, freesia & daisies in pastel gingham lace',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'ginghamLace',
      wrapColor: '#f9a8d4',
      ribbonStyle: 'chiffon',
      ribbonColor: '#ec4899',
      environment: 'meadow',
      card: {
        to: 'Sunshine',
        message: 'A breezy countryside bouquet wrapped in gingham and soft eyelet lace.',
        from: 'With Love',
        theme: 'blush',
        visibleOnStage: true
      },
      items: [
        { id: 'pg-1', type: 'lavender', x: 222, y: 236, scale: 1.15, rotation: -22, flipX: false, petalColor: '#c084fc', centerColor: '#7e22ce' },
        { id: 'pg-2', type: 'lavender', x: 378, y: 236, scale: 1.15, rotation: 22, flipX: true, petalColor: '#c084fc', centerColor: '#7e22ce' },
        { id: 'pg-3', type: 'freesia', x: 266, y: 242, scale: 1.12, rotation: -10, flipX: false, petalColor: '#fde047', centerColor: '#f59e0b' },
        { id: 'pg-4', type: 'freesia', x: 334, y: 242, scale: 1.12, rotation: 10, flipX: true, petalColor: '#fde047', centerColor: '#f59e0b' },
        { id: 'pg-5', type: 'sweetpea', x: 300, y: 292, scale: 1.24, rotation: 0, flipX: false, petalColor: '#f472b6', centerColor: '#db2777' },
        { id: 'pg-6', type: 'daisy', x: 240, y: 326, scale: 1.06, rotation: -18, flipX: false, petalColor: '#ffffff', centerColor: '#facc15' },
        { id: 'pg-7', type: 'daisy', x: 360, y: 326, scale: 1.06, rotation: 18, flipX: true, petalColor: '#ffffff', centerColor: '#facc15' },
        { id: 'pg-8', type: 'babysBreath', x: 300, y: 348, scale: 1.08, rotation: 0, flipX: false, petalColor: '#ffffff', centerColor: '#fef08a' }
      ]
    }
  },
  {
    id: 'atelierVase',
    name: 'Atelier Ceramic',
    subtitle: 'Gladiolus spires, poppies & olive branches in vase',
    badgeColor: '#B4846C',
    snapshot: {
      wrapStyle: 'vase',
      wrapColor: '#e7e5e4',
      ribbonStyle: 'waxCord',
      ribbonColor: '#b45309',
      environment: 'sunlit',
      card: {
        to: 'A Brighter Day',
        message: 'Sculpted ceramic filled with tall gladiolus spires, poppies, and sunlit olive leaves.',
        from: 'Warmly',
        theme: 'terracotta',
        visibleOnStage: true
      },
      items: [
        { id: 'av-1', type: 'oliveBranch', x: 192, y: 292, scale: 1.14, rotation: -34, flipX: false, petalColor: '#86efac', centerColor: '#15803d' },
        { id: 'av-2', type: 'oliveBranch', x: 408, y: 292, scale: 1.14, rotation: 34, flipX: true, petalColor: '#86efac', centerColor: '#15803d' },
        { id: 'av-3', type: 'gladiolus', x: 256, y: 214, scale: 1.16, rotation: -12, flipX: false, petalColor: '#fb923c', centerColor: '#fde047' },
        { id: 'av-4', type: 'gladiolus', x: 344, y: 214, scale: 1.16, rotation: 12, flipX: true, petalColor: '#fb923c', centerColor: '#fde047' },
        { id: 'av-5', type: 'poppy', x: 300, y: 274, scale: 1.24, rotation: 0, flipX: false, petalColor: '#ef4444', centerColor: '#1c1917' },
        { id: 'av-6', type: 'tulip', x: 242, y: 320, scale: 1.12, rotation: -16, flipX: false, petalColor: '#fbbf24', centerColor: '#d97706' },
        { id: 'av-7', type: 'tulip', x: 358, y: 320, scale: 1.12, rotation: 16, flipX: true, petalColor: '#fbbf24', centerColor: '#d97706' },
        { id: 'av-8', type: 'pampas', x: 300, y: 238, scale: 1.1, rotation: 0, flipX: false, petalColor: '#f5e6d3', centerColor: '#d6b38e' }
      ]
    }
  }
];


export const INITIAL_ITEMS: BouquetItem[] = [
  // Back Foliage Layer
  { id: 'f-1', type: 'fern', x: 215, y: 245, scale: 1.18, rotation: -28, flipX: false, petalColor: '#4ade80', centerColor: '#15803d' },
  { id: 'f-2', type: 'fern', x: 385, y: 245, scale: 1.18, rotation: 28, flipX: true, petalColor: '#4ade80', centerColor: '#15803d' },
  { id: 'f-3', type: 'eucalyptus', x: 185, y: 295, scale: 1.1, rotation: -38, flipX: false, petalColor: '#6ee7b7', centerColor: '#047857' },
  { id: 'f-4', type: 'eucalyptus', x: 415, y: 295, scale: 1.1, rotation: 38, flipX: true, petalColor: '#6ee7b7', centerColor: '#047857' },
  { id: 'f-5', type: 'lavender', x: 265, y: 220, scale: 1.05, rotation: -12, flipX: false, petalColor: '#c084fc', centerColor: '#7e22ce' },
  { id: 'f-6', type: 'lavender', x: 340, y: 220, scale: 1.05, rotation: 14, flipX: true, petalColor: '#c084fc', centerColor: '#7e22ce' },
  // Mid Cloud & Filler
  { id: 'f-7', type: 'babysBreath', x: 225, y: 275, scale: 1.05, rotation: -22, flipX: false, petalColor: '#ffffff', centerColor: '#fef08a' },
  { id: 'f-8', type: 'babysBreath', x: 375, y: 275, scale: 1.05, rotation: 22, flipX: true, petalColor: '#ffffff', centerColor: '#fef08a' },
  { id: 'f-9', type: 'hydrangea', x: 300, y: 255, scale: 1.2, rotation: 0, flipX: false, petalColor: '#ddd6fe', centerColor: '#f5f3ff' },
  // Focal Blooms
  { id: 'f-10', type: 'lily', x: 230, y: 305, scale: 1.08, rotation: -20, flipX: false, petalColor: '#fdf2f8', centerColor: '#f43f5e' },
  { id: 'f-11', type: 'tulip', x: 375, y: 310, scale: 1.05, rotation: 22, flipX: false, petalColor: '#fb7185', centerColor: '#fde047' },
  { id: 'f-12', type: 'peony', x: 262, y: 325, scale: 1.15, rotation: -10, flipX: false, petalColor: '#fbcfe8', centerColor: '#f472b6' },
  { id: 'f-13', type: 'rose', x: 338, y: 325, scale: 1.12, rotation: 12, flipX: false, petalColor: '#f43f5e', centerColor: '#9f1239' },
  { id: 'f-14', type: 'rose', x: 300, y: 350, scale: 1.18, rotation: 0, flipX: false, petalColor: '#e11d48', centerColor: '#881337' },
  { id: 'f-15', type: 'daisy', x: 215, y: 355, scale: 0.92, rotation: -28, flipX: false, petalColor: '#ffffff', centerColor: '#facc15' },
  { id: 'f-16', type: 'daisy', x: 385, y: 355, scale: 0.92, rotation: 28, flipX: true, petalColor: '#ffffff', centerColor: '#facc15' }
];
