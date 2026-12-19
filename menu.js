/* Menu Designer — Interactive & Feature-Rich Dynamic Menu Studio */
(() => {
  'use strict';

  const STORAGE_KEY = 'sss_menu_state_v2';
  const SAVED_MENUS_KEY = 'sss_saved_menus_v1';
  const MAX_HISTORY = 45;

  const PAGE_FORMATS = {
    'a4-landscape': { label: 'A4 Landscape • 297 × 210 mm', w: 1122, h: 794, printSize: 'A4 landscape', isLandscape: true, pngScale: 3.125 },
    'a4-portrait': { label: 'A4 Portrait • 210 × 297 mm', w: 794, h: 1122, printSize: 'A4 portrait', isLandscape: false, pngScale: 3.125 },
    'a5-landscape': { label: 'A5 Landscape • 210 × 148 mm', w: 794, h: 559, printSize: 'A5 landscape', isLandscape: true, pngScale: 3.125 },
    'a5-portrait': { label: 'A5 Portrait • 148 × 210 mm', w: 559, h: 794, printSize: 'A5 portrait', isLandscape: false, pngScale: 3.125 },
    'square-ig': { label: 'Square Social • 1080 × 1080 px', w: 1080, h: 1080, printSize: '210mm 210mm', isLandscape: false, pngScale: 2 },
    'story-ig': { label: 'Vertical Story • 1080 × 1920 px', w: 1080, h: 1920, printSize: '148mm 263mm', isLandscape: false, pngScale: 1.5 },
  };

  function getPageFormat() {
    if (state.pageSize === 'custom') {
      const cs = state.customSize || { width: 250, height: 180, unit: 'mm' };
      const rawW = Math.max(50, Math.min(4000, Number(cs.width) || 250));
      const rawH = Math.max(50, Math.min(4000, Number(cs.height) || 180));
      const unit = cs.unit === 'px' ? 'px' : 'mm';
      const factor = unit === 'mm' ? 3.779527559 : 1;
      const w = Math.max(300, Math.min(2800, Math.round(rawW * factor)));
      const h = Math.max(300, Math.min(2800, Math.round(rawH * factor)));
      const printW = unit === 'mm' ? rawW : Math.round(rawW * 25.4 / 96);
      const printH = unit === 'mm' ? rawH : Math.round(rawH * 25.4 / 96);
      return {
        label: `Custom • ${rawW} × ${rawH} ${unit}`,
        w, h,
        printSize: `${printW}mm ${printH}mm`,
        isLandscape: w >= h,
        pngScale: unit === 'mm' ? 3.125 : 2,
      };
    }
    return PAGE_FORMATS[state.pageSize] || PAGE_FORMATS['a4-landscape'];
  }

  const THEMES = [
    { id: 'lavender', name: 'Lavender', bg: '#F8F4FC', primary: '#7B4B94', accent: '#E07A48', text: '#4B2A5E' },
    { id: 'royal', name: 'Royal Plum', bg: '#FCF9F2', primary: '#5E2B63', accent: '#C6923A', text: '#2D1730' },
    { id: 'espresso', name: 'Espresso', bg: '#FAF5EE', primary: '#4E342E', accent: '#B86B35', text: '#2C1B18' },
    { id: 'blush', name: 'Rose Blush', bg: '#FFF5F7', primary: '#9D4E6D', accent: '#D48C70', text: '#4A2032' },
    { id: 'pistachio', name: 'Sage', bg: '#F4F8F4', primary: '#3A6B4C', accent: '#C48B45', text: '#1F3A29' },
    { id: 'obsidian', name: 'Obsidian', bg: '#1A1822', primary: '#D4AF37', accent: '#E88D67', text: '#F5F2EB' },
  ];

  const FONT_PAIRINGS = {
    poppins: { heading: "'Poppins', sans-serif", body: "'DM Sans', sans-serif" },
    playfair: { heading: "'Playfair Display', serif", body: "'DM Sans', sans-serif" },
    cormorant: { heading: "'Cormorant Garamond', serif", body: "'Lora', serif" },
    cinzel: { heading: "'Cinzel', serif", body: "'Poppins', sans-serif" },
  };

  const TAG_STYLES = {
    '': { label: 'No Tag', color: '' },
    'Crowd Favourite': { label: 'Crowd Favourite', color: '#D97706' },
    'Bestseller': { label: 'Bestseller', color: '#B45309' },
    'Must Try': { label: 'Must Try', color: '#DC2626' },
    'Trending': { label: 'Trending', color: '#DC2626' },
    'Viral': { label: 'Viral', color: '#E11D48' },
    'Signature': { label: 'Signature', color: '#4338CA' },
    "Chef's Special": { label: "Chef's Special", color: '#0F766E' },
    'House Special': { label: 'House Special', color: '#0D9488' },
    'New': { label: 'New', color: '#7C3AED' },
    'Warm': { label: 'Warm', color: '#EA580C' },
    'Spicy': { label: 'Spicy', color: '#C2410C' },
    'Homemade': { label: 'Homemade', color: '#15803D' },
    'Sugar-Free': { label: 'Sugar-Free', color: '#059669' },
    'Seasonal': { label: 'Seasonal', color: '#0284C7' },
    'Limited': { label: 'Limited', color: '#9333EA' },
    'Combo': { label: 'Combo', color: '#2563EB' },
  };

  const ICON_PATHS = {
    star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    crown: 'M2 18h20v2H2v-2zm0-2l2-9 5 4 3-6 3 6 5-4 2 9H2z',
    leaf: 'M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z',
    coffee: 'M18 8h1a4 4 0 0 1 0 8h-1v1a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V8h16zm0 6h1a2 2 0 0 0 0-4h-1v4zM6 2h2v3H6V2zm4 0h2v3h-2V2zm4 0h2v3h-2V2z',
    sparkle: 'M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z',
  };

  function uid() {
    return 'id_' + Math.random().toString(36).slice(2, 9);
  }

  function parsePriceCols(raw) {
    return String(raw || '')
      .split(/[|,]/)
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 5);
  }

  function getItemPrices(item, colCount) {
    const fallback = String(item.price || '').split(/[\/|]/).map(s => s.trim());
    const src = Array.isArray(item.prices) && item.prices.length ? item.prices : fallback;
    return Array.from({ length: colCount }, (_, idx) => (src[idx] != null ? String(src[idx]) : ''));
  }

  function syncItemPriceFromCols(item) {
    if (!Array.isArray(item.prices)) return;
    item.price = item.prices.map(p => String(p || '').trim()).filter(Boolean).join('/');
  }

  function createDefaultState() {
    return {
      pageSize: 'a4-landscape',
      customSize: { width: 250, height: 180, unit: 'mm' },
      columns: 'auto',
      columnGap: 20,
      columnWidth: 100,
      fontPairing: 'poppins',
      fontScale: 100,
      cardStyle: 'outline',
      leaderStyle: 'dotted',
      texture: 'none',
      borderFrame: 'none',
      themeId: 'lavender',
      colors: { bg: '#F8F4FC', primary: '#7B4B94', accent: '#E07A48', text: '#4B2A5E' },
      brand: {
        name: 'Velvet Crumb Café',
        tagline: 'Small-batch artisan bakes & brews',
        currency: '₹',
        logoDataUrl: '',
        logoFrame: 'circle',
      },
      decor: {
        dietaryBadge: 'veg100',
        showWatermark: true,
        showSideTagline: true,
        sideTagline: 'HANDCRAFTED WITH ♥',
        showQr: true,
        qrLabel: 'Follow on Instagram',
        qrUrl: 'https://instagram.com/velvetcrumbcafe',
        showFooter: true,
        footerPhone: '+91 98765 43210',
        footerHandle: '@velvetcrumbcafe',
      },
      transforms: {},
      customElements: [
        { id: uid(), type: 'circle', placement: 'bg', x: 158, y: 175, w: 440, h: 440, dx: 0, dy: 0, scale: 1, rot: 0, opacity: 0.07, locked: false, color: '#7B4B94', strokeWidth: 0 },
        { id: uid(), type: 'circle', placement: 'bg', x: 954, y: 618, w: 500, h: 500, dx: 0, dy: 0, scale: 1, rot: 0, opacity: 0.07, locked: false, color: '#E07A48', strokeWidth: 0 },
      ],
      sections: [
        {
          id: uid(),
          title: 'SIGNATURE BAKES',
          badge: '',
          collapsed: false,
          items: [
            { id: uid(), name: 'Classic Belgian Brownie', price: '60', note: '', tag: '', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Hazelnut Praline Brownie', price: '85', note: '', tag: 'Bestseller', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Molten Lava Tart', price: '95', note: '', tag: 'Warm', veg: 'egg', soldOut: false, hidden: false },
            { id: uid(), name: 'Pistachio Kunafa Bar', price: '140', note: '', tag: 'Trending', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Seasonal Fruit Cheesecake', price: '110/160', note: 'Slice | Mini Tub', tag: '', veg: 'veg', soldOut: false, hidden: false },
          ],
        },
        {
          id: uid(),
          title: 'JAR & COLD DESSERTS',
          badge: '',
          collapsed: false,
          items: [
            { id: uid(), name: 'Classic Espresso Tiramisu', price: '150', note: '100% Arabica', tag: '', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Berry Compote Parfait', price: '165', note: '', tag: '', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Lotus Biscoff Tres Leches', price: '180', note: '', tag: 'New', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Sugar-Free Dark Mousse', price: '170', note: 'No Added Sugar', tag: '', veg: 'veg', soldOut: false, hidden: false },
          ],
        },
        {
          id: uid(),
          title: 'SAVOURY & CAFÉ',
          badge: 'Whole Wheat • No Maida',
          collapsed: false,
          items: [
            { id: uid(), name: 'Korean Cream Cheese Bun', price: '80', note: 'Classic | Garlic Herb | Peri-Peri', tag: '', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Truffle Mushroom Croissant', price: '120', note: '', tag: '', veg: 'veg', soldOut: false, hidden: false },
            { id: uid(), name: 'Iced Matcha Oat Latte', price: '140', note: 'Ceremonial Grade', tag: '', veg: '', soldOut: true, hidden: false },
          ],
        },
      ],
    };
  }

  let state = loadState();
  let history = [JSON.stringify(state)];
  let historyIdx = 0;
  let zoomMode = 'fit';
  let currentScale = 1;
  let selectedId = null;
  let showGrid = false;
  let enableSnap = true;
  let menuViewMode = 'editor'; // 'editor' | 'sheet'
  let menuSheetZoom = 1;
  let activePageIdx = 0; // 0 = Page 1, 1+ = extra pages
  let copiedMenuStyle = null;
  const baseBounds = {}; // natural { cx, cy, x, y, w, h } per element id

  function migratePages(s) {
    if (!s || typeof s !== 'object') return s;
    if (Array.isArray(s.page2Sections)) {
      if (!Array.isArray(s.extraPages)) s.extraPages = [s.page2Sections];
      delete s.page2Sections;
    }
    return s;
  }

  function getPages(s = state) {
    return [s.sections, ...(Array.isArray(s.extraPages) ? s.extraPages : [])];
  }

  function getPageCount(s = state) {
    return 1 + (Array.isArray(s.extraPages) ? s.extraPages.length : 0);
  }

  function getActiveSections() {
    const pages = getPages();
    if (activePageIdx >= pages.length) activePageIdx = 0;
    return pages[activePageIdx] || state.sections;
  }

  const el = {
    sectionsContainer: document.getElementById('sectionsContainer'),
    addSectionBtn: document.getElementById('addSectionBtn'),
    bulkImportBtn: document.getElementById('bulkImportBtn'),
    bulkPriceBtn: document.getElementById('bulkPriceBtn'),
    menuPageTabs: document.getElementById('menuPageTabs'),
    addPageBtn: document.getElementById('addPageBtn'),
    removePageBtn: document.getElementById('removePageBtn'),
    exportWebMenuBtn: document.getElementById('exportWebMenuBtn'),
    saveBrandKitBtn: document.getElementById('saveBrandKitBtn'),
    loadBrandKitBtn: document.getElementById('loadBrandKitBtn'),
    exportMenuJsonBtn: document.getElementById('exportMenuJsonBtn'),
    exportAllMenusJsonBtn: document.getElementById('exportAllMenusJsonBtn'),
    importMenuJsonBtn: document.getElementById('importMenuJsonBtn'),
    importMenuJsonInput: document.getElementById('importMenuJsonInput'),
    menuSaveNameInput: document.getElementById('menuSaveNameInput'),
    saveNamedMenuBtn: document.getElementById('saveNamedMenuBtn'),
    saveAsNewMenuBtn: document.getElementById('saveAsNewMenuBtn'),
    copyMenuStyleBtn: document.getElementById('copyMenuStyleBtn'),
    pasteMenuStyleBtn: document.getElementById('pasteMenuStyleBtn'),
    savedMenusList: document.getElementById('savedMenusList'),
    editorStageTools: document.getElementById('editorStageTools'),
    menuSheetView: document.getElementById('menuSheetView'),
    menuSheetPaper: document.getElementById('menuSheetPaper'),
    menuSheetOrient: document.getElementById('menuSheetOrient'),
    menuSheetMode: document.getElementById('menuSheetMode'),
    menuSheetMargin: document.getElementById('menuSheetMargin'),
    menuSheetGap: document.getElementById('menuSheetGap'),
    menuSheetCutMarks: document.getElementById('menuSheetCutMarks'),
    menuSheetSummary: document.getElementById('menuSheetSummary'),
    menuSheetSvg: document.getElementById('menuSheetSvg'),
    resetMenuBtn: document.getElementById('resetMenuBtn'),
    artboard: document.getElementById('menuArtboard'),
    artboardWrap: document.getElementById('menuArtboardWrap'),
    artboardShadow: document.getElementById('menuArtboardShadow'),
    overlay: document.getElementById('menuCanvasOverlay'),
    selectionBox: document.getElementById('selectionBox'),
    snapLineV: document.getElementById('snapLineV'),
    snapLineH: document.getElementById('snapLineH'),
    sizeBadge: document.getElementById('menuSizeBadge'),
    statsBadge: document.getElementById('menuStatsBadge'),
    addCustomTextBtn: document.getElementById('addCustomTextBtn'),
    addCustomBadgeBtn: document.getElementById('addCustomBadgeBtn'),
    addCustomVegBtn: document.getElementById('addCustomVegBtn'),
    addCustomNonVegBtn: document.getElementById('addCustomNonVegBtn'),
    addCustomCircleBtn: document.getElementById('addCustomCircleBtn'),
    addCustomRingBtn: document.getElementById('addCustomRingBtn'),
    addCustomRectBtn: document.getElementById('addCustomRectBtn'),
    addCustomBlobBtn: document.getElementById('addCustomBlobBtn'),
    addCustomIconBtn: document.getElementById('addCustomIconBtn'),
    addCustomImageBtn: document.getElementById('addCustomImageBtn'),
    addCustomLineBtn: document.getElementById('addCustomLineBtn'),
    customImageFileInput: document.getElementById('customImageFileInput'),
    layersList: document.getElementById('layersList'),
    gridToggle: document.getElementById('menuGridToggle'),
    snapToggle: document.getElementById('menuSnapToggle'),
    resetTransformsBtn: document.getElementById('resetTransformsBtn'),
    zoomOutBtn: document.getElementById('menuZoomOutBtn'),
    zoomInBtn: document.getElementById('menuZoomInBtn'),
    zoomFitBtn: document.getElementById('menuZoomFitBtn'),
    zoomLabel: document.getElementById('menuZoomLabel'),
    undoBtn: document.getElementById('menuUndoBtn'),
    redoBtn: document.getElementById('menuRedoBtn'),
    downloadSvgBtn: document.getElementById('menuDownloadSvgBtn'),
    downloadPngBtn: document.getElementById('menuDownloadPngBtn'),
    printBtn: document.getElementById('menuPrintBtn'),
    // Inspector
    inspector: document.getElementById('menuElementInspector'),
    generalInspector: document.getElementById('menuGeneralInspector'),
    inspDeselectBtn: document.getElementById('inspDeselectBtn'),
    inspectorTitle: document.getElementById('inspectorTitle'),
    inspLockBtn: document.getElementById('inspLockBtn'),
    inspResetBtn: document.getElementById('inspResetBtn'),
    inspDupBtn: document.getElementById('inspDupBtn'),
    inspDelBtn: document.getElementById('inspDelBtn'),
    inspX: document.getElementById('inspX'),
    inspY: document.getElementById('inspY'),
    inspScale: document.getElementById('inspScale'),
    inspScaleVal: document.getElementById('inspScaleVal'),
    inspScaleX: document.getElementById('inspScaleX'),
    inspScaleY: document.getElementById('inspScaleY'),
    inspRot: document.getElementById('inspRot'),
    inspRotVal: document.getElementById('inspRotVal'),
    inspOpacity: document.getElementById('inspOpacity'),
    inspOpacityVal: document.getElementById('inspOpacityVal'),
    inspCustomProps: document.getElementById('inspCustomProps'),
    inspTextWrap: document.getElementById('inspTextWrap'),
    inspText: document.getElementById('inspText'),
    inspIconWrap: document.getElementById('inspIconWrap'),
    inspIconSelect: document.getElementById('inspIconSelect'),
    inspColorWrap: document.getElementById('inspColorWrap'),
    inspColor: document.getElementById('inspColor'),
    inspBgColorWrap: document.getElementById('inspBgColorWrap'),
    inspBgColor: document.getElementById('inspBgColor'),
    inspIconColorWrap: document.getElementById('inspIconColorWrap'),
    inspIconColor: document.getElementById('inspIconColor'),
    inspFontFamilyWrap: document.getElementById('inspFontFamilyWrap'),
    inspFontFamily: document.getElementById('inspFontFamily'),
    inspFontSizeWrap: document.getElementById('inspFontSizeWrap'),
    inspFontSizeLabel: document.getElementById('inspFontSizeLabel'),
    inspFontSize: document.getElementById('inspFontSize'),
    inspFontGranularRow: document.getElementById('inspFontGranularRow'),
    inspFontWeight: document.getElementById('inspFontWeight'),
    inspLetterSpacing: document.getElementById('inspLetterSpacing'),
    inspSectionTypoGroup: document.getElementById('inspSectionTypoGroup'),
    inspSecHeadFont: document.getElementById('inspSecHeadFont'),
    inspSecHeadSize: document.getElementById('inspSecHeadSize'),
    inspSecHeadColor: document.getElementById('inspSecHeadColor'),
    inspSecPriceSize: document.getElementById('inspSecPriceSize'),
    inspSecNoteSize: document.getElementById('inspSecNoteSize'),
    inspSecItemGap: document.getElementById('inspSecItemGap'),
    inspSecPadding: document.getElementById('inspSecPadding'),
    inspTextStyleRow: document.getElementById('inspTextStyleRow'),
    inspUppercaseCheck: document.getElementById('inspUppercaseCheck'),
    inspShadowCheck: document.getElementById('inspShadowCheck'),
    inspShowIconsWrap: document.getElementById('inspShowIconsWrap'),
    inspShowIcons: document.getElementById('inspShowIcons'),
    inspShapeRow: document.getElementById('inspShapeRow'),
    inspStrokeWidth: document.getElementById('inspStrokeWidth'),
    inspPlacement: document.getElementById('inspPlacement'),
    inspLayerOrderRow: document.getElementById('inspLayerOrderRow'),
    inspLayerUp: document.getElementById('inspLayerUp'),
    inspLayerDown: document.getElementById('inspLayerDown'),
    // Right panel
    pageSize: document.getElementById('menuPageSize'),
    customSizeFields: document.getElementById('customSizeFields'),
    customWidthInput: document.getElementById('customWidthInput'),
    customHeightInput: document.getElementById('customHeightInput'),
    customUnitSelect: document.getElementById('customUnitSelect'),
    columns: document.getElementById('menuColumns'),
    fontPairing: document.getElementById('menuFontPairing'),
    cardStyle: document.getElementById('menuCardStyle'),
    leaderStyle: document.getElementById('menuLeaderStyle'),
    fontScale: document.getElementById('menuFontScale'),
    fontScaleVal: document.getElementById('menuFontScaleVal'),
    columnGap: document.getElementById('menuColumnGap'),
    columnGapVal: document.getElementById('menuColumnGapVal'),
    columnWidth: document.getElementById('menuColumnWidth'),
    columnWidthVal: document.getElementById('menuColumnWidthVal'),
    themeGrid: document.getElementById('menuThemeGrid'),
    colorBg: document.getElementById('colorBg'),
    colorPrimary: document.getElementById('colorPrimary'),
    colorAccent: document.getElementById('colorAccent'),
    colorText: document.getElementById('colorText'),
    texture: document.getElementById('menuTexture'),
    borderFrame: document.getElementById('menuBorderFrame'),
    brandName: document.getElementById('brandNameInput'),
    brandTagline: document.getElementById('brandTaglineInput'),
    brandCurrency: document.getElementById('brandCurrencyInput'),
    brandLogoFrame: document.getElementById('brandLogoFrame'),
    uploadLogoBtn: document.getElementById('uploadBrandLogoBtn'),
    stripBgNowBtn: document.getElementById('stripBgNowBtn'),
    removeLogoBtn: document.getElementById('removeBrandLogoBtn'),
    removeLogoBgCheck: document.getElementById('removeLogoBgCheck'),
    logoFileInput: document.getElementById('brandLogoFileInput'),
    dietaryBadge: document.getElementById('dietaryBadgeSelect'),
    showWatermark: document.getElementById('showWatermarkCheck'),
    showSideTagline: document.getElementById('showSideTaglineCheck'),
    sideTaglineWrap: document.getElementById('sideTaglineWrap'),
    sideTaglineInput: document.getElementById('sideTaglineInput'),
    showQr: document.getElementById('showQrCheck'),
    qrFieldsWrap: document.getElementById('qrFieldsWrap'),
    qrLabelInput: document.getElementById('qrLabelInput'),
    qrUrlInput: document.getElementById('qrUrlInput'),
    showFooter: document.getElementById('showFooterCheck'),
    footerFieldsWrap: document.getElementById('footerFieldsWrap'),
    footerPhoneInput: document.getElementById('footerPhoneInput'),
    footerHandleInput: document.getElementById('footerHandleInput'),
    bulkModal: document.getElementById('bulkModal'),
    closeBulkModalBtn: document.getElementById('closeBulkModalBtn'),
    cancelBulkBtn: document.getElementById('cancelBulkBtn'),
    applyBulkBtn: document.getElementById('applyBulkBtn'),
    bulkPasteInput: document.getElementById('bulkPasteInput'),
    bulkReplaceCheck: document.getElementById('bulkReplaceCheck'),
    toast: document.getElementById('menuToast'),
    editorLayout: document.querySelector('.menu-editor-layout'),
    mobileBar: document.getElementById('menuMobileBar'),
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.sections)) {
          parsed.transforms = parsed.transforms || {};
          parsed.customElements = parsed.customElements || [];
          return migratePages(parsed);
        }
      }
    } catch (_) { /* ignore */ }
    return createDefaultState();
  }

  function saveState(pushHistory = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore */ }
    if (pushHistory) {
      const snap = JSON.stringify(state);
      if (history[historyIdx] !== snap) {
        history = history.slice(0, historyIdx + 1);
        history.push(snap);
        if (history.length > MAX_HISTORY) history.shift();
        historyIdx = history.length - 1;
      }
    }
    updateUndoRedoButtons();
  }

  function updateUndoRedoButtons() {
    el.undoBtn.disabled = historyIdx <= 0;
    el.redoBtn.disabled = historyIdx >= history.length - 1;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.toast.hidden = true; }, 2200);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#000000').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const n = parseInt(full, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  function isDarkBg(hex) {
    const clean = (hex || '#ffffff').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const n = parseInt(full, 16);
    return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 128;
  }

  function getTransform(id) {
    const custom = state.customElements.find(c => c.id === id);
    if (custom) return custom;
    if (!state.transforms[id]) {
      state.transforms[id] = { dx: 0, dy: 0, scale: 1, rot: 0, opacity: 1, locked: false };
    }
    return state.transforms[id];
  }

  function textTypoAttrs(t, defaultWeight, defaultLs = 0) {
    const fw = (t && t.fontWeight) ? t.fontWeight : defaultWeight;
    const ls = (t && t.letterSpacing != null && t.letterSpacing !== '') ? Number(t.letterSpacing) : defaultLs;
    return `font-weight="${fw}"${ls ? ` letter-spacing="${ls}"` : ''}`;
  }

  function wrapTransform(id, cx, cy, w, h, innerSvg) {
    baseBounds[id] = { cx, cy, x: cx - w / 2, y: cy - h / 2, w, h };
    const t = getTransform(id);
    if (t.hidden) return '';
    const dx = t.dx || 0;
    const dy = t.dy || 0;
    const isSec = id.startsWith('sec_');
    const sc = t.scale ?? 1;
    const sx = isSec ? sc : (t.scaleX ?? sc);
    const sy = isSec ? sc : (t.scaleY ?? sc);
    const rot = t.rot || 0;
    const op = t.opacity ?? 1;
    const tf = `translate(${dx} ${dy}) translate(${cx} ${cy}) rotate(${rot}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`;
    return `<g data-el-id="${esc(id)}" transform="${tf}" opacity="${op}">${innerSvg}</g>`;
  }

  function removeElementById(id) {
    if (!id) return;
    const idx = state.customElements.findIndex(x => x.id === id);
    if (idx >= 0) {
      state.customElements.splice(idx, 1);
    } else {
      getTransform(id).hidden = true;
    }
    if (selectedId === id) selectedId = null;
    saveState(true);
    renderMenuSvg();
    updateInspectorUI();
    showToast('Element removed');
  }

  /* ======================== LEFT PANEL UI ======================== */
  function renderPageTabs() {
    if (!el.menuPageTabs) return;
    const total = getPageCount();
    if (activePageIdx >= total) activePageIdx = Math.max(0, total - 1);
    el.menuPageTabs.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-tab' + (i === activePageIdx ? ' active' : '');
      btn.dataset.menuPage = String(i);
      btn.textContent = total === 1 ? 'Page 1 (Front)' : `Page ${i + 1}`;
      btn.onclick = () => {
        activePageIdx = i;
        renderSectionsUI(); renderMenuSvg();
      };
      el.menuPageTabs.appendChild(btn);
    }
    if (el.removePageBtn) {
      el.removePageBtn.hidden = activePageIdx === 0 || total <= 1;
    }
  }

  function renderSectionsUI() {
    el.sectionsContainer.innerHTML = '';
    renderPageTabs();
    const activeSecs = getActiveSections();
    activeSecs.forEach((sec, sIdx) => {
      const card = document.createElement('div');
      card.className = 'section-card' + (sec.collapsed ? ' collapsed' : '');

      const head = document.createElement('div');
      head.className = 'section-card-head';

      const collapseBtn = document.createElement('button');
      collapseBtn.type = 'button';
      collapseBtn.className = 'section-collapse-btn';
      collapseBtn.textContent = sec.collapsed ? '▶' : '▼';
      collapseBtn.onclick = () => { sec.collapsed = !sec.collapsed; saveState(false); renderSectionsUI(); };

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.className = 'section-title-input';
      titleInput.value = sec.title;
      titleInput.placeholder = 'Section Title';
      titleInput.oninput = () => { sec.title = titleInput.value; saveState(false); renderMenuSvg(); };
      titleInput.onchange = () => saveState(true);

      const actions = document.createElement('div');
      actions.className = 'section-actions';

      const upBtn = document.createElement('button');
      upBtn.type = 'button'; upBtn.className = 'mini-icon-btn'; upBtn.textContent = '↑'; upBtn.disabled = sIdx === 0;
      upBtn.onclick = () => {
        [activeSecs[sIdx - 1], activeSecs[sIdx]] = [activeSecs[sIdx], activeSecs[sIdx - 1]];
        saveState(true); renderSectionsUI(); renderMenuSvg();
      };

      const downBtn = document.createElement('button');
      downBtn.type = 'button'; downBtn.className = 'mini-icon-btn'; downBtn.textContent = '↓'; downBtn.disabled = sIdx === activeSecs.length - 1;
      downBtn.onclick = () => {
        [activeSecs[sIdx + 1], activeSecs[sIdx]] = [activeSecs[sIdx], activeSecs[sIdx + 1]];
        saveState(true); renderSectionsUI(); renderMenuSvg();
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button'; delBtn.className = 'mini-icon-btn danger'; delBtn.textContent = '✕';
      delBtn.onclick = () => { activeSecs.splice(sIdx, 1); saveState(true); renderSectionsUI(); renderMenuSvg(); };

      actions.append(upBtn, downBtn, delBtn);
      head.append(collapseBtn, titleInput, actions);

      const body = document.createElement('div');
      body.className = 'section-card-body';

      const badgeRow = document.createElement('div');
      badgeRow.className = 'section-badge-row';
      const badgeInput = document.createElement('input');
      badgeInput.type = 'text';
      badgeInput.className = 'section-badge-input';
      badgeInput.value = sec.badge || '';
      badgeInput.placeholder = 'Optional callout (e.g. Whole Wheat • No Maida)';
      badgeInput.oninput = () => { sec.badge = badgeInput.value; saveState(false); renderMenuSvg(); };
      badgeInput.onchange = () => saveState(true);
      badgeRow.appendChild(badgeInput);

      const colsRow = document.createElement('div');
      colsRow.className = 'section-cols-row';
      const colsLabel = document.createElement('span');
      colsLabel.className = 'section-cols-label';
      colsLabel.textContent = 'Size Cols';
      const colsInput = document.createElement('input');
      colsInput.type = 'text';
      colsInput.className = 'section-cols-input';
      colsInput.value = Array.isArray(sec.priceCols) ? sec.priceCols.join(' | ') : '';
      colsInput.placeholder = 'Optional headings (e.g. Reg | Med | Lrg)';
      colsInput.oninput = () => {
        sec.priceCols = parsePriceCols(colsInput.value);
        if (sec.priceCols.length) {
          sec.items.forEach((it) => {
            if (!Array.isArray(it.prices) || !it.prices.length) {
              it.prices = getItemPrices(it, sec.priceCols.length);
            }
          });
        }
        saveState(false);
        renderMenuSvg();
      };
      colsInput.onchange = () => {
        sec.priceCols = parsePriceCols(colsInput.value);
        saveState(true);
        renderSectionsUI();
        renderMenuSvg();
      };
      colsRow.append(colsLabel, colsInput);

      const priceCols = Array.isArray(sec.priceCols) ? sec.priceCols.filter(Boolean) : [];
      let colsTuningRow = null;
      if (priceCols.length) {
        colsTuningRow = document.createElement('div');
        colsTuningRow.className = 'section-cols-tuning';

        const makeColControl = (labelTxt, prop, defVal, min, max) => {
          const wrap = document.createElement('label');
          wrap.className = 'section-cols-tune-item';
          const lbl = document.createElement('span');
          const curVal = Number.isFinite(sec[prop]) ? sec[prop] : defVal;
          lbl.textContent = `${labelTxt} (${curVal}px)`;
          const rng = document.createElement('input');
          rng.type = 'range';
          rng.min = String(min);
          rng.max = String(max);
          rng.step = '2';
          rng.value = String(curVal);
          rng.oninput = () => {
            sec[prop] = parseInt(rng.value, 10);
            lbl.textContent = `${labelTxt} (${sec[prop]}px)`;
            saveState(false);
            renderMenuSvg();
          };
          rng.onchange = () => saveState(true);
          wrap.append(lbl, rng);
          return wrap;
        };

        colsTuningRow.append(
          makeColControl('Col Width', 'priceColWidth', 36, 20, 80),
          makeColControl('Col Gap', 'priceColGap', 8, 0, 40)
        );
      }

      const itemsList = document.createElement('div');
      itemsList.className = 'items-list';

      sec.items.forEach((item, iIdx) => {
        const row = document.createElement('div');
        row.className = 'item-row' + (item.hidden ? ' is-hidden' : '') + (item.soldOut ? ' is-soldout' : '');

        const topLine = document.createElement('div');
        topLine.className = 'item-top-line' + (priceCols.length ? ' has-multi-prices' : '');

        const nameInp = document.createElement('input');
        nameInp.type = 'text'; nameInp.className = 'item-name-input'; nameInp.value = item.name; nameInp.placeholder = 'Item name';
        nameInp.oninput = () => { item.name = nameInp.value; saveState(false); renderMenuSvg(); };
        nameInp.onchange = () => saveState(true);

        if (priceCols.length) {
          topLine.append(nameInp);
        } else {
          const priceInp = document.createElement('input');
          priceInp.type = 'text'; priceInp.className = 'item-price-input'; priceInp.value = item.price; priceInp.placeholder = '80';
          priceInp.oninput = () => { item.price = priceInp.value; saveState(false); renderMenuSvg(); };
          priceInp.onchange = () => saveState(true);
          topLine.append(nameInp, priceInp);
        }

        const subLine = document.createElement('div');
        subLine.className = 'item-sub-line';

        const noteInp = document.createElement('input');
        noteInp.type = 'text'; noteInp.className = 'item-note-input'; noteInp.value = item.note || ''; noteInp.placeholder = 'Sub-note';
        noteInp.oninput = () => { item.note = noteInp.value; saveState(false); renderMenuSvg(); };
        noteInp.onchange = () => saveState(true);

        const tagSel = document.createElement('select');
        tagSel.className = 'item-tag-select';
        Object.entries(TAG_STYLES).forEach(([val, meta]) => {
          const opt = document.createElement('option');
          opt.value = val; opt.textContent = meta.label;
          if ((item.tag || '') === val) opt.selected = true;
          tagSel.appendChild(opt);
        });
        tagSel.onchange = () => { item.tag = tagSel.value; saveState(true); renderMenuSvg(); };

        subLine.append(noteInp, tagSel);

        const ctrlLine = document.createElement('div');
        ctrlLine.className = 'item-controls-line';

        const statusPills = document.createElement('div');
        statusPills.className = 'item-status-pills';

        const vegSel = document.createElement('select');
        vegSel.className = 'item-veg-select';
        [['', 'No Dot'], ['veg', '🟢 Veg'], ['egg', '🟡 Egg'], ['nonveg', '🔴 Non-Veg']].forEach(([v, l]) => {
          const o = document.createElement('option'); o.value = v; o.textContent = l;
          if ((item.veg || '') === v) o.selected = true;
          vegSel.appendChild(o);
        });
        vegSel.onchange = () => { item.veg = vegSel.value; saveState(true); renderMenuSvg(); };

        const soldBtn = document.createElement('button');
        soldBtn.type = 'button';
        soldBtn.className = 'status-pill-btn' + (item.soldOut ? ' active-soldout' : '');
        soldBtn.textContent = item.soldOut ? 'Sold Out ✓' : 'Sold Out';
        soldBtn.onclick = () => { item.soldOut = !item.soldOut; saveState(true); renderSectionsUI(); renderMenuSvg(); };

        const hideBtn = document.createElement('button');
        hideBtn.type = 'button';
        hideBtn.className = 'status-pill-btn' + (item.hidden ? ' active-hidden' : '');
        hideBtn.textContent = item.hidden ? 'Hidden' : 'Hide';
        hideBtn.onclick = () => { item.hidden = !item.hidden; saveState(true); renderSectionsUI(); renderMenuSvg(); };

        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'item-thumb-btn' + (item.thumb ? ' has-thumb' : '');
        thumbBtn.textContent = item.thumb ? '📷 ✓' : '📷';
        thumbBtn.title = item.thumb ? 'Click to remove photo' : 'Upload item thumbnail photo';
        thumbBtn.onclick = () => {
          if (item.thumb) {
            item.thumb = '';
            saveState(true); renderSectionsUI(); renderMenuSvg();
            return;
          }
          const inp = document.createElement('input');
          inp.type = 'file'; inp.accept = 'image/*';
          inp.onchange = (ev) => {
            const f = ev.target.files?.[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
              shrinkImageDataUrl(r.result, 192, 0.82, (smallUrl) => {
                item.thumb = smallUrl; saveState(true); renderSectionsUI(); renderMenuSvg();
              });
            };
            r.readAsDataURL(f);
          };
          inp.click();
        };

        statusPills.append(vegSel, soldBtn, hideBtn, thumbBtn);

        const itemBtns = document.createElement('div');
        itemBtns.className = 'section-actions';
        const iUp = document.createElement('button');
        iUp.type = 'button'; iUp.className = 'mini-icon-btn'; iUp.textContent = '↑'; iUp.disabled = iIdx === 0;
        iUp.onclick = () => { [sec.items[iIdx - 1], sec.items[iIdx]] = [sec.items[iIdx], sec.items[iIdx - 1]]; saveState(true); renderSectionsUI(); renderMenuSvg(); };

        const iDown = document.createElement('button');
        iDown.type = 'button'; iDown.className = 'mini-icon-btn'; iDown.textContent = '↓'; iDown.disabled = iIdx === sec.items.length - 1;
        iDown.onclick = () => { [sec.items[iIdx + 1], sec.items[iIdx]] = [sec.items[iIdx], sec.items[iIdx + 1]]; saveState(true); renderSectionsUI(); renderMenuSvg(); };

        const iDel = document.createElement('button');
        iDel.type = 'button'; iDel.className = 'mini-icon-btn danger'; iDel.textContent = '✕';
        iDel.onclick = () => { sec.items.splice(iIdx, 1); saveState(true); renderSectionsUI(); renderMenuSvg(); };

        itemBtns.append(iUp, iDown, iDel);
        ctrlLine.append(statusPills, itemBtns);
        row.append(topLine);
        if (priceCols.length) {
          const multiLine = document.createElement('div');
          multiLine.className = 'item-multi-prices';
          const vals = getItemPrices(item, priceCols.length);
          priceCols.forEach((colLabel, colIdx) => {
            const cell = document.createElement('label');
            cell.className = 'item-multi-price-cell';
            const lbl = document.createElement('span');
            lbl.textContent = colLabel;
            const pInp = document.createElement('input');
            pInp.type = 'text';
            pInp.className = 'item-price-input';
            pInp.value = vals[colIdx] || '';
            pInp.placeholder = '0';
            pInp.oninput = () => {
              item.prices = getItemPrices(item, priceCols.length);
              item.prices[colIdx] = pInp.value;
              syncItemPriceFromCols(item);
              saveState(false);
              renderMenuSvg();
            };
            pInp.onchange = () => saveState(true);
            cell.append(lbl, pInp);
            multiLine.appendChild(cell);
          });
          row.append(multiLine);
        }
        row.append(subLine, ctrlLine);
        itemsList.appendChild(row);
      });

      const addItemBtn = document.createElement('button');
      addItemBtn.type = 'button'; addItemBtn.className = 'add-item-btn'; addItemBtn.textContent = '+ Add Item';
      addItemBtn.onclick = () => {
        const newItem = { id: uid(), name: 'New Menu Item', price: '100', note: '', tag: '', veg: 'veg', soldOut: false, hidden: false };
        if (priceCols.length) {
          newItem.prices = priceCols.map((_, idx) => (idx === 0 ? '100' : ''));
          syncItemPriceFromCols(newItem);
        }
        sec.items.push(newItem);
        saveState(true); renderSectionsUI(); renderMenuSvg();
      };

      if (colsTuningRow) {
        body.append(badgeRow, colsRow, colsTuningRow, itemsList, addItemBtn);
      } else {
        body.append(badgeRow, colsRow, itemsList, addItemBtn);
      }
      card.append(head, body);
      el.sectionsContainer.appendChild(card);
    });
  }

  /* ======================== SAVED MENUS ======================== */
  function shrinkImageDataUrl(dataUrl, maxDim, quality, cb) {
    if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.startsWith('data:image/svg+xml')) {
      cb(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      if (scale >= 1 && dataUrl.length < 180000) {
        cb(dataUrl);
        return;
      }
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      try {
        const out = c.toDataURL('image/webp', quality);
        cb(out && out.length < dataUrl.length ? out : c.toDataURL('image/jpeg', quality));
      } catch (_) {
        cb(dataUrl);
      }
    };
    img.onerror = () => cb(dataUrl);
    img.src = dataUrl;
  }

  let savedMenusCache = (() => {
    try { return JSON.parse(localStorage.getItem(SAVED_MENUS_KEY) || '[]'); } catch (_) { return []; }
  })();
  let savedMenusDirty = false;

  function persistSavedMenus(list) {
    const trimmed = list.slice(0, 20);
    savedMenusCache = trimmed;
    savedMenusDirty = true;
    if (window.SSSStorage) {
      window.SSSStorage.set(SAVED_MENUS_KEY, trimmed).then((ok) => {
        if (ok) {
          try { localStorage.removeItem(SAVED_MENUS_KEY); } catch (_) { /* ignore */ }
        } else {
          try { localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(trimmed)); }
          catch (_) { showToast('Storage error — use Export (.json) to back up'); }
        }
      });
      return true;
    }
    try {
      localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(trimmed));
      return true;
    } catch (err) {
      showToast('Browser storage full — remove large photos or use Export (.json)');
      return false;
    }
  }

  function loadSavedMenus() {
    return Array.isArray(savedMenusCache) ? savedMenusCache : [];
  }

  function renderSavedMenus() {
    const list = loadSavedMenus();
    el.savedMenusList.innerHTML = '';
    if (!list.length) {
      el.savedMenusList.innerHTML = '<p class="muted-hint">No saved menus yet.</p>';
      return;
    }
    list.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = 'saved-menu-row';
      const name = document.createElement('span');
      name.className = 'saved-menu-name';
      name.textContent = entry.name;
      name.title = 'Click to load this menu';
      name.onclick = () => {
        state = JSON.parse(JSON.stringify(entry.data));
        selectedId = null;
        saveState(true);
        renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
        showToast(`Loaded "${entry.name}"`);
      };
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button'; copyBtn.className = 'mini-icon-btn'; copyBtn.textContent = '⧉';
      copyBtn.title = 'Duplicate saved menu';
      copyBtn.onclick = () => {
        const next = loadSavedMenus();
        next.unshift({ name: `${entry.name} (Copy)`, data: JSON.parse(JSON.stringify(entry.data)) });
        if (persistSavedMenus(next)) {
          renderSavedMenus();
          showToast(`Duplicated "${entry.name}"`);
        }
      };
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'mini-icon-btn danger'; del.textContent = '✕';
      del.onclick = () => {
        const next = loadSavedMenus();
        next.splice(idx, 1);
        if (persistSavedMenus(next)) renderSavedMenus();
      };
      row.append(name, copyBtn, del);
      el.savedMenusList.appendChild(row);
    });
  }

  /* ======================== RIGHT PANEL & INSPECTOR ======================== */
  function renderThemeGrid() {
    el.themeGrid.innerHTML = '';
    THEMES.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-theme-btn' + (state.themeId === t.id ? ' active' : '');
      btn.innerHTML = `
        <div class="theme-swatches">
          <span style="background:${t.bg}"></span>
          <span style="background:${t.primary}"></span>
          <span style="background:${t.accent}"></span>
        </div>
        <span>${esc(t.name)}</span>
      `;
      btn.onclick = () => {
        state.themeId = t.id;
        state.colors = { bg: t.bg, primary: t.primary, accent: t.accent, text: t.text };
        syncRightPanel(); saveState(true); renderThemeGrid(); renderMenuSvg();
      };
      el.themeGrid.appendChild(btn);
    });
  }

  function syncRightPanel() {
    el.pageSize.value = state.pageSize;
    const cs = state.customSize || { width: 250, height: 180, unit: 'mm' };
    el.customSizeFields.hidden = state.pageSize !== 'custom';
    el.customWidthInput.value = cs.width;
    el.customHeightInput.value = cs.height;
    el.customUnitSelect.value = cs.unit;
    el.columns.value = state.columns;
    el.fontPairing.value = state.fontPairing;
    el.cardStyle.value = state.cardStyle || 'outline';
    el.leaderStyle.value = state.leaderStyle || 'dotted';
    el.fontScale.value = state.fontScale;
    el.fontScaleVal.textContent = `${state.fontScale}%`;
    const colGap = state.columnGap ?? 20;
    const colWidth = state.columnWidth ?? 100;
    if (el.columnGap) { el.columnGap.value = colGap; el.columnGapVal.textContent = `${colGap}px`; }
    if (el.columnWidth) { el.columnWidth.value = colWidth; el.columnWidthVal.textContent = `${colWidth}%`; }
    el.colorBg.value = state.colors.bg;
    el.colorPrimary.value = state.colors.primary;
    el.colorAccent.value = state.colors.accent;
    el.colorText.value = state.colors.text;
    el.texture.value = state.texture || 'none';
    el.borderFrame.value = state.borderFrame || 'none';
    el.brandName.value = state.brand.name;
    el.brandTagline.value = state.brand.tagline;
    el.brandCurrency.value = state.brand.currency;
    el.brandLogoFrame.value = state.brand.logoFrame || 'plain';
    el.stripBgNowBtn.hidden = !state.brand.logoDataUrl;
    el.dietaryBadge.value = state.decor.dietaryBadge;
    el.showWatermark.checked = state.decor.showWatermark;
    el.showSideTagline.checked = state.decor.showSideTagline;
    el.sideTaglineWrap.hidden = !state.decor.showSideTagline;
    el.sideTaglineInput.value = state.decor.sideTagline;
    el.showQr.checked = state.decor.showQr;
    el.qrFieldsWrap.hidden = !state.decor.showQr;
    el.qrLabelInput.value = state.decor.qrLabel;
    el.qrUrlInput.value = state.decor.qrUrl;
    el.showFooter.checked = state.decor.showFooter;
    el.footerFieldsWrap.hidden = !state.decor.showFooter;
    el.footerPhoneInput.value = state.decor.footerPhone;
    el.footerHandleInput.value = state.decor.footerHandle;
  }

  function getFriendlyName(id) {
    const names = {
      brandLogo: 'Brand Logo / Emblem',
      brandTitle: 'Brand Name & Tagline',
      qrBlock: 'QR Code Block',
      dietaryBadge: 'Dietary Badge',
      sideTagline: 'Side Tagline',
      watermark: 'MENU Watermark',
      footerBar: 'Contact Footer Bar',
    };
    if (names[id]) return names[id];
    if (id.startsWith('sec_')) {
      const s = state.sections.find(sec => ('sec_' + sec.id) === id);
      return s ? `Section: ${s.title}` : 'Menu Section';
    }
    const custom = state.customElements.find(c => c.id === id);
    return custom ? `Custom ${custom.type.toUpperCase()}` : 'Element';
  }

  function updateInspectorUI() {
    if (!selectedId || !baseBounds[selectedId]) {
      el.inspector.hidden = true;
      if (el.generalInspector) el.generalInspector.hidden = false;
      el.selectionBox.hidden = true;
      return;
    }
    el.inspector.hidden = false;
    if (el.generalInspector) el.generalInspector.hidden = true;
    el.inspectorTitle.textContent = getFriendlyName(selectedId);

    const custom = state.customElements.find(c => c.id === selectedId);
    const t = getTransform(selectedId);
    const isCustom = Boolean(custom);

    el.inspDupBtn.hidden = !isCustom;
    el.inspDelBtn.hidden = false;
    el.inspCustomProps.hidden = false;
    el.inspLayerOrderRow.hidden = !isCustom;
    el.inspLockBtn.textContent = t.locked ? '🔒' : '🔓';

    el.inspX.value = Math.round(t.dx || 0);
    el.inspY.value = Math.round(t.dy || 0);
    const isSec = selectedId.startsWith('sec_');
    const scPct = Math.round((t.scale ?? 1) * 100);
    const sxPct = Math.round((t.scaleX ?? (isSec ? 1 : (t.scale ?? 1))) * 100);
    const syPct = Math.round((t.scaleY ?? (isSec ? 1 : (t.scale ?? 1))) * 100);
    el.inspScale.value = scPct;
    el.inspScaleVal.textContent = `${scPct}%`;
    el.inspScaleX.value = sxPct;
    el.inspScaleY.value = syPct;
    const rot = Math.round(t.rot || 0);
    el.inspRot.value = rot;
    el.inspRotVal.textContent = `${rot}°`;
    const opPct = Math.round((t.opacity ?? 1) * 100);
    el.inspOpacity.value = opPct;
    el.inspOpacityVal.textContent = `${opPct}%`;

    const isTextBuiltIn = ['brandTitle', 'sideTagline', 'watermark', 'footerBar', 'qrBlock', 'dietaryBadge'].includes(selectedId) || selectedId.startsWith('sec_');
    const isTxt = isCustom ? ['text', 'badge', 'veg', 'nonveg'].includes(custom.type) : isTextBuiltIn;
    const isShape = isCustom && ['circle', 'ring', 'rect', 'blob'].includes(custom.type);
    const hasEditableText = isCustom ? ['text', 'badge', 'veg', 'nonveg'].includes(custom.type) : (['brandTitle', 'sideTagline', 'qrBlock'].includes(selectedId) || selectedId.startsWith('sec_'));
    const hasBgColor = ['brandTitle', 'footerBar'].includes(selectedId) || selectedId.startsWith('sec_');
    const hideColor = (isCustom && custom.type === 'image') || (selectedId === 'brandLogo' && Boolean(state.brand.logoDataUrl));

    el.inspTextWrap.hidden = !hasEditableText;
    if (hasEditableText) {
      if (isCustom) el.inspText.value = custom.text || '';
      else if (selectedId === 'brandTitle') el.inspText.value = state.brand.name || '';
      else if (selectedId === 'sideTagline') el.inspText.value = state.decor.sideTagline || '';
      else if (selectedId === 'qrBlock') el.inspText.value = state.decor.qrLabel || '';
      else if (selectedId.startsWith('sec_')) {
        const s = state.sections.find(sec => ('sec_' + sec.id) === selectedId);
        el.inspText.value = s ? s.title : '';
      }
    }

    el.inspIconWrap.hidden = !(isCustom && custom.type === 'icon');
    if (isCustom && custom.type === 'icon') el.inspIconSelect.value = custom.icon || 'star';

    el.inspFontFamilyWrap.hidden = !isTxt;
    el.inspFontFamily.value = t.fontFamily || '';

    el.inspColorWrap.hidden = hideColor;
    el.inspColor.value = t.color || (selectedId === 'footerBar' ? '#ffffff' : (selectedId.startsWith('sec_') ? state.colors.text : state.colors.primary));

    el.inspBgColorWrap.hidden = !hasBgColor;
    el.inspBgColor.value = t.bgColor || (selectedId.startsWith('sec_') ? '#ffffff' : state.colors.primary);

    el.inspIconColorWrap.hidden = selectedId !== 'footerBar';
    if (selectedId === 'footerBar') el.inspIconColor.value = t.iconColor || '#25D366';

    el.inspFontSizeWrap.hidden = !(isTxt || (isCustom && custom.type === 'icon'));
    if (el.inspFontSizeLabel) el.inspFontSizeLabel.textContent = isSec ? 'Item Size (px)' : 'Size (px)';
    const defaultFs = selectedId === 'watermark' ? 88 : (selectedId === 'sideTagline' ? 13 : (selectedId === 'brandTitle' ? 16 : (isSec ? 14.5 : ((isCustom && custom.type === 'icon') ? 48 : 20))));
    el.inspFontSize.value = t.fontSize || defaultFs;

    if (el.inspFontGranularRow) {
      el.inspFontGranularRow.hidden = !isTxt;
      el.inspFontWeight.value = t.fontWeight || '';
      el.inspLetterSpacing.value = t.letterSpacing != null ? t.letterSpacing : (selectedId === 'watermark' ? 14 : (selectedId === 'sideTagline' ? 4 : 0));
    }

    if (el.inspSectionTypoGroup) {
      el.inspSectionTypoGroup.hidden = !isSec;
      if (isSec) {
        el.inspSecHeadFont.value = t.secHeadFont || '';
        el.inspSecHeadSize.value = t.secHeadSize || 18;
        el.inspSecHeadColor.value = t.secHeadColor || state.colors.accent;
        el.inspSecPriceSize.value = t.secPriceSize || 15;
        el.inspSecNoteSize.value = t.secNoteSize || 10.5;
        el.inspSecItemGap.value = t.secItemGap ?? 1;
        el.inspSecPadding.value = t.secPadding ?? 14;
      }
    }

    el.inspTextStyleRow.hidden = !isTxt;
    el.inspUppercaseCheck.checked = Boolean(t.uppercase);
    el.inspShadowCheck.checked = Boolean(t.shadow);

    const hasIconToggle = selectedId === 'footerBar' || selectedId === 'dietaryBadge' || (isCustom && ['veg', 'nonveg'].includes(custom.type));
    el.inspShowIconsWrap.hidden = !hasIconToggle;
    if (hasIconToggle) el.inspShowIcons.checked = !t.hideIcons;

    el.inspShapeRow.hidden = !(isShape || (isCustom && custom.type === 'line'));
    if (isCustom) {
      el.inspStrokeWidth.value = custom.strokeWidth || 0;
      el.inspPlacement.value = custom.placement || 'fg';
    }
    renderLayersList();
    updateSelectionOverlay();
  }

  function renderLayersList() {
    if (!el.layersList) return;
    el.layersList.innerHTML = '';
    const builtIns = ['brandLogo', 'brandTitle', 'qrBlock', 'dietaryBadge', 'sideTagline', 'watermark', 'footerBar']
      .filter(id => baseBounds[id])
      .map(id => ({ id, label: getFriendlyName(id), badge: 'Menu' }));

    const secLayers = state.sections
      .filter(s => baseBounds['sec_' + s.id])
      .map(s => ({ id: 'sec_' + s.id, label: s.title || 'Section', badge: 'Card' }));

    const customLayers = state.customElements.map(c => ({
      id: c.id,
      label: c.text ? c.text : (c.type.charAt(0).toUpperCase() + c.type.slice(1)),
      badge: c.placement === 'bg' ? 'Bg' : 'Custom',
      isCustom: true,
    }));

    [...customLayers.filter(l => l.badge === 'Bg'), ...builtIns, ...secLayers, ...customLayers.filter(l => l.badge !== 'Bg')]
      .forEach((layer) => {
        const row = document.createElement('div');
        row.className = 'layer-row' + (selectedId === layer.id ? ' active' : '');
        row.onclick = () => { selectedId = layer.id; updateInspectorUI(); };

        const name = document.createElement('span');
        name.className = 'layer-name';
        name.textContent = layer.label;

        const badge = document.createElement('span');
        badge.className = 'layer-badge';
        badge.textContent = layer.badge;

        row.append(name, badge);
        if (layer.isCustom) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'mini-icon-btn danger';
          del.textContent = '✕';
          del.onclick = (e) => {
            e.stopPropagation();
            removeElementById(layer.id);
          };
          row.appendChild(del);
        } else {
          const tLayer = getTransform(layer.id);
          const visBtn = document.createElement('button');
          visBtn.type = 'button';
          visBtn.className = 'mini-icon-btn';
          visBtn.textContent = tLayer.hidden ? '🚫' : '👁';
          visBtn.title = tLayer.hidden ? 'Restore element' : 'Hide / remove element';
          visBtn.onclick = (e) => {
            e.stopPropagation();
            tLayer.hidden = !tLayer.hidden;
            if (tLayer.hidden && selectedId === layer.id) selectedId = null;
            saveState(true); renderMenuSvg(); updateInspectorUI();
          };
          row.appendChild(visBtn);
        }
        el.layersList.appendChild(row);
      });
  }

  function updateSelectionOverlay() {
    if (!selectedId || !baseBounds[selectedId]) {
      el.selectionBox.hidden = true;
      return;
    }
    const b = baseBounds[selectedId];
    const t = getTransform(selectedId);
    const isSec = selectedId.startsWith('sec_');
    const sc = t.scale ?? 1;
    const sx = isSec ? sc : (t.scaleX ?? sc);
    const sy = isSec ? sc : (t.scaleY ?? sc);
    const w = b.w * sx;
    const h = b.h * sy;
    const cx = b.cx + (t.dx || 0);
    const cy = b.cy + (t.dy || 0);

    el.selectionBox.hidden = false;
    el.selectionBox.style.left = `${cx - w / 2}px`;
    el.selectionBox.style.top = `${cy - h / 2}px`;
    el.selectionBox.style.width = `${w}px`;
    el.selectionBox.style.height = `${h}px`;
    el.selectionBox.style.transform = `rotate(${t.rot || 0}deg)`;
  }

  /* ======================== SVG HELPERS ======================== */
  function buildTextureDefs(texture, primary, accent) {
    if (!texture || texture === 'none') return '';
    if (texture === 'dots') {
      return `<pattern id="menuTex" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.4" fill="${hexToRgba(primary, 0.12)}"/><circle cx="16" cy="16" r="1.4" fill="${hexToRgba(accent, 0.12)}"/></pattern>`;
    }
    if (texture === 'linen') {
      return `<pattern id="menuTex" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6h12M6 0v12" stroke="${hexToRgba(primary, 0.06)}" stroke-width="1"/></pattern>`;
    }
    if (texture === 'diagonal') {
      return `<pattern id="menuTex" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="16" stroke="${hexToRgba(primary, 0.07)}" stroke-width="1.5"/></pattern>`;
    }
    if (texture === 'sparkles') {
      return `<pattern id="menuTex" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M24 14l1.8 6.2L32 22l-6.2 1.8L24 30l-1.8-6.2L16 22l6.2-1.8z" fill="${hexToRgba(accent, 0.12)}"/></pattern>`;
    }
    return '';
  }

  function buildQrSvgGroup(url, x, y, size, color) {
    if (typeof qrcode !== 'function' || !url) return '';
    try {
      const qr = qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      const count = qr.getModuleCount();
      const cell = size / count;
      let rects = '';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            rects += `<rect x="${(x + c * cell).toFixed(2)}" y="${(y + r * cell).toFixed(2)}" width="${(cell + 0.15).toFixed(2)}" height="${(cell + 0.15).toFixed(2)}" fill="${color}"/>`;
          }
        }
      }
      return rects;
    } catch (_) { return ''; }
  }

  function buildDefaultEmblem(cx, cy, r, primary, accent, bg) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${hexToRgba(primary, 0.12)}" stroke="${primary}" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.84}" fill="${bg}" stroke="${accent}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M ${cx - r * 0.34} ${cy + r * 0.05} Q ${cx} ${cy - r * 0.48} ${cx + r * 0.34} ${cy + r * 0.05} Z" fill="${primary}"/>
      <path d="M ${cx - r * 0.28} ${cy + r * 0.08} L ${cx + r * 0.28} ${cy + r * 0.08} L ${cx + r * 0.2} ${cy + r * 0.36} L ${cx - r * 0.2} ${cy + r * 0.36} Z" fill="${accent}"/>
      <circle cx="${cx}" cy="${cy - r * 0.28}" r="${r * 0.08}" fill="${accent}"/>
    `;
  }

  function buildBrandLogoSvg(cx, cy, r, clipId, primary, accent, bg) {
    if (!state.brand.logoDataUrl) {
      return buildDefaultEmblem(cx, cy, r, primary, accent, bg);
    }
    if (state.brand.logoFrame === 'plain') {
      const w = r * 2.6;
      const h = r * 2;
      return `<image href="${state.brand.logoDataUrl}" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    const rx = state.brand.logoFrame === 'circle' ? r : 14;
    return `<defs><clipPath id="${clipId}"><rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="${rx}"/></clipPath></defs>` +
      `<image href="${state.brand.logoDataUrl}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"/>` +
      `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="${rx}" fill="none" stroke="${primary}" stroke-width="2.5"/>`;
  }

  function removeSolidBackground(dataUrl, callback) {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h) { callback(dataUrl); return; }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      // Sample top-left corner; if already transparent, keep original
      if (d[3] < 200) { callback(dataUrl); return; }
      const bgR = d[0], bgG = d[1], bgB = d[2];
      const tol = 46;
      const visited = new Uint8Array(w * h);
      const queue = [0, w - 1, (h - 1) * w, h * w - 1];
      queue.forEach(idx => { visited[idx] = 1; });

      let head = 0;
      while (head < queue.length) {
        const idx = queue[head++];
        const p = idx * 4;
        const dist = Math.abs(d[p] - bgR) + Math.abs(d[p + 1] - bgG) + Math.abs(d[p + 2] - bgB);
        if (dist > tol * 2.2) continue;

        d[p + 3] = dist > tol ? Math.round(((dist - tol) / (tol * 1.2)) * 255) : 0;

        const x = idx % w;
        const y = (idx - x) / w;
        if (x > 0 && !visited[idx - 1]) { visited[idx - 1] = 1; queue.push(idx - 1); }
        if (x < w - 1 && !visited[idx + 1]) { visited[idx + 1] = 1; queue.push(idx + 1); }
        if (y > 0 && !visited[idx - w]) { visited[idx - w] = 1; queue.push(idx - w); }
        if (y < h - 1 && !visited[idx + w]) { visited[idx + w] = 1; queue.push(idx + w); }
      }

      ctx.putImageData(imgData, 0, 0);
      callback(canvas.toDataURL('image/png'));
    };
    img.onerror = () => callback(dataUrl);
    img.src = dataUrl;
  }

  function buildDietaryBadgeSvg(type, rightX, topY, primary, hideIcons = false) {
    if (type === 'none') return '';
    const labels = {
      veg100: { top: '100%', bottom: 'Vegetarian', color: '#2E7D32' },
      nonveg: { top: 'NON', bottom: 'Vegetarian', color: '#9b2c1a', isNonVeg: true },
      eggless: { top: '100%', bottom: 'Eggless', color: '#2E7D32' },
      fresh: { top: 'FRESH', bottom: 'Baked Daily', color: primary },
    };
    const info = labels[type] || labels.veg100;
    const w = hideIcons ? 92 : 108, h = 44, x = rightX - w, y = topY;
    const iconSvg = hideIcons ? '' : (info.isNonVeg
      ? `<rect x="${x + 11}" y="${y + h / 2 - 7}" width="14" height="14" rx="2" fill="none" stroke="${info.color}" stroke-width="1.6"/><polygon points="${x + 18},${y + h / 2 - 4} ${x + 22},${y + h / 2 + 3.5} ${x + 14},${y + h / 2 + 3.5}" fill="${info.color}"/>`
      : `<circle cx="${x + 18}" cy="${y + h / 2}" r="7" fill="none" stroke="${info.color}" stroke-width="1.6"/><circle cx="${x + 18}" cy="${y + h / 2}" r="3.5" fill="${info.color}"/>`);
    const tx = hideIcons ? (x + w / 2) : (x + 32);
    const anchor = hideIcons ? 'text-anchor="middle"' : '';
    const inner = `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${hexToRgba(info.color, 0.1)}" stroke="${info.color}" stroke-width="1.5"/>
      ${iconSvg}
      <text x="${tx}" y="${y + 18}" font-size="12" font-weight="800" fill="${info.color}" ${anchor}>${esc(info.top)}</text>
      <text x="${tx}" y="${y + 33}" font-size="11" font-weight="600" fill="${info.color}" ${anchor}>${esc(info.bottom)}</text>
    `;
    return wrapTransform('dietaryBadge', x + w / 2, y + h / 2, w, h, inner);
  }

  function buildCustomElementsSvg(fonts, targetPlacement) {
    let out = '';
    state.customElements.forEach((c) => {
      const place = c.placement || 'fg';
      if (place !== targetPlacement) return;
      const cx = c.x, cy = c.y;
      let w = c.w || 140, h = c.h || 40, inner = '';
      const sw = c.strokeWidth || 0;
      const strokeAttr = sw > 0 ? `stroke="${c.color}" stroke-width="${sw}"` : '';

      if (c.type === 'text') {
        const fs = c.fontSize || 22;
        const rawTxt = c.text || 'Custom Text';
        const txt = c.uppercase ? rawTxt.toUpperCase() : rawTxt;
        w = Math.max(80, txt.length * fs * 0.58);
        h = fs * 1.3;
        const sh = c.shadow ? 'filter="drop-shadow(0 2px 4px rgba(0,0,0,0.22))"' : '';
        inner = `<text x="${cx}" y="${cy}" font-family="${c.fontFamily || fonts.heading}" font-size="${fs}" ${textTypoAttrs(c, '700')} fill="${c.color}" text-anchor="middle" dominant-baseline="central" ${sh}>${esc(txt)}</text>`;
      } else if (c.type === 'badge') {
        const fs = c.fontSize || 14;
        const rawTxt = c.text || 'SPECIAL OFFER';
        const txt = c.uppercase ? rawTxt.toUpperCase() : rawTxt;
        w = Math.max(100, txt.length * fs * 0.62 + 28);
        h = fs + 18;
        const sh = c.shadow ? 'filter="drop-shadow(0 3px 6px rgba(0,0,0,0.18))"' : '';
        inner = `
          <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${c.color}" ${sh}/>
          <text x="${cx}" y="${cy}" font-family="${c.fontFamily || fonts.body}" font-size="${fs}" ${textTypoAttrs(c, '700')} fill="#ffffff" text-anchor="middle" dominant-baseline="central">${esc(txt)}</text>
        `;
      } else if (c.type === 'veg' || c.type === 'nonveg') {
        const isNonVeg = c.type === 'nonveg';
        const symCol = isNonVeg ? '#9b2c1a' : '#138808';
        const fs = c.fontSize || 14;
        const rawTxt = c.text || (isNonVeg ? 'NON-VEG' : '100% VEG');
        const txt = c.uppercase ? rawTxt.toUpperCase() : rawTxt;
        const showIcon = !c.hideIcons;
        const iconSize = Math.max(12, Math.round(fs * 1.05));
        const gap = showIcon ? Math.max(5, Math.round(fs * 0.4)) : 0;
        const textW = Math.max(36, txt.length * fs * 0.62);
        w = (showIcon ? iconSize + gap : 0) + textW;
        h = Math.max(iconSize, fs * 1.3);
        const sh = c.shadow ? 'filter="drop-shadow(0 2px 4px rgba(0,0,0,0.22))"' : '';
        let iconSvg = '';
        if (showIcon) {
          const ix = cx - w / 2;
          const iy = cy - iconSize / 2;
          const cxSym = ix + iconSize / 2;
          const strokeW = Math.max(1.5, iconSize * 0.1).toFixed(1);
          const rx = (iconSize * 0.14).toFixed(1);
          const mark = isNonVeg
            ? `<polygon points="${cxSym},${iy + iconSize * 0.25} ${ix + iconSize * 0.76},${iy + iconSize * 0.73} ${ix + iconSize * 0.24},${iy + iconSize * 0.73}" fill="${symCol}"/>`
            : `<circle cx="${cxSym}" cy="${cy}" r="${(iconSize * 0.23).toFixed(1)}" fill="${symCol}"/>`;
          iconSvg = `<rect x="${ix + 1}" y="${iy + 1}" width="${iconSize - 2}" height="${iconSize - 2}" rx="${rx}" fill="none" stroke="${symCol}" stroke-width="${strokeW}"/>${mark}`;
        }
        const tx = showIcon ? (cx - w / 2 + iconSize + gap) : cx;
        const anchor = showIcon ? 'start' : 'middle';
        inner = `
          ${iconSvg}
          <text x="${tx}" y="${cy}" font-family="${c.fontFamily || fonts.body}" font-size="${fs}" ${textTypoAttrs(c, '700')} fill="${c.color}" text-anchor="${anchor}" dominant-baseline="central" ${sh}>${esc(txt)}</text>
        `;
      } else if (c.type === 'circle') {
        w = c.w || 220; h = c.h || 220;
        const r = Math.min(w, h) / 2;
        inner = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.color}" ${strokeAttr}/>`;
      } else if (c.type === 'ring') {
        w = c.w || 220; h = c.h || 220;
        const r = Math.min(w, h) / 2;
        inner = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c.color}" stroke-width="${Math.max(4, sw || 8)}"/>`;
      } else if (c.type === 'rect') {
        w = c.w || 240; h = c.h || 140;
        inner = `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="18" fill="${c.color}" ${strokeAttr}/>`;
      } else if (c.type === 'blob') {
        w = c.w || 260; h = c.h || 240;
        const sx = w / 200, sy = h / 200;
        inner = `<g transform="translate(${cx} ${cy}) scale(${sx.toFixed(2)} ${sy.toFixed(2)})"><path d="M44.7,-58.6C57.2,-49.2,66.2,-35.1,71.1,-19.4C76,-3.7,76.8,13.6,70.2,27.8C63.6,42,49.6,53.1,34.4,61.2C19.2,69.3,2.8,74.4,-13.4,72.9C-29.6,71.4,-45.6,63.3,-57.4,51.1C-69.2,38.9,-76.8,22.6,-77.5,6C-78.2,-10.6,-72,-27.5,-60.7,-39.6C-49.4,-51.7,-33,-59,-17.5,-63.2C-2,-67.4,12.6,-68.5,27.5,-65.9C33.8,-64.8,39.5,-62.3,44.7,-58.6Z" fill="${c.color}" ${strokeAttr}/></g>`;
      } else if (c.type === 'icon') {
        const iconSize = c.fontSize || 48;
        w = iconSize; h = iconSize;
        const d = ICON_PATHS[c.icon] || ICON_PATHS.star;
        const sc = (iconSize / 24).toFixed(3);
        inner = `<g transform="translate(${cx - iconSize / 2} ${cy - iconSize / 2}) scale(${sc})"><path d="${d}" fill="${c.color}"/></g>`;
      } else if (c.type === 'line') {
        w = c.w || 220; h = 14;
        inner = `<line x1="${cx - w / 2}" y1="${cy}" x2="${cx + w / 2}" y2="${cy}" stroke="${c.color}" stroke-width="${Math.max(2, sw || 3)}" stroke-linecap="round"/>`;
      } else if (c.type === 'image' && c.src) {
        w = c.w || 140; h = c.h || 140;
        inner = `<image href="${c.src}" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
      }
      out += wrapTransform(c.id, cx, cy, w, h, inner);
    });
    return out;
  }

  /* ======================== CORE SVG RENDERER ======================== */
  function renderMenuSvg() {
    const fmt = getPageFormat();
    const W = fmt.w, H = fmt.h;
    const fonts = FONT_PAIRINGS[state.fontPairing] || FONT_PAIRINGS.poppins;
    const { bg, primary, accent, text } = state.colors;
    const dark = isDarkBg(bg);
    const cardBg = state.cardStyle === 'filled'
      ? hexToRgba(primary, dark ? 0.14 : 0.08)
      : (dark ? hexToRgba('#ffffff', 0.05) : hexToRgba('#ffffff', 0.8));
    const cardBorder = hexToRgba(primary, dark ? 0.45 : 0.35);
    const subtleText = hexToRgba(text, 0.72);

    const visibleSections = getActiveSections()
      .map(sec => ({ ...sec, visibleItems: sec.items.filter(it => !it.hidden) }))
      .filter(sec => sec.visibleItems.length > 0 || sec.title.trim());

    const totalItems = visibleSections.reduce((acc, s) => acc + s.visibleItems.length, 0);
    el.sizeBadge.textContent = fmt.label;
    el.statsBadge.textContent = `${visibleSections.length} Sections • ${totalItems} Items`;

    Object.keys(baseBounds).forEach(k => delete baseBounds[k]);

    let svg = `<defs>${buildTextureDefs(state.texture, primary, accent)}</defs>`;
    svg += `<rect x="0" y="0" width="${W}" height="${H}" fill="${bg}"/>`;
    if (state.texture && state.texture !== 'none') {
      svg += `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#menuTex)"/>`;
    }
    svg += buildCustomElementsSvg(fonts, 'bg');

    // Page Border Frame
    if (state.borderFrame === 'single') {
      svg += `<rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="12" fill="none" stroke="${hexToRgba(primary, 0.4)}" stroke-width="1.5"/>`;
    } else if (state.borderFrame === 'double') {
      svg += `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="12" fill="none" stroke="${hexToRgba(primary, 0.45)}" stroke-width="1.5"/>`;
      svg += `<rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="8" fill="none" stroke="${hexToRgba(accent, 0.45)}" stroke-width="1"/>`;
    }

    const footerH = state.decor.showFooter ? Math.round(H * 0.068) : 0;
    const watermarkW = state.decor.showWatermark ? Math.round(W * 0.07) : 0;
    const sideTagW = state.decor.showSideTagline ? 42 : 0;

    if (state.decor.showWatermark) {
      const tWm = getTransform('watermark');
      const wmX = W - watermarkW * 0.52;
      const wmY = (H - footerH) / 2;
      const wmSize = tWm.fontSize || Math.min(92, Math.round(H * 0.11));
      const wmColor = tWm.color ? hexToRgba(tWm.color, 0.22) : hexToRgba(primary, 0.16);
      const inner = `<text x="${wmX}" y="${wmY}" font-family="${tWm.fontFamily || fonts.heading}" font-size="${wmSize}" ${textTypoAttrs(tWm, '800', 14)} fill="${wmColor}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${wmX} ${wmY})">MENU</text>`;
      svg += wrapTransform('watermark', wmX, wmY, wmSize * 1.1, H * 0.55, inner);
    }

    if (state.decor.showSideTagline && state.decor.sideTagline) {
      const tSt = getTransform('sideTagline');
      const stX = 24, stY = (H - footerH) / 2;
      const stTxt = tSt.uppercase ? state.decor.sideTagline.toUpperCase() : state.decor.sideTagline;
      const stSize = tSt.fontSize || 13;
      const stSh = tSt.shadow ? 'filter="drop-shadow(0 1px 2px rgba(0,0,0,0.25))"' : '';
      const inner = `<text x="${stX}" y="${stY}" font-family="${tSt.fontFamily || fonts.heading}" font-size="${stSize}" ${textTypoAttrs(tSt, '700', 4)} fill="${tSt.color || primary}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${stX} ${stY})" ${stSh}>${esc(stTxt)}</text>`;
      svg += wrapTransform('sideTagline', stX, stY, 26, Math.max(120, stTxt.length * 10), inner);
    }

    const tDb = getTransform('dietaryBadge');
    svg += buildDietaryBadgeSvg(state.decor.dietaryBadge, W - 20, 16, tDb.color || primary, Boolean(tDb.hideIcons));

    const userCols = state.columns === 'auto'
      ? (fmt.isLandscape ? (visibleSections.length > 3 ? 2 : 1) : (W >= 780 && visibleSections.length >= 2 ? 2 : 1))
      : parseInt(state.columns, 10);

    let menuX, menuY, menuW, menuH;

    if (fmt.isLandscape) {
      const leftColX = sideTagW + 24;
      const leftColW = Math.round(W * 0.29);
      const centerX = leftColX + leftColW / 2;

      const logoR = Math.round(Math.min(leftColW * 0.24, H * 0.1));
      const logoCy = 32 + logoR;
      const logoInner = buildBrandLogoSvg(centerX, logoCy, logoR, 'brandLogoClip', primary, accent, bg);
      svg += wrapTransform('brandLogo', centerX, logoCy, logoR * (state.brand.logoFrame === 'plain' ? 2.6 : 2), logoR * 2, logoInner);

      const nameY = logoCy + logoR + 24;
      const pillW = Math.min(leftColW - 12, 270);
      const tBt = getTransform('brandTitle');
      const btBg = tBt.bgColor || primary;
      const btTxtColor = tBt.color || '#ffffff';
      const btFont = tBt.fontFamily || fonts.heading;
      const btSize = tBt.fontSize || 16;
      const btName = tBt.uppercase ? state.brand.name.toUpperCase() : state.brand.name;
      const btSh = tBt.shadow ? 'filter="drop-shadow(0 2px 4px rgba(0,0,0,0.22))"' : '';
      const titleInner = `<rect x="${centerX - pillW / 2}" y="${nameY - 22}" width="${pillW}" height="34" rx="17" fill="${btBg}" ${btSh}/>` +
        `<text x="${centerX}" y="${nameY - 5}" font-family="${btFont}" font-size="${btSize}" ${textTypoAttrs(tBt, '700')} fill="${btTxtColor}" text-anchor="middle" dominant-baseline="central">${esc(btName)}</text>` +
        (state.brand.tagline ? `<text x="${centerX}" y="${nameY + 24}" font-family="${tBt.fontFamily || fonts.body}" font-size="11.5" font-weight="500" fill="${subtleText}" text-anchor="middle">${esc(state.brand.tagline)}</text>` : '');
      svg += wrapTransform('brandTitle', centerX, nameY + 4, pillW, 56, titleInner);

      if (state.decor.showQr && state.decor.qrUrl) {
        const tQr = getTransform('qrBlock');
        const qrColor = tQr.color || primary;
        const qrSize = Math.min(168, Math.round(H * 0.25));
        const qrTop = nameY + (state.brand.tagline ? 56 : 36);
        const boxPad = 12, boxW = qrSize + boxPad * 2;
        const qrInner = `<text x="${centerX}" y="${qrTop}" font-family="${tQr.fontFamily || fonts.body}" font-size="${tQr.fontSize || 12.5}" font-weight="700" fill="${qrColor}" text-anchor="middle">${esc(state.decor.qrLabel || 'Scan Me')}</text>` +
          `<rect x="${centerX - boxW / 2}" y="${qrTop + 10}" width="${boxW}" height="${boxW}" rx="12" fill="#ffffff" stroke="${cardBorder}" stroke-width="1.5"/>` +
          buildQrSvgGroup(state.decor.qrUrl, centerX - qrSize / 2, qrTop + 10 + boxPad, qrSize, qrColor);
        svg += wrapTransform('qrBlock', centerX, qrTop + 10 + boxW / 2, boxW, boxW + 24, qrInner);
      }

      menuX = leftColX + leftColW + 24;
      menuY = 28;
      menuW = W - menuX - watermarkW - 22;
      menuH = H - footerH - 44;
    } else {
      const headerH = Math.round(H * 0.16);
      const headerX = sideTagW + 28;
      const logoR = Math.min(44, Math.round(headerH * 0.34));
      const logoCx = headerX + logoR, logoCy = 24 + logoR;
      const logoInner = buildBrandLogoSvg(logoCx, logoCy, logoR, 'brandLogoClipP', primary, accent, bg);
      svg += wrapTransform('brandLogo', logoCx, logoCy, logoR * (state.brand.logoFrame === 'plain' ? 2.6 : 2), logoR * 2, logoInner);

      const textX = logoCx + logoR + 18;
      const tBtP = getTransform('brandTitle');
      const btNameP = tBtP.uppercase ? state.brand.name.toUpperCase() : state.brand.name;
      const titleInner = `<text x="${textX}" y="${logoCy - 6}" font-family="${tBtP.fontFamily || fonts.heading}" font-size="${tBtP.fontSize || 26}" ${textTypoAttrs(tBtP, '700')} fill="${tBtP.color || primary}">${esc(btNameP)}</text>` +
        (state.brand.tagline ? `<text x="${textX}" y="${logoCy + 18}" font-family="${tBtP.fontFamily || fonts.body}" font-size="13" font-weight="500" fill="${subtleText}">${esc(state.brand.tagline)}</text>` : '');
      svg += wrapTransform('brandTitle', textX + 120, logoCy + 4, 260, 52, titleInner);

      const qrReserve = (state.decor.showQr && state.decor.qrUrl) ? 115 : 0;
      if (qrReserve > 0) {
        const tQrP = getTransform('qrBlock');
        const qrColorP = tQrP.color || primary;
        const qSize = 74, qx = W - watermarkW - qSize - 32, qy = H - footerH - qSize - 24;
        const qrInner = `<rect x="${qx - 6}" y="${qy - 6}" width="${qSize + 12}" height="${qSize + 12}" rx="8" fill="#ffffff" stroke="${cardBorder}" stroke-width="1"/>` +
          buildQrSvgGroup(state.decor.qrUrl, qx, qy, qSize, qrColorP) +
          `<text x="${qx - 14}" y="${qy + qSize / 2}" font-family="${tQrP.fontFamily || fonts.body}" font-size="${tQrP.fontSize || 11.5}" font-weight="700" fill="${qrColorP}" text-anchor="end" dominant-baseline="central">${esc(state.decor.qrLabel)}</text>`;
        svg += wrapTransform('qrBlock', qx + qSize / 2, qy + qSize / 2, qSize + 12, qSize + 12, qrInner);
      }

      menuX = sideTagW + 26;
      menuY = Math.max(logoCy + logoR + 24, 124);
      menuW = W - menuX - watermarkW - 26;
      menuH = H - menuY - footerH - (qrReserve > 0 ? 104 : 20);
    }

    svg += renderSectionsInBox(visibleSections, menuX, menuY, menuW, menuH, userCols, {
      fonts, primary, accent, text, subtleText, cardBg, cardBorder,
      currency: state.brand.currency || '₹',
      userScale: (state.fontScale || 100) / 100,
    });

    if (state.decor.showFooter) {
      const tFt = getTransform('footerBar');
      const ftBg = tFt.bgColor || primary;
      const ftColor = tFt.color || '#ffffff';
      const ftFont = tFt.fontFamily || fonts.body;
      const ftSize = tFt.fontSize || 14;
      const iconR = Math.round(ftSize * 0.72);
      const waColor = tFt.iconColor || '#25D366';
      const igColor = tFt.iconColor || '#E4405F';
      const fy = H - footerH;
      const cy = fy + footerH * 0.58;
      let fInner = `<path d="M 0 ${H} L 0 ${fy + 14} Q ${W * 0.5} ${fy - 12} ${W} ${fy + 14} L ${W} ${H} Z" fill="${ftBg}"/>`;
      const showFtIcons = !tFt.hideIcons;
      if (state.decor.footerPhone) {
        const px = W * 0.3;
        if (showFtIcons) {
          const approxW = state.decor.footerPhone.length * ftSize * 0.56;
          const ix = px - approxW / 2 - iconR - 6;
          fInner += `<circle cx="${ix}" cy="${cy}" r="${iconR}" fill="${waColor}" stroke="#ffffff" stroke-width="1.2"/>`;
          fInner += `<path d="M ${ix - iconR * 0.35} ${cy - iconR * 0.35} Q ${ix - iconR * 0.4} ${cy + iconR * 0.1} ${ix + iconR * 0.35} ${cy + iconR * 0.35}" fill="none" stroke="#ffffff" stroke-width="${Math.max(1.5, iconR * 0.22)}" stroke-linecap="round"/>`;
        }
        fInner += `<text x="${showFtIcons ? (px + iconR * 0.5) : px}" y="${cy}" font-family="${ftFont}" font-size="${ftSize}" ${textTypoAttrs(tFt, '600')} fill="${ftColor}" text-anchor="middle" dominant-baseline="central">${esc(state.decor.footerPhone)}</text>`;
      }
      if (state.decor.footerHandle) {
        const hx = W * 0.7;
        if (showFtIcons) {
          const approxW = state.decor.footerHandle.length * ftSize * 0.56;
          const ix = hx - approxW / 2 - iconR - 6;
          fInner += `<circle cx="${ix}" cy="${cy}" r="${iconR}" fill="${igColor}" stroke="#ffffff" stroke-width="1.2"/>`;
          fInner += `<rect x="${ix - iconR * 0.42}" y="${cy - iconR * 0.42}" width="${iconR * 0.84}" height="${iconR * 0.84}" rx="${iconR * 0.25}" fill="none" stroke="#ffffff" stroke-width="${Math.max(1.3, iconR * 0.15)}"/>`;
          fInner += `<circle cx="${ix}" cy="${cy}" r="${iconR * 0.2}" fill="none" stroke="#ffffff" stroke-width="${Math.max(1.2, iconR * 0.14)}"/>`;
        }
        fInner += `<text x="${showFtIcons ? (hx + iconR * 0.5) : hx}" y="${cy}" font-family="${ftFont}" font-size="${ftSize}" ${textTypoAttrs(tFt, '600')} fill="${ftColor}" text-anchor="middle" dominant-baseline="central">${esc(state.decor.footerHandle)}</text>`;
      }
      svg += wrapTransform('footerBar', W / 2, fy + footerH / 2, W, footerH, fInner);
    }

    svg += buildCustomElementsSvg(fonts, 'fg');
    renderLayersList();

    if (showGrid) {
      svg += `<g pointer-events="none" opacity="0.22">`;
      for (let gx = 40; gx < W; gx += 40) svg += `<line x1="${gx}" y1="0" x2="${gx}" y2="${H}" stroke="${primary}" stroke-width="0.6"/>`;
      for (let gy = 40; gy < H; gy += 40) svg += `<line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="${primary}" stroke-width="0.6"/>`;
      svg += `</g>`;
    }

    el.artboard.setAttribute('viewBox', `0 0 ${W} ${H}`);
    el.artboard.setAttribute('width', W);
    el.artboard.setAttribute('height', H);
    el.artboard.innerHTML = svg;

    applyArtboardZoom();
    updateSelectionOverlay();
    if (menuViewMode === 'sheet') renderMenuSheet();
    else updateDynamicPrintPage(fmt.printSize);
  }

  /* ======================== MENU PRINT SHEET ======================== */
  function getMenuPhysicalMm(fmt) {
    const pxToMm = 25.4 / 96;
    if (state.pageSize === 'a4-landscape') return { w: 297, h: 210 };
    if (state.pageSize === 'a4-portrait') return { w: 210, h: 297 };
    if (state.pageSize === 'a5-landscape') return { w: 210, h: 148 };
    if (state.pageSize === 'a5-portrait') return { w: 148, h: 210 };
    if (state.pageSize === 'custom' && state.customSize?.unit === 'mm') {
      return { w: Number(state.customSize.width) || 250, h: Number(state.customSize.height) || 180 };
    }
    return { w: Math.round(fmt.w * pxToMm), h: Math.round(fmt.h * pxToMm) };
  }

  function renderMenuSheet() {
    if (!el.menuSheetSvg) return;
    const fmt = getPageFormat();
    const itemMm = getMenuPhysicalMm(fmt);
    const isLetter = el.menuSheetPaper.value === 'letter';
    const baseW = isLetter ? 215.9 : 210;
    const baseH = isLetter ? 279.4 : 297;
    const margin = Math.max(0, Math.min(25, parseFloat(el.menuSheetMargin.value) || 0));
    const gap = Math.max(0, Math.min(20, parseFloat(el.menuSheetGap.value) || 0));

    const calcGrid = (sw, sh) => {
      const aw = Math.max(20, sw - margin * 2);
      const ah = Math.max(20, sh - margin * 2);
      let cols = Math.floor((aw + gap) / (itemMm.w + gap));
      let rows = Math.floor((ah + gap) / (itemMm.h + gap));
      let drawW = itemMm.w, drawH = itemMm.h;
      if (cols < 1 || rows < 1) {
        cols = 1; rows = 1;
        const sc = Math.min(aw / itemMm.w, ah / itemMm.h);
        drawW = +(itemMm.w * sc).toFixed(2);
        drawH = +(itemMm.h * sc).toFixed(2);
      }
      return { sw, sh, cols, rows, count: cols * rows, drawW, drawH };
    };

    const orientPref = el.menuSheetOrient.value;
    let layout;
    if (orientPref === 'portrait') layout = calcGrid(baseW, baseH);
    else if (orientPref === 'landscape') layout = calcGrid(baseH, baseW);
    else {
      const p = calcGrid(baseW, baseH);
      const l = calcGrid(baseH, baseW);
      layout = (l.count > p.count || (l.count === p.count && itemMm.w > itemMm.h)) ? l : p;
    }

    const pxPerMm = 3.779527559;
    const svgW = Math.round(layout.sw * pxPerMm);
    const svgH = Math.round(layout.sh * pxPerMm);
    const mPx = margin * pxPerMm;
    const gPx = gap * pxPerMm;
    const wPx = layout.drawW * pxPerMm;
    const hPx = layout.drawH * pxPerMm;

    const totalGridW = layout.cols * wPx + (layout.cols - 1) * gPx;
    const totalGridH = layout.rows * hPx + (layout.rows - 1) * gPx;
    const startX = (svgW - totalGridW) / 2;
    const startY = (svgH - totalGridH) / 2;

    const innerContent = el.artboard.innerHTML;
    const cutMarks = el.menuSheetCutMarks.checked;

    let sheetSvg = `<rect x="0" y="0" width="${svgW}" height="${svgH}" fill="#ffffff"/>`;
    let slotIdx = 0;
    const savedList = el.menuSheetMode.value === 'mix' ? loadSavedMenus() : [];
    const renderExternalSvg = (extState, pIdx) => {
      const prevState = state;
      const prevPage = activePageIdx;
      const prevSvg = el.artboard.innerHTML;
      const prevVb = el.artboard.getAttribute('viewBox');
      state = extState;
      activePageIdx = pIdx;
      renderMenuSvg();
      const out = { body: el.artboard.innerHTML, vb: el.artboard.getAttribute('viewBox') };
      state = prevState;
      activePageIdx = prevPage;
      el.artboard.innerHTML = prevSvg;
      el.artboard.setAttribute('viewBox', prevVb);
      return out;
    };

    const mixPool = [];
    if (el.menuSheetMode.value === 'mix' && savedList.length > 0) {
      savedList.forEach(entry => {
        if (entry?.data) mixPool.push(renderExternalSvg(entry.data, 0));
      });
    } else if (getPageCount(state) > 1) {
      const totalP = getPageCount(state);
      for (let p = 0; p < totalP; p++) {
        if (p === activePageIdx) {
          mixPool.push({ body: innerContent, vb: `0 0 ${fmt.w} ${fmt.h}` });
        } else {
          mixPool.push(renderExternalSvg(state, p));
        }
      }
    }

    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const sx = startX + c * (wPx + gPx);
        const sy = startY + r * (hPx + gPx);
        let slotViewBox = `0 0 ${fmt.w} ${fmt.h}`;
        let slotBody = innerContent;

        if (mixPool.length > 0) {
          const picked = mixPool[slotIdx % mixPool.length];
          slotViewBox = picked.vb;
          slotBody = picked.body;
        }
        sheetSvg += `<svg x="${sx.toFixed(2)}" y="${sy.toFixed(2)}" width="${wPx.toFixed(2)}" height="${hPx.toFixed(2)}" viewBox="${slotViewBox}">${slotBody}</svg>`;
        sheetSvg += `<rect x="${sx.toFixed(2)}" y="${sy.toFixed(2)}" width="${wPx.toFixed(2)}" height="${hPx.toFixed(2)}" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="0.6"/>`;

        if (cutMarks) {
          const tick = 8;
          const x2 = sx + wPx, y2 = sy + hPx;
          sheetSvg += `<g stroke="#888" stroke-width="0.8">
            <line x1="${sx - tick}" y1="${sy}" x2="${sx - 2}" y2="${sy}"/><line x1="${sx}" y1="${sy - tick}" x2="${sx}" y2="${sy - 2}"/>
            <line x1="${x2 + 2}" y1="${sy}" x2="${x2 + tick}" y2="${sy}"/><line x1="${x2}" y1="${sy - tick}" x2="${x2}" y2="${sy - 2}"/>
            <line x1="${sx - tick}" y1="${y2}" x2="${sx - 2}" y2="${y2}"/><line x1="${sx}" y1="${y2 + 2}" x2="${sx}" y2="${y2 + tick}"/>
            <line x1="${x2 + 2}" y1="${y2}" x2="${x2 + tick}" y2="${y2}"/><line x1="${x2}" y1="${y2 + 2}" x2="${x2}" y2="${y2 + tick}"/>
          </g>`;
        }
        slotIdx++;
      }
    }

    const baseSheetW = Math.min(720, svgW);
    el.menuSheetSvg.setAttribute('viewBox', `0 0 ${svgW} ${svgH}`);
    el.menuSheetSvg.setAttribute('width', Math.round(baseSheetW * menuSheetZoom));
    el.menuSheetSvg.dataset.baseW = String(baseSheetW);
    el.menuSheetSvg.dataset.svgW = String(svgW);
    el.menuSheetSvg.dataset.svgH = String(svgH);
    el.menuSheetSvg.innerHTML = sheetSvg;
    el.menuSheetSummary.textContent = `${layout.count} per sheet (${layout.cols}×${layout.rows}) • ${layout.sw}×${layout.sh} mm`;

    const printOrient = layout.sw > layout.sh ? 'landscape' : 'portrait';
    updateDynamicPrintPage(`${isLetter ? 'letter' : 'A4'} ${printOrient}`);
  }

  function renderSectionsInBox(sections, x, y, w, h, cols, style) {
    if (!sections.length) return '';
    const colGap = state.columnGap ?? 20;
    const colWidthPct = Math.max(60, Math.min(100, state.columnWidth ?? 100));
    const effectiveW = w * (colWidthPct / 100);
    const startX = x + (w - effectiveW) / 2;
    const colW = cols === 2 ? Math.max(80, (effectiveW - colGap) / 2) : effectiveW;
    const buckets = Array.from({ length: cols }, () => []);
    const bucketWeights = Array(cols).fill(0);
    sections.forEach((sec) => {
      const targetCol = bucketWeights[0] <= (bucketWeights[1] ?? Infinity) ? 0 : 1;
      buckets[targetCol].push(sec);
      bucketWeights[targetCol] += 2 + sec.visibleItems.length;
    });

    const measureColHeight = (colSecs) => {
      let total = 0;
      colSecs.forEach((sec, idx) => {
        if (idx > 0) total += 18;
        const badgeStack = sec.badge && (sec.badge.length * 6.5 + 22 + sec.title.length * 11 + 24 > colW) ? 22 : 0;
        const colsHeaderH = (Array.isArray(sec.priceCols) && sec.priceCols.filter(Boolean).length) ? 20 : 0;
        total += 32 + badgeStack + colsHeaderH + Math.max(36, sec.visibleItems.reduce((sum, it) => sum + (it.note ? 38 : 26), 0) + 22);
      });
      return total;
    };

    const maxNaturalH = Math.max(...buckets.map(measureColHeight));
    const fitScale = maxNaturalH > h ? Math.max(0.62, (h - 8) / maxNaturalH) : 1;
    const s = Math.min(1.18, fitScale * style.userScale);

    let out = '';
    buckets.forEach((colSecs, cIdx) => {
      const cx = startX + cIdx * (colW + colGap);
      let cy = y;

      colSecs.forEach((sec) => {
        const tSec = getTransform('sec_' + sec.id);
        const secW = colW * (tSec.scaleX ?? 1);
        const secX = cx + (colW - secW) / 2;
        const secHeadFont = tSec.secHeadFont || tSec.fontFamily || style.fonts.heading;
        const secBodyFont = tSec.fontFamily || style.fonts.body;
        const secCardFill = tSec.bgColor || style.cardBg;
        const secTextColor = tSec.color || style.text;
        const secHeadColor = tSec.secHeadColor || style.accent;
        const headFs = (tSec.secHeadSize || 18) * s;
        const itemScale = tSec.fontSize ? (tSec.fontSize / 14.5) : 1;
        const itemFs = (tSec.fontSize || 14.5) * s;
        const priceFs = (tSec.secPriceSize || (15 * itemScale)) * s;
        const noteFs = (tSec.secNoteSize || (10.5 * itemScale)) * s;
        const rowMult = (tSec.secItemGap ?? 1) * (tSec.scaleY ?? 1);
        const secSh = tSec.shadow ? 'filter="drop-shadow(0 1px 2px rgba(0,0,0,0.2))"' : '';

        let secSvg = '';
        let headerExtraH = 0;
        if (sec.badge) {
          const bw = Math.min(secW * 0.44, sec.badge.length * 6.5 * s + 22);
          const approxTitleW = sec.title.length * (headFs * 0.61);
          if (bw + approxTitleW + 24 <= secW) {
            const titleCx = secX + bw + 10 + (secW - bw - 10) / 2;
            secSvg += `<rect x="${secX}" y="${cy + 2 * s}" width="${bw}" height="${20 * s}" rx="${10 * s}" fill="${hexToRgba(secHeadColor, 0.14)}" stroke="${secHeadColor}" stroke-width="1"/>`;
            secSvg += `<text x="${secX + bw / 2}" y="${cy + 12 * s}" font-family="${secBodyFont}" font-size="${(9.5 * s).toFixed(1)}" font-weight="700" fill="${secHeadColor}" text-anchor="middle" dominant-baseline="central">${esc(sec.badge)}</text>`;
            secSvg += `<text x="${titleCx}" y="${cy + 15 * s}" font-family="${secHeadFont}" font-size="${headFs.toFixed(1)}" font-weight="800" letter-spacing="1.2" fill="${secHeadColor}" text-anchor="middle" ${secSh}>${esc(sec.title.toUpperCase())}</text>`;
          } else {
            headerExtraH = 22 * s;
            const bx = secX + (secW - bw) / 2;
            secSvg += `<text x="${secX + secW / 2}" y="${cy + 15 * s}" font-family="${secHeadFont}" font-size="${Math.max(10, headFs - s).toFixed(1)}" font-weight="800" letter-spacing="1.2" fill="${secHeadColor}" text-anchor="middle" ${secSh}>${esc(sec.title.toUpperCase())}</text>`;
            secSvg += `<rect x="${bx}" y="${cy + 22 * s}" width="${bw}" height="${19 * s}" rx="${9.5 * s}" fill="${hexToRgba(secHeadColor, 0.14)}" stroke="${secHeadColor}" stroke-width="1"/>`;
            secSvg += `<text x="${secX + secW / 2}" y="${cy + 31.5 * s}" font-family="${secBodyFont}" font-size="${(9.2 * s).toFixed(1)}" font-weight="700" fill="${secHeadColor}" text-anchor="middle" dominant-baseline="central">${esc(sec.badge)}</text>`;
          }
        } else {
          secSvg += `<text x="${secX + secW / 2}" y="${cy + 15 * s}" font-family="${secHeadFont}" font-size="${headFs.toFixed(1)}" font-weight="800" letter-spacing="1.2" fill="${secHeadColor}" text-anchor="middle" ${secSh}>${esc(sec.title.toUpperCase())}</text>`;
        }

        const priceCols = Array.isArray(sec.priceCols) ? sec.priceCols.filter(Boolean) : [];
        const hasCols = priceCols.length > 0;
        const colHeaderH = hasCols ? 20 * s * rowMult : 0;
        const cardTop = cy + 28 * s + headerExtraH;
        const padY = (tSec.secPadding ?? 14) * s * (tSec.scaleY ?? 1);
        const topExtent = Math.max(9 * s, itemFs * 0.72);
        const visibleCount = sec.visibleItems.length;
        const spanH = visibleCount > 1
          ? sec.visibleItems.slice(0, -1).reduce((sum, it) => sum + (it.note ? 38 : 26) * s * rowMult, 0)
          : 0;
        const lastItem = visibleCount > 0 ? sec.visibleItems[visibleCount - 1] : null;
        const bottomExtent = lastItem
          ? (lastItem.note ? Math.max(11, itemFs * 0.85) + 2 * s : 2 * s)
          : 0;
        const cardH = visibleCount > 0
          ? Math.max(40 * s, padY * 2 + colHeaderH + topExtent + spanH + bottomExtent)
          : 40 * s;

        if (state.cardStyle === 'outline' || state.cardStyle === 'filled' || !state.cardStyle) {
          secSvg += `<rect x="${secX}" y="${cardTop}" width="${secW}" height="${cardH}" rx="${12 * s}" fill="${secCardFill}" stroke="${style.cardBorder}" stroke-width="1.3"/>`;
          const spX = secX + secW - 2 * s, spY = cardTop + 2 * s;
          secSvg += `<path d="M ${spX} ${spY - 10 * s} Q ${spX} ${spY} ${spX + 10 * s} ${spY} Q ${spX} ${spY} ${spX} ${spY + 10 * s} Q ${spX} ${spY} ${spX - 10 * s} ${spY} Q ${spX} ${spY} ${spX} ${spY - 10 * s} Z" fill="${hexToRgba(style.primary, 0.35)}"/>`;
        } else if (state.cardStyle === 'minimal') {
          secSvg += `<line x1="${secX}" y1="${cardTop}" x2="${secX + secW}" y2="${cardTop}" stroke="${style.cardBorder}" stroke-width="1.5"/>`;
        }

        const priceRightX = secX + secW - 16 * s;
        const pColW = Number.isFinite(sec.priceColWidth) ? sec.priceColWidth : 36;
        const pColGap = Number.isFinite(sec.priceColGap) ? sec.priceColGap : 8;
        const colStep = (pColW + pColGap) * s;
        const colPositions = hasCols
          ? priceCols.map((_, idx) => priceRightX - (priceCols.length - 1 - idx) * colStep)
          : [];

        if (hasCols) {
          const colHeadY = cardTop + padY + 7 * s;
          const colFs = Math.max(8, 9.5 * s);
          priceCols.forEach((colLabel, idx) => {
            secSvg += `<text x="${colPositions[idx]}" y="${colHeadY}" font-family="${secBodyFont}" font-size="${colFs.toFixed(1)}" font-weight="700" letter-spacing="0.6" fill="${secHeadColor}" text-anchor="end">${esc(colLabel.toUpperCase())}</text>`;
          });
          secSvg += `<line x1="${secX + 16 * s}" y1="${colHeadY + 7 * s}" x2="${priceRightX}" y2="${colHeadY + 7 * s}" stroke="${hexToRgba(secTextColor, 0.14)}" stroke-width="1"/>`;
        }

        let iy = cardTop + padY + colHeaderH + topExtent;
        sec.visibleItems.forEach((item) => {
          const op = item.soldOut ? '0.48' : '1';
          const strike = item.soldOut ? 'text-decoration="line-through"' : '';
          secSvg += `<g opacity="${op}">`;

          let nameX = secX + 16 * s;
          if (item.thumb) {
            const tr = 9 * s;
            const tcx = nameX + tr;
            const tcy = iy - 3 * s;
            const cid = `thumb_${item.id}`;
            secSvg += `<defs><clipPath id="${cid}"><circle cx="${tcx}" cy="${tcy}" r="${tr}"/></clipPath></defs>`;
            secSvg += `<image href="${item.thumb}" x="${tcx - tr}" y="${tcy - tr}" width="${tr * 2}" height="${tr * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/>`;
            nameX += tr * 2 + 7 * s;
          }
          if (item.veg) {
            const vColor = item.veg === 'veg' ? '#16A34A' : (item.veg === 'egg' ? '#CA8A04' : '#DC2626');
            secSvg += `<rect x="${nameX}" y="${iy - 9 * s}" width="${10 * s}" height="${10 * s}" rx="${2 * s}" fill="none" stroke="${vColor}" stroke-width="1.2"/>`;
            secSvg += `<circle cx="${nameX + 5 * s}" cy="${iy - 4 * s}" r="${2.5 * s}" fill="${vColor}"/>`;
            nameX += 16 * s;
          }

          const dispName = tSec.uppercase ? item.name.toUpperCase() : item.name;
          secSvg += `<text x="${nameX}" y="${iy}" font-family="${secBodyFont}" font-size="${itemFs.toFixed(1)}" ${textTypoAttrs(tSec, '600')} fill="${secTextColor}" ${strike}>`;
          if (item.tag && TAG_STYLES[item.tag]) {
            secSvg += `<tspan fill="${TAG_STYLES[item.tag].color || style.accent}" font-weight="800">${esc(item.tag)} </tspan>`;
          }
          secSvg += `${esc(dispName)}</text>`;

          const priceX = secX + secW - 16 * s;
          if (hasCols) {
            const colVals = getItemPrices(item, priceCols.length);
            const hasAnyPrice = colVals.some(Boolean);
            if (state.leaderStyle && state.leaderStyle !== 'none' && !item.soldOut && hasAnyPrice) {
              const approxNameW = (dispName.length + (item.tag ? item.tag.length + 1 : 0)) * (itemFs * 0.52);
              const firstVal = colVals[0] || '';
              const firstW = (firstVal ? (firstVal.length + style.currency.length) : 1) * (priceFs * 0.57);
              const lx1 = Math.min(colPositions[0] - 32 * s, nameX + approxNameW + 10 * s);
              const lx2 = colPositions[0] - (firstW + 14 * s);
              if (lx2 > lx1 + 14) {
                const dash = state.leaderStyle === 'dotted' ? '2 4' : '5 4';
                secSvg += `<line x1="${lx1}" y1="${iy - 3 * s}" x2="${lx2}" y2="${iy - 3 * s}" stroke="${hexToRgba(secTextColor, 0.25)}" stroke-width="1.2" stroke-dasharray="${dash}"/>`;
              }
            }

            if (item.soldOut) {
              secSvg += `<text x="${priceX}" y="${iy}" font-family="${secBodyFont}" font-size="${(11.5 * s * itemScale).toFixed(1)}" font-weight="700" fill="#B45309" text-anchor="end">SOLD OUT</text>`;
            } else {
              colVals.forEach((val, cIdx) => {
                if (val) {
                  secSvg += `<text x="${colPositions[cIdx]}" y="${iy}" font-family="${secBodyFont}" font-size="${priceFs.toFixed(1)}" font-weight="700" fill="${secTextColor}" text-anchor="end">${esc(style.currency)}${esc(val)}</text>`;
                } else {
                  secSvg += `<text x="${colPositions[cIdx]}" y="${iy}" font-family="${secBodyFont}" font-size="${priceFs.toFixed(1)}" font-weight="500" fill="${hexToRgba(secTextColor, 0.35)}" text-anchor="end">—</text>`;
                }
              });
            }
          } else {
            if (state.leaderStyle && state.leaderStyle !== 'none' && !item.soldOut && item.price) {
              const approxNameW = (dispName.length + (item.tag ? item.tag.length + 1 : 0)) * (itemFs * 0.52);
              const lx1 = Math.min(priceX - 50 * s, nameX + approxNameW + 10 * s);
              const lx2 = priceX - (item.price.length * (priceFs * 0.57) + 18 * s);
              if (lx2 > lx1 + 14) {
                const dash = state.leaderStyle === 'dotted' ? '2 4' : '5 4';
                secSvg += `<line x1="${lx1}" y1="${iy - 3 * s}" x2="${lx2}" y2="${iy - 3 * s}" stroke="${hexToRgba(secTextColor, 0.25)}" stroke-width="1.2" stroke-dasharray="${dash}"/>`;
              }
            }

            if (item.soldOut) {
              secSvg += `<text x="${priceX}" y="${iy}" font-family="${secBodyFont}" font-size="${(11.5 * s * itemScale).toFixed(1)}" font-weight="700" fill="#B45309" text-anchor="end">SOLD OUT</text>`;
            } else if (item.price) {
              secSvg += `<text x="${priceX}" y="${iy}" font-family="${secBodyFont}" font-size="${priceFs.toFixed(1)}" font-weight="700" fill="${secTextColor}" text-anchor="end">${esc(style.currency)}${esc(item.price)}</text>`;
            }
          }

          if (item.note) {
            secSvg += `<text x="${nameX}" y="${iy + Math.max(11, itemFs * 0.85)}" font-family="${secBodyFont}" font-size="${noteFs.toFixed(1)}" font-weight="500" fill="${style.subtleText}">${esc(item.note)}</text>`;
          }
          secSvg += `</g>`;
          iy += (item.note ? 38 : 26) * s * rowMult;
        });

        const totalH = (cardTop - cy) + cardH;
        out += wrapTransform('sec_' + sec.id, secX + secW / 2, cy + totalH / 2, secW, totalH, secSvg);
        cy = cardTop + cardH + 18 * s;
      });
    });

    return out;
  }

  /* ======================== INTERACTIVE DRAG / SCALE / ROTATE ======================== */
  function initCanvasInteractions() {
    let dragMode = null; // 'move' | 'nw' | 'n' | 'ne' | 'e' | 'sw' | 's' | 'se' | 'w' | 'rot'
    let startX = 0, startY = 0, startDx = 0, startDy = 0, startScale = 1, startScaleX = 1, startScaleY = 1, startRot = 0;

    el.artboard.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('[data-el-id]');
      if (!target) {
        selectedId = null;
        updateInspectorUI();
        return;
      }
      e.stopPropagation();
      selectedId = target.getAttribute('data-el-id');
      updateInspectorUI();

      const t = getTransform(selectedId);
      if (t.locked) return;

      dragMode = 'move';
      startX = e.clientX;
      startY = e.clientY;
      startDx = t.dx || 0;
      startDy = t.dy || 0;
      target.setPointerCapture?.(e.pointerId);
    });

    el.selectionBox.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('[data-handle]');
      if (!handle || !selectedId) return;
      const t = getTransform(selectedId);
      if (t.locked) return;

      e.stopPropagation();
      e.preventDefault();
      dragMode = handle.dataset.handle;
      startX = e.clientX;
      startY = e.clientY;
      startScale = t.scale ?? 1;
      const isSec = selectedId.startsWith('sec_');
      startScaleX = t.scaleX ?? (isSec ? 1 : startScale);
      startScaleY = t.scaleY ?? (isSec ? 1 : startScale);
      startRot = t.rot || 0;
      handle.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragMode || !selectedId) return;
      const fmt = getPageFormat();
      const t = getTransform(selectedId);
      const b = baseBounds[selectedId];
      if (!b) return;

      if (dragMode === 'move') {
        let ndx = startDx + (e.clientX - startX) / currentScale;
        let ndy = startDy + (e.clientY - startY) / currentScale;

        el.snapLineV.hidden = true;
        el.snapLineH.hidden = true;
        if (enableSnap) {
          const cx = b.cx + ndx, cy = b.cy + ndy;
          if (Math.abs(cx - fmt.w / 2) < 10) {
            ndx = fmt.w / 2 - b.cx;
            el.snapLineV.style.left = `${fmt.w / 2}px`;
            el.snapLineV.hidden = false;
          }
          if (Math.abs(cy - fmt.h / 2) < 10) {
            ndy = fmt.h / 2 - b.cy;
            el.snapLineH.style.top = `${fmt.h / 2}px`;
            el.snapLineH.hidden = false;
          }
        }
        t.dx = Math.round(ndx);
        t.dy = Math.round(ndy);
      } else if (dragMode === 'rot') {
        const rect = el.artboard.getBoundingClientRect();
        const cxScreen = rect.left + (b.cx + (t.dx || 0)) * currentScale;
        const cyScreen = rect.top + (b.cy + (t.dy || 0)) * currentScale;
        const angle = Math.atan2(e.clientY - cyScreen, e.clientX - cxScreen) * (180 / Math.PI) + 90;
        t.rot = Math.round(((angle + 180) % 360) - 180);
      } else if (dragMode === 'e' || dragMode === 'w') {
        const rad = ((t.rot || 0) * Math.PI) / 180;
        const localDx = (e.clientX - startX) * Math.cos(rad) + (e.clientY - startY) * Math.sin(rad);
        const sign = dragMode === 'w' ? -1 : 1;
        const delta = (localDx * sign) / (Math.max(40, b.w / 2) * currentScale);
        t.scaleX = Math.max(0.25, Math.min(3.0, +(startScaleX + delta).toFixed(2)));
      } else if (dragMode === 'n' || dragMode === 's') {
        const rad = ((t.rot || 0) * Math.PI) / 180;
        const localDy = -(e.clientX - startX) * Math.sin(rad) + (e.clientY - startY) * Math.cos(rad);
        const sign = dragMode === 'n' ? -1 : 1;
        const delta = (localDy * sign) / (Math.max(30, b.h / 2) * currentScale);
        t.scaleY = Math.max(0.25, Math.min(3.0, +(startScaleY + delta).toFixed(2)));
      } else {
        const delta = ((e.clientX - startX) + (e.clientY - startY)) / (200 * currentScale);
        const sign = (dragMode === 'nw' || dragMode === 'sw') ? -1 : 1;
        const nextScale = Math.max(0.3, Math.min(3.0, +(startScale + delta * sign).toFixed(2)));
        t.scale = nextScale;
        if (!selectedId.startsWith('sec_')) {
          t.scaleX = nextScale;
          t.scaleY = nextScale;
        }
      }

      renderMenuSvg();
      updateInspectorUI();
    });

    window.addEventListener('pointerup', () => {
      if (dragMode) {
        dragMode = null;
        el.snapLineV.hidden = true;
        el.snapLineH.hidden = true;
        saveState(true);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) el.redoBtn.click(); else el.undoBtn.click();
        return;
      }
      if (!selectedId) return;
      if (e.key === 'Escape') { selectedId = null; updateInspectorUI(); return; }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        removeElementById(selectedId);
        return;
      }
      const step = e.shiftKey ? 10 : 2;
      const t = getTransform(selectedId);
      if (t.locked) return;
      if (e.key === 'ArrowLeft') { t.dx -= step; }
      else if (e.key === 'ArrowRight') { t.dx += step; }
      else if (e.key === 'ArrowUp') { t.dy -= step; }
      else if (e.key === 'ArrowDown') { t.dy += step; }
      else return;
      e.preventDefault();
      saveState(true); renderMenuSvg(); updateInspectorUI();
    });
  }

  /* ======================== ZOOM & PRINT ======================== */
  function applyArtboardZoom() {
    const fmt = getPageFormat();
    if (zoomMode === 'fit') {
      const wrapW = Math.max(240, el.artboardWrap.clientWidth - 48);
      const wrapH = Math.max(240, el.artboardWrap.clientHeight - 48);
      currentScale = Math.min(1, wrapW / fmt.w, wrapH / fmt.h);
      el.zoomLabel.textContent = 'Fit';
    } else {
      currentScale = zoomMode;
      el.zoomLabel.textContent = `${Math.round(currentScale * 100)}%`;
    }
    el.artboardShadow.style.transform = `scale(${currentScale.toFixed(3)})`;
  }

  function updateDynamicPrintPage(printSize) {
    let styleEl = document.getElementById('dynamicMenuPrintPage');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dynamicMenuPrintPage';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: ${printSize}; margin: 0; } }`;
  }

  function getSvgString() {
    const clone = el.artboard.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    if (window.SSSBrandKit?.SVG_FONT_STYLE) {
      clone.insertAdjacentHTML('afterbegin', window.SSSBrandKit.SVG_FONT_STYLE);
    }
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadSvg() {
    const blob = new Blob([getSvgString()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(state.brand.name || 'menu').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-menu.svg`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Menu SVG downloaded');
  }

  function downloadPng() {
    const fmt = getPageFormat();
    const scale = fmt.pngScale || 3;
    const svgBlob = new Blob([getSvgString()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(fmt.w * scale);
      canvas.height = Math.round(fmt.h * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const pUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = pUrl;
        a.download = `${(state.brand.name || 'menu').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-menu-300dpi.png`;
        a.click();
        URL.revokeObjectURL(pUrl);
        showToast('High-res PNG downloaded');
      }, 'image/png');
    };
    img.src = url;
  }

  /* ======================== EVENT WIRING ======================== */
  function bindEvents() {
    el.addSectionBtn.onclick = () => {
      getActiveSections().push({
        id: uid(), title: 'NEW SECTION', badge: '', collapsed: false,
        items: [{ id: uid(), name: 'Sample Item', price: '100', note: '', tag: '', veg: 'veg', soldOut: false, hidden: false }],
      });
      saveState(true); renderSectionsUI(); renderMenuSvg();
    };

    // Multi-Page Add / Remove
    if (el.addPageBtn) {
      el.addPageBtn.onclick = () => {
        state.extraPages = Array.isArray(state.extraPages) ? state.extraPages : [];
        const newNum = state.extraPages.length + 2;
        state.extraPages.push([{
          id: uid(), title: newNum === 2 ? 'BEVERAGES & ADD-ONS' : `PAGE ${newNum} SPECIALS`, badge: '', collapsed: false,
          items: [{ id: uid(), name: 'Artisan Cold Coffee', price: '130', note: '', tag: 'Bestseller', veg: 'veg', soldOut: false, hidden: false }],
        }]);
        activePageIdx = newNum - 1;
        saveState(true); renderSectionsUI(); renderMenuSvg();
        showToast(`Page ${newNum} added`);
      };
    }
    if (el.removePageBtn) {
      el.removePageBtn.onclick = () => {
        if (activePageIdx === 0 || !Array.isArray(state.extraPages)) return;
        const removedNum = activePageIdx + 1;
        state.extraPages.splice(activePageIdx - 1, 1);
        if (state.extraPages.length === 0) delete state.extraPages;
        activePageIdx = Math.max(0, activePageIdx - 1);
        saveState(true); renderSectionsUI(); renderMenuSvg();
        showToast(`Page ${removedNum} removed`);
      };
    }

    // Bulk Price Adjust
    if (el.bulkPriceBtn) {
      el.bulkPriceBtn.onclick = () => {
        const expr = prompt('Adjust all prices on this page (e.g. +10, -10, +10%, -5%):', '+10');
        if (!expr) return;
        const m = expr.trim().match(/^([+-]?\d+(?:\.\d+)?)(%?)$/);
        if (!m) { showToast('Use format like +10 or +10%'); return; }
        const val = parseFloat(m[1]);
        const isPct = m[2] === '%';
        const adjustPriceStr = (str) => String(str || '').replace(/\d+(?:\.\d+)?/g, (numStr) => {
          const num = parseFloat(numStr);
          const next = isPct ? num * (1 + val / 100) : num + val;
          return String(Math.max(0, Math.round(next)));
        });
        getActiveSections().forEach(sec => sec.items.forEach(it => {
          if (Array.isArray(it.prices) && it.prices.length) {
            it.prices = it.prices.map(p => (p ? adjustPriceStr(p) : ''));
            syncItemPriceFromCols(it);
          } else if (it.price) {
            it.price = adjustPriceStr(it.price);
          }
        }));
        saveState(true); renderSectionsUI(); renderMenuSvg();
        showToast(`Prices adjusted (${expr.trim()})`);
      };
    }

    // Export Live Web Menu (.html)
    if (el.exportWebMenuBtn) {
      el.exportWebMenuBtn.onclick = () => {
        const allSecs = getPages().flat();
        const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>` +
          `<title>${esc(state.brand.name)} — Menu</title><style>` +
          `body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:${state.colors.bg};color:${state.colors.text};padding:18px;max-width:680px;margin:auto}` +
          `header{text-align:center;margin-bottom:18px}header img{max-height:84px;margin-bottom:8px}h1{margin:0;color:${state.colors.primary};font-size:1.6rem}` +
          `.tag{opacity:.75;font-size:.9rem;margin:4px 0 12px}.search{width:100%;box-sizing:border-box;padding:10px 14px;border-radius:99px;border:1px solid rgba(0,0,0,.15);margin-bottom:16px;font-size:.95rem}` +
          `.sec{background:#fff;border-radius:14px;padding:14px 16px;margin-bottom:14px;box-shadow:0 2px 10px rgba(0,0,0,.05)}` +
          `.sec h2{margin:0 0 10px;color:${state.colors.accent};font-size:1.05rem;letter-spacing:.04em}` +
          `.item{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px dashed rgba(0,0,0,.08)}.item:last-child{border:none}` +
          `.item.sold{opacity:.48;text-decoration:line-through}.thumb{width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0}` +
          `.meta{flex:1}.name{font-weight:600}.note{font-size:.8rem;opacity:.7}.price{font-weight:700;white-space:nowrap}` +
          `.cols-head,.prices{display:flex;gap:10px;justify-content:flex-end;align-items:center}.cols-head{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:${state.colors.accent};padding-bottom:4px;margin-bottom:2px;border-bottom:1px solid rgba(0,0,0,.08)}.cols-head span,.prices span{min-width:46px;text-align:right;font-weight:700;white-space:nowrap}` +
          `footer{text-align:center;margin-top:18px;font-size:.88rem;opacity:.85}</style></head><body>` +
          `<header>${state.brand.logoDataUrl ? `<img src="${state.brand.logoDataUrl}" alt="Logo"/>` : ''}<h1>${esc(state.brand.name)}</h1>` +
          `${state.brand.tagline ? `<div class="tag">${esc(state.brand.tagline)}</div>` : ''}` +
          `<input class="search" placeholder="Search menu items..." oninput="document.querySelectorAll('.item').forEach(el=>el.style.display=el.textContent.toLowerCase().includes(this.value.toLowerCase())?'flex':'none')"/></header>` +
          allSecs.map(s => {
            const pCols = Array.isArray(s.priceCols) ? s.priceCols.filter(Boolean) : [];
            const colsHead = pCols.length ? `<div class="cols-head">${pCols.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : '';
            return `<section class="sec"><h2>${esc(s.title)}</h2>${colsHead}` +
              s.items.filter(i => !i.hidden).map(i => {
                const priceHtml = i.soldOut
                  ? `<div class="price">SOLD OUT</div>`
                  : (pCols.length
                    ? `<div class="prices">${getItemPrices(i, pCols.length).map(v => `<span>${v ? `${esc(state.brand.currency)}${esc(v)}` : '—'}</span>`).join('')}</div>`
                    : `<div class="price">${esc(state.brand.currency)}${esc(i.price)}</div>`);
                return `<div class="item ${i.soldOut ? 'sold' : ''}">` +
                  `${i.thumb ? `<img class="thumb" src="${i.thumb}" alt=""/>` : ''}` +
                  `<div class="meta"><div class="name">${esc(i.name)}${i.tag ? ` <small style="color:${state.colors.accent}">(${esc(i.tag)})</small>` : ''}</div>` +
                  `${i.note ? `<div class="note">${esc(i.note)}</div>` : ''}</div>` +
                  priceHtml + `</div>`;
              }).join('') +
              `</section>`;
          }).join('') +
          `${state.decor.showFooter ? `<footer>${esc(state.decor.footerPhone)} • ${esc(state.decor.footerHandle)}</footer>` : ''}</body></html>`;
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url;
        a.download = `${(state.brand.name || 'menu').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-live-menu.html`;
        a.click(); URL.revokeObjectURL(url);
        showToast('Live Web Menu (.html) exported');
      };
    }

    const saveMenuEntry = (asNew) => {
      const rawName = (el.menuSaveNameInput.value || state.brand.name || 'My Menu').trim();
      const list = loadSavedMenus();
      if (!asNew) {
        const existingIdx = list.findIndex(x => x.name.toLowerCase() === rawName.toLowerCase());
        if (existingIdx >= 0) {
          list[existingIdx].data = JSON.parse(JSON.stringify(state));
          if (persistSavedMenus(list)) {
            renderSavedMenus();
            showToast(`Updated "${rawName}"`);
          }
          return;
        }
      }
      let finalName = rawName;
      if (asNew && list.some(x => x.name.toLowerCase() === finalName.toLowerCase())) {
        finalName = `${rawName} (Copy)`;
      }
      list.unshift({ name: finalName, data: JSON.parse(JSON.stringify(state)) });
      if (persistSavedMenus(list)) {
        el.menuSaveNameInput.value = finalName;
        renderSavedMenus();
        showToast(`Saved "${finalName}"`);
      }
    };
    el.saveNamedMenuBtn.onclick = () => saveMenuEntry(false);
    el.saveAsNewMenuBtn.onclick = () => saveMenuEntry(true);
    el.menuSaveNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); saveMenuEntry(false); }
    });

    el.copyMenuStyleBtn.onclick = () => {
      copiedMenuStyle = JSON.parse(JSON.stringify({
        pageSize: state.pageSize,
        customSize: state.customSize,
        columns: state.columns,
        columnGap: state.columnGap ?? 20,
        columnWidth: state.columnWidth ?? 100,
        fontPairing: state.fontPairing,
        fontScale: state.fontScale,
        cardStyle: state.cardStyle,
        leaderStyle: state.leaderStyle,
        texture: state.texture,
        borderFrame: state.borderFrame,
        themeId: state.themeId,
        colors: state.colors,
        brand: state.brand,
        decor: state.decor,
      }));
      el.pasteMenuStyleBtn.disabled = false;
      showToast('Menu style & branding copied');
    };
    el.pasteMenuStyleBtn.onclick = () => {
      if (!copiedMenuStyle) return;
      Object.assign(state, JSON.parse(JSON.stringify(copiedMenuStyle)));
      saveState(true); renderThemeGrid(); syncRightPanel(); renderMenuSvg();
      showToast('Menu style pasted (items kept)');
    };

    el.resetMenuBtn.onclick = () => {
      state = createDefaultState();
      selectedId = null;
      saveState(true); renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
      showToast('Reset to sample menu');
    };

    el.resetTransformsBtn.onclick = () => {
      state.transforms = {};
      state.customElements.forEach(c => { c.dx = 0; c.dy = 0; c.scale = 1; c.rot = 0; });
      saveState(true); renderMenuSvg(); updateInspectorUI();
      showToast('Element positions reset');
    };

    // Add Custom Floating Elements
    const addCustom = (type, extra = {}) => {
      const fmt = getPageFormat();
      const id = uid();
      state.customElements.push({
        id, type, x: Math.round(fmt.w / 2), y: Math.round(fmt.h / 2),
        dx: 0, dy: 0, scale: 1, rot: 0, opacity: 1, locked: false,
        color: state.colors.accent, fontSize: type === 'badge' ? 14 : 24,
        ...extra,
      });
      selectedId = id;
      saveState(true); renderMenuSvg(); updateInspectorUI();
    };

    el.addCustomTextBtn.onclick = () => addCustom('text', { text: 'Freshly Baked Daily', placement: 'fg' });
    el.addCustomBadgeBtn.onclick = () => addCustom('badge', { text: '10% OFF COMBO', placement: 'fg' });
    el.addCustomVegBtn.onclick = () => addCustom('veg', { text: '100% VEG', color: state.colors.text || '#1A1817', fontSize: 14, placement: 'fg' });
    el.addCustomNonVegBtn.onclick = () => addCustom('nonveg', { text: 'NON-VEG', color: state.colors.text || '#1A1817', fontSize: 14, placement: 'fg' });
    el.addCustomCircleBtn.onclick = () => addCustom('circle', { w: 260, h: 260, opacity: 0.12, color: state.colors.primary, placement: 'bg' });
    el.addCustomRingBtn.onclick = () => addCustom('ring', { w: 220, h: 220, opacity: 0.25, strokeWidth: 8, color: state.colors.accent, placement: 'bg' });
    el.addCustomRectBtn.onclick = () => addCustom('rect', { w: 240, h: 140, opacity: 0.12, color: state.colors.primary, placement: 'bg' });
    el.addCustomBlobBtn.onclick = () => addCustom('blob', { w: 280, h: 250, opacity: 0.12, color: state.colors.accent, placement: 'bg' });
    el.addCustomIconBtn.onclick = () => addCustom('icon', { icon: 'star', placement: 'fg' });
    el.addCustomLineBtn.onclick = () => addCustom('line', { w: 220, color: state.colors.primary, placement: 'fg' });
    el.addCustomImageBtn.onclick = () => el.customImageFileInput.click();
    el.customImageFileInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => addCustom('image', { src: reader.result, w: 150, h: 150, placement: 'fg' });
      reader.readAsDataURL(file);
      e.target.value = '';
    };

    // Segmented Tabs (Left, Right & View Mode)
    document.querySelectorAll('[data-left-tab]').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.leftTab;
        document.querySelectorAll('[data-left-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.getElementById('leftTabItems').hidden = tab !== 'items';
        document.getElementById('leftTabElements').hidden = tab !== 'elements';
        document.getElementById('leftTabSaved').hidden = tab !== 'saved';
      };
    });
    document.querySelectorAll('[data-menu-view]').forEach((btn) => {
      btn.onclick = () => {
        menuViewMode = btn.dataset.menuView;
        document.querySelectorAll('[data-menu-view]').forEach(b => b.classList.toggle('active', b === btn));
        const isSheet = menuViewMode === 'sheet';
        document.body.classList.toggle('menu-mode-sheet', isSheet);
        el.artboardWrap.hidden = isSheet;
        el.editorStageTools.hidden = isSheet;
        el.menuSheetView.hidden = !isSheet;
        if (isSheet) {
          selectedId = null;
          updateInspectorUI();
          renderMenuSheet();
        } else {
          renderMenuSvg();
        }
      };
    });
    [el.menuSheetPaper, el.menuSheetOrient, el.menuSheetMode, el.menuSheetCutMarks].forEach(c => {
      c.onchange = () => renderMenuSheet();
    });
    [el.menuSheetMargin, el.menuSheetGap].forEach(c => {
      c.oninput = () => renderMenuSheet();
    });

    const applyMenuSheetZoom = (nextZoom) => {
      menuSheetZoom = Math.round(Math.min(2.5, Math.max(0.35, nextZoom)) * 100) / 100;
      const readout = document.getElementById('menuSheetZoomReadout');
      if (readout) readout.textContent = `${Math.round(menuSheetZoom * 100)}%`;
      const baseW = Number(el.menuSheetSvg.dataset.baseW) || 720;
      el.menuSheetSvg.setAttribute('width', Math.round(baseW * menuSheetZoom));
    };
    const computeMenuSheetFitZoom = () => {
      const wrap = document.querySelector('.menu-sheet-scroll');
      const baseW = Number(el.menuSheetSvg.dataset.baseW) || 720;
      const svgW = Number(el.menuSheetSvg.dataset.svgW) || 794;
      const svgH = Number(el.menuSheetSvg.dataset.svgH) || 1123;
      const baseH = baseW * (svgH / svgW);
      if (!wrap || !wrap.clientWidth) return 0.75;
      const availW = Math.max(200, wrap.clientWidth - 48);
      const availH = Math.max(200, wrap.clientHeight - 48);
      return Math.round(Math.min(2.5, Math.max(0.35, Math.min(availW / baseW, availH / baseH))) * 100) / 100;
    };
    document.getElementById('menuSheetZoomOutBtn').onclick = () => applyMenuSheetZoom(menuSheetZoom - 0.15);
    document.getElementById('menuSheetZoomInBtn').onclick = () => applyMenuSheetZoom(menuSheetZoom + 0.15);
    document.getElementById('menuSheetZoomFitBtn').onclick = () => applyMenuSheetZoom(computeMenuSheetFitZoom());
    document.getElementById('menuSheetZoomReadout').onclick = () => applyMenuSheetZoom(1);
    document.getElementById('toggleMenuSheetControlsBtn').onclick = () => {
      const body = document.getElementById('menuSheetControlsBody');
      const btn = document.getElementById('toggleMenuSheetControlsBtn');
      const willCollapse = !body.hidden;
      body.hidden = willCollapse;
      btn.textContent = willCollapse ? 'Options ▾' : 'Collapse ▴';
    };
    document.querySelectorAll('[data-right-tab]').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.rightTab;
        document.querySelectorAll('[data-right-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.getElementById('rightTabLayout').hidden = tab !== 'layout';
        document.getElementById('rightTabStyle').hidden = tab !== 'style';
        document.getElementById('rightTabBrand').hidden = tab !== 'brand';
      };
    });

    // Inspector Controls
    el.inspDeselectBtn.onclick = () => { selectedId = null; updateInspectorUI(); };
    el.inspLockBtn.onclick = () => {
      if (!selectedId) return;
      const t = getTransform(selectedId);
      t.locked = !t.locked;
      saveState(true); updateInspectorUI();
    };
    el.inspResetBtn.onclick = () => {
      if (!selectedId) return;
      const t = getTransform(selectedId);
      t.dx = 0; t.dy = 0; t.scale = 1; t.rot = 0; t.opacity = 1;
      delete t.scaleX; delete t.scaleY;
      delete t.color; delete t.bgColor; delete t.iconColor; delete t.fontFamily; delete t.fontSize;
      delete t.fontWeight; delete t.letterSpacing; delete t.uppercase; delete t.shadow;
      delete t.secHeadFont; delete t.secHeadSize; delete t.secHeadColor;
      delete t.secPriceSize; delete t.secNoteSize; delete t.secItemGap; delete t.secPadding;
      saveState(true); renderMenuSvg(); updateInspectorUI();
    };
    el.inspDupBtn.onclick = () => {
      const c = state.customElements.find(x => x.id === selectedId);
      if (!c) return;
      const copy = { ...JSON.parse(JSON.stringify(c)), id: uid(), dx: (c.dx || 0) + 24, dy: (c.dy || 0) + 24 };
      state.customElements.push(copy);
      selectedId = copy.id;
      saveState(true); renderMenuSvg(); updateInspectorUI();
    };
    el.inspDelBtn.onclick = () => {
      removeElementById(selectedId);
    };

    document.querySelectorAll('[data-align]').forEach((btn) => {
      btn.onclick = () => {
        if (!selectedId || !baseBounds[selectedId]) return;
        const t = getTransform(selectedId);
        if (t.locked) return;
        const b = baseBounds[selectedId];
        const fmt = getPageFormat();
        const isSec = selectedId.startsWith('sec_');
        const sc = t.scale ?? 1;
        const sx = isSec ? sc : (t.scaleX ?? sc);
        const sy = isSec ? sc : (t.scaleY ?? sc);
        const hw = (b.w * sx) / 2;
        const hh = (b.h * sy) / 2;
        const dir = btn.dataset.align;
        if (dir === 'left') t.dx = Math.round(24 + hw - b.cx);
        if (dir === 'center') t.dx = Math.round(fmt.w / 2 - b.cx);
        if (dir === 'right') t.dx = Math.round(fmt.w - 24 - hw - b.cx);
        if (dir === 'top') t.dy = Math.round(24 + hh - b.cy);
        if (dir === 'middle') t.dy = Math.round(fmt.h / 2 - b.cy);
        if (dir === 'bottom') t.dy = Math.round(fmt.h - 24 - hh - b.cy);
        saveState(true); renderMenuSvg(); updateInspectorUI();
      };
    });

    el.inspX.oninput = () => { if (!selectedId) return; getTransform(selectedId).dx = parseFloat(el.inspX.value) || 0; renderMenuSvg(); updateSelectionOverlay(); };
    el.inspY.oninput = () => { if (!selectedId) return; getTransform(selectedId).dy = parseFloat(el.inspY.value) || 0; renderMenuSvg(); updateSelectionOverlay(); };
    el.inspScale.oninput = () => {
      if (!selectedId) return;
      const v = parseInt(el.inspScale.value, 10) / 100;
      const t = getTransform(selectedId);
      t.scale = v;
      el.inspScaleVal.textContent = `${Math.round(v * 100)}%`;
      if (!selectedId.startsWith('sec_')) {
        t.scaleX = v;
        t.scaleY = v;
        el.inspScaleX.value = Math.round(v * 100);
        el.inspScaleY.value = Math.round(v * 100);
      }
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspScaleX.oninput = () => {
      if (!selectedId) return;
      const v = Math.max(0.25, Math.min(3, (parseFloat(el.inspScaleX.value) || 100) / 100));
      getTransform(selectedId).scaleX = v;
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspScaleY.oninput = () => {
      if (!selectedId) return;
      const v = Math.max(0.25, Math.min(3, (parseFloat(el.inspScaleY.value) || 100) / 100));
      getTransform(selectedId).scaleY = v;
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspRot.oninput = () => {
      if (!selectedId) return;
      const v = parseInt(el.inspRot.value, 10);
      getTransform(selectedId).rot = v;
      el.inspRotVal.textContent = `${v}°`;
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspOpacity.oninput = () => {
      if (!selectedId) return;
      const v = parseInt(el.inspOpacity.value, 10) / 100;
      getTransform(selectedId).opacity = v;
      el.inspOpacityVal.textContent = `${Math.round(v * 100)}%`;
      renderMenuSvg();
    };
    [el.inspX, el.inspY, el.inspScale, el.inspScaleX, el.inspScaleY, el.inspRot, el.inspOpacity].forEach(inp => { inp.onchange = () => saveState(true); });

    el.inspText.oninput = () => {
      if (!selectedId) return;
      const c = state.customElements.find(x => x.id === selectedId);
      if (c) { c.text = el.inspText.value; }
      else if (selectedId === 'brandTitle') { state.brand.name = el.inspText.value; el.brandName.value = state.brand.name; }
      else if (selectedId === 'sideTagline') { state.decor.sideTagline = el.inspText.value; el.sideTaglineInput.value = state.decor.sideTagline; }
      else if (selectedId === 'qrBlock') { state.decor.qrLabel = el.inspText.value; el.qrLabelInput.value = state.decor.qrLabel; }
      else if (selectedId.startsWith('sec_')) {
        const s = state.sections.find(sec => ('sec_' + sec.id) === selectedId);
        if (s) { s.title = el.inspText.value; renderSectionsUI(); }
      }
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspText.onchange = () => saveState(true);
    el.inspIconSelect.onchange = () => {
      const c = state.customElements.find(x => x.id === selectedId);
      if (c) { c.icon = el.inspIconSelect.value; saveState(true); renderMenuSvg(); }
    };
    el.inspFontFamily.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).fontFamily = el.inspFontFamily.value;
      saveState(true); renderMenuSvg();
    };
    el.inspColor.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).color = el.inspColor.value;
      renderMenuSvg();
    };
    el.inspColor.onchange = () => saveState(true);
    el.inspBgColor.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).bgColor = el.inspBgColor.value;
      renderMenuSvg();
    };
    el.inspBgColor.onchange = () => saveState(true);
    el.inspIconColor.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).iconColor = el.inspIconColor.value;
      renderMenuSvg();
    };
    el.inspIconColor.onchange = () => saveState(true);
    el.inspFontSize.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).fontSize = Math.max(6, parseFloat(el.inspFontSize.value) || 14.5);
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspFontSize.onchange = () => saveState(true);
    el.inspFontWeight.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).fontWeight = el.inspFontWeight.value;
      saveState(true); renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspLetterSpacing.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).letterSpacing = parseFloat(el.inspLetterSpacing.value) || 0;
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspLetterSpacing.onchange = () => saveState(true);
    el.inspSecHeadFont.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).secHeadFont = el.inspSecHeadFont.value;
      saveState(true); renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecHeadSize.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secHeadSize = Math.max(8, parseFloat(el.inspSecHeadSize.value) || 18);
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecHeadSize.onchange = () => saveState(true);
    el.inspSecHeadColor.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secHeadColor = el.inspSecHeadColor.value;
      renderMenuSvg();
    };
    el.inspSecHeadColor.onchange = () => saveState(true);
    el.inspSecPriceSize.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secPriceSize = Math.max(8, parseFloat(el.inspSecPriceSize.value) || 15);
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecPriceSize.onchange = () => saveState(true);
    el.inspSecNoteSize.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secNoteSize = Math.max(6, parseFloat(el.inspSecNoteSize.value) || 10.5);
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecNoteSize.onchange = () => saveState(true);
    el.inspSecItemGap.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secItemGap = Math.max(0.6, Math.min(2.2, parseFloat(el.inspSecItemGap.value) || 1));
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecItemGap.onchange = () => saveState(true);
    el.inspSecPadding.oninput = () => {
      if (!selectedId) return;
      getTransform(selectedId).secPadding = Math.max(4, Math.min(40, parseFloat(el.inspSecPadding.value) || 14));
      renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspSecPadding.onchange = () => saveState(true);
    el.inspUppercaseCheck.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).uppercase = el.inspUppercaseCheck.checked;
      saveState(true); renderMenuSvg(); updateSelectionOverlay();
    };
    el.inspShadowCheck.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).shadow = el.inspShadowCheck.checked;
      saveState(true); renderMenuSvg();
    };
    el.inspShowIcons.onchange = () => {
      if (!selectedId) return;
      getTransform(selectedId).hideIcons = !el.inspShowIcons.checked;
      saveState(true); renderMenuSvg();
    };
    el.inspStrokeWidth.oninput = () => {
      const c = state.customElements.find(x => x.id === selectedId);
      if (c) { c.strokeWidth = Math.max(0, parseInt(el.inspStrokeWidth.value, 10) || 0); renderMenuSvg(); }
    };
    el.inspStrokeWidth.onchange = () => saveState(true);
    el.inspPlacement.onchange = () => {
      const c = state.customElements.find(x => x.id === selectedId);
      if (c) { c.placement = el.inspPlacement.value; saveState(true); renderMenuSvg(); }
    };

    el.inspLayerUp.onclick = () => {
      const i = state.customElements.findIndex(x => x.id === selectedId);
      if (i >= 0 && i < state.customElements.length - 1) {
        [state.customElements[i], state.customElements[i + 1]] = [state.customElements[i + 1], state.customElements[i]];
        saveState(true); renderMenuSvg();
      }
    };
    el.inspLayerDown.onclick = () => {
      const i = state.customElements.findIndex(x => x.id === selectedId);
      if (i > 0) {
        [state.customElements[i], state.customElements[i - 1]] = [state.customElements[i - 1], state.customElements[i]];
        saveState(true); renderMenuSvg();
      }
    };

    // Undo / Redo & Exports
    el.undoBtn.onclick = () => {
      if (historyIdx > 0) {
        historyIdx--; state = JSON.parse(history[historyIdx]); selectedId = null;
        saveState(false); renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
      }
    };
    el.redoBtn.onclick = () => {
      if (historyIdx < history.length - 1) {
        historyIdx++; state = JSON.parse(history[historyIdx]); selectedId = null;
        saveState(false); renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
      }
    };
    el.downloadSvgBtn.onclick = downloadSvg;
    el.downloadPngBtn.onclick = downloadPng;
    el.printBtn.onclick = () => { selectedId = null; updateInspectorUI(); window.print(); };

    // JSON Export / Export All / Import
    el.exportMenuJsonBtn.onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url;
      a.download = `${(state.brand.name || 'menu').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-menu.json`;
      a.click();
      URL.revokeObjectURL(url); showToast('Current menu exported');
    };
    el.exportAllMenusJsonBtn.onclick = () => {
      const payload = { type: 'menu-studio-library', current: state, saved: loadSavedMenus() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'all-menus-backup.json'; a.click();
      URL.revokeObjectURL(url); showToast('All saved menus exported');
    };
    el.importMenuJsonBtn.onclick = () => el.importMenuJsonInput.click();
    el.importMenuJsonInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.type === 'menu-studio-library') {
            if (Array.isArray(parsed.saved)) {
              const existing = loadSavedMenus();
              const merged = [...parsed.saved, ...existing].slice(0, 20);
              if (persistSavedMenus(merged)) renderSavedMenus();
            }
            if (parsed.current && Array.isArray(parsed.current.sections)) {
              state = migratePages(parsed.current);
              state.transforms = state.transforms || {};
              state.customElements = state.customElements || [];
            }
            selectedId = null; activePageIdx = 0; saveState(true); renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
            showToast('Menu library imported');
          } else if (parsed && Array.isArray(parsed.sections)) {
            state = migratePages(parsed); state.transforms = state.transforms || {}; state.customElements = state.customElements || [];
            selectedId = null; activePageIdx = 0; saveState(true); renderSectionsUI(); renderThemeGrid(); syncRightPanel(); renderMenuSvg(); updateInspectorUI();
            showToast('Menu JSON imported');
          }
        } catch (_) { showToast('Invalid JSON file'); }
      };
      reader.readAsText(file); e.target.value = '';
    };

    // Bulk Modal
    el.bulkImportBtn.onclick = () => { el.bulkModal.hidden = false; };
    el.closeBulkModalBtn.onclick = () => { el.bulkModal.hidden = true; };
    el.cancelBulkBtn.onclick = () => { el.bulkModal.hidden = true; };
    el.applyBulkBtn.onclick = () => {
      const lines = el.bulkPasteInput.value.split('\n').map(l => l.trim()).filter(Boolean);
      if (!lines.length) { el.bulkModal.hidden = true; return; }
      if (el.bulkReplaceCheck.checked) state.sections = [];
      lines.forEach((line) => {
        const parts = line.split(',').map(p => p.trim());
        const secTitle = (parts[0] || 'MENU').toUpperCase();
        let sec = state.sections.find(s => s.title.toUpperCase() === secTitle);
        if (!sec) { sec = { id: uid(), title: secTitle, badge: '', collapsed: false, items: [] }; state.sections.push(sec); }
        sec.items.push({ id: uid(), name: parts[1] || 'Item', price: parts[2] || '0', note: parts[3] || '', tag: TAG_STYLES[parts[4]] ? parts[4] : '', veg: 'veg', soldOut: false, hidden: false });
      });
      el.bulkModal.hidden = true; el.bulkPasteInput.value = '';
      saveState(true); renderSectionsUI(); renderMenuSvg(); showToast(`Imported ${lines.length} items`);
    };

    // Layout & Style Controls
    el.pageSize.onchange = () => {
      state.pageSize = el.pageSize.value;
      el.customSizeFields.hidden = state.pageSize !== 'custom';
      saveState(true); renderMenuSvg();
    };
    const updateCustomSize = () => {
      state.customSize = {
        width: Math.max(50, Math.min(4000, parseInt(el.customWidthInput.value, 10) || 250)),
        height: Math.max(50, Math.min(4000, parseInt(el.customHeightInput.value, 10) || 180)),
        unit: el.customUnitSelect.value,
      };
      saveState(false); renderMenuSvg();
    };
    el.customWidthInput.oninput = updateCustomSize;
    el.customHeightInput.oninput = updateCustomSize;
    el.customUnitSelect.onchange = () => { updateCustomSize(); saveState(true); };
    el.customWidthInput.onchange = () => saveState(true);
    el.customHeightInput.onchange = () => saveState(true);
    el.columns.onchange = () => { state.columns = el.columns.value; saveState(true); renderMenuSvg(); };
    el.fontPairing.onchange = () => { state.fontPairing = el.fontPairing.value; saveState(true); renderMenuSvg(); };
    el.cardStyle.onchange = () => { state.cardStyle = el.cardStyle.value; saveState(true); renderMenuSvg(); };
    el.leaderStyle.onchange = () => { state.leaderStyle = el.leaderStyle.value; saveState(true); renderMenuSvg(); };
    el.texture.onchange = () => { state.texture = el.texture.value; saveState(true); renderMenuSvg(); };
    el.borderFrame.onchange = () => { state.borderFrame = el.borderFrame.value; saveState(true); renderMenuSvg(); };
    el.fontScale.oninput = () => {
      state.fontScale = parseInt(el.fontScale.value, 10);
      el.fontScaleVal.textContent = `${state.fontScale}%`;
      saveState(false); renderMenuSvg();
    };
    el.fontScale.onchange = () => saveState(true);
    if (el.columnGap) {
      el.columnGap.oninput = () => {
        state.columnGap = parseInt(el.columnGap.value, 10);
        el.columnGapVal.textContent = `${state.columnGap}px`;
        saveState(false); renderMenuSvg();
      };
      el.columnGap.onchange = () => saveState(true);
    }
    if (el.columnWidth) {
      el.columnWidth.oninput = () => {
        state.columnWidth = parseInt(el.columnWidth.value, 10);
        el.columnWidthVal.textContent = `${state.columnWidth}%`;
        saveState(false); renderMenuSvg();
      };
      el.columnWidth.onchange = () => saveState(true);
    }

    const bindColor = (inp, key) => {
      inp.oninput = () => { state.colors[key] = inp.value; state.themeId = 'custom'; renderThemeGrid(); saveState(false); renderMenuSvg(); };
      inp.onchange = () => saveState(true);
    };
    bindColor(el.colorBg, 'bg'); bindColor(el.colorPrimary, 'primary'); bindColor(el.colorAccent, 'accent'); bindColor(el.colorText, 'text');

    const bindBrand = (inp, key) => {
      inp.oninput = () => { state.brand[key] = inp.value; saveState(false); renderMenuSvg(); };
      inp.onchange = () => saveState(true);
    };
    bindBrand(el.brandName, 'name'); bindBrand(el.brandTagline, 'tagline'); bindBrand(el.brandCurrency, 'currency');
    el.brandLogoFrame.onchange = () => { state.brand.logoFrame = el.brandLogoFrame.value; saveState(true); renderMenuSvg(); };

    if (el.saveBrandKitBtn) {
      el.saveBrandKitBtn.onclick = () => {
        window.SSSBrandKit?.save({
          name: state.brand.name,
          tagline: state.brand.tagline,
          logoDataUrl: state.brand.logoDataUrl,
          primaryColor: state.colors.primary,
          accentColor: state.colors.accent,
          bgColor: state.colors.bg,
          qrUrl: state.decor.qrUrl,
          phone: state.decor.footerPhone,
          handle: state.decor.footerHandle,
          currency: state.brand.currency,
        });
        showToast('Saved to Shared Brand Kit');
      };
    }
    if (el.loadBrandKitBtn) {
      el.loadBrandKitBtn.onclick = () => {
        const kit = window.SSSBrandKit?.load();
        if (!kit) { showToast('No Brand Kit saved yet'); return; }
        if (kit.name) state.brand.name = kit.name;
        if (kit.tagline) state.brand.tagline = kit.tagline;
        if (kit.logoDataUrl) { state.brand.logoDataUrl = kit.logoDataUrl; state.brand.logoFrame = 'plain'; }
        if (kit.primaryColor) state.colors.primary = kit.primaryColor;
        if (kit.accentColor) state.colors.accent = kit.accentColor;
        if (kit.bgColor) state.colors.bg = kit.bgColor;
        if (kit.qrUrl) state.decor.qrUrl = kit.qrUrl;
        if (kit.phone) state.decor.footerPhone = kit.phone;
        if (kit.handle) state.decor.footerHandle = kit.handle;
        if (kit.currency) state.brand.currency = kit.currency;
        saveState(true); renderThemeGrid(); syncRightPanel(); renderMenuSvg();
        showToast('Brand Kit loaded');
      };
    }

    el.uploadLogoBtn.onclick = () => el.logoFileInput.click();
    el.stripBgNowBtn.onclick = () => {
      if (!state.brand.logoDataUrl) return;
      removeSolidBackground(state.brand.logoDataUrl, (cleanUrl) => {
        state.brand.logoDataUrl = cleanUrl;
        state.brand.logoFrame = 'plain';
        syncRightPanel(); saveState(true); renderMenuSvg();
        showToast('Logo background removed');
      });
    };
    el.removeLogoBtn.onclick = () => {
      state.brand.logoDataUrl = '';
      syncRightPanel(); saveState(true); renderMenuSvg();
    };
    el.logoFileInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const applyLogo = (url) => {
          state.brand.logoDataUrl = url;
          state.brand.logoFrame = 'plain';
          syncRightPanel(); saveState(true); renderMenuSvg();
          showToast('Transparent brand logo applied');
        };
        if (el.removeLogoBgCheck.checked && !file.type.includes('svg')) {
          removeSolidBackground(reader.result, applyLogo);
        } else {
          applyLogo(reader.result);
        }
      };
      reader.readAsDataURL(file); e.target.value = '';
    };

    el.dietaryBadge.onchange = () => { state.decor.dietaryBadge = el.dietaryBadge.value; saveState(true); renderMenuSvg(); };
    el.showWatermark.onchange = () => { state.decor.showWatermark = el.showWatermark.checked; saveState(true); renderMenuSvg(); };
    el.showSideTagline.onchange = () => {
      state.decor.showSideTagline = el.showSideTagline.checked;
      el.sideTaglineWrap.hidden = !state.decor.showSideTagline;
      saveState(true); renderMenuSvg();
    };
    el.sideTaglineInput.oninput = () => { state.decor.sideTagline = el.sideTaglineInput.value; saveState(false); renderMenuSvg(); };

    el.showQr.onchange = () => {
      state.decor.showQr = el.showQr.checked;
      el.qrFieldsWrap.hidden = !state.decor.showQr;
      saveState(true); renderMenuSvg();
    };
    el.qrLabelInput.oninput = () => { state.decor.qrLabel = el.qrLabelInput.value; saveState(false); renderMenuSvg(); };
    el.qrUrlInput.oninput = () => { state.decor.qrUrl = el.qrUrlInput.value; saveState(false); renderMenuSvg(); };

    el.showFooter.onchange = () => {
      state.decor.showFooter = el.showFooter.checked;
      el.footerFieldsWrap.hidden = !state.decor.showFooter;
      saveState(true); renderMenuSvg();
    };
    el.footerPhoneInput.oninput = () => { state.decor.footerPhone = el.footerPhoneInput.value; saveState(false); renderMenuSvg(); };
    el.footerHandleInput.oninput = () => { state.decor.footerHandle = el.footerHandleInput.value; saveState(false); renderMenuSvg(); };

    el.gridToggle.onchange = () => { showGrid = el.gridToggle.checked; renderMenuSvg(); };
    el.snapToggle.onchange = () => { enableSnap = el.snapToggle.checked; };

    el.zoomFitBtn.onclick = () => { zoomMode = 'fit'; applyArtboardZoom(); };
    el.zoomInBtn.onclick = () => { zoomMode = Math.min(1.5, (zoomMode === 'fit' ? currentScale : zoomMode) + 0.15); applyArtboardZoom(); };
    el.zoomOutBtn.onclick = () => { zoomMode = Math.max(0.3, (zoomMode === 'fit' ? currentScale : zoomMode) - 0.15); applyArtboardZoom(); };
    window.addEventListener('resize', () => { if (zoomMode === 'fit') applyArtboardZoom(); });

    if (el.mobileBar) {
      el.mobileBar.querySelectorAll('.mobile-panel-btn').forEach((btn) => {
        btn.onclick = () => {
          const panel = btn.dataset.panel;
          el.editorLayout.dataset.mobilePanel = panel;
          el.mobileBar.querySelectorAll('.mobile-panel-btn').forEach(b => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
          });
          if (panel === 'center') applyArtboardZoom();
        };
      });
    }
  }

  /* ======================== INIT ======================== */
  renderSectionsUI();
  renderSavedMenus();
  if (window.SSSStorage) {
    window.SSSStorage.loadAndMigrate(SAVED_MENUS_KEY, []).then((list) => {
      if (!savedMenusDirty && Array.isArray(list)) {
        savedMenusCache = list;
        renderSavedMenus();
      }
    });
  }
  renderThemeGrid();
  syncRightPanel();
  bindEvents();
  initCanvasInteractions();
  updateUndoRedoButtons();
  renderMenuSvg();
})();
