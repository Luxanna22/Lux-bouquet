import {
  BouquetLockMode,
  BouquetSnapshot,
  CanvasEnvironment,
  ENVIRONMENT_CATALOG,
  FLOWER_CATALOG,
  FlowerType,
  PhotoFrameStyle,
  RIBBON_STYLE_CATALOG,
  RibbonStyle,
  typeWrapStyle,
  VoiceKeepsakeStyle,
  WRAPPER_CATALOG,
} from '../types/bouquet';
import {
  buildEffectivePremiumAssetConfig,
  getLiveStudioCatalogOverrides,
} from './studioCatalogConfig';

// ============================================================================
// 1. OWNER-EDITABLE PREMIUM ASSET CONFIGURATION
//    Edit the arrays below anytime to change which flowers, wraps, ribbons,
//    backgrounds, photos, voice keepsakes, card notes, and lock modes are
//    Couture (Premium) vs. Free!
//    Everything remains 100% free to try on the Studio canvas; payment is only
//    prompted when clicking "Share" or "Save PNG" if Couture features are used.
// ============================================================================

export const FREE_CARD_NOTE_MAX_CHARS = 560;
export const PREMIUM_CARD_NOTE_MAX_CHARS = 1500;

export interface PremiumAssetConfig {
  flowers: FlowerType[];
  wraps: typeWrapStyle[];
  ribbons: RibbonStyle[];
  environments?: CanvasEnvironment[];
  photoStyles?: PhotoFrameStyle[];
  voiceStyles: VoiceKeepsakeStyle[];
  lockModes: BouquetLockMode[];
  freeCardNoteMaxChars?: number;
  requirePassForHighResPng: boolean;
}

export const PREMIUM_ASSET_CONFIG: PremiumAssetConfig = {
  // Couture Blooms & Glimmering Luxury Botanicals (17 items)
  flowers: [
    'celestialRose',
    'crystalOrchid',
    'luminaPeony',
    'gildedFern',
    'starlightGypsophila',
    'iris',
    'camellia',
    'lotus',
    'callalily',
    'poppy',
    'sweetpea',
    'freesia',
    'oliveBranch',
    'monstera',
    'pampas',
    'queenanneslace',
    'astilbe',
    'auroraGardenia',
    'velvetBaccara',
    'imperialFritillaria',
    'julietAustinRose',
    'lunariaHonesty',
    'walingWaling',
    'medinilla',
    'parrotTulip',
    'poinsettia',
    'hollyBerries',
    'mistletoeBough',
    'amaryllis',
    'frostedPinecone',
    'glassOrnament',
    'cinnamonStarAnise',
    // Couture 'Others' Charms, Celestial Sun & Gift Keepsakes (11 items)
    'gildedSunburst',
    'sunbeamSuncatcher',
    'crystalButterfly',
    'doubleHeartCharm',
    'lovebirdPerch',
    'waxSealCrest',
    'fairyLightGarland',
    'sittingDog',
    'lovelyCats',
    'chocolates',
    'ringInABox',
  ],
  // Couture Vessels, Mesh & Architectural Wraps (10 items)
  wraps: [
    'vase',
    'hatbox',
    'cloche',
    'koreanmesh',
    'abacaMesh',
    'snowNet',
    'pearlTulle',
    'ginghamLace',
    'corsetSilk',
    'chinoiserieUrn',
  ],
  // Specialty & Luxury Couture Ribbons (8 items)
  ribbons: [
    'pearlStrand',
    'celestialSilk',
    'waxCord',
    'organza',
    'velvet',
    'chiffon',
    'goldchain',
    'raffia',
  ],
  // Couture Atmospheric & Shimmering Backgrounds (9 items)
  environments: [
    'aurora',
    'velvetSalon',
    'opalMist',
    'starlit',
    'crystalPalace',
    'midnightNoel',
    'lavenderSilk',
    'parisBalcony',
    'sakuraBreeze',
  ],
  // All Photo Uploads & Botanical Photocards are Couture Keepsakes
  photoStyles: ['raw', 'polaroid', 'stamp', 'cameo', 'film', 'pressed', 'arch'],
  // All 10 Voice Keepsake styles & Voice Recording are Couture Keepsakes
  voiceStyles: [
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
  ],
  // Time-Capsule Countdown & Secret Question Locks are Couture keepsakes ('none' is Free)
  lockModes: ['countdown', 'passcode'],
  // Notes longer than 560 characters (up to 1500 characters) are Couture Extended Notes
  freeCardNoteMaxChars: FREE_CARD_NOTE_MAX_CHARS,
  // High-res PNG print download is a Couture Studio feature
  requirePassForHighResPng: true,
};

export function getActivePremiumAssetConfig(): PremiumAssetConfig {
  return buildEffectivePremiumAssetConfig(
    PREMIUM_ASSET_CONFIG,
    getLiveStudioCatalogOverrides()
  );
}

export function isFlowerPremium(
  type: FlowerType,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  return config.flowers.includes(type);
}

export function isWrapPremium(
  style: typeWrapStyle,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  return config.wraps.includes(style);
}

export function isRibbonPremium(
  style: RibbonStyle | undefined,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  if (!style) return false;
  return config.ribbons.includes(style);
}

export function isEnvironmentPremium(
  env: CanvasEnvironment | undefined,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  if (!env) return false;
  const list = config.environments || PREMIUM_ASSET_CONFIG.environments || [];
  return list.includes(env);
}

export function isPhotoStylePremium(
  style: PhotoFrameStyle | undefined,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  if (!style) return false;
  const list = config.photoStyles || PREMIUM_ASSET_CONFIG.photoStyles || [];
  return list.includes(style);
}

export function isVoiceStylePremium(
  style: VoiceKeepsakeStyle,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  return config.voiceStyles.includes(style);
}

export function isLockModePremium(
  mode: BouquetLockMode,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): boolean {
  return mode !== 'none' && config.lockModes.includes(mode);
}

export interface PremiumFeatureItem {
  id: string;
  category:
    | 'flower'
    | 'wrap'
    | 'ribbon'
    | 'environment'
    | 'photo'
    | 'voice'
    | 'card'
    | 'lock'
    | 'png';
  label: string;
}

export interface BouquetPremiumInspection {
  isPremiumBouquet: boolean;
  features: PremiumFeatureItem[];
  reasons: string[];
  premiumFlowerTypes: FlowerType[];
  hasCoutureWrap: boolean;
  hasCoutureRibbon: boolean;
  hasCoutureEnvironment: boolean;
  hasPhotoKeepsake: boolean;
  hasVoiceKeepsake: boolean;
  hasLongCardNote: boolean;
  hasSecretOrDateLock: boolean;
}

const FLOWER_LABELS: Record<string, string> = {
  celestialRose: 'Gilded Rose',
  crystalOrchid: 'Crystal Orchid',
  luminaPeony: 'Starlight Peony',
  gildedFern: 'Gilded Fern',
  starlightGypsophila: 'Starlight Spray',
  iris: 'Iris',
  camellia: 'Camellia',
  lotus: 'Lotus',
  callalily: 'Calla Lily',
  poppy: 'Poppy',
  sweetpea: 'Sweet Pea',
  freesia: 'Freesia',
  oliveBranch: 'Olive',
  monstera: 'Monstera',
  pampas: 'Pampas',
  queenanneslace: 'Lace Umbel',
  astilbe: 'Astilbe',
  auroraGardenia: 'Silk Gardenia',
  velvetBaccara: 'Noir Baccara',
  imperialFritillaria: 'Crown Bell',
  julietAustinRose: 'Juliet Rose',
  lunariaHonesty: 'Moonwort',
  sampaguita: 'Sampaguita',
  ylangYlang: 'Ilang-Ilang',
  walingWaling: 'Waling-Waling',
  medinilla: 'Kapa-Kapa',
  crocus: 'Spring Crocus',
  hyacinth: 'Dutch Hyacinth',
  gladiolus: 'Gladiolus Spire',
  parrotTulip: 'Parrot Tulip',
  poinsettia: 'Poinsettia',
  hollyBerries: 'Holly Berry',
  mistletoeBough: 'Mistletoe',
  amaryllis: 'Amaryllis',
  frostedPinecone: 'Pinecone',
  glassOrnament: 'Glass Bauble',
  cinnamonStarAnise: 'Spice & Anise',
  gildedSunburst: 'Gilded Sun',
  sunbeamSuncatcher: 'Sun Suncatcher',
  crystalButterfly: 'Morpho Butterfly',
  doubleHeartCharm: 'Twin Hearts',
  lovebirdPerch: 'Lovebird',
  waxSealCrest: 'Wax Seal',
  fairyLightGarland: 'Firefly Lights',
  sittingDog: 'Sitting Dog',
  lovelyCats: 'Lovely Cats',
  moon: 'Crescent Moon',
  sun: 'Radiant Sun',
  star: 'Wishing Star',
  clouds: 'Dreamy Clouds',
  chocolates: 'Chocolates',
  ringInABox: 'Ring in a Box',
};

const WRAP_LABELS: Record<string, string> = {
  ...Object.fromEntries(WRAPPER_CATALOG.map((w) => [w.id, w.label])),
  vase: 'Ceramic Vase',
  hatbox: 'Velvet Hatbox',
  cloche: 'Glass Cloche',
  koreanmesh: 'Korean Mesh',
};

