import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronsUp,
  Crown,
  Eye,
  EyeOff,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Check,
  Info,
  LayoutGrid,
  Plus,
  Trash2,
  ExternalLink,
  Link2,
} from 'lucide-react';
import {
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
  CustomBouquetTemplate,
  EMPTY_STUDIO_CATALOG_OVERRIDES,
  MAX_CUSTOM_TEMPLATES,
  STUDIO_CATALOG_CATEGORIES,
  StudioCatalogCategory,
  StudioCatalogOverrides,
  applyStudioCatalogOrganization,
  buildEffectivePremiumAssetConfig,
  decodeTemplateCompactPayload,
  encodeTemplateSnapshotPayload,
  generateTemplateAutoSubtitle,
  inspectTemplateSnapshotPremium,
  prepareSnapshotForTemplateCapture,
  resolveStudioTemplates,
  sanitizeStudioCatalogOverrides,
  setLiveStudioCatalogOverrides,
} from '../lib/studioCatalogConfig';
import {
  PREMIUM_ASSET_CONFIG,
  isEnvironmentPremium,
  isFlowerPremium,
  isPhotoStylePremium,
  isRibbonPremium,
  isVoiceStylePremium,
  isWrapPremium,
} from '../lib/monetization';
import {
  decodeBouquetFromHash,
  getShortCodeFromPathname,
  localShortCodeCache,
} from '../lib/shareAndExport';
import { fetchSharedBouquetFromFirestore } from '../lib/firebase';
import { useBouquetStore } from '../store/useBouquetStore';
import { BouquetStage } from './BouquetStage';
import { FlowerRenderer } from './flowers/FlowerRenderer';
import {
  MiniEnvironmentSVG,
  MiniPhotoFrameSVG,
  MiniRibbonBowSVG,
  MiniVoiceKeepsakeSVG,
  MiniWrapConeSVG,
} from './MiniThumbnails';

interface OwnerStudioOrganizerSectionProps {
  adminSessionToken: string | null;
  deviceTokenHash: string;
  isDarkMode: boolean;
  studioCatalogConfig: StudioCatalogOverrides;
  onSyncStudioCatalogConfig: (
    nextConfig: StudioCatalogOverrides,
    nextAnalytics?: unknown
  ) => void;
  onToast: (msg: string) => void;
}

interface OrganizerRowItem {
  id: string;
  label: string;
  subtitle: string;
  defaultPremium: boolean;
  renderThumb: () => React.ReactNode;
}

type OrganizerViewTab = StudioCatalogCategory | 'templates';
type StatusFilter = 'all' | 'visible' | 'hidden' | 'couture' | 'free';

function extractShortCodeCandidate(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;
  if (trimmed.includes('#g=') || trimmed.includes('#b=') || trimmed.includes('#bouquet=')) {
    return null;
  }
  try {
    if (/^https?:\/\//i.test(trimmed)) {
      const urlObj = new URL(trimmed);
      const queryCode =
        urlObj.searchParams.get('c') || urlObj.searchParams.get('code') || '';
      if (/^[0-9A-Za-z_-]{6,24}$/.test(queryCode.trim())) {
        return queryCode.trim();
      }
      const fromPath = getShortCodeFromPathname(urlObj.pathname);
      if (fromPath) return fromPath;
      const lastSeg = urlObj.pathname.split('/').filter(Boolean).pop() || '';
      if (/^[0-9A-Za-z_-]{7,24}$/.test(lastSeg)) return lastSeg;
    }
  } catch {
    // Fall through to bare code check
  }
  const fromRelPath = getShortCodeFromPathname(trimmed);
  if (fromRelPath) return fromRelPath;
  if (/^[0-9A-Za-z_-]{7,24}$/.test(trimmed) && !trimmed.includes('.') && !trimmed.includes('~')) {
    return trimmed;
  }
  return null;
}

function buildCategoryCatalogItems(category: StudioCatalogCategory): OrganizerRowItem[] {
  switch (category) {
    case 'flowers':
      return FLOWER_CATALOG.filter(
        (f) => !f.isFoliage && !f.isFiller && !f.isOther && !f.isSeasonal
      ).map((f) => ({
        id: f.type,
        label: f.shortName || f.name,
        subtitle: f.subtitle,
        defaultPremium: isFlowerPremium(f.type, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <svg viewBox="-64 -68 128 128" className="w-9 h-9 overflow-visible">
            <FlowerRenderer
              type={f.type}
              petalColor={f.defaultPetalColor}
              centerColor={f.defaultCenterColor}
              hideStem
            />
          </svg>
        ),
      }));
    case 'fillers':
      return FLOWER_CATALOG.filter(
        (f) => Boolean(f.isFoliage || f.isFiller) && !f.isOther && !f.isSeasonal
      ).map((f) => ({
        id: f.type,
        label: f.shortName || f.name,
        subtitle: f.subtitle,
        defaultPremium: isFlowerPremium(f.type, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <svg viewBox="-64 -68 128 128" className="w-9 h-9 overflow-visible">
            <FlowerRenderer
              type={f.type}
              petalColor={f.defaultPetalColor}
              centerColor={f.defaultCenterColor}
              hideStem={false}
              stemLength={0.45}
            />
          </svg>
        ),
      }));
    case 'others':
      return FLOWER_CATALOG.filter((f) => Boolean(f.isOther)).map((f) => ({
        id: f.type,
        label: f.shortName || f.name,
        subtitle: f.subtitle,
        defaultPremium: isFlowerPremium(f.type, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <svg viewBox="-64 -68 128 128" className="w-9 h-9 overflow-visible">
            <FlowerRenderer
              type={f.type}
              petalColor={f.defaultPetalColor}
              centerColor={f.defaultCenterColor}
              hideStem
            />
          </svg>
        ),
      }));
    case 'seasonal':
      return FLOWER_CATALOG.filter((f) => Boolean(f.isSeasonal)).map((f) => ({
        id: f.type,
        label: f.shortName || f.name,
        subtitle: f.subtitle,
        defaultPremium: isFlowerPremium(f.type, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <svg viewBox="-64 -68 128 128" className="w-9 h-9 overflow-visible">
            <FlowerRenderer
              type={f.type}
              petalColor={f.defaultPetalColor}
              centerColor={f.defaultCenterColor}
              hideStem
            />
          </svg>
        ),
      }));
    case 'wrappers':
      return WRAPPER_CATALOG.map((w) => ({
        id: w.id,
        label: w.label,
        subtitle: `Default paper ${w.defaultHex}`,
        defaultPremium: isWrapPremium(w.id, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <MiniWrapConeSVG
            styleType={w.id as typeWrapStyle}
            color={w.defaultHex}
            ribbon={w.defaultRibbon}
          />
        ),
      }));
    case 'ribbons':
      return RIBBON_STYLE_CATALOG.map((r) => ({
        id: r.id,
        label: r.label,
        subtitle: r.subtitle,
        defaultPremium: isRibbonPremium(r.id, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <MiniRibbonBowSVG hex={r.defaultHex} styleType={r.id as RibbonStyle} />
        ),
      }));
    case 'environments':
      return ENVIRONMENT_CATALOG.map((e) => ({
        id: e.id,
        label: e.label,
        subtitle: e.subtitle,
        defaultPremium: isEnvironmentPremium(e.id as CanvasEnvironment, PREMIUM_ASSET_CONFIG),
        renderThumb: () => <MiniEnvironmentSVG env={e.id as CanvasEnvironment} />,
      }));
    case 'voices':
      return VOICE_KEEPSAKE_CATALOG.map((v) => ({
        id: v.id,
        label: v.label,
        subtitle: v.subtitle,
        defaultPremium: isVoiceStylePremium(v.id as VoiceKeepsakeStyle, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <MiniVoiceKeepsakeSVG
            styleType={v.id as VoiceKeepsakeStyle}
            primaryColor={v.defaultPrimary}
            accentColor={v.defaultAccent}
          />
        ),
      }));
    case 'photos':
      return PHOTO_FRAME_CATALOG.map((p) => ({
        id: p.id,
        label: p.label,
        subtitle: p.subtitle,
        defaultPremium: isPhotoStylePremium(p.id as PhotoFrameStyle, PREMIUM_ASSET_CONFIG),
        renderThumb: () => (
          <MiniPhotoFrameSVG
            styleType={p.id as PhotoFrameStyle}
            frameColor={p.defaultFrameColor}
            accentColor={p.defaultAccentColor}
          />
        ),
      }));
    default:
      return [];
  }
}