const RIBBON_LABELS: Record<string, string> = {
  ...Object.fromEntries(RIBBON_STYLE_CATALOG.map((r) => [r.id, r.label])),
  pearlStrand: 'Akoya Pearl',
  celestialSilk: 'Starlight Silk',
  waxCord: 'Twine & Seal',
  organza: 'Sheer Chiffon',
  velvet: 'Cameo Velvet',
  chiffon: 'Chiffon Fringe',
  goldchain: 'Gold Chain',
  raffia: 'Botanical Raffia',
};

const ENVIRONMENT_LABELS: Record<string, string> = {
  ...Object.fromEntries(ENVIRONMENT_CATALOG.map((e) => [e.id, e.label])),
  aurora: 'Gilded Aurora',
  velvetSalon: 'Royal Filigree',
  opalMist: 'Opaline Sunbeam',
  starlit: 'Evening Glow',
  crystalPalace: 'Versailles Crystal',
  midnightNoel: 'Midnight Noel',
};

/**
 * Inspects a bouquet snapshot and lists every Couture / Premium feature currently used.
 */
export function inspectBouquetPremiumUsage(
  snapshot: Pick<BouquetSnapshot, 'items' | 'wrapStyle' | 'ribbonStyle' | 'voice' | 'lock'> &
    Partial<Pick<BouquetSnapshot, 'environment' | 'card'>>,
  config: PremiumAssetConfig = getActivePremiumAssetConfig()
): BouquetPremiumInspection {
  const features: PremiumFeatureItem[] = [];
  const visibleItems = (snapshot.items || []).filter((i) => !i.hidden);

  const premiumFlowerSet = new Set<FlowerType>();
  let hasPhotoKeepsake = false;
  for (const stem of visibleItems) {
    if (stem.photoStyle) {
      if (isPhotoStylePremium(stem.photoStyle, config)) {
        hasPhotoKeepsake = true;
      }
      continue;
    }
    if (isFlowerPremium(stem.type, config)) {
      premiumFlowerSet.add(stem.type);
    }
  }
  const premiumFlowerTypes = Array.from(premiumFlowerSet);
  for (const flowerType of premiumFlowerTypes) {
    const meta = FLOWER_CATALOG.find((m) => m.type === flowerType);
    features.push({
      id: `flower:${flowerType}`,
      category: 'flower',
      label: FLOWER_LABELS[flowerType] || meta?.shortName || meta?.name || `${flowerType} bloom`,
    });
  }

  if (hasPhotoKeepsake) {
    features.push({
      id: 'photo:keepsake',
      category: 'photo',
      label: 'Photo Keepsake',
    });
  }

  const hasCoutureWrap = isWrapPremium(snapshot.wrapStyle, config);
  if (hasCoutureWrap) {
    features.push({
      id: `wrap:${snapshot.wrapStyle}`,
      category: 'wrap',
      label: WRAP_LABELS[snapshot.wrapStyle] || `${snapshot.wrapStyle} wrap`,
    });
  }

  const hasCoutureRibbon =
    snapshot.wrapStyle !== 'plain' && isRibbonPremium(snapshot.ribbonStyle, config);
  if (hasCoutureRibbon && snapshot.ribbonStyle) {
    features.push({
      id: `ribbon:${snapshot.ribbonStyle}`,
      category: 'ribbon',
      label: RIBBON_LABELS[snapshot.ribbonStyle] || `${snapshot.ribbonStyle} ribbon`,
    });
  }

  const hasCoutureEnvironment = isEnvironmentPremium(snapshot.environment, config);
  if (hasCoutureEnvironment && snapshot.environment) {
    features.push({
      id: `environment:${snapshot.environment}`,
      category: 'environment',
      label: ENVIRONMENT_LABELS[snapshot.environment] || `${snapshot.environment} background`,
    });
  }

  const hasVoiceKeepsake = Boolean(
    snapshot.voice &&
      (snapshot.voice.visibleOnStage ||
        (snapshot.voice.audioDataUrl && snapshot.voice.audioDataUrl.trim().length > 0)) &&
      isVoiceStylePremium(snapshot.voice.style, config)
  );
  if (hasVoiceKeepsake) {
    features.push({
      id: `voice:${snapshot.voice?.style || 'mixtape'}`,
      category: 'voice',
      label: 'Voice Keepsake',
    });
  }

  const freeNoteLimit = config.freeCardNoteMaxChars ?? FREE_CARD_NOTE_MAX_CHARS;
  const hasLongCardNote = Boolean(
    snapshot.card &&
      snapshot.card.visibleOnStage !== false &&
      (snapshot.card.message || '').trim().length > freeNoteLimit
  );
  if (hasLongCardNote) {
    features.push({
      id: 'card:longNote',
      category: 'card',
      label: 'Extended Card Note',
    });
  }

  const lockMode = snapshot.lock?.mode || 'none';
  const hasSecretOrDateLock = isLockModePremium(lockMode, config);
  if (hasSecretOrDateLock) {
    features.push({
      id: `lock:${lockMode}`,
      category: 'lock',
      label: lockMode === 'countdown' ? 'Time-Capsule Date Lock' : 'Secret Hint Lock',
    });
  }

  const reasons = features.map((f) => f.label);

  return {
    isPremiumBouquet: features.length > 0,
    features,
    reasons,
    premiumFlowerTypes,
    hasCoutureWrap,
    hasCoutureRibbon,
    hasCoutureEnvironment,
    hasPhotoKeepsake,
    hasVoiceKeepsake,
    hasLongCardNote,
    hasSecretOrDateLock,
  };
}

// ============================================================================
// 2. THREE-TIER GALLERY SHOWCASE LIFESPAN (vs. PERMANENT RECIPIENT LINKS)
//    - Recipient Gift Links (`sendabouquet.online/<code>`): ALWAYS permanent
//    - Free Bouquet: 30 days on Shared Creations gallery
//    - Single Bouquet / 7-Day Pass: 90 days on Shared Creations gallery
//    - 30-Day Pass: Eternal showcase (`isPremium: true`, stays on gallery forever)
// ============================================================================

export const FREE_BOUQUET_RETENTION_DAYS = 30;
export const PAID_EXTENDED_RETENTION_DAYS = 90;
export const ETERNAL_RETENTION_DAYS = 36500;

export type StudioPassTier = 'single' | 'pass_7d' | 'pass_30d';
export type PricingRegion = 'PH' | 'INTL';

export interface BouquetRetentionPolicy {
  retentionDays: number;
  isPremiumEternal: boolean;
  badgeLabel: string;
}

export function getRetentionPolicyForPassTier(tier: StudioPassTier | 'free'): BouquetRetentionPolicy {
  if (tier === 'pass_30d') {
    return {
      retentionDays: ETERNAL_RETENTION_DAYS,
      isPremiumEternal: true,
      badgeLabel: 'Eternal gallery',
    };
  }
  if (tier === 'single' || tier === 'pass_7d') {
    return {
      retentionDays: PAID_EXTENDED_RETENTION_DAYS,
      isPremiumEternal: false,
      badgeLabel: '90-day gallery',
    };
  }
  return {
    retentionDays: FREE_BOUQUET_RETENTION_DAYS,
    isPremiumEternal: false,
    badgeLabel: '30-day gallery',
  };
}

// ============================================================================
// 3. PURCHASING POWER PARITY (PPP) PRICING CATALOG (PH vs. INTERNATIONAL)
// ============================================================================

export interface PricingTierPlan {
  tier: StudioPassTier;
  name: string;
  eyebrow: string;
  tagline: string;
  currency: 'PHP' | 'USD';
  symbol: '₱' | '$';
  displayPrice: string;
  amountMinor: number; // centavos for PHP, cents for USD
  originalAmountMinor?: number;
  originalDisplayPrice?: string;
  isDiscounted?: boolean;
  discountPercent?: number;
  savingsDisplay?: string;
  promoBadge?: string;
  discountKofiCode?: string;
  durationDays: number | null; // null for single-bouquet unlock
  retentionDays: number;
  isEternalKeepsake: boolean;
  perks: string[];
  popular?: boolean;
}

export interface PlanTierPricingOverride {
  originalAmountMinor: number;
  discountEnabled: boolean;
  discountedAmountMinor: number;
  promoBadge?: string;
  discountKofiCode?: string;
}

export interface PlanPricingConfig {
  PH: Record<StudioPassTier, PlanTierPricingOverride>;
  INTL: Record<StudioPassTier, PlanTierPricingOverride>;
}

const PLAN_PRICING_BOUNDS: Record<PricingRegion, { min: number; max: number }> = {
  PH: { min: 100, max: 5_000_000 }, // ₱1.00 .. ₱50,000.00
  INTL: { min: 50, max: 50_000 }, // $0.50 .. $500.00
};

export const DEFAULT_PLAN_PRICING_CONFIG: PlanPricingConfig = {
  PH: {
    single: {
      originalAmountMinor: 4900,
      discountEnabled: false,
      discountedAmountMinor: 3900,
      promoBadge: '',
    },
    pass_7d: {
      originalAmountMinor: 9900,
      discountEnabled: false,
      discountedAmountMinor: 7900,
      promoBadge: '',
    },
    pass_30d: {
      originalAmountMinor: 24900,
      discountEnabled: true,
      discountedAmountMinor: 19900,
      promoBadge: '',
    },
  },
  INTL: {
    single: {
      originalAmountMinor: 199,
      discountEnabled: false,
      discountedAmountMinor: 149,
      promoBadge: '',
      discountKofiCode: '',
    },
    pass_7d: {
      originalAmountMinor: 399,
      discountEnabled: false,
      discountedAmountMinor: 299,
      promoBadge: '',
      discountKofiCode: '',
    },
    pass_30d: {
      originalAmountMinor: 699,
      discountEnabled: false,
      discountedAmountMinor: 499,
      promoBadge: '',
      discountKofiCode: '',
    },
  },
};

export function formatCurrencyMinor(
  amountMinor: number,
  currency: 'PHP' | 'USD'
): string {
  const safeMinor = Math.max(0, Math.round(Number(amountMinor) || 0));
  if (currency === 'PHP') {
    const major = safeMinor / 100;
    return safeMinor % 100 === 0
      ? `₱${Math.round(major).toLocaleString('en-US')}`
      : `₱${major.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${(safeMinor / 100).toFixed(2)}`;
}

function sanitizeKofiCodeShort(raw: unknown): string {
  const cleaned = String(raw || '').trim();
  if (!cleaned) return '';
  const urlMatch = cleaned.match(/ko-fi\.com\/s\/([a-zA-Z0-9]+)/i);
  if (urlMatch && urlMatch[1]) {
    return urlMatch[1].toLowerCase();
  }
  if (/^[a-zA-Z0-9]{6,16}$/.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  return '';
}

export function sanitizePlanPricingConfig(raw: unknown): PlanPricingConfig {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const regions: PricingRegion[] = ['PH', 'INTL'];
  const tiers: StudioPassTier[] = ['single', 'pass_7d', 'pass_30d'];

  const out = {
    PH: {} as Record<StudioPassTier, PlanTierPricingOverride>,
    INTL: {} as Record<StudioPassTier, PlanTierPricingOverride>,
  };

  for (const region of regions) {
    const bounds = PLAN_PRICING_BOUNDS[region];
    const regionRaw =
      Object.prototype.hasOwnProperty.call(src, region) &&
      src[region] &&
      typeof src[region] === 'object'
        ? (src[region] as Record<string, unknown>)
        : {};

    for (const tier of tiers) {
      const def = DEFAULT_PLAN_PRICING_CONFIG[region][tier];
      const tierRaw =
        Object.prototype.hasOwnProperty.call(regionRaw, tier) &&
        regionRaw[tier] &&
        typeof regionRaw[tier] === 'object'
          ? (regionRaw[tier] as Record<string, unknown>)
          : {};

      const origCandidate = Math.round(Number(tierRaw.originalAmountMinor));
      const originalAmountMinor =
        Number.isFinite(origCandidate) &&
        origCandidate >= bounds.min &&
        origCandidate <= bounds.max
          ? origCandidate
          : def.originalAmountMinor;

      const hasExplicitDisc = Object.prototype.hasOwnProperty.call(
        tierRaw,
        'discountedAmountMinor'
      );
      const discCandidate = Math.round(Number(tierRaw.discountedAmountMinor));
      const explicitDiscountInvalid =
        hasExplicitDisc &&
        (!Number.isFinite(discCandidate) ||
          discCandidate < bounds.min ||
          discCandidate > bounds.max ||
          discCandidate >= originalAmountMinor);
      let discountedAmountMinor =
        Number.isFinite(discCandidate) &&
        discCandidate >= bounds.min &&
        discCandidate <= bounds.max
          ? discCandidate
          : Math.min(def.discountedAmountMinor, Math.max(bounds.min, originalAmountMinor - 100));

      if (discountedAmountMinor >= originalAmountMinor) {
        discountedAmountMinor = Math.max(
          bounds.min,
          Math.min(originalAmountMinor - (region === 'PH' ? 100 : 10), originalAmountMinor)
        );
      }

      const rawEnabled =
        typeof tierRaw.discountEnabled === 'boolean'
          ? tierRaw.discountEnabled
          : def.discountEnabled;
      const discountEnabled = Boolean(
        rawEnabled && !explicitDiscountInvalid && discountedAmountMinor < originalAmountMinor
      );

      const promoBadge =
        typeof tierRaw.promoBadge === 'string'
          ? tierRaw.promoBadge.replace(/[<>]/g, '').trim().slice(0, 24)
          : def.promoBadge || '';

      const entry: PlanTierPricingOverride = {
        originalAmountMinor,
        discountEnabled,
        discountedAmountMinor,
        promoBadge,
      };
      if (region === 'INTL') {
        entry.discountKofiCode = sanitizeKofiCodeShort(tierRaw.discountKofiCode);
      }
      out[region][tier] = entry;
    }
  }

  return out;
}

let activePlanPricingConfig: PlanPricingConfig = sanitizePlanPricingConfig(
  DEFAULT_PLAN_PRICING_CONFIG
);
const planPricingListeners = new Set<(cfg: PlanPricingConfig) => void>();

export function getActivePlanPricingConfig(): PlanPricingConfig {
  return activePlanPricingConfig;
}

export function setActivePlanPricingConfig(next: unknown): PlanPricingConfig {
  activePlanPricingConfig = sanitizePlanPricingConfig(next);
  for (const listener of planPricingListeners) {
    try {
      listener(activePlanPricingConfig);
    } catch {
      // Ignore subscriber errors
    }
  }
  return activePlanPricingConfig;
}

export function subscribePlanPricingConfig(
  listener: (cfg: PlanPricingConfig) => void
): () => void {
  planPricingListeners.add(listener);
  return () => {
    planPricingListeners.delete(listener);
  };
}

export const PRICING_CATALOG: Record<PricingRegion, Record<StudioPassTier, PricingTierPlan>> = {
  PH: {
    single: {
      tier: 'single',
      name: 'Single Bouquet',
      eyebrow: 'One Arrangement',
      tagline: '1 premium bouquet · 90-day gallery · Permanent link',
      currency: 'PHP',
      symbol: '₱',
      displayPrice: '₱49',
      amountMinor: 4900,
      originalAmountMinor: 4900,
      originalDisplayPrice: '₱49',
      isDiscounted: false,
      durationDays: null,
      retentionDays: PAID_EXTENDED_RETENTION_DAYS,
      isEternalKeepsake: false,
      perks: ['1 premium bouquet', '90-day gallery', 'Permanent gift link'],
    },
    pass_7d: {
      tier: 'pass_7d',
      name: '7-Day Pass',
      eyebrow: 'Week Access',
      tagline: 'Unlimited for 7 days · 90-day gallery · Permanent links',
      currency: 'PHP',
      symbol: '₱',
      displayPrice: '₱99',
      amountMinor: 9900,
      originalAmountMinor: 9900,
      originalDisplayPrice: '₱99',
      isDiscounted: false,
      durationDays: 7,
      retentionDays: PAID_EXTENDED_RETENTION_DAYS,
      isEternalKeepsake: false,
      perks: ['Unlimited bouquets for 7 days', '90-day gallery', 'Permanent gift links'],
    },
    pass_30d: {
      tier: 'pass_30d',
      name: '30-Day Pass',
      eyebrow: 'Eternal Value',
      tagline: 'Unlimited for 30 days · Eternal showcase · Permanent links',
      currency: 'PHP',
      symbol: '₱',
      displayPrice: '₱199',
      amountMinor: 19900,
      originalAmountMinor: 24900,
      originalDisplayPrice: '₱249',
      isDiscounted: true,
      discountPercent: 20,
      savingsDisplay: '₱50',
      durationDays: 30,
      retentionDays: ETERNAL_RETENTION_DAYS,
      isEternalKeepsake: true,
      popular: true,
      perks: ['Unlimited bouquets for 30 days', 'Eternal gallery showcase', 'Permanent gift links'],
    },
  },
  INTL: {
    single: {
      tier: 'single',
      name: 'Single Bouquet',
      eyebrow: 'One Arrangement',
      tagline: '1 premium bouquet · 90-day gallery · Permanent link',
      currency: 'USD',
      symbol: '$',
      displayPrice: '$1.99',
      amountMinor: 199,
      originalAmountMinor: 199,
      originalDisplayPrice: '$1.99',
      isDiscounted: false,
      durationDays: null,
      retentionDays: PAID_EXTENDED_RETENTION_DAYS,
      isEternalKeepsake: false,
      perks: ['1 premium bouquet', '90-day gallery', 'Permanent gift link'],
    },
    pass_7d: {
      tier: 'pass_7d',
      name: '7-Day Pass',
      eyebrow: 'Week Access',
      tagline: 'Unlimited for 7 days · 90-day gallery · Permanent links',
      currency: 'USD',
      symbol: '$',
      displayPrice: '$3.99',
      amountMinor: 399,
      originalAmountMinor: 399,
      originalDisplayPrice: '$3.99',
      isDiscounted: false,
      durationDays: 7,
      retentionDays: PAID_EXTENDED_RETENTION_DAYS,
      isEternalKeepsake: false,
      perks: ['Unlimited bouquets for 7 days', '90-day gallery', 'Permanent gift links'],
    },
    pass_30d: {
      tier: 'pass_30d',
      name: '30-Day Pass',
      eyebrow: 'Eternal Value',
      tagline: 'Unlimited for 30 days · Eternal showcase · Permanent links',
      currency: 'USD',
      symbol: '$',
      displayPrice: '$6.99',
      amountMinor: 699,
      originalAmountMinor: 699,
      originalDisplayPrice: '$6.99',
      isDiscounted: false,
      durationDays: 30,
      retentionDays: ETERNAL_RETENTION_DAYS,
      isEternalKeepsake: true,
      popular: true,
      perks: ['Unlimited bouquets for 30 days', 'Eternal gallery showcase', 'Permanent gift links'],
    },
  },
};

export function resolveEffectivePricingPlan(
  region: PricingRegion,
  tier: StudioPassTier,
  configOverride?: PlanPricingConfig | null
): PricingTierPlan {
  const safeRegion: PricingRegion = region === 'PH' ? 'PH' : 'INTL';
  const base = PRICING_CATALOG[safeRegion][tier] || PRICING_CATALOG.INTL.pass_7d;
  const cfg = configOverride
    ? sanitizePlanPricingConfig(configOverride)
    : activePlanPricingConfig;
  const tierCfg = cfg[safeRegion]?.[tier];
  if (!tierCfg) return base;

  const isDiscounted = Boolean(
    tierCfg.discountEnabled && tierCfg.discountedAmountMinor < tierCfg.originalAmountMinor
  );
  const amountMinor = isDiscounted
    ? tierCfg.discountedAmountMinor
    : tierCfg.originalAmountMinor;
  const savingsMinor = isDiscounted
    ? Math.max(0, tierCfg.originalAmountMinor - tierCfg.discountedAmountMinor)
    : 0;
  const discountPercent =
    isDiscounted && tierCfg.originalAmountMinor > 0
      ? Math.max(1, Math.round((savingsMinor / tierCfg.originalAmountMinor) * 100))
      : 0;

  return {
    ...base,
    amountMinor,
    displayPrice: formatCurrencyMinor(amountMinor, base.currency),
    originalAmountMinor: tierCfg.originalAmountMinor,
    originalDisplayPrice: formatCurrencyMinor(tierCfg.originalAmountMinor, base.currency),
    isDiscounted,
    discountPercent: isDiscounted ? discountPercent : undefined,
    savingsDisplay: isDiscounted ? formatCurrencyMinor(savingsMinor, base.currency) : undefined,
    promoBadge: isDiscounted ? tierCfg.promoBadge || `${discountPercent}% OFF` : undefined,
    discountKofiCode: safeRegion === 'INTL' ? tierCfg.discountKofiCode || '' : undefined,
  };
}

/**
 * Automatically detects whether the user is in the Philippines ('PH') or International ('INTL')
 * using timezone and locale signals.
 */
export function detectPricingRegion(
  timeZone?: string,
  locale?: string
): PricingRegion {
  try {
    const tz =
      timeZone ??
      (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '');
    const lang =
      locale ?? (typeof navigator !== 'undefined' ? navigator.language || '' : '');
    if (
      tz === 'Asia/Manila' ||
      /-(PH|ph)\b/.test(lang) ||
      lang.toLowerCase() === 'fil' ||
      lang.toLowerCase() === 'tl'
    ) {
      return 'PH';
    }
  } catch {
    // Fallback to INTL
  }
  return 'INTL';
}

export function getPricingCatalog(
  region: PricingRegion,
  configOverride?: PlanPricingConfig | null
): PricingTierPlan[] {
  const safeRegion: PricingRegion = region === 'PH' ? 'PH' : 'INTL';
  return [
    resolveEffectivePricingPlan(safeRegion, 'single', configOverride),
    resolveEffectivePricingPlan(safeRegion, 'pass_7d', configOverride),
    resolveEffectivePricingPlan(safeRegion, 'pass_30d', configOverride),
  ];
}

// ============================================================================
// 4. ZERO-LOGIN PASS KEY & SINGLE-USER / ANTI-SHARING SECURITY
//    - Pass Key format: BLOOM-XXXX-XXXX
//    - Device Binding: primaryDeviceHash + max 1 secondaryDeviceHash (2 devices total ever)
//    - Single Active Session Lease: activeSessionNonce rotates on redemption,
//      immediately locking out any previous browser session so 2 people cannot share!
//    - Single-Bouquet Code Binding: 'single' tier binds to boundBouquetCode
//    - Daily Fair-Use Velocity Cap: max 15 bouquets/day per pass
// ============================================================================

export const MAX_ALLOWED_DEVICES_PER_PASS = 2; // Original device + max 1 transfer
export const MAX_DAILY_PASS_BOUQUETS = 15;
export const TESTER_SINGLE_DEVICE_SENTINEL = 'TESTER_SINGLE_DEVICE_LOCK';
export const REVOKED_PASS_SENTINEL = 'REVOKED_BY_OWNER';

export interface StudioPassRecord {
  passKey: string; // e.g., BLOOM-7K4M-9P2X or BLOOM-TV4M-9P2X
  tier: StudioPassTier;
  region: PricingRegion;
  createdAt: string; // ISO string
  expiresAt: string; // ISO string
  retentionDays: number; // 90 for single/7d, 36500 for 30d
  isEternalKeepsake: boolean;
  primaryDeviceHash: string;
  secondaryDeviceHash: string | null;
  activeSessionNonce: string;
  boundBouquetCode: string | null; // For 'single' tier: locks unlock to that bouquet's short code; for tester voucher: 'TV:<cap>:<label>'
  dailyUsageDate: string; // YYYY-MM-DD
  dailyUsageCount: number;
  paymentProvider: 'sikatpay' | 'bayadgate' | 'paymongo' | 'kofi' | 'verified_checkout' | 'tester_voucher';
  paymentReference: string;
  signature: string; // Cryptographic signature preventing localStorage manipulation
}

export type BayadgatePaymentMethod = 'GCASH' | 'MAYA' | 'GOTYME';

const PASS_KEY_REGEX = /^BLOOM-[A-Z2-9]{4}-[A-Z2-9]{4}$/;
const PASS_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function normalizePassKey(raw: string): string {
  const cleaned = (raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (cleaned.startsWith('BLOOM') && cleaned.length === 13) {
    return `BLOOM-${cleaned.slice(5, 9)}-${cleaned.slice(9, 13)}`;
  }
  if (cleaned.length === 8) {
    return `BLOOM-${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}`;
  }
  return (raw || '').trim().toUpperCase();
}

export function isValidPassKeyFormat(raw: string): boolean {
  return PASS_KEY_REGEX.test(normalizePassKey(raw));
}

export function generatePassKeyCode(randomBytes?: Uint8Array): string {
  const bytes = new Uint8Array(8);
  if (randomBytes && randomBytes.length >= 8) {
    bytes.set(randomBytes.slice(0, 8));
  } else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 8; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += PASS_ALPHABET[bytes[i] % PASS_ALPHABET.length];
    part2 += PASS_ALPHABET[bytes[i + 4] % PASS_ALPHABET.length];
  }
  return `BLOOM-${part1}-${part2}`;
}

export function generateTesterVoucherKeyCode(randomBytes?: Uint8Array): string {
  const base = generatePassKeyCode(randomBytes);
  // Prefix first block with TV (both T and V are valid in PASS_ALPHABET)
  return `BLOOM-TV${base.slice(8, 10)}-${base.slice(11, 15)}`;
}

export function isTesterVoucherPass(
  pass:
    | Pick<StudioPassRecord, 'passKey' | 'paymentProvider' | 'secondaryDeviceHash'>
    | null
    | undefined
): boolean {
  if (!pass) return false;
  return (
    pass.paymentProvider === 'tester_voucher' ||
    pass.secondaryDeviceHash === TESTER_SINGLE_DEVICE_SENTINEL ||
    normalizePassKey(pass.passKey).startsWith('BLOOM-TV')
  );
}

export function parseTesterVoucherMeta(
  input?: string | Pick<StudioPassRecord, 'boundBouquetCode' | 'paymentReference'> | null
): {
  isTester: boolean;
  dailyCap: number;
  label: string;
} {
  const raw =
    typeof input === 'object' && input !== null
      ? (input.boundBouquetCode || input.paymentReference || '').trim()
      : (input || '').trim();
  if (raw.startsWith('TV:')) {
    const parts = raw.split(':');
    const parsedCap = Number.parseInt(parts[1] || '10', 10);
    const dailyCap =
      Number.isFinite(parsedCap) && parsedCap >= 1 && parsedCap <= 50 ? parsedCap : 10;
    const label = parts.slice(2).join(':').trim() || 'Tester Invite';
    return { isTester: true, dailyCap, label };
  }
  if (raw.startsWith('tv_')) {
    const parts = raw.split('_');
    const parsedCap = Number.parseInt(parts[1] || '10', 10);
    const dailyCap =
      Number.isFinite(parsedCap) && parsedCap >= 1 && parsedCap <= 50 ? parsedCap : 10;
    const label = parts.slice(2).join('_').trim() || 'Tester Invite';
    return { isTester: true, dailyCap, label };
  }
  return {
    isTester: false,
    dailyCap: MAX_DAILY_PASS_BOUQUETS,
    label: raw || 'Tester Invite',
  };
}

export function generateSessionNonce(): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 12; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Deterministic 64-bit FNV-1a + Murmur-inspired hex digest for synchronous client/shared
 * device fingerprinting and client-side integrity checks (server also signs with HMAC-SHA256).
 */
export function computeDeterministicHashHex(input: string, salt = 'sab-v1-couture-salt'): string {
  const str = `${salt}::${input}`;
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  let h3 = 0x9e3779b9 ^ str.length;
  let h4 = 0x85ebca6b ^ str.length;

  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
    h3 = Math.imul(h3 ^ ch, 2246822507);
    h4 = Math.imul(h4 ^ ch, 3266489909);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  h3 = Math.imul(h3 ^ (h3 >>> 16), 2246822507) ^ Math.imul(h4 ^ (h4 >>> 13), 3266489909);
  h4 = Math.imul(h4 ^ (h4 >>> 16), 2246822507) ^ Math.imul(h3 ^ (h3 >>> 13), 3266489909);

  const toHex = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  return `${toHex(h1)}${toHex(h2)}${toHex(h3)}${toHex(h4)}`;
}

const DEVICE_ID_STORAGE_KEY = 'sab_device_fingerprint_id_v1';
const ACTIVE_PASS_STORAGE_KEY = 'sab_active_studio_pass_v1';

export function getOrCreateDeviceTokenHash(): string {
  if (typeof window === 'undefined') {
    return computeDeterministicHashHex('server-default-device');
  }
  try {
    let rawId = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (!rawId || rawId.length < 16) {
      rawId = `dev_${generateSessionNonce()}_${navigator.userAgent?.length || 0}_${screen?.width || 0}`;
      window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, rawId);
    }
    return computeDeterministicHashHex(rawId, 'sab-device-token');
  } catch {
    return computeDeterministicHashHex('ephemeral-device', 'sab-device-token');
  }
}

/**
 * Computes the integrity signature over all security-critical fields of a StudioPassRecord.
 * If any field in localStorage (`tier`, `expiresAt`, `primaryDeviceHash`, `activeSessionNonce`, `boundBouquetCode`)
 * is edited in DevTools, the signature check fails immediately.
 */
export function computePassIntegritySignature(
  record: Pick<
    StudioPassRecord,
    | 'passKey'
    | 'tier'
    | 'expiresAt'
    | 'retentionDays'
    | 'isEternalKeepsake'
    | 'primaryDeviceHash'
    | 'secondaryDeviceHash'
    | 'activeSessionNonce'
    | 'boundBouquetCode'
  >,
  secretSalt = 'sab-pass-integrity-2026-v1'
): string {
  const canonical = [
    record.passKey,
    record.tier,
    record.expiresAt,
    String(record.retentionDays),
    record.isEternalKeepsake ? '1' : '0',
    record.primaryDeviceHash,
    record.secondaryDeviceHash || '',
    record.activeSessionNonce,
    record.boundBouquetCode || '',
  ].join('|');
  return computeDeterministicHashHex(canonical, secretSalt);
}

export function verifyPassIntegritySignature(
  record: StudioPassRecord,
  secretSalt = 'sab-pass-integrity-2026-v1'
): boolean {
  if (!record || typeof record.signature !== 'string' || !record.signature) return false;
  const expected = computePassIntegritySignature(record, secretSalt);
  return record.signature === expected;
}

export type PassValidationStatus =
  | 'VALID'
  | 'EXPIRED'
  | 'REVOKED'
  | 'INVALID_FORMAT'
  | 'TAMPERED_SIGNATURE'
  | 'DEVICE_LIMIT_EXCEEDED'
  | 'SESSION_SUPERSEDED'
  | 'SINGLE_BOUQUET_ALREADY_USED'
  | 'DAILY_LIMIT_REACHED';

export interface PassValidationResult {
  valid: boolean;
  status: PassValidationStatus;
  message: string;
  updatedPass?: StudioPassRecord;
}

/**
 * Creates a newly issued, cryptographically signed StudioPassRecord (standard paid pass or 1-device locked Tester Voucher).
 */
export function createSignedStudioPass(params: {
  passKey?: string;
  tier: StudioPassTier;
  region: PricingRegion;
  deviceTokenHash: string;
  boundBouquetCode?: string | null;
  paymentProvider?: 'sikatpay' | 'bayadgate' | 'paymongo' | 'kofi' | 'verified_checkout' | 'tester_voucher';
  paymentReference?: string;
  durationHours?: number;
  isTesterVoucher?: boolean;
  testerLabel?: string;
  testerDailyCap?: number;
  retentionDaysOverride?: number;
  nowMs?: number;
  secretSalt?: string;
}): StudioPassRecord {
  const now = params.nowMs ?? Date.now();
  const createdAt = new Date(now).toISOString();
  const isTester = Boolean(params.isTesterVoucher || params.paymentProvider === 'tester_voucher');
  const durationHours =
    typeof params.durationHours === 'number' && params.durationHours > 0
      ? params.durationHours
      : params.tier === 'pass_30d'
      ? 30 * 24
      : params.tier === 'pass_7d'
      ? 7 * 24
      : 48;
  const expiresAt = new Date(now + durationHours * 60 * 60 * 1000).toISOString();
  const policy = getRetentionPolicyForPassTier(params.tier);
  const retentionDays =
    typeof params.retentionDaysOverride === 'number' && params.retentionDaysOverride >= 1
      ? params.retentionDaysOverride
      : isTester
      ? 30
      : policy.retentionDays;
  const isEternalKeepsake = isTester ? false : policy.isPremiumEternal;
  const passKey = params.passKey
    ? normalizePassKey(params.passKey)
    : isTester
    ? generateTesterVoucherKeyCode()
    : generatePassKeyCode();
  const activeSessionNonce = generateSessionNonce();
  const todayIso = createdAt.slice(0, 10);

  let boundCode: string | null = null;
  if (isTester) {
    const cleanCap =
      typeof params.testerDailyCap === 'number' && params.testerDailyCap >= 1
        ? Math.min(50, Math.round(params.testerDailyCap))
        : 10;
    const cleanLabel = (params.testerLabel || params.boundBouquetCode || 'Tester Invite')
      .replace(/\|/g, ' ')
      .trim()
      .slice(0, 34);
    boundCode = `TV:${cleanCap}:${cleanLabel}`;
  } else if (params.tier === 'single') {
    boundCode = params.boundBouquetCode || null;
  }

  const draft: Omit<StudioPassRecord, 'signature'> = {
    passKey,
    tier: params.tier,
    region: params.region,
    createdAt,
    expiresAt,
    retentionDays,
    isEternalKeepsake,
    primaryDeviceHash: params.deviceTokenHash || '',
    secondaryDeviceHash: isTester ? TESTER_SINGLE_DEVICE_SENTINEL : null,
    activeSessionNonce,
    boundBouquetCode: boundCode,
    dailyUsageDate: todayIso,
    dailyUsageCount: 0,
    paymentProvider: isTester ? 'tester_voucher' : params.paymentProvider || 'verified_checkout',
    paymentReference:
      params.paymentReference ||
      (isTester
        ? `tv_${generateSessionNonce().slice(0, 10)}`
        : `ref_${generateSessionNonce().slice(0, 10)}`),
  };

  const signature = computePassIntegritySignature(draft, params.secretSalt);
  return {
    ...draft,
    signature,
  };
}

/**
 * Validates and binds a Pass Key redemption attempt on a device (`deviceTokenHash`).
 * Enforces:
 * 1. Signature, revocation & expiry check
 * 2. Strict 1-device lock for Tester Vouchers (`TESTER_SINGLE_DEVICE_LOCK`) or max 2 devices for Paid Passes.
 * 3. Single Active Session Lease: rotates `activeSessionNonce` so only 1 browser session is active at a time.
 */
export function validateAndBindPassRedemption(
  existingRecord: StudioPassRecord,
  requestDeviceTokenHash: string,
  nowMs: number = Date.now(),
  secretSalt?: string
): PassValidationResult {
  if (!existingRecord || !isValidPassKeyFormat(existingRecord.passKey)) {
    return {
      valid: false,
      status: 'INVALID_FORMAT',
      message: 'Please enter a valid Pass Key (BLOOM-XXXX-XXXX) or switch to the Passes tab.',
    };
  }

  if (!verifyPassIntegritySignature(existingRecord, secretSalt)) {
    return {
      valid: false,
      status: 'TAMPERED_SIGNATURE',
      message:
        'We couldn’t verify this Pass Key. Please double-check your BLOOM-XXXX-XXXX code or choose a pass in the Passes tab.',
    };
  }

  if (
    existingRecord.secondaryDeviceHash === REVOKED_PASS_SENTINEL ||
    existingRecord.primaryDeviceHash === REVOKED_PASS_SENTINEL
  ) {
    return {
      valid: false,
      status: 'REVOKED',
      message:
        'This pass or order is no longer active. Please choose a Studio Pass in the Passes tab to unlock your bouquet.',
    };
  }

  const expiresMs = Date.parse(existingRecord.expiresAt);
  if (!Number.isFinite(expiresMs) || nowMs > expiresMs) {
    return {
      valid: false,
      status: 'EXPIRED',
      message:
        'This pass has reached the end of its access window. Switch to the Passes tab anytime to unlock a fresh Studio Pass.',
    };
  }

  const isTester = isTesterVoucherPass(existingRecord);
  let nextPrimary = existingRecord.primaryDeviceHash;
  let nextSecondary = existingRecord.secondaryDeviceHash;

  if (!nextPrimary) {
    nextPrimary = requestDeviceTokenHash;
    if (isTester) {
      nextSecondary = TESTER_SINGLE_DEVICE_SENTINEL;
    }
  } else if (requestDeviceTokenHash !== nextPrimary) {
    if (isTester || nextSecondary === TESTER_SINGLE_DEVICE_SENTINEL) {
      return {
        valid: false,
        status: 'DEVICE_LIMIT_EXCEEDED',
        message:
          'This complimentary Tester Pass is already active on another device. Please return to the original browser where you first claimed it, or choose a Studio Pass in the Passes tab.',
      };
    }
    if (!nextSecondary) {
      // Allow 1 transfer to a secondary device (e.g. phone -> laptop) for standard paid passes
      nextSecondary = requestDeviceTokenHash;
    } else if (requestDeviceTokenHash !== nextSecondary) {
      // 3rd distinct device! Reject to prevent Pass Key sharing abuse.
      return {
        valid: false,
        status: 'DEVICE_LIMIT_EXCEEDED',
        message:
          'This Pass Key is already linked to its maximum of 2 devices. Please open the Studio on one of your linked devices, or choose a new pass in the Passes tab.',
      };
    }
  }

  // Rotate activeSessionNonce so any other browser session becomes inactive immediately
  const nextSessionNonce = generateSessionNonce();
  const updatedDraft: Omit<StudioPassRecord, 'signature'> = {
    ...existingRecord,
    primaryDeviceHash: nextPrimary,
    secondaryDeviceHash: nextSecondary,
    activeSessionNonce: nextSessionNonce,
  };
  const signature = computePassIntegritySignature(updatedDraft, secretSalt);

  return {
    valid: true,
    status: 'VALID',
    message: isTester
      ? 'Tester Voucher activated and locked to this device.'
      : 'Studio Pass verified and locked to your current session.',
    updatedPass: {
      ...updatedDraft,
      signature,
    },
  };
}

/**
 * Verifies whether a stored pass authorizes unlocking/exporting a bouquet (`bouquetCode`)
 * on the current device (`deviceTokenHash`) and session (`clientSessionNonce`),
 * enforcing single-bouquet binding, 1-device tester locks, and daily velocity caps.
 */
export function verifyActiveStudioPassForAction(params: {
  pass: StudioPassRecord | null | undefined;
  deviceTokenHash: string;
  clientSessionNonce?: string;
  bouquetCode?: string | null;
  incrementUsage?: boolean;
  nowMs?: number;
  secretSalt?: string;
}): PassValidationResult {
  const { pass, deviceTokenHash } = params;
  const now = params.nowMs ?? Date.now();

  if (!pass || !isValidPassKeyFormat(pass.passKey)) {
    return {
      valid: false,
      status: 'INVALID_FORMAT',
      message: 'Please unlock a Studio Pass or enter your Pass Key under "Have a Key?" to continue.',
    };
  }

  if (!verifyPassIntegritySignature(pass, params.secretSalt)) {
    return {
      valid: false,
      status: 'TAMPERED_SIGNATURE',
      message:
        'We couldn’t verify this Pass Key. Please re-enter your BLOOM-XXXX-XXXX code under "Have a Key?" or choose a pass in the Passes tab.',
    };
  }

  if (
    pass.secondaryDeviceHash === REVOKED_PASS_SENTINEL ||
    pass.primaryDeviceHash === REVOKED_PASS_SENTINEL
  ) {
    return {
      valid: false,
      status: 'REVOKED',
      message:
        'This pass is no longer active. Please choose a Studio Pass in the Passes tab to unlock your bouquet.',
    };
  }

  const expiresMs = Date.parse(pass.expiresAt);
  if (!Number.isFinite(expiresMs) || now > expiresMs) {
    return {
      valid: false,
      status: 'EXPIRED',
      message:
        'This pass has reached the end of its access window. Switch to the Passes tab anytime to unlock a fresh Studio Pass.',
    };
  }

  const isTester = isTesterVoucherPass(pass);
  if (isTester) {
    if (deviceTokenHash !== pass.primaryDeviceHash) {
      return {
        valid: false,
        status: 'DEVICE_LIMIT_EXCEEDED',
        message:
          'This complimentary Tester Pass is already active on another device. Please return to the original browser where you first claimed it, or choose a Studio Pass in the Passes tab.',
      };
    }
  } else if (
    deviceTokenHash !== pass.primaryDeviceHash &&
    deviceTokenHash !== pass.secondaryDeviceHash
  ) {
    return {
      valid: false,
      status: 'DEVICE_LIMIT_EXCEEDED',
      message:
        'This Pass Key is already linked to its maximum of 2 devices. Please open the Studio on one of your linked devices, or choose a new pass in the Passes tab.',
    };
  }

  const hasSecondDistinctDevice =
    !isTester &&
    Boolean(
      pass.secondaryDeviceHash &&
        pass.secondaryDeviceHash !== 'SINGLE_CONSUMED' &&
        pass.secondaryDeviceHash !== 'TESTER_SINGLE_DEVICE_LOCK' &&
        pass.secondaryDeviceHash !== 'REVOKED_BY_OWNER' &&
        pass.secondaryDeviceHash !== pass.primaryDeviceHash
    );
  if (
    hasSecondDistinctDevice &&
    params.clientSessionNonce &&
    params.clientSessionNonce !== pass.activeSessionNonce
  ) {
    return {
      valid: false,
      status: 'SESSION_SUPERSEDED',
      message:
        'Your Pass Key was recently opened on another device. To continue crafting here, simply re-enter your BLOOM-XXXX-XXXX key under "Have a Key?".',
    };
  }

  // Enforce Single-Bouquet Unlock binding so a ₱49/$1.99 single unlock cannot be reused on new bouquets
  if (pass.tier === 'single' && !isTester) {
    const singleAlreadyUsed =
      pass.secondaryDeviceHash === 'SINGLE_CONSUMED' || Number(pass.dailyUsageCount || 0) >= 1;
    if (
      singleAlreadyUsed &&
      pass.boundBouquetCode &&
      params.bouquetCode &&
      pass.boundBouquetCode !== params.bouquetCode
    ) {
      return {
        valid: false,
        status: 'SINGLE_BOUQUET_ALREADY_USED',
        message:
          'This Single-Bouquet pass has already been used to seal a gift. To craft and send another Couture bouquet, choose a new Single Unlock or a 7-Day Pass in the Passes tab.',
      };
    }
    if (singleAlreadyUsed) {
      const matchesBoundBouquet = Boolean(
        !params.incrementUsage &&
          params.bouquetCode &&
          pass.boundBouquetCode &&
          params.bouquetCode === pass.boundBouquetCode
      );
      if (!matchesBoundBouquet) {
        return {
          valid: false,
          status: 'SINGLE_BOUQUET_ALREADY_USED',
          message:
            'This Single-Bouquet pass has already been used to seal a gift. To craft and send another Couture bouquet, choose a new Single Unlock or a 7-Day Pass in the Passes tab.',
        };
      }
    }
  }

  const todayIso = new Date(now).toISOString().slice(0, 10);
  const currentDailyCount =
    pass.tier === 'single' && !isTester
      ? Number(pass.dailyUsageCount || 0)
      : pass.dailyUsageDate === todayIso
      ? pass.dailyUsageCount || 0
      : 0;
  const maxDailyAllowed = isTester
    ? parseTesterVoucherMeta(pass.boundBouquetCode).dailyCap
    : pass.tier === 'single'
    ? 1
    : MAX_DAILY_PASS_BOUQUETS;

  if (params.incrementUsage && currentDailyCount >= maxDailyAllowed) {
    return {
      valid: false,
      status: pass.tier === 'single' && !isTester ? 'SINGLE_BOUQUET_ALREADY_USED' : 'DAILY_LIMIT_REACHED',
      message:
        pass.tier === 'single' && !isTester
          ? 'This Single-Bouquet pass has already been used to seal a gift. To craft and send another Couture bouquet, choose a new Single Unlock or a 7-Day Pass in the Passes tab.'
          : `You’ve reached today’s fair-use limit (${maxDailyAllowed} bouquets/day). Your pass will automatically refresh tomorrow!`,
    };
  }

  const nextBoundCode = isTester
    ? pass.boundBouquetCode
    : pass.tier === 'single'
    ? pass.boundBouquetCode || (params.incrementUsage ? params.bouquetCode || null : null)
    : null;
  const nextSecondaryDeviceHash =
    pass.tier === 'single' && !isTester && params.incrementUsage
      ? 'SINGLE_CONSUMED'
      : pass.secondaryDeviceHash;

  const updatedDraft: Omit<StudioPassRecord, 'signature'> = {
    ...pass,
    secondaryDeviceHash: nextSecondaryDeviceHash,
    boundBouquetCode: nextBoundCode,
    dailyUsageDate: todayIso,
    dailyUsageCount: params.incrementUsage ? currentDailyCount + 1 : currentDailyCount,
  };
  const signature = computePassIntegritySignature(updatedDraft, params.secretSalt);

  return {
    valid: true,
    status: 'VALID',
    message: 'Studio Pass active.',
    updatedPass: {
      ...updatedDraft,
      signature,
    },
  };
}

/**
 * Reads the currently saved StudioPassRecord from localStorage (if valid and untampered).
 */
export function getStoredStudioPass(): StudioPassRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_PASS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudioPassRecord;
    if (!verifyPassIntegritySignature(parsed)) {
      window.localStorage.removeItem(ACTIVE_PASS_STORAGE_KEY);
      return null;
    }
    if (Date.parse(parsed.expiresAt) < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveStoredStudioPass(pass: StudioPassRecord | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!pass) {
      window.localStorage.removeItem(ACTIVE_PASS_STORAGE_KEY);
    } else {
      window.localStorage.setItem(ACTIVE_PASS_STORAGE_KEY, JSON.stringify(pass));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export async function verifyStudioPassOnServer(params: {
  pass: StudioPassRecord | null | undefined;
  bouquetCode?: string | null;
  incrementUsage?: boolean;
}): Promise<PassValidationResult> {
  const pass = params.pass;
  if (!pass || !isValidPassKeyFormat(pass.passKey)) {
    return {
      valid: false,
      status: 'INVALID_FORMAT',
      message: 'Please unlock a Studio Pass or enter your Pass Key under "Have a Key?" to continue.',
    };
  }
  try {
    const deviceTokenHash = getOrCreateDeviceTokenHash();
    const res = await fetch('/api/payments/verify-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'verify_pass',
        passKey: pass.passKey,
        activeSessionNonce: pass.activeSessionNonce,
        deviceTokenHash,
        bouquetCode: params.bouquetCode || null,
        incrementUsage: Boolean(params.incrementUsage),
        pass,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      status?: PassValidationStatus;
      message?: string;
      pass?: StudioPassRecord;
    };
    if (!res.ok || !data.ok || !data.pass) {
      return {
        valid: false,
        status: data.status || 'TAMPERED_SIGNATURE',
        message:
          data.message ||
          'We couldn’t verify your active pass right now. Please re-enter your BLOOM-XXXX-XXXX key under "Have a Key?".',
      };
    }
    return {
      valid: true,
      status: 'VALID',
      message: 'Studio Pass verified.',
      updatedPass: data.pass,
    };
  } catch {
    return {
      valid: false,
      status: 'TAMPERED_SIGNATURE',
      message: "Couldn't verify right now—please wait a few seconds and tap Verify again.",
    };
  }
}

export function formatPassRemainingTime(expiresAtIso: string, nowMs: number = Date.now()): string {
  const expiresMs = Date.parse(expiresAtIso);
  if (!Number.isFinite(expiresMs) || expiresMs <= nowMs) return 'Expired';
  const diffMs = expiresMs - nowMs;
  const days = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  const hours = Math.floor((diffMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  if (days >= 1) {
    return `${days}d ${hours}h left`;
  }
  const mins = Math.max(1, Math.floor((diffMs % (60 * 60 * 1000)) / (60 * 1000)));
  return hours >= 1 ? `${hours}h ${mins}m left` : `${mins}m left`;
}

// ============================================================================
// 5. KO-FI SHOP ITEM DIRECT LINK CODES (ENV VARS + OWNER SETTINGS FALLBACK)
// ============================================================================

export interface KofiShopItemConfig {
  single: string;
  pass_7d: string;
  pass_30d: string;
}

const KOFI_SHOP_CONFIG_STORAGE_KEY = 'sab_kofi_shop_codes_v1';

export function extractKofiShopDirectLinkCode(rawInput?: string | null): string {
  const str = (rawInput || '').trim();
  if (!str) return '';
  const urlMatch = str.match(/ko-fi\.com\/s\/([a-zA-Z0-9]+)/i);
  if (urlMatch && urlMatch[1]) {
    return urlMatch[1].toLowerCase();
  }
  if (/^[a-zA-Z0-9]{6,16}$/.test(str)) {
    return str.toLowerCase();
  }
  return '';
}

export function getStoredKofiShopConfig(): KofiShopItemConfig {
  const envMeta =
    typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, string> }).env
      ? (import.meta as unknown as { env: Record<string, string> }).env
      : {};

  const defaults: KofiShopItemConfig = {
    single: extractKofiShopDirectLinkCode(envMeta.VITE_KOFI_SHOP_SINGLE_CODE),
    pass_7d: extractKofiShopDirectLinkCode(envMeta.VITE_KOFI_SHOP_7D_CODE),
    pass_30d: extractKofiShopDirectLinkCode(envMeta.VITE_KOFI_SHOP_30D_CODE),
  };

  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(KOFI_SHOP_CONFIG_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<KofiShopItemConfig>;
    return {
      single: extractKofiShopDirectLinkCode(parsed.single) || defaults.single,
      pass_7d: extractKofiShopDirectLinkCode(parsed.pass_7d) || defaults.pass_7d,
      pass_30d: extractKofiShopDirectLinkCode(parsed.pass_30d) || defaults.pass_30d,
    };
  } catch {
    return defaults;
  }
}

export function saveStoredKofiShopConfig(config: KofiShopItemConfig): KofiShopItemConfig {
  const normalized: KofiShopItemConfig = {
    single: extractKofiShopDirectLinkCode(config.single),
    pass_7d: extractKofiShopDirectLinkCode(config.pass_7d),
    pass_30d: extractKofiShopDirectLinkCode(config.pass_30d),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(KOFI_SHOP_CONFIG_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage quota errors
    }
  }
  return normalized;
}

// ============================================================================
// 6. PENDING BAYADGATE / REDIRECT CHECKOUT RECOVERY STORAGE
// ============================================================================

export interface PendingCheckoutStorageRecord {
  checkoutId: string;
  checkoutToken: string;
  provider: 'sikatpay' | 'bayadgate' | 'paymongo' | 'kofi';
  orderId?: string | null;
  paymentMethod?: BayadgatePaymentMethod | null;
  checkoutUrl?: string | null;
  passKeyPreview?: string | null;
  plan?: PricingTierPlan | null;
  liveGatewayConfigured?: boolean;
  isKofiLaunchStarter?: boolean;
  bouquetCode?: string | null;
  resumeAction: 'share' | 'png' | 'pass_menu';
  createdAtMs: number;
}

const PENDING_CHECKOUT_STORAGE_KEY = 'sab_pending_checkout_v1';
const PENDING_CHECKOUT_MAX_AGE_MS = 24 * 60 * 60 * 1000;

export function savePendingCheckoutStorage(record: PendingCheckoutStorageRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENDING_CHECKOUT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage errors
  }
}

export function loadPendingCheckoutStorage(nowMs: number = Date.now()): PendingCheckoutStorageRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PENDING_CHECKOUT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingCheckoutStorageRecord>;
    if (!parsed || typeof parsed.checkoutId !== 'string' || typeof parsed.checkoutToken !== 'string') {
      return null;
    }
    if (
      typeof parsed.createdAtMs === 'number' &&
      nowMs - parsed.createdAtMs > PENDING_CHECKOUT_MAX_AGE_MS
    ) {
      window.localStorage.removeItem(PENDING_CHECKOUT_STORAGE_KEY);
      return null;
    }
    return parsed as PendingCheckoutStorageRecord;
  } catch {
    return null;
  }
}