function stableSerializeOverrides(cfg: StudioCatalogOverrides): string {
  const clean = sanitizeStudioCatalogOverrides(cfg);
  return JSON.stringify({
    order: clean.order,
    hidden: clean.hidden,
    premiumOverrides: clean.premiumOverrides,
    customTemplates: clean.customTemplates || [],
    hiddenTemplates: clean.hiddenTemplates || [],
    templateOrder: clean.templateOrder || [],
  });
}

export const OwnerStudioOrganizerSection: React.FC<OwnerStudioOrganizerSectionProps> = ({
  adminSessionToken,
  deviceTokenHash,
  isDarkMode,
  studioCatalogConfig,
  onSyncStudioCatalogConfig,
  onToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<OrganizerViewTab>('flowers');
  const [draftConfig, setDraftConfig] = useState<StudioCatalogOverrides>(() =>
    sanitizeStudioCatalogOverrides(studioCatalogConfig)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isSaving, setIsSaving] = useState(false);

  // Custom Template Builder state
  const [draftTemplateSnapshot, setDraftTemplateSnapshot] = useState<BouquetSnapshot | null>(
    () => {
      const live = useBouquetStore.getState();
      const visibleCount = (live.items || []).filter((i) => !i.hidden).length;
      if (visibleCount > 0) {
        return prepareSnapshotForTemplateCapture({
          items: live.items,
          wrapStyle: live.wrapStyle,
          wrapColor: live.wrapColor,
          ribbonColor: live.ribbonColor,
          ribbonStyle: live.ribbonStyle || 'satin',
          environment: live.environment || 'studio',
          bouquetPose: live.bouquetPose || DEFAULT_BOUQUET_POSE,
          card: live.card,
          voice: live.voice || DEFAULT_VOICE_KEEPSAKE,
          lock: live.lock || DEFAULT_BOUQUET_LOCK,
        });
      }
      return null;
    }
  );
  const [draftTemplateSourceLabel, setDraftTemplateSourceLabel] = useState<string>(() => {
    const live = useBouquetStore.getState();
    return (live.items || []).filter((i) => !i.hidden).length > 0
      ? 'Captured from Studio canvas'
      : '';
  });
  const [importInput, setImportInput] = useState('');
  const [isImportingLink, setIsImportingLink] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateSubtitle, setTemplateSubtitle] = useState('');
  const [templateBuilderNotice, setTemplateBuilderNotice] = useState<string | null>(null);

  // Sync draft when server config changes externally (e.g., manual Sync button)
  const serverFingerprint = useMemo(
    () => stableSerializeOverrides(studioCatalogConfig),
    [studioCatalogConfig]
  );
  const draftFingerprint = useMemo(
    () => stableSerializeOverrides(draftConfig),
    [draftConfig]
  );
  const hasUnsavedChanges = serverFingerprint !== draftFingerprint;

  useEffect(() => {
    setDraftConfig(sanitizeStudioCatalogOverrides(studioCatalogConfig));
  }, [serverFingerprint]);

  const effectiveDraftPremiumConfig = useMemo(
    () => buildEffectivePremiumAssetConfig(PREMIUM_ASSET_CONFIG, draftConfig),
    [draftConfig]
  );

  const isItemPremiumInDraft = (cat: StudioCatalogCategory, id: string): boolean => {
    switch (cat) {
      case 'flowers':
      case 'fillers':
      case 'others':
      case 'seasonal':
        return isFlowerPremium(id as FlowerType, effectiveDraftPremiumConfig);
      case 'wrappers':
        return isWrapPremium(id as typeWrapStyle, effectiveDraftPremiumConfig);
      case 'ribbons':
        return isRibbonPremium(id as RibbonStyle, effectiveDraftPremiumConfig);
      case 'environments':
        return isEnvironmentPremium(id as CanvasEnvironment, effectiveDraftPremiumConfig);
      case 'voices':
        return isVoiceStylePremium(id as VoiceKeepsakeStyle, effectiveDraftPremiumConfig);
      case 'photos':
        return isPhotoStylePremium(id as PhotoFrameStyle, effectiveDraftPremiumConfig);
      default:
        return false;
    }
  };

  const activeCatalogCategory: StudioCatalogCategory =
    activeCategory === 'templates' ? 'flowers' : activeCategory;

  const baseCategoryItems = useMemo(
    () => buildCategoryCatalogItems(activeCatalogCategory),
    [activeCatalogCategory]
  );

  const orderedCategoryItems = useMemo(() => {
    const hasCustomOrder = Boolean(draftConfig.order?.[activeCatalogCategory]?.length);
    const baseSorted = hasCustomOrder
      ? baseCategoryItems
      : activeCatalogCategory === 'flowers' ||
        activeCatalogCategory === 'fillers' ||
        activeCatalogCategory === 'others' ||
        activeCatalogCategory === 'seasonal'
      ? [...baseCategoryItems].sort(
          (a, b) => Number(a.defaultPremium) - Number(b.defaultPremium)
        )
      : baseCategoryItems;

    return applyStudioCatalogOrganization(
      baseSorted,
      (item) => item.id,
      activeCatalogCategory,
      draftConfig,
      { includeHidden: true }
    );
  }, [baseCategoryItems, activeCatalogCategory, draftConfig]);

  const hiddenSetForCategory = useMemo(
    () => new Set(draftConfig.hidden?.[activeCatalogCategory] || []),
    [draftConfig, activeCatalogCategory]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedCategoryItems.filter((item) => {
      const hidden = hiddenSetForCategory.has(item.id);
      const prem = isItemPremiumInDraft(activeCatalogCategory, item.id);
      if (statusFilter === 'visible' && hidden) return false;
      if (statusFilter === 'hidden' && !hidden) return false;
      if (statusFilter === 'couture' && !prem) return false;
      if (statusFilter === 'free' && prem) return false;
      if (q) {
        return (
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    orderedCategoryItems,
    hiddenSetForCategory,
    statusFilter,
    searchQuery,
    activeCatalogCategory,
    effectiveDraftPremiumConfig,
  ]);

  const categoryCounts = useMemo(() => {
    const map: Record<
      StudioCatalogCategory,
      { total: number; hidden: number; couture: number; customized: boolean }
    > = {} as Record<
      StudioCatalogCategory,
      { total: number; hidden: number; couture: number; customized: boolean }
    >;
    for (const catMeta of STUDIO_CATALOG_CATEGORIES) {
      const cat = catMeta.id;
      const items = buildCategoryCatalogItems(cat);
      const hiddenArr = draftConfig.hidden?.[cat] || [];
      const premCount = items.filter((it) => isItemPremiumInDraft(cat, it.id)).length;
      const hasCustom =
        Boolean(draftConfig.order?.[cat]?.length) ||
        hiddenArr.length > 0 ||
        Boolean(
          draftConfig.premiumOverrides?.[cat] &&
            Object.keys(draftConfig.premiumOverrides[cat]!).length > 0
        );
      map[cat] = {
        total: items.length,
        hidden: hiddenArr.length,
        couture: premCount,
        customized: hasCustom,
      };
    }
    return map;
  }, [draftConfig, effectiveDraftPremiumConfig]);

  // Resolved built-in + custom templates in Admin (with automatic Couture detection against effectiveDraftPremiumConfig)
  const resolvedAdminTemplates = useMemo(
    () =>
      resolveStudioTemplates(
        STARTER_TEMPLATES,
        draftConfig,
        effectiveDraftPremiumConfig,
        { includeHidden: true }
      ),
    [draftConfig, effectiveDraftPremiumConfig]
  );

  const templateStats = useMemo(() => {
    const total = resolvedAdminTemplates.length;
    const hidden = resolvedAdminTemplates.filter((t) => t.isHidden).length;
    const couture = resolvedAdminTemplates.filter((t) => t.isPremium).length;
    const customCount = resolvedAdminTemplates.filter((t) => t.isCustom).length;
    const customized =
      customCount > 0 ||
      Boolean(draftConfig.hiddenTemplates?.length) ||
      Boolean(draftConfig.templateOrder?.length);
    return { total, hidden, couture, customCount, customized };
  }, [resolvedAdminTemplates, draftConfig]);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resolvedAdminTemplates.filter((tpl) => {
      if (statusFilter === 'visible' && tpl.isHidden) return false;
      if (statusFilter === 'hidden' && !tpl.isHidden) return false;
      if (statusFilter === 'couture' && !tpl.isPremium) return false;
      if (statusFilter === 'free' && tpl.isPremium) return false;
      if (q) {
        return (
          tpl.name.toLowerCase().includes(q) ||
          tpl.subtitle.toLowerCase().includes(q) ||
          tpl.id.toLowerCase().includes(q) ||
          tpl.premiumAssetLabels.some((lbl) => lbl.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [resolvedAdminTemplates, statusFilter, searchQuery]);

  const draftTemplateInspection = useMemo(
    () =>
      draftTemplateSnapshot
        ? inspectTemplateSnapshotPremium(draftTemplateSnapshot, effectiveDraftPremiumConfig)
        : null,
    [draftTemplateSnapshot, effectiveDraftPremiumConfig]
  );

  const canReorderDirectly = searchQuery.trim() === '' && statusFilter === 'all';

  const persistCatalogConfig = async (
    configToSave: StudioCatalogOverrides,
    successMessage = 'Studio Organizer saved & live in Studio.'
  ): Promise<boolean> => {
    if (!adminSessionToken) {
      onToast('Owner session expired. Please re-enter PIN.');
      return false;
    }
    setIsSaving(true);
    try {
      const cleanPayload = sanitizeStudioCatalogOverrides(configToSave);
      const res = await fetch('/api/payments/verify-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_studio_catalog_config',
          adminSessionToken,
          deviceTokenHash,
          studioCatalogConfig: cleanPayload,
        }),
      });
      const rawText = await res.text();
      let data: Record<string, unknown> = {};
      try {
        data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
      } catch {
        data = {};
      }
      if (!res.ok || !data.ok) {
        onToast(
          (typeof data.message === 'string' && data.message) ||
            'Could not save Studio Organizer settings.'
        );
        return false;
      }
      const persisted = sanitizeStudioCatalogOverrides(
        data.studioCatalogConfig || EMPTY_STUDIO_CATALOG_OVERRIDES
      );
      setLiveStudioCatalogOverrides(persisted);
      setDraftConfig(persisted);
      onSyncStudioCatalogConfig(persisted, data.analytics);
      onToast(successMessage);
      return true;
    } catch {
      onToast('Network error saving Studio Organizer settings.');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const commitOrderList = (nextIds: string[]) => {
    if (activeCategory === 'templates') return;
    setDraftConfig((prev) => ({
      ...prev,
      order: {
        ...prev.order,
        [activeCategory]: nextIds,
      },
    }));
  };

  const handleMoveItem = (id: string, direction: 'up' | 'down' | 'top') => {
    const ids = orderedCategoryItems.map((it) => it.id);
    const idx = ids.indexOf(id);
    if (idx < 0) return;
    if (direction === 'up' && idx > 0) {
      [ids[idx - 1], ids[idx]] = [ids[idx], ids[idx - 1]];
      commitOrderList(ids);
    } else if (direction === 'down' && idx < ids.length - 1) {
      [ids[idx + 1], ids[idx]] = [ids[idx], ids[idx + 1]];
      commitOrderList(ids);
    } else if (direction === 'top' && idx > 0) {
      const [picked] = ids.splice(idx, 1);
      ids.unshift(picked);
      commitOrderList(ids);
    }
  };

  const handleSortFreeFirst = () => {
    if (activeCategory === 'templates') {
      const sortedIds = [...resolvedAdminTemplates]
        .sort((a, b) => Number(a.isPremium) - Number(b.isPremium))
        .map((t) => t.id);
      setDraftConfig((prev) => ({ ...prev, templateOrder: sortedIds }));
      return;
    }
    const sortedIds = [...orderedCategoryItems]
      .sort(
        (a, b) =>
          Number(isItemPremiumInDraft(activeCatalogCategory, a.id)) -
          Number(isItemPremiumInDraft(activeCatalogCategory, b.id))
      )
      .map((it) => it.id);
    commitOrderList(sortedIds);
  };

  const handleTogglePremium = (item: OrganizerRowItem) => {
    if (activeCategory === 'templates') return;
    const currentlyPrem = isItemPremiumInDraft(activeCategory, item.id);
    const nextPrem = !currentlyPrem;
    setDraftConfig((prev) => {
      const nextCatMap = { ...(prev.premiumOverrides?.[activeCategory] || {}) };
      if (nextPrem === item.defaultPremium) {
        delete nextCatMap[item.id];
      } else {
        nextCatMap[item.id] = nextPrem;
      }
      const nextPremiumOverrides = { ...prev.premiumOverrides };
      if (Object.keys(nextCatMap).length > 0) {
        nextPremiumOverrides[activeCategory] = nextCatMap;
      } else {
        delete nextPremiumOverrides[activeCategory];
      }
      return {
        ...prev,
        premiumOverrides: nextPremiumOverrides,
      };
    });
  };

  const handleToggleStudioVisibility = (id: string) => {
    if (activeCategory === 'templates') return;
    setDraftConfig((prev) => {
      const currentHidden = new Set(prev.hidden?.[activeCategory] || []);
      if (currentHidden.has(id)) {
        currentHidden.delete(id);
      } else {
        currentHidden.add(id);
      }
      const nextHidden = { ...prev.hidden };
      if (currentHidden.size > 0) {
        nextHidden[activeCategory] = Array.from(currentHidden);
      } else {
        delete nextHidden[activeCategory];
      }
      return {
        ...prev,
        hidden: nextHidden,
      };
    });
  };

  const handleResetCategoryOrder = () => {
    if (activeCategory === 'templates') {
      setDraftConfig((prev) => ({ ...prev, templateOrder: [] }));
      return;
    }
    setDraftConfig((prev) => {
      const nextOrder = { ...prev.order };
      delete nextOrder[activeCategory];
      return { ...prev, order: nextOrder };
    });
  };

  const handleResetCategoryAll = () => {
    if (activeCategory === 'templates') {
      setDraftConfig((prev) => ({
        ...prev,
        hiddenTemplates: [],
        templateOrder: [],
      }));
      return;
    }
    setDraftConfig((prev) => {
      const nextOrder = { ...prev.order };
      const nextHidden = { ...prev.hidden };
      const nextPrem = { ...prev.premiumOverrides };
      delete nextOrder[activeCategory];
      delete nextHidden[activeCategory];
      delete nextPrem[activeCategory];
      return {
        ...prev,
        order: nextOrder,
        hidden: nextHidden,
        premiumOverrides: nextPrem,
      };
    });
  };

  // =========================================================================
  // TEMPLATE BUILDER & TEMPLATE MANAGEMENT ACTIONS
  // =========================================================================

  const handleCaptureCurrentStudioCanvas = () => {
    setTemplateBuilderNotice(null);
    const live = useBouquetStore.getState();
    const visibleItems = (live.items || []).filter((i) => !i.hidden);
    if (visibleItems.length === 0) {
      setTemplateBuilderNotice(
        'The Studio canvas is currently empty. Arrange blooms in the Studio first, or paste a share link below.'
      );
      return;
    }
    const sanitizedSnap = prepareSnapshotForTemplateCapture({
      items: live.items,
      wrapStyle: live.wrapStyle,
      wrapColor: live.wrapColor,
      ribbonColor: live.ribbonColor,
      ribbonStyle: live.ribbonStyle || 'satin',
      environment: live.environment || 'studio',
      bouquetPose: live.bouquetPose || DEFAULT_BOUQUET_POSE,
      card: live.card,
      voice: live.voice || DEFAULT_VOICE_KEEPSAKE,
      lock: live.lock || DEFAULT_BOUQUET_LOCK,
    });
    setDraftTemplateSnapshot(sanitizedSnap);
    setTemplateSubtitle(generateTemplateAutoSubtitle(sanitizedSnap));
    setDraftTemplateSourceLabel(
      `Captured from Studio canvas (${visibleItems.length} ${
        visibleItems.length === 1 ? 'stem' : 'stems'
      })`
    );
    onToast('Loaded current Studio canvas into template preview.');
  };

  const handleImportTemplateFromLinkOrCode = async () => {
    const raw = importInput.trim();
    setTemplateBuilderNotice(null);
    if (!raw) {
      setTemplateBuilderNotice('Paste a bouquet share link, short code, or compact hash first.');
      return;
    }

    // 1. Try direct hash or raw compact payload decode first
    const directDecoded = decodeTemplateCompactPayload(raw);
    if (directDecoded && directDecoded.items.length > 0) {
      const sanitizedSnap = prepareSnapshotForTemplateCapture(directDecoded);
      setDraftTemplateSnapshot(sanitizedSnap);
      setTemplateSubtitle(generateTemplateAutoSubtitle(sanitizedSnap));
      setDraftTemplateSourceLabel('Imported from compact bouquet code');
      onToast('Loaded bouquet arrangement into template preview.');
      return;
    }

    // 2. Try resolving short link / short code via cache -> /api/shorten?c=<code> -> Firestore
    const code = extractShortCodeCandidate(raw);
    if (!code) {
      setTemplateBuilderNotice(
        'Could not recognize that bouquet link or payload. Paste a sendabouquet.online share link, #g= / #b= hash, or compact code.'
      );
      return;
    }

    setIsImportingLink(true);
    try {
      let payloadStr =
        localShortCodeCache.get(code) ||
        (typeof window !== 'undefined' ? window.localStorage.getItem(`bq_short_${code}`) : null) ||
        '';

      if (!payloadStr) {
        try {
          const resp = await fetch(`/api/shorten?c=${encodeURIComponent(code)}`);
          if (resp.ok) {
            const json = (await resp.json().catch(() => null)) as { payload?: string } | null;
            if (json?.payload) {
              payloadStr = json.payload;
            }
          }
        } catch {
          // Fall back to fetchSharedBouquetFromFirestore
        }
      }

      if (!payloadStr) {
        const record = await fetchSharedBouquetFromFirestore(code, { skipApi: true });
        if (record?.payload) {
          payloadStr = record.payload;
        }
      }

      if (!payloadStr) {
        setTemplateBuilderNotice(
          `No bouquet arrangement was found for code "${code}". Check the link and try again.`
        );
        return;
      }

      const decoded =
        decodeBouquetFromHash(payloadStr) || decodeTemplateCompactPayload(payloadStr);
      if (!decoded || !Array.isArray(decoded.items) || decoded.items.length === 0) {
        setTemplateBuilderNotice('The imported link could not be decoded into stems.');
        return;
      }

      const sanitizedSnap = prepareSnapshotForTemplateCapture(decoded);
      setDraftTemplateSnapshot(sanitizedSnap);
      setTemplateSubtitle(generateTemplateAutoSubtitle(sanitizedSnap));
      setDraftTemplateSourceLabel(`Imported from link /${code}`);
      onToast('Imported bouquet arrangement into template preview.');
    } catch {
      setTemplateBuilderNotice('Could not reach the server to resolve that short link.');
    } finally {
      setIsImportingLink(false);
    }
  };

  const handleAddCustomTemplate = async () => {
    setTemplateBuilderNotice(null);
    if (!draftTemplateSnapshot || (draftTemplateSnapshot.items || []).length === 0) {
      setTemplateBuilderNotice(
        'Load an arrangement from the Studio canvas or a share link before adding a template.'
      );
      return;
    }
    const cleanName = templateName.trim().slice(0, 48);
    if (!cleanName) {
      setTemplateBuilderNotice('Enter a short Template Name (for example, Parisian Rosewater).');
      return;
    }
    const existingCustom = draftConfig.customTemplates || [];
    if (existingCustom.length >= MAX_CUSTOM_TEMPLATES) {
      setTemplateBuilderNotice(
        `Maximum of ${MAX_CUSTOM_TEMPLATES} custom templates reached. Remove an older custom template to add another.`
      );
      return;
    }

    const compactPayload = encodeTemplateSnapshotPayload(draftTemplateSnapshot, {
      sanitizePrivateFields: true,
    });
    if (!compactPayload || compactPayload.length > 16000) {
      setTemplateBuilderNotice(
        'This arrangement exceeds the 16,000-character compact template limit. Simplify the stems and try again.'
      );
      return;
    }

    const newId = `tpl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const autoSubtitle = generateTemplateAutoSubtitle(draftTemplateSnapshot);
    const newTemplate: CustomBouquetTemplate = {
      id: newId,
      name: cleanName,
      subtitle: (templateSubtitle.trim() || autoSubtitle).slice(0, 90),
      badgeColor: '#B4846C',
      compactPayload,
      createdAt: new Date().toISOString(),
    };

    const nextConfig: StudioCatalogOverrides = sanitizeStudioCatalogOverrides({
      ...draftConfig,
      customTemplates: [...existingCustom, newTemplate],
      templateOrder: draftConfig.templateOrder?.length
        ? [...draftConfig.templateOrder, newId]
        : undefined,
    });

    setDraftConfig(nextConfig);
    setTemplateName('');
    setTemplateSubtitle('');
    setImportInput('');

    if (adminSessionToken) {
      await persistCatalogConfig(nextConfig, `Added "${cleanName}" & saved live to Studio.`);
    } else {
      onToast(`Added "${cleanName}" to draft. Save changes to publish.`);
    }
  };

  const handleMoveTemplate = (id: string, direction: 'up' | 'down' | 'top') => {
    const ids = resolvedAdminTemplates.map((t) => t.id);
    const idx = ids.indexOf(id);
    if (idx < 0) return;
    if (direction === 'up' && idx > 0) {
      [ids[idx - 1], ids[idx]] = [ids[idx], ids[idx - 1]];
      setDraftConfig((prev) => ({ ...prev, templateOrder: ids }));
    } else if (direction === 'down' && idx < ids.length - 1) {
      [ids[idx + 1], ids[idx]] = [ids[idx], ids[idx + 1]];
      setDraftConfig((prev) => ({ ...prev, templateOrder: ids }));
    } else if (direction === 'top' && idx > 0) {
      const [picked] = ids.splice(idx, 1);
      ids.unshift(picked);
      setDraftConfig((prev) => ({ ...prev, templateOrder: ids }));
    }
  };

  const handleToggleTemplateVisibility = (id: string) => {
    setDraftConfig((prev) => {
      const current = new Set(prev.hiddenTemplates || []);
      if (current.has(id)) {
        current.delete(id);
      } else {
        current.add(id);
      }
      return {
        ...prev,
        hiddenTemplates: Array.from(current),
      };
    });
  };

  const handleDeleteCustomTemplate = (id: string, name: string) => {
    setDraftConfig((prev) => ({
      ...prev,
      customTemplates: (prev.customTemplates || []).filter((t) => t.id !== id),
      hiddenTemplates: (prev.hiddenTemplates || []).filter((hid) => hid !== id),
      templateOrder: (prev.templateOrder || []).filter((oid) => oid !== id),
    }));
    onToast(`Removed "${name}" from draft. Click Save to publish.`);
  };

  const handleLoadTemplateIntoStudio = (snapshot: BouquetSnapshot, name: string) => {
    const current = useBouquetStore.getState();
    if (!current.isSharedViewSnapshot) {
      current.commitHistorySnapshot();
    }
    const savedPast = useBouquetStore.getState().past;
    const normalized: BouquetSnapshot = {
      ...snapshot,
      items: (snapshot.items || []).map((it, idx) => ({
        ...it,
        id: `adm-load-${Date.now()}-${idx}`,
        locked: false,
      })),
    };
    current.loadSnapshot(normalized);
    useBouquetStore.setState({
      past: savedPast,
      future: [],
      selectedId: null,
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('sab:load-template-into-studio', {
          detail: { snapshot: normalized, name },
        })
      );
    }
    onToast(`Loaded "${name}" into Studio canvas.`);
  };

  const handleDiscard = () => {
    setDraftConfig(sanitizeStudioCatalogOverrides(studioCatalogConfig));
    onToast('Discarded unsaved Studio Organizer edits.');
  };

  const handleSave = async () => {
    await persistCatalogConfig(draftConfig);
  };

  const activeCategoryMeta =
    STUDIO_CATALOG_CATEGORIES.find((c) => c.id === activeCatalogCategory) ||
    STUDIO_CATALOG_CATEGORIES[0];

  const cardSurface = isDarkMode
    ? 'bg-[#352C29] border-[#5E4E49]/85 border-dashed'
    : 'bg-[#FFFDF9] border-[#DECBB9] border-dashed';
  const hairlineBorder = isDarkMode ? 'border-[#5E4E49]/70' : 'border-[#DECBB9]/85';
  const subtleBg = isDarkMode ? 'bg-[#2B2321]/70' : 'bg-[#FAF4EE]/85';
  const inputSurface = isDarkMode
    ? 'bg-[#2B2321] border-[#5E4E49] focus:border-[#E6B89C] text-[#FBF6F1]'
    : 'bg-[#FAF4EE] border-[#DECBB9] focus:border-[#6E4434] text-[#2A201D]';

  return (
    <div className="space-y-5 animate-[fadeIn_180ms_ease-out]" data-testid="owner-studio-organizer">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl sm:text-3xl font-medium"
          >
            Studio Organizer
          </h1>
          <p className="text-xs opacity-65 mt-0.5">
            Reorder flowers &amp; templates, manage Couture vs. Free tiers, or curate Studio visibility.
          </p>
        </div>
        {hasUnsavedChanges && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={isSaving}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5`}
            >
              Discard
            </button>
            <button
              type="button"
              data-testid="studio-organizer-save-top-btn"
              onClick={handleSave}
              disabled={isSaving}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-opacity disabled:opacity-50 ${
                isDarkMode
                  ? 'bg-[#E6B89C] text-[#231C18]'
                  : 'bg-[#6E4434] text-[#FFFDF9]'
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Studio-Only Visibility Guarantee Banner */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs ${cardSurface}`}
      >
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#B4846C]" />
        <p className="opacity-80 leading-relaxed">
          <span className="font-semibold">Studio-only visibility:</span> Hiding an asset or template removes it from the Studio creator picker only. Existing shared bouquet links, Saved Bouquets, and the Shared Creations gallery continue rendering hidden blooms, wraps, and scenes intact.
        </p>
      </div>

      {/* Category & Templates Selector Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          type="button"
          data-testid="organizer-cat-templates"
          onClick={() => {
            setActiveCategory('templates');
            setSearchQuery('');
            setStatusFilter('all');
          }}
          className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
            activeCategory === 'templates'
              ? isDarkMode
                ? 'bg-[#E6B89C] text-[#231C18] border-[#E6B89C]'
                : 'bg-[#6E4434] text-[#FFFDF9] border-[#6E4434]'
              : `${cardSurface} opacity-85 hover:opacity-100`
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
          <span>Templates</span>
          <span className="text-[10.5px] font-mono tabular-nums opacity-75">
            {templateStats.total}
          </span>
          {templateStats.customized && (
            <span
              title="Customized"
              className={`w-1.5 h-1.5 rounded-full ${
                activeCategory === 'templates' ? 'bg-current' : 'bg-[#B4846C]'
              }`}
            />
          )}
        </button>

        {STUDIO_CATALOG_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          const stats = categoryCounts[cat.id];
          return (
            <button
              key={cat.id}
              type="button"
              data-testid={`organizer-cat-${cat.id}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                active
                  ? isDarkMode
                    ? 'bg-[#E6B89C] text-[#231C18] border-[#E6B89C]'
                    : 'bg-[#6E4434] text-[#FFFDF9] border-[#6E4434]'
                  : `${cardSurface} opacity-80 hover:opacity-100`
              }`}
            >
              <span>{cat.shortLabel}</span>
              <span className="text-[10.5px] font-mono tabular-nums opacity-75">
                {stats?.total ?? 0}
              </span>
              {stats?.customized && (
                <span
                  title="Customized"
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-current' : 'bg-[#B4846C]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          TEMPLATES MANAGER VIEW (Add New Template + Built-in & Custom List)
          ===================================================================== */}
      {activeCategory === 'templates' ? (
        <div className="space-y-5">
          {/* 1. ADD NEW TEMPLATE STATIONERY CARD */}
          <div
            data-testid="organizer-template-builder"
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardSurface}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-dashed border-current/15">
              <div>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl font-medium"
                >
                  Add New Template
                </h2>
                <p className="text-xs opacity-65 mt-0.5">
                  Capture the live Studio canvas or import any bouquet link. Personal audio &amp; locks are stripped automatically.
                </p>
              </div>
              <span className="text-[11px] font-mono tabular-nums opacity-60 shrink-0">
                {draftConfig.customTemplates?.length ?? 0} / {MAX_CUSTOM_TEMPLATES} custom slots
              </span>
            </div>

            {/* Source Capture Controls: 1-Click Canvas OR Share Link Import */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              <button
                type="button"
                data-testid="template-capture-canvas-btn"
                onClick={handleCaptureCurrentStudioCanvas}
                className={`lg:col-span-4 px-3.5 py-2.5 rounded-xl border border-dashed text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  isDarkMode
                    ? 'bg-[#2B2321] border-[#E6B89C]/55 text-[#E6B89C] hover:bg-[#2B2321]/90'
                    : 'bg-[#FAF4EE] border-[#B4846C] text-[#6E4434] hover:bg-[#F3E9DF]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                <span>Use Current Studio Canvas</span>
              </button>

              <div className="lg:col-span-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Link2 className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45 pointer-events-none" />
                  <input
                    type="text"
                    data-testid="template-import-input"
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleImportTemplateFromLinkOrCode();
                      }
                    }}
                    placeholder="Import from Share Link or Code (https://www.sendabouquet.online/..., #g=..., or code)"
                    className={`w-full pl-8 pr-3 py-2 rounded-xl border border-dashed text-xs focus:outline-none ${inputSurface}`}
                  />
                </div>
                <button
                  type="button"
                  data-testid="template-import-btn"
                  onClick={handleImportTemplateFromLinkOrCode}
                  disabled={isImportingLink}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer shrink-0 transition-colors disabled:opacity-50 ${hairlineBorder} hover:bg-current/5`}
                >
                  {isImportingLink ? 'Loading...' : 'Load'}
                </button>
              </div>
            </div>

            {templateBuilderNotice && (
              <div
                role="status"
                data-testid="template-builder-notice"
                className={`rounded-xl border border-dashed px-3.5 py-2.5 text-xs ${
                  isDarkMode
                    ? 'bg-[#2B2321] border-[#B4846C]/60 text-[#E6B89C]'
                    : 'bg-[#FAF4EE] border-[#B4846C]/70 text-[#6E4434]'
                }`}
              >
                {templateBuilderNotice}
              </div>
            )}

            {/* Preview + Auto-Tier Detection + Metadata Form */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
              {/* Live Miniature BouquetStage Preview */}
              <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-dashed p-3 gap-2 min-h-[200px] border-current/15">
                {draftTemplateSnapshot ? (
                  <>
                    <div
                      className={`w-32 h-40 rounded-2xl border overflow-hidden flex items-center justify-center pointer-events-none select-none ${
                        isDarkMode
                          ? 'bg-[#2B2321] border-[#5E4E49]'
                          : 'bg-[#FAF4EE] border-[#DECBB9]'
                      }`}
                    >
                      <BouquetStage
                        isPreviewMode={true}
                        isDarkMode={isDarkMode}
                        snapshotOverride={draftTemplateSnapshot}
                        instanceIdPrefix="admin-draft-tpl-"
                        isCardThumbnail={true}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-[11px] font-mono tabular-nums opacity-70">
                        {(draftTemplateSnapshot.items || []).filter((i) => !i.hidden).length} stems ·{' '}
                        {WRAPPER_CATALOG.find((w) => w.id === draftTemplateSnapshot.wrapStyle)
                          ?.label || draftTemplateSnapshot.wrapStyle}
                      </p>
                      {draftTemplateSourceLabel && (
                        <p className="text-[10.5px] opacity-55 mt-0.5">
                          {draftTemplateSourceLabel}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <p
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-base italic opacity-55 text-center px-3"
                  >
                    Arrange a bouquet in the Studio or paste a share link above to preview it here.
                  </p>
                )}
              </div>

              {/* Automatic Tier Banner + Inputs */}
              <div className="md:col-span-8 space-y-3.5">
                {/* Automatic Tier Detection Banner */}
                {draftTemplateSnapshot && draftTemplateInspection && (
                  <div
                    data-testid="template-auto-tier-banner"
                    className={`rounded-xl border border-dashed px-3.5 py-2.5 flex items-start gap-2.5 text-xs ${
                      draftTemplateInspection.isPremium
                        ? isDarkMode
                          ? 'bg-amber-400/10 border-amber-400/40 text-amber-100'
                          : 'bg-amber-50/80 border-amber-300/90 text-amber-950'
                        : isDarkMode
                        ? 'bg-emerald-400/10 border-emerald-400/35 text-emerald-100'
                        : 'bg-emerald-50/75 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {draftTemplateInspection.isPremium ? (
                      <Crown className="w-4 h-4 shrink-0 mt-0.5 text-[#B4846C]" />
                    ) : (
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-0.5 leading-relaxed">
                      <p className="font-semibold">
                        {draftTemplateInspection.isPremium
                          ? 'Couture Template (Auto-detected)'
                          : 'Free Template'}
                      </p>
                      <p className="opacity-85">
                        {draftTemplateInspection.isPremium
                          ? `Automatically marked Couture because it uses: ${draftTemplateInspection.premiumAssetLabels.join(
                              ', '
                            )}.`
                          : 'Uses only signature free botanicals, wrap, ribbon, and background.'}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="admin-template-name"
                      className="block text-xs font-medium opacity-80"
                    >
                      Template Name
                    </label>
                    <input
                      id="admin-template-name"
                      type="text"
                      maxLength={48}
                      data-testid="template-name-input"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                      placeholder="Parisian Rosewater"
                      className={`w-full px-3 py-2 rounded-xl border border-dashed text-xs focus:outline-none ${inputSurface}`}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="admin-template-subtitle"
                        className="block text-xs font-medium opacity-80"
                      >
                        Short Summary (auto-filled)
                      </label>
                      {draftTemplateSnapshot && (
                        <button
                          type="button"
                          onClick={() =>
                            setTemplateSubtitle(
                              generateTemplateAutoSubtitle(draftTemplateSnapshot)
                            )
                          }
                          className="text-[11px] font-medium text-[#B4846C] hover:underline cursor-pointer"
                        >
                          Auto-write
                        </button>
                      )}
                    </div>
                    <input
                      id="admin-template-subtitle"
                      type="text"
                      maxLength={90}
                      data-testid="template-subtitle-input"
                      value={templateSubtitle}
                      onChange={(e) => setTemplateSubtitle(e.target.value)}
                      placeholder="Auto-generated from blooms & wrap"
                      className={`w-full px-3 py-2 rounded-xl border border-dashed text-xs focus:outline-none ${inputSurface}`}
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    data-testid="template-add-btn"
                    disabled={isSaving}
                    onClick={handleAddCustomTemplate}
                    className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-opacity disabled:opacity-50 shrink-0 ${
                      isDarkMode
                        ? 'bg-[#E6B89C] text-[#231C18]'
                        : 'bg-[#6E4434] text-[#FFFDF9]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isSaving ? 'Saving...' : 'Add to Templates'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. TEMPLATE LIST MANAGEMENT CARD */}
          <div
            data-testid="organizer-template-list"
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardSurface}`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-dashed border-current/15">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-xl font-medium"
                  >
                    Studio Templates
                  </h2>
                  <span className="text-[11px] font-mono tabular-nums opacity-60">
                    {templateStats.total} total · {templateStats.customCount} custom ·{' '}
                    {templateStats.couture} Couture · {templateStats.hidden} hidden
                  </span>
                </div>
                <p className="text-xs opacity-60 mt-0.5">
                  Couture vs. Free tier badges update automatically whenever any bloom, wrap, ribbon, or scene changes tier.
                </p>
              </div>

              <div className="flex items-center flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={handleSortFreeFirst}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Free First</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetCategoryOrder}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5`}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Order</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetCategoryAll}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5 opacity-80 hover:opacity-100`}
                >
                  Show All &amp; Reset Order
                </button>
              </div>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates or Couture assets..."
                  className={`w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs focus:outline-none ${inputSurface}`}
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'visible', label: 'In Studio' },
                    { id: 'hidden', label: 'Hidden' },
                    { id: 'couture', label: 'Couture' },
                    { id: 'free', label: 'Free' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${
                      statusFilter === f.id
                        ? isDarkMode
                          ? 'bg-[#E6B89C]/20 text-[#E6B89C] border border-[#E6B89C]/45'
                          : 'bg-[#6E4434]/12 text-[#6E4434] border border-[#6E4434]/35'
                        : 'border border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {!canReorderDirectly && (
              <p className="text-[11px] opacity-60 italic">
                Clear search &amp; set filter to “All” to adjust template display order.
              </p>
            )}

            {/* Template Rows */}
            {filteredTemplates.length === 0 ? (
              <div
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="py-10 text-center italic text-base opacity-55"
              >
                No templates match this filter.
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTemplates.map((tpl) => {
                  const rankIdx = resolvedAdminTemplates.findIndex((t) => t.id === tpl.id);
                  const isFirst = rankIdx <= 0;
                  const isLast = rankIdx >= resolvedAdminTemplates.length - 1;

                  return (
                    <div
                      key={tpl.id}
                      data-testid={`organizer-template-row-${tpl.id}`}
                      className={`rounded-xl border px-3 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 transition-opacity ${hairlineBorder} ${
                        tpl.isHidden ? `${subtleBg} opacity-65 border-dashed` : subtleBg
                      }`}
                    >
                      {/* Left: Rank + Live Mini BouquetStage + Info */}
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 text-center text-[11px] font-mono tabular-nums opacity-50 shrink-0">
                          #{rankIdx + 1}
                        </span>
                        <div
                          className={`w-13 h-16 rounded-xl border overflow-hidden flex items-center justify-center shrink-0 pointer-events-none select-none ${
                            isDarkMode
                              ? 'bg-[#352C29] border-[#5E4E49]/75'
                              : 'bg-[#FFFDF9] border-[#DECBB9]'
                          }`}
                        >
                          <BouquetStage
                            isPreviewMode={true}
                            isDarkMode={isDarkMode}
                            snapshotOverride={tpl.snapshot}
                            instanceIdPrefix={`org-tpl-${tpl.id.replace(/[^a-zA-Z0-9_-]/g, '')}-`}
                            isCardThumbnail={true}
                          />
                        </div>

                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              style={{ fontFamily: "'Cormorant Garamond', serif" }}
                              className="text-base font-semibold leading-tight truncate"
                            >
                              {tpl.name}
                            </span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded border border-dashed ${hairlineBorder} opacity-75`}
                            >
                              {tpl.isCustom ? 'Custom' : 'Built-in'}
                            </span>
                            <span className="text-[10.5px] font-mono tabular-nums opacity-50">
                              {tpl.stemCount} {tpl.stemCount === 1 ? 'stem' : 'stems'}
                            </span>
                          </div>
                          {tpl.subtitle && (
                            <p className="text-[11px] opacity-70 truncate">{tpl.subtitle}</p>
                          )}
                          <p className="text-[10.5px] opacity-65 truncate">
                            {tpl.isPremium
                              ? `Auto-detected Couture: ${tpl.premiumAssetLabels.join(', ')}`
                              : 'Auto-detected Free: signature free assets only'}
                          </p>
                        </div>
                      </div>

                      {/* Right: Auto-Tier Badge + Reorder + Load into Studio + Hide/Show + Delete */}
                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-1.5 sm:gap-2 w-full lg:w-auto lg:shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-current/8">
                        {/* Auto-detected Tier Pill */}
                        <span
                          data-testid={`organizer-template-tier-${tpl.id}`}
                          title={
                            tpl.isPremium
                              ? `Automatically Couture (${tpl.premiumAssetLabels.join(', ')})`
                              : 'Automatically Free'
                          }
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap ${
                            tpl.isPremium
                              ? isDarkMode
                                ? 'bg-amber-400/15 border-amber-400/45 text-amber-200'
                                : 'bg-amber-50 border-amber-300 text-amber-900'
                              : isDarkMode
                              ? 'bg-emerald-400/10 border-emerald-400/35 text-emerald-200'
                              : 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
                          }`}
                        >
                          {tpl.isPremium ? (
                            <>
                              <Crown className="w-3 h-3 shrink-0" />
                              <span>Couture</span>
                            </>
                          ) : (
                            <>
                              <Check className="w-3 h-3 shrink-0" />
                              <span>Free</span>
                            </>
                          )}
                        </span>

                        {/* Reorder Cluster */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            title="Move to Top"
                            aria-label={`Move ${tpl.name} to top`}
                            disabled={!canReorderDirectly || isFirst}
                            onClick={() => handleMoveTemplate(tpl.id, 'top')}
                            className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                          >
                            <ChevronsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Move Up"
                            aria-label={`Move ${tpl.name} up`}
                            disabled={!canReorderDirectly || isFirst}
                            onClick={() => handleMoveTemplate(tpl.id, 'up')}
                            className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Move Down"
                            aria-label={`Move ${tpl.name} down`}
                            disabled={!canReorderDirectly || isLast}
                            onClick={() => handleMoveTemplate(tpl.id, 'down')}
                            className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Load into Studio + Visibility + Delete */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            data-testid={`organizer-template-load-${tpl.id}`}
                            onClick={() => handleLoadTemplateIntoStudio(tpl.snapshot, tpl.name)}
                            title="Load into Studio canvas to customize"
                            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${hairlineBorder} hover:bg-current/5`}
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>Load into Studio</span>
                          </button>

                          <button
                            type="button"
                            data-testid={`organizer-template-vis-${tpl.id}`}
                            onClick={() => handleToggleTemplateVisibility(tpl.id)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 cursor-pointer transition-colors min-w-[84px] justify-center whitespace-nowrap ${
                              tpl.isHidden
                                ? isDarkMode
                                  ? 'bg-[#2B2321] border-[#B4846C]/55 text-[#E6B89C] border-dashed'
                                  : 'bg-[#FAF4EE] border-[#B4846C]/65 text-[#6E4434] border-dashed'
                                : `${hairlineBorder} opacity-85 hover:opacity-100 hover:bg-current/5`
                            }`}
                          >
                            {tpl.isHidden ? (
                              <>
                                <EyeOff className="w-3 h-3 shrink-0" />
                                <span>Hidden</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3 h-3 shrink-0" />
                                <span>In Studio</span>
                              </>
                            )}
                          </button>

                          {tpl.isCustom && (
                            <button
                              type="button"
                              data-testid={`organizer-template-delete-${tpl.id}`}
                              title={`Delete custom template ${tpl.name}`}
                              aria-label={`Delete custom template ${tpl.name}`}
                              onClick={() => handleDeleteCustomTemplate(tpl.id, tpl.name)}
                              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${hairlineBorder} opacity-75 hover:opacity-100 hover:bg-current/5`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Active Catalog Category Workspace Card */
        <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardSurface}`}>
          {/* Category Title + Stats + Quick Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-dashed border-current/15">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl font-medium"
                >
                  {activeCategoryMeta.label}
                </h2>
                <span className="text-[11px] font-mono tabular-nums opacity-60">
                  {categoryCounts[activeCatalogCategory]?.total ?? 0} total ·{' '}
                  {categoryCounts[activeCatalogCategory]?.couture ?? 0} Couture ·{' '}
                  {categoryCounts[activeCatalogCategory]?.hidden ?? 0} hidden
                </span>
              </div>
              <p className="text-xs opacity-60 mt-0.5">{activeCategoryMeta.description}</p>
            </div>

            <div className="flex items-center flex-wrap gap-1.5">
              <button
                type="button"
                onClick={handleSortFreeFirst}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Free First</span>
              </button>
              <button
                type="button"
                onClick={handleResetCategoryOrder}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5`}
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Order</span>
              </button>
              <button
                type="button"
                onClick={handleResetCategoryAll}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer transition-colors ${hairlineBorder} hover:bg-current/5 opacity-80 hover:opacity-100`}
              >
                Reset Category
              </button>
            </div>
          </div>

          {/* Search + Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeCategoryMeta.label.toLowerCase()}...`}
                className={`w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs focus:outline-none ${inputSurface}`}
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'visible', label: 'In Studio' },
                  { id: 'hidden', label: 'Hidden' },
                  { id: 'couture', label: 'Couture' },
                  { id: 'free', label: 'Free' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${
                    statusFilter === f.id
                      ? isDarkMode
                        ? 'bg-[#E6B89C]/20 text-[#E6B89C] border border-[#E6B89C]/45'
                        : 'bg-[#6E4434]/12 text-[#6E4434] border border-[#6E4434]/35'
                      : 'border border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {!canReorderDirectly && (
            <p className="text-[11px] opacity-60 italic">
              Clear search &amp; set filter to “All” to adjust display order.
            </p>
          )}

          {/* Item Rows */}
          {filteredItems.length === 0 ? (
            <div
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="py-10 text-center italic text-base opacity-55"
            >
              No items match this filter.
            </div>
          ) : (
            <div className="space-y-2">
              {filteredItems.map((item) => {
                const rankIdx = orderedCategoryItems.findIndex((o) => o.id === item.id);
                const isHidden = hiddenSetForCategory.has(item.id);
                const isPremium = isItemPremiumInDraft(activeCatalogCategory, item.id);
                const tierCustomized = isPremium !== item.defaultPremium;
                const isFirst = rankIdx <= 0;
                const isLast = rankIdx >= orderedCategoryItems.length - 1;

                return (
                  <div
                    key={item.id}
                    data-testid={`organizer-item-${activeCatalogCategory}-${item.id}`}
                    className={`rounded-xl border px-3 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-opacity ${hairlineBorder} ${
                      isHidden ? `${subtleBg} opacity-65 border-dashed` : subtleBg
                    }`}
                  >
                    {/* Left: Rank + Live SVG Thumb + Name */}
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center text-[11px] font-mono tabular-nums opacity-50 shrink-0">
                        #{rankIdx + 1}
                      </span>
                      <div
                        className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 overflow-hidden ${
                          isDarkMode
                            ? 'bg-[#352C29] border-[#5E4E49]/70'
                            : 'bg-white border-[#DECBB9]'
                        }`}
                      >
                        {item.renderThumb()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold truncate">{item.label}</span>
                          <span className="text-[10px] font-mono opacity-45">{item.id}</span>
                          {tierCustomized && (
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                isDarkMode
                                  ? 'bg-[#E6B89C]/20 text-[#E6B89C]'
                                  : 'bg-[#6E4434]/12 text-[#6E4434]'
                              }`}
                            >
                              Edited
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] opacity-60 truncate mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>

                    {/* Right: Reorder + Premium Toggle + Studio Visibility Toggle */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-current/8">
                      {/* Reorder Cluster */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          title="Move to Top"
                          aria-label={`Move ${item.label} to top`}
                          disabled={!canReorderDirectly || isFirst}
                          onClick={() => handleMoveItem(item.id, 'top')}
                          className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                        >
                          <ChevronsUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Move Up"
                          aria-label={`Move ${item.label} up`}
                          disabled={!canReorderDirectly || isFirst}
                          onClick={() => handleMoveItem(item.id, 'up')}
                          className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Move Down"
                          aria-label={`Move ${item.label} down`}
                          disabled={!canReorderDirectly || isLast}
                          onClick={() => handleMoveItem(item.id, 'down')}
                          className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${hairlineBorder} hover:bg-current/5`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Tier Toggle: Couture vs Free */}
                        <button
                          type="button"
                          data-testid={`organizer-tier-${activeCatalogCategory}-${item.id}`}
                          onClick={() => handleTogglePremium(item)}
                          className={`px-2 sm:px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors min-w-[72px] sm:min-w-[82px] justify-center whitespace-nowrap ${
                            isPremium
                              ? isDarkMode
                                ? 'bg-amber-400/15 border-amber-400/45 text-amber-200 hover:bg-amber-400/25'
                                : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                              : isDarkMode
                              ? 'bg-emerald-400/10 border-emerald-400/35 text-emerald-200 hover:bg-emerald-400/20'
                              : 'bg-emerald-50/80 border-emerald-200 text-emerald-800 hover:bg-emerald-100/70'
                          }`}
                        >
                          {isPremium ? (
                            <>
                              <Crown className="w-3 h-3 shrink-0" />
                              <span>Couture</span>
                            </>
                          ) : (
                            <>
                              <Check className="w-3 h-3 shrink-0" />
                              <span>Free</span>
                            </>
                          )}
                        </button>

                        {/* Studio Visibility Toggle */}
                        <button
                          type="button"
                          data-testid={`organizer-vis-${activeCatalogCategory}-${item.id}`}
                          onClick={() => handleToggleStudioVisibility(item.id)}
                          className={`px-2 sm:px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors min-w-[80px] sm:min-w-[90px] justify-center whitespace-nowrap ${
                            isHidden
                              ? isDarkMode
                                ? 'bg-[#2B2321] border-[#B4846C]/55 text-[#E6B89C] border-dashed'
                                : 'bg-[#FAF4EE] border-[#B4846C]/65 text-[#6E4434] border-dashed'
                              : `${hairlineBorder} opacity-85 hover:opacity-100 hover:bg-current/5`
                          }`}
                        >
                          {isHidden ? (
                            <>
                              <EyeOff className="w-3 h-3 shrink-0" />
                              <span>Hidden</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3 shrink-0" />
                              <span>In Studio</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Sticky Bottom Save Action Bar */}
      {hasUnsavedChanges && (
        <div
          className={`sticky bottom-2 z-10 rounded-xl border px-4 py-3 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 backdrop-blur-md ${
            isDarkMode
              ? 'bg-[#352C29]/95 border-[#E6B89C]/45'
              : 'bg-[#FFFDF9]/95 border-[#6E4434]/35'
          }`}
        >
          <div className="text-xs">
            <span className="font-semibold">Unsaved Studio Organizer changes.</span>{' '}
            <span className="opacity-70">
              Updates apply live to Studio pickers, templates &amp; Couture checks on save.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={isSaving}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${hairlineBorder} hover:bg-current/5`}
            >
              Discard
            </button>
            <button
              type="button"
              data-testid="studio-organizer-save-btn"
              onClick={handleSave}
              disabled={isSaving}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                isDarkMode
                  ? 'bg-[#E6B89C] text-[#231C18]'
                  : 'bg-[#6E4434] text-[#FFFDF9]'
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving...' : 'Save to Studio'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