export function clearPendingCheckoutStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PENDING_CHECKOUT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

// ============================================================================
// 7. FOUNDING LAUNCH PROMO (15-LIMIT KO-FI STARTER + PAY-IT-FORWARD GIFT BOX)
// ============================================================================

export const FOUNDING_KOFI_STARTER_DEFAULT_LIMIT = 30;
export const FOUNDING_RECIPIENT_GIFT_DEFAULT_LIMIT = 150;
export const FOUNDING_RECIPIENT_GIFT_MAX_HOPS = 3;
export const FOUNDING_RECIPIENT_GIFT_MIN_STEMS = 3;
export const FOUNDING_RECIPIENT_GIFT_MIN_NOTE_CHARS = 15;

export const KOFI_STARTER_CLAIMED_STORAGE_KEY = 'sab_kofi_launch_starter_claimed_v1';
export const KOFI_STARTER_CLAIMED_AT_STORAGE_KEY = 'sab_kofi_launch_starter_claimed_at_v1';
export const RECIPIENT_GIFT_CLAIMED_STORAGE_KEY = 'sab_recipient_pif_gift_claimed_v1';

export interface FoundingLaunchPromoStatus {
  kofiLaunchEnabled: boolean;
  kofiLaunchMaxLimit: number;
  kofiLaunchClaimedCount: number;
  kofiLaunchRemaining: number;
  kofiLaunchResetAtMs?: number;
  deviceClaimedKofiStarter: boolean;
  isKofiFreeStarterAvailable: boolean;
  recipientGiftEnabled: boolean;
  recipientGiftMaxLimit: number;
  recipientGiftClaimedCount: number;
  recipientGiftRemaining: number;
  recipientGiftResetAtMs?: number;
}

export function hasDeviceClaimedKofiStarter(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(KOFI_STARTER_CLAIMED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function getDeviceClaimedKofiStarterAtMs(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(KOFI_STARTER_CLAIMED_AT_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function markDeviceClaimedKofiStarter(nowMs: number = Date.now()): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KOFI_STARTER_CLAIMED_STORAGE_KEY, '1');
    window.localStorage.setItem(KOFI_STARTER_CLAIMED_AT_STORAGE_KEY, String(Math.round(nowMs)));
  } catch {
    // Ignore storage errors
  }
}

export function clearDeviceClaimedKofiStarter(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(KOFI_STARTER_CLAIMED_STORAGE_KEY);
    window.localStorage.removeItem(KOFI_STARTER_CLAIMED_AT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Reconciles the local browser Ko-fi Starter claim flag against the server's
 * authoritative reset timestamp so an owner "Reset 0/30" cleanly unlocks
 * devices that claimed prior to the reset.
 */
export function syncLocalKofiStarterClaimWithServer(
  launchPromo?: Pick<FoundingLaunchPromoStatus, 'deviceClaimedKofiStarter' | 'kofiLaunchResetAtMs'> | null
): boolean {
  const claimedLocally = hasDeviceClaimedKofiStarter();
  if (!launchPromo) return claimedLocally;
  if (launchPromo.deviceClaimedKofiStarter) return true;
  const resetAtMs = Number(launchPromo.kofiLaunchResetAtMs || 0);
  if (claimedLocally && resetAtMs > 0 && getDeviceClaimedKofiStarterAtMs() < resetAtMs) {
    clearDeviceClaimedKofiStarter();
    return false;
  }
  return claimedLocally;
}

export function hasDeviceClaimedRecipientGift(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(RECIPIENT_GIFT_CLAIMED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markDeviceClaimedRecipientGift(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RECIPIENT_GIFT_CLAIMED_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

export function clearDeviceClaimedRecipientGift(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(RECIPIENT_GIFT_CLAIMED_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function isKofiLaunchStarterPass(
  pass?: Pick<StudioPassRecord, 'paymentReference'> | null
): boolean {
  if (!pass || typeof pass.paymentReference !== 'string') return false;
  return pass.paymentReference.trim().toLowerCase().startsWith('kfl_');
}

export function isSilentRecipientGiftPass(
  pass?: Pick<StudioPassRecord, 'paymentReference'> | null
): boolean {
  if (!pass || typeof pass.paymentReference !== 'string') return false;
  return pass.paymentReference.trim().toLowerCase().startsWith('pif_');
}

export function isFoundingPromoFreePass(
  pass?: Pick<StudioPassRecord, 'paymentReference'> | null
): boolean {
  return isKofiLaunchStarterPass(pass) || isSilentRecipientGiftPass(pass);
}

/**
 * Returns the viral chain hop depth of a pass:
 * - `0` for Owner/Tester seed passes, Paid passes, or Ko-fi Launch Starter passes (`kfl_`)
 * - `1..3` for Pay-It-Forward Recipient Gift passes (`pif_h1_...`, `pif_h2_...`, `pif_h3_...`)
 * - `null` if no valid pass was used
 */
export function extractPassChainHop(
  pass?: Pick<
    StudioPassRecord,
    'passKey' | 'paymentProvider' | 'secondaryDeviceHash' | 'paymentReference'
  > | null
): number | null {
  if (!pass || !isValidPassKeyFormat(pass.passKey)) return null;
  const ref = String(pass.paymentReference || '').trim().toLowerCase();
  if (ref.startsWith('pif_')) {
    const match = ref.match(/^pif_h(\d+)/);
    if (match && match[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed >= 1) {
        return parsed;
      }
    }
    return 1;
  }
  return 0;
}

export function evaluateKofiStarterAvailability(params: {
  enabled?: boolean;
  claimedCount?: number;
  maxLimit?: number;
  deviceAlreadyClaimed?: boolean;
}): {
  available: boolean;
  remaining: number;
  claimedCount: number;
  maxLimit: number;
  reason: 'ELIGIBLE' | 'PROMO_DISABLED' | 'DEVICE_ALREADY_CLAIMED' | 'STOCK_DEPLETED';
} {
  const enabled = params.enabled !== false;
  const maxLimit =
    typeof params.maxLimit === 'number' && Number.isFinite(params.maxLimit) && params.maxLimit >= 0
      ? Math.round(params.maxLimit)
      : FOUNDING_KOFI_STARTER_DEFAULT_LIMIT;
  const claimedCount =
    typeof params.claimedCount === 'number' &&
    Number.isFinite(params.claimedCount) &&
    params.claimedCount >= 0
      ? Math.round(params.claimedCount)
      : 0;
  const remaining = Math.max(0, maxLimit - claimedCount);
  const reason = !enabled
    ? 'PROMO_DISABLED'
    : params.deviceAlreadyClaimed
    ? 'DEVICE_ALREADY_CLAIMED'
    : remaining <= 0
    ? 'STOCK_DEPLETED'
    : 'ELIGIBLE';
  const available = reason === 'ELIGIBLE';
  return {
    available,
    remaining,
    claimedCount,
    maxLimit,
    reason,
  };
}

export function evaluateBouquetRecipientGiftEligibility(params: {
  snapshot?: Partial<Pick<BouquetSnapshot, 'items' | 'card'>> | null;
  pass?: Pick<
    StudioPassRecord,
    'passKey' | 'paymentProvider' | 'secondaryDeviceHash' | 'paymentReference'
  > | null;
  isCuratedSeedBouquet?: boolean;
  maxChainHops?: number;
  minVisibleStems?: number;
  minNoteChars?: number;
}): {
  eligibleToSpawnOffer: boolean;
  nextHop: number;
  visibleStemCount: number;
  noteCharCount: number;
  reason: string;
} {
  const maxHops = params.maxChainHops ?? FOUNDING_RECIPIENT_GIFT_MAX_HOPS;
  const minStems = params.minVisibleStems ?? FOUNDING_RECIPIENT_GIFT_MIN_STEMS;
  const minNote = params.minNoteChars ?? FOUNDING_RECIPIENT_GIFT_MIN_NOTE_CHARS;

  const visibleItems = Array.isArray(params.snapshot?.items)
    ? params.snapshot!.items!.filter((item) => item && !item.hidden)
    : [];
  const visibleStemCount = visibleItems.length;
  const rawMessage = String(params.snapshot?.card?.message || '')
    .replace(/\s+/g, ' ')
    .trim();
  const noteCharCount = rawMessage.length;

  if (visibleStemCount < minStems) {
    return {
      eligibleToSpawnOffer: false,
      nextHop: 0,
      visibleStemCount,
      noteCharCount,
      reason: 'INSUFFICIENT_STEMS',
    };
  }

  if (noteCharCount < minNote) {
    return {
      eligibleToSpawnOffer: false,
      nextHop: 0,
      visibleStemCount,
      noteCharCount,
      reason: 'NOTE_TOO_SHORT',
    };
  }

  const sourceHop = params.isCuratedSeedBouquet ? 0 : extractPassChainHop(params.pass);
  if (sourceHop === null) {
    return {
      eligibleToSpawnOffer: false,
      nextHop: 0,
      visibleStemCount,
      noteCharCount,
      reason: 'NO_ELIGIBLE_SEED_PASS',
    };
  }

  if (sourceHop >= maxHops) {
    return {
      eligibleToSpawnOffer: false,
      nextHop: sourceHop + 1,
      visibleStemCount,
      noteCharCount,
      reason: 'MAX_CHAIN_HOPS_REACHED',
    };
  }

  return {
    eligibleToSpawnOffer: true,
    nextHop: sourceHop + 1,
    visibleStemCount,
    noteCharCount,
    reason: 'ELIGIBLE',
  };
}

export type GiftOpenSource = 'direct_link' | 'showcase_browse' | 'vault' | 'editor_preview' | null;

export function isEligibleRecipientGiftOpenSource(openSource?: GiftOpenSource): boolean {
  return openSource === 'direct_link';
}

export function evaluateRecipientGiftClaimGuard(params: {
  recipientGiftEnabled?: boolean;
  globalClaimedCount?: number;
  globalMaxLimit?: number;
  slotStatus?: 'OPEN' | 'CLAIMED' | null;
  slotHop?: number;
  maxChainHops?: number;
  creatorDeviceHash?: string | null;
  viewerDeviceHash?: string | null;
  viewerCreatedBouquetLocally?: boolean;
  viewerAlreadyClaimedRecipientGift?: boolean;
  isPreviewMode?: boolean;
  openedFromShowcase?: boolean;
  openSource?: GiftOpenSource;
}): {
  canShowAndClaim: boolean;
  reason: string;
  remainingGlobal: number;
} {
  const maxLimit =
    typeof params.globalMaxLimit === 'number' &&
    Number.isFinite(params.globalMaxLimit) &&
    params.globalMaxLimit >= 0
      ? Math.round(params.globalMaxLimit)
      : FOUNDING_RECIPIENT_GIFT_DEFAULT_LIMIT;
  const claimedCount =
    typeof params.globalClaimedCount === 'number' &&
    Number.isFinite(params.globalClaimedCount) &&
    params.globalClaimedCount >= 0
      ? Math.round(params.globalClaimedCount)
      : 0;
  const remainingGlobal = Math.max(0, maxLimit - claimedCount);

  if (params.isPreviewMode) {
    return { canShowAndClaim: false, reason: 'PREVIEW_MODE', remainingGlobal };
  }
  if (
    params.openedFromShowcase === true ||
    (params.openSource !== undefined && !isEligibleRecipientGiftOpenSource(params.openSource))
  ) {
    return { canShowAndClaim: false, reason: 'SHOWCASE_BROWSE_BLOCKED', remainingGlobal };
  }
  if (params.recipientGiftEnabled === false) {
    return { canShowAndClaim: false, reason: 'PROMO_DISABLED', remainingGlobal };
  }
  if (remainingGlobal <= 0) {
    return { canShowAndClaim: false, reason: 'GLOBAL_CAP_REACHED', remainingGlobal: 0 };
  }
  if (params.slotStatus !== 'OPEN') {
    return {
      canShowAndClaim: false,
      reason: params.slotStatus === 'CLAIMED' ? 'BOUQUET_GIFT_ALREADY_CLAIMED' : 'NO_GIFT_SLOT',
      remainingGlobal,
    };
  }
  const maxHops = params.maxChainHops ?? FOUNDING_RECIPIENT_GIFT_MAX_HOPS;
  const hop = params.slotHop ?? 1;
  if (hop < 1 || hop > maxHops) {
    return { canShowAndClaim: false, reason: 'CHAIN_HOP_EXCEEDED', remainingGlobal };
  }
  if (params.viewerCreatedBouquetLocally) {
    return { canShowAndClaim: false, reason: 'CREATOR_SELF_CLAIM_BLOCKED', remainingGlobal };
  }
  if (
    params.creatorDeviceHash &&
    params.viewerDeviceHash &&
    params.creatorDeviceHash.trim() !== '' &&
    params.creatorDeviceHash.trim() === params.viewerDeviceHash.trim()
  ) {
    return { canShowAndClaim: false, reason: 'CREATOR_DEVICE_MATCH', remainingGlobal };
  }
  if (params.viewerAlreadyClaimedRecipientGift) {
    return { canShowAndClaim: false, reason: 'DEVICE_ALREADY_CLAIMED', remainingGlobal };
  }

  return {
    canShowAndClaim: true,
    reason: 'ELIGIBLE',
    remainingGlobal,
  };
}



