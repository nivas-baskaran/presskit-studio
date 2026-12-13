/**
 * Presskit Studio — Generic Interactive Label & Seal Editor
 */

const PX_PER_MM_96 = 96 / 25.4;
const AUTOSAVE_KEY = 'pastrypalace_autosave_v1';
const SAVED_DESIGNS_KEY = 'pastrypalace_saved_designs_v1';

const GENERIC_LOGO_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="56" fill="#f7f4fa" stroke="#895490" stroke-width="4"/>
      <text x="60" y="56" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#3c1f43">BRAND</text>
      <text x="60" y="76" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="2" fill="#895490">LOGO</text>
    </svg>`
  );

const ICON_SVGS = {
  crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  recycle: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
  cold: '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
  fragile: '<path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/>',
  eggless: '<path d="M6.399 6.399C5.362 8.157 4.65 10.189 4.5 12c-.37 4.43 1.27 9.95 7.5 10 3.256-.026 5.259-1.547 6.375-3.625"/><path d="M19.532 13.875A14.07 14.07 0 0 0 19.5 12c-.36-4.34-3.95-9.96-7.5-10-1.04.012-2.082.502-3.046 1.297"/><line x1="2" x2="22" y1="2" y2="22"/>',
};

function buildIconSvgString(shape, color, strokeWidth = 2) {
  const inner = ICON_SVGS[shape] || ICON_SVGS.star;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color || '#3c1f43'}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

function getBgPatternSvg(patternName, accentColor) {
  const c = accentColor || '#c9a050';
  if (patternName === 'kraft') {
    return {
      size: 24,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="3" cy="5" r="0.6" fill="${c}" opacity="0.18"/><circle cx="15" cy="9" r="0.8" fill="${c}" opacity="0.14"/><circle cx="9" cy="18" r="0.5" fill="${c}" opacity="0.2"/><circle cx="20" cy="21" r="0.7" fill="${c}" opacity="0.15"/><path d="M0 12 L24 13" stroke="${c}" stroke-width="0.25" opacity="0.08"/></svg>`,
    };
  }
  if (patternName === 'linen') {
    return {
      size: 8,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8"><path d="M0 4 H8 M4 0 V8" stroke="${c}" stroke-width="0.35" opacity="0.14"/></svg>`,
    };
  }
  if (patternName === 'dots') {
    return {
      size: 10,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="0.9" fill="${c}" opacity="0.18"/></svg>`,
    };
  }
  if (patternName === 'diagonal') {
    return {
      size: 10,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><path d="M-2 10 L10 -2 M0 12 L12 0" stroke="${c}" stroke-width="0.45" opacity="0.15"/></svg>`,
    };
  }
  if (patternName === 'marble') {
    return {
      size: 36,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><path d="M0 12 Q12 6 22 18 T36 14" fill="none" stroke="${c}" stroke-width="0.6" opacity="0.16"/><path d="M0 28 Q16 32 24 22 T36 30" fill="none" stroke="${c}" stroke-width="0.4" opacity="0.12"/></svg>`,
    };
  }
  return null;
}

function getDefaultLotCode() {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `LOT-${yy}${mm}${dd}`;
}

const THEME_PALETTES = {
  'royal-plum': {
    bg: '#fdfbf7',
    ink: '#3c1f43',
    muted: '#6f5377',
    accent: '#c9a050',
    pillBg: '#f3ebf6',
    pillInk: '#6d3d75',
    border: '#e5d8c2',
  },
  'ivory-lavender': {
    bg: '#ffffff',
    ink: '#4a2952',
    muted: '#766785',
    accent: '#895490',
    pillBg: '#efedf8',
    pillInk: '#5d3666',
    border: '#dcd7eb',
  },
  'obsidian-gold': {
    bg: '#1d1721',
    ink: '#fbf7ef',
    muted: '#cfc4d6',
    accent: '#d4af63',
    pillBg: '#332939',
    pillInk: '#ebd08f',
    border: '#3a2d42',
  },
  'espresso-cream': {
    bg: '#faf4eb',
    ink: '#362018',
    muted: '#735447',
    accent: '#b88a44',
    pillBg: '#efe3d2',
    pillInk: '#4e2f23',
    border: '#e3d3bc',
  },
  'rose-blush': {
    bg: '#fdf4f6',
    ink: '#4f2130',
    muted: '#825060',
    accent: '#c07a85',
    pillBg: '#f8e3e7',
    pillInk: '#7a3144',
    border: '#ecccd3',
  },
  'pistachio-sage': {
    bg: '#f4f8f2',
    ink: '#243b28',
    muted: '#526e57',
    accent: '#b4924c',
    pillBg: '#e4efe2',
    pillInk: '#2f5233',
    border: '#d3e2cf',
  },
  'royal-maroon': {
    bg: '#541725',
    ink: '#fff8ec',
    muted: '#ead2c8',
    accent: '#e0b45c',
    pillBg: '#6c2434',
    pillInk: '#f5d68e',
    border: '#732537',
  },
  'kraft-charcoal': {
    bg: '#e7d3b5',
    ink: '#29211d',
    muted: '#5c4b41',
    accent: '#7a5438',
    pillBg: '#d9bf9b',
    pillInk: '#29211d',
    border: '#cfb590',
  },
};

const INDUSTRY_PACKS = {
  bakery: [
    {
      label: 'Classic Tiramisu',
      category: 'ARTISANAL DESSERT JAR',
      title: 'Classic Tiramisu',
      desc: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      allergen: 'Contains: Dairy, Gluten',
      pill: 'No Preservatives • No Added Colour',
      meta: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      vegVisible: true,
    },
    {
      label: 'Caramel Tres Leches',
      category: 'SIGNATURE MILK CAKE',
      title: 'Caramel Tres Leches',
      desc: 'Three-milk vanilla sponge, whipped cream & salted caramel',
      allergen: 'Contains: Dairy, Gluten',
      pill: 'No Preservatives • No Added Colour',
      meta: 'Net: 200g • MRP: ₹269\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      vegVisible: true,
    },
    {
      label: 'Pineapple Coconut',
      category: 'TROPICAL DESSERT JAR',
      title: 'Pineapple Coconut',
      desc: 'Fresh cream, spiced pineapple compote & toasted coconut',
      allergen: 'Contains: Dairy, Gluten',
      pill: 'No Preservatives • No Added Colour',
      meta: 'Net: 180g • MRP: ₹239\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      vegVisible: true,
    },
    {
      label: 'Kunafa Chocolate',
      category: 'LUXURY FUSION TUB',
      title: 'Kunafa Chocolate',
      desc: 'Belgian dark ganache, crispy kataifi & roasted pistachio',
      allergen: 'Contains: Dairy, Gluten, Nuts',
      pill: 'No Preservatives • No Added Colour',
      meta: 'Net: 200g • MRP: ₹329\nBest Before: 4 Days\nKeep Refrigerated\n@pastrypalaceindia',
      vegVisible: true,
    },
    {
      label: 'Lotus Biscoff Jar',
      category: 'ARTISANAL DESSERT JAR',
      title: 'Lotus Biscoff Jar',
      desc: 'Speculoos cream cheese mousse & caramelized biscuit crumble',
      allergen: 'Contains: Dairy, Gluten, Soy',
      pill: 'No Preservatives • No Added Colour',
      meta: 'Net: 180g • MRP: ₹279\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      vegVisible: true,
    },
  ],
  cafe: [
    {
      label: 'Cold Brew Concentrate',
      category: 'SMALL-BATCH COFFEE',
      title: 'Ethiopian Cold Brew',
      desc: '18-hour slow steeped single-origin Arabica • Notes of dark berry',
      allergen: 'Zero Sugar • Ready to Pour',
      pill: '100% Arabica • Freshly Brewed',
      meta: 'Net: 250 ml • MRP: ₹199\nBest Before: 7 Days\nKeep Chilled\n@yourbrand',
      vegVisible: true,
    },
    {
      label: 'Ceremonial Matcha',
      category: 'CRAFTED BEVERAGE',
      title: 'Oat Matcha Latte',
      desc: 'Uji ceremonial grade matcha whisked with creamy oat milk',
      allergen: 'Plant-Based • Dairy Free',
      pill: 'Vegan • No Refined Sugar',
      meta: 'Net: 250 ml • MRP: ₹249\nShake Well Before Use\nKeep Chilled\n@yourbrand',
      vegVisible: true,
    },
    {
      label: 'Hibiscus Kombucha',
      category: 'PROBIOTIC BREW',
      title: 'Hibiscus Ginger Fizz',
      desc: 'Naturally fermented sparkling tea with floral hibiscus & ginger',
      allergen: 'Live Cultures • Low Calorie',
      pill: 'Unpasteurized • Gut Friendly',
      meta: 'Net: 330 ml • MRP: ₹169\nBest Before: 30 Days\nKeep Refrigerated\n@yourbrand',
      vegVisible: true,
    },
  ],
  skincare: [
    {
      label: 'Soy Wax Candle',
      category: 'HAND-POURED BOTANICAL',
      title: 'Velvet Fig & Amber',
      desc: '100% natural soy wax infused with Mediterranean fig & warm amber',
      allergen: 'Burn Time: 40+ Hours',
      pill: 'Phthalate-Free • Vegan Wax',
      meta: 'Net Wt: 180g • MRP: ₹699\nTrim wick to 5mm\nHandcrafted in Small Batches\n@yourbrand',
      vegVisible: false,
    },
    {
      label: 'Whipped Body Butter',
      category: 'ORGANIC SKINCARE',
      title: 'Shea & Vanilla Bean',
      desc: 'Deeply nourishing unrefined shea butter with cold-pressed almond oil',
      allergen: 'For External Use Only',
      pill: 'Paraben-Free • Cruelty-Free',
      meta: 'Net Wt: 150g • MRP: ₹549\nBest Before: 12 Months\nStore in Cool Place\n@yourbrand',
      vegVisible: false,
    },
    {
      label: 'Botanical Face Mist',
      category: 'PURE HYDROSOL',
      title: 'Damask Rose Mist',
      desc: 'Steam-distilled Kannauj rose petals for instant hydration & glow',
      allergen: 'Alcohol-Free • All Skin Types',
      pill: '100% Pure • No Synthetic Fragrance',
      meta: 'Net Vol: 100 ml • MRP: ₹449\nBest Before: 9 Months\nKeep Away from Sun\n@yourbrand',
      vegVisible: false,
    },
  ],
  pantry: [
    {
      label: 'Crispy Chilli Oil',
      category: 'GOURMET CONDIMENT',
      title: 'Smoky Garlic Chilli',
      desc: 'Slow-infused crispy shallots, roasted garlic & Kashmiri chillies',
      allergen: 'Contains: Sesame, Soy',
      pill: 'Small Batch • No Preservatives',
      meta: 'Net Wt: 200g • MRP: ₹349\nBest Before: 6 Months\nUse Clean Dry Spoon\n@yourbrand',
      vegVisible: true,
    },
    {
      label: 'Artisanal Granola',
      category: 'ROASTED BREAKFAST',
      title: 'Maple Pecan Crunch',
      desc: 'Rolled oats baked with pure maple syrup, toasted pecans & chia',
      allergen: 'Contains: Tree Nuts, Oats',
      pill: 'High Fibre • No Refined Sugar',
      meta: 'Net Wt: 300g • MRP: ₹399\nBest Before: 4 Months\nReseal After Use\n@yourbrand',
      vegVisible: true,
    },
    {
      label: 'Wildflower Honey',
      category: 'RAW & UNFILTERED',
      title: 'Himalayan Multiflora',
      desc: 'Unheated raw forest honey harvested ethically from high-altitude flora',
      allergen: '100% Pure • Zero Added Sugar',
      pill: 'NMR Tested • Unprocessed',
      meta: 'Net Wt: 250g • MRP: ₹429\nBest Before: 24 Months\nStore at Room Temp\n@yourbrand',
      vegVisible: true,
    },
  ],
};

const SHEET_PRESETS = {
  custom: null,
  avery5160: { w: 66.7, h: 25.4, gap: 3.2, page: 'letter' },
  oddy12: { w: 100, h: 44, gap: 4, page: 'a4' },
  square12: { w: 60, h: 60, gap: 5, page: 'a4' },
  wrap8: { w: 140, h: 26, gap: 4, page: 'a4' },
};

const state = {
  layoutPreset: 'horizontal',
  orientation: 'horizontal',
  widthMm: 105,
  heightMm: 32,
  theme: 'royal-plum',
  customBg: '#fdfbf7',
  customAccent: '#c9a050',
  cornerStyle: 'rounded',
  frameStyle: 'single',
  bgPattern: 'none',
  showSafeZone: false,
  showGrid: false,
  showFoldLines: false,
  folds: [19, 86],
  snapCenter: true,
  zoom: 2.2,
  panX: 0,
  panY: 0,
  panMode: false,
  selectedId: 'title',
  pageSize: 'a4',
  sheetMode: 'repeat',
  sheetZoom: 1,
  sheetGapMm: 2,
  sheetMarginMm: 4,
  maxPack: true,
  showCutMarks: true,
  showSheetShadows: false,
  autoDateStamp: false,
  shelfLifeDays: 3,
  autoLotStamp: false,
  lotCode: '',
  calibXMm: 0,
  calibYMm: 0,
  industryPack: 'bakery',
  brandLogoSrc: GENERIC_LOGO_SVG,
  batchSkus: [
    { title: 'Classic Tiramisu', desc: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa', qty: 6 },
    { title: 'Kunafa Chocolate', desc: 'Belgian dark ganache, crispy kataifi & roasted pistachio', qty: 4 },
    { title: 'Caramel Tres Leches', desc: 'Three-milk vanilla sponge, whipped cream & salted caramel', qty: 4 },
  ],
  layers: [],
};

let uidCounter = 1;
const nextId = (prefix = 'layer') => `${prefix}-${uidCounter++}`;

// Undo / Redo
const historyStack = [];
let historyIndex = -1;

function snapshotState() {
  return JSON.stringify({
    layoutPreset: state.layoutPreset,
    orientation: state.orientation,
    widthMm: state.widthMm,
    heightMm: state.heightMm,
    theme: state.theme,
    customBg: state.customBg,
    customAccent: state.customAccent,
    cornerStyle: state.cornerStyle,
    frameStyle: state.frameStyle,
    bgPattern: state.bgPattern,
    showFoldLines: state.showFoldLines,
    folds: [...(state.folds || [])],
    brandLogoSrc: state.brandLogoSrc,
    layers: state.layers,
  });
}

function pushHistory() {
  const snap = snapshotState();
  if (historyStack[historyIndex] === snap) return;
  historyStack.splice(historyIndex + 1);
  historyStack.push(snap);
  if (historyStack.length > 40) historyStack.shift();
  historyIndex = historyStack.length - 1;
  updateUndoRedoButtons();
  try {
    localStorage.setItem(AUTOSAVE_KEY, snap);
  } catch {
    // ignore storage quota
  }
}

function restoreSnapshot(snapStr) {
  const data = JSON.parse(snapStr);
  Object.assign(state, data);
  if (!Array.isArray(state.folds)) {
    const legacy = [];
    if (typeof data.foldPos1Mm === 'number') legacy.push(data.foldPos1Mm);
    if (typeof data.foldPos2Mm === 'number') legacy.push(data.foldPos2Mm);
    state.folds = legacy.length ? legacy : [19, 86];
  }
  syncThemeControlsUI();
  renderAll({ skipHistory: true });
}

function undo() {
  if (historyIndex <= 0) return;
  historyIndex -= 1;
  restoreSnapshot(historyStack[historyIndex]);
  updateUndoRedoButtons();
}

function redo() {
  if (historyIndex >= historyStack.length - 1) return;
  historyIndex += 1;
  restoreSnapshot(historyStack[historyIndex]);
  updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
  document.getElementById('undoBtn').disabled = historyIndex <= 0;
  document.getElementById('redoBtn').disabled = historyIndex >= historyStack.length - 1;
}

function getHorizontalTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 3.5,
      y: 5.5,
      w: 21,
      h: 21,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 26.5,
      y: 2.8,
      w: 39,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.2,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'center',
      letterSpacing: 0.14,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 26.5,
      y: 6.4,
      w: 39,
      h: 6.5,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 13.5,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 26.5,
      y: 13.3,
      w: 39,
      h: 6.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.5,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.2,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'allergen',
      type: 'text',
      label: 'Allergens',
      text: 'Contains: Dairy, Gluten',
      x: 26.5,
      y: 20.1,
      w: 39,
      h: 3,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.6,
      fontWeight: '400',
      fontStyle: 'italic',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg',
      text: '100% VEG',
      x: 27,
      y: 24.4,
      w: 13,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      color: pal.ink,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'pill',
      type: 'pill',
      label: 'Clean Label Pill',
      text: 'No Preservatives • No Added Colour',
      x: 40.5,
      y: 24.1,
      w: 25.5,
      h: 4.2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.2,
      bgColor: pal.pillBg,
      color: pal.pillInk,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'divider',
      type: 'divider',
      label: 'Divider Line',
      x: 67.2,
      y: 4,
      w: 0.3,
      h: 24,
      color: pal.accent,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Details & Info',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      x: 68.5,
      y: 8,
      w: 21,
      h: 16,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.7,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'right',
      letterSpacing: 0,
      lineHeight: 1.35,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'qr',
      type: 'qr',
      label: 'Instagram QR',
      text: 'https://www.instagram.com/pastrypalaceindia/',
      x: 90.8,
      y: 10.5,
      w: 11,
      h: 11,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function getVerticalTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 7.5,
      y: 4.5,
      w: 19,
      h: 19,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 2.5,
      y: 26,
      w: 29,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'center',
      letterSpacing: 0.12,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 2.5,
      y: 30.2,
      w: 29,
      h: 11,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 13.5,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 2.5,
      y: 42.2,
      w: 29,
      h: 9.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.4,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.25,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'allergen',
      type: 'text',
      label: 'Allergens',
      text: 'Contains: Dairy, Gluten',
      x: 2.5,
      y: 52.5,
      w: 29,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.5,
      fontWeight: '400',
      fontStyle: 'italic',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg',
      text: '100% VEG',
      x: 10.5,
      y: 57,
      w: 13,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      color: pal.ink,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'pill',
      type: 'pill',
      label: 'Clean Label Pill',
      text: 'No Preservatives • No Added Colour',
      x: 3,
      y: 61.5,
      w: 28,
      h: 4.4,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.2,
      bgColor: pal.pillBg,
      color: pal.pillInk,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'divider',
      type: 'divider',
      label: 'Divider Line',
      x: 5,
      y: 68.5,
      w: 24,
      h: 0.3,
      color: pal.accent,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Details & Info',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      x: 2.5,
      y: 71,
      w: 29,
      h: 15,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.35,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'qr',
      type: 'qr',
      label: 'Instagram QR',
      text: 'https://www.instagram.com/pastrypalaceindia/',
      x: 11.5,
      y: 88.5,
      w: 11,
      h: 11,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function getSquareTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 22,
      y: 3.5,
      w: 16,
      h: 16,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg Mark',
      x: 52.5,
      y: 3.5,
      w: 4,
      h: 4,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 4,
      y: 20.5,
      w: 52,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.0,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'center',
      letterSpacing: 0.14,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 4,
      y: 24,
      w: 52,
      h: 6.5,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 11.5,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0.02,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 5,
      y: 31,
      w: 50,
      h: 7.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.6,
      fontWeight: '400',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.25,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'allergen',
      type: 'text',
      label: 'Allergens',
      text: 'Contains: Dairy, Gluten',
      x: 5,
      y: 39,
      w: 50,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.0,
      fontWeight: '600',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0.02,
      lineHeight: 1.15,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'pill',
      type: 'pill',
      label: 'Promise Badge',
      text: 'No Preservatives • No Added Colour',
      x: 9,
      y: 43,
      w: 42,
      h: 4.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      fontWeight: '600',
      bgColor: pal.pillBg,
      color: pal.pillText,
      borderColor: pal.pillBorder,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Net / Price / Shelf Life',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days\nKeep Refrigerated',
      x: 4,
      y: 48.5,
      w: 41,
      h: 8,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'left',
      letterSpacing: 0,
      lineHeight: 1.25,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'qr',
      type: 'qr',
      label: 'Instagram QR',
      text: 'https://www.instagram.com/pastrypalaceindia/',
      x: 47,
      y: 48,
      w: 9,
      h: 9,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function getRoundTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 18,
      y: 3.5,
      w: 14,
      h: 14,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg Mark',
      x: 38,
      y: 6,
      w: 3.8,
      h: 3.8,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 6,
      y: 18.5,
      w: 38,
      h: 3.2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.6,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'center',
      letterSpacing: 0.12,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 4,
      y: 22,
      w: 42,
      h: 6.5,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 10.5,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0.02,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 6,
      y: 29,
      w: 38,
      h: 6.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.0,
      fontWeight: '400',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.2,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'pill',
      type: 'pill',
      label: 'Promise Badge',
      text: 'Freshly Crafted Daily',
      x: 9,
      y: 36.5,
      w: 32,
      h: 4.2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.4,
      fontWeight: '600',
      bgColor: pal.pillBg,
      color: pal.pillText,
      borderColor: pal.pillBorder,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Net / Price / Shelf Life',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days',
      x: 10,
      y: 41.5,
      w: 30,
      h: 5.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.4,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.2,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function getShippingTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 4,
      y: 4,
      w: 15,
      h: 15,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 21,
      y: 4,
      w: 57,
      h: 3.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.2,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'left',
      letterSpacing: 0.12,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 21,
      y: 8,
      w: 57,
      h: 6.5,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 12.0,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'left',
      letterSpacing: 0.02,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 21,
      y: 15,
      w: 57,
      h: 6.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.4,
      fontWeight: '400',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'left',
      letterSpacing: 0,
      lineHeight: 1.25,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg Mark',
      x: 92,
      y: 4,
      w: 4,
      h: 4,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'qr',
      type: 'qr',
      label: 'Instagram QR',
      text: 'https://www.instagram.com/pastrypalaceindia/',
      x: 82,
      y: 9.5,
      w: 14,
      h: 14,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'divider',
      type: 'divider',
      label: 'Divider Line',
      x: 4,
      y: 24,
      w: 92,
      h: 0.6,
      color: pal.accent,
      rotation: 0,
      opacity: 75,
      visible: true,
      locked: false,
    },
    {
      id: 'barcode',
      type: 'barcode',
      label: 'SKU Barcode',
      text: 'PP-TIR-180',
      showText: true,
      x: 4,
      y: 26,
      w: 46,
      h: 14,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Net / Price / Shelf Life',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days\nKeep Refrigerated\n@pastrypalaceindia',
      x: 53,
      y: 26,
      w: 43,
      h: 14,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.2,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'left',
      letterSpacing: 0,
      lineHeight: 1.3,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function getWrapTemplate(pal) {
  return [
    {
      id: 'logo',
      type: 'image',
      label: 'Brand Logo',
      src: state.brandLogoSrc,
      circle: true,
      x: 4.5,
      y: 4.5,
      w: 17,
      h: 17,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'category',
      type: 'text',
      label: 'Category',
      text: 'ARTISANAL DESSERT JAR',
      x: 30,
      y: 2.5,
      w: 80,
      h: 3.2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.8,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.accent,
      align: 'center',
      letterSpacing: 0.14,
      lineHeight: 1.1,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'title',
      type: 'text',
      label: 'Product Name',
      text: 'Classic Tiramisu',
      x: 30,
      y: 5.8,
      w: 80,
      h: 6.2,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 12.0,
      fontWeight: '700',
      fontStyle: 'normal',
      color: pal.ink,
      align: 'center',
      letterSpacing: 0.02,
      lineHeight: 1.05,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'desc',
      type: 'text',
      label: 'Description',
      text: 'Espresso-soaked sponge, whipped mascarpone & Belgian cocoa',
      x: 30,
      y: 12.2,
      w: 80,
      h: 5.5,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 5.2,
      fontWeight: '400',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.25,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'pill',
      type: 'pill',
      label: 'Promise Badge',
      text: 'No Preservatives • No Added Colour',
      x: 44,
      y: 18.5,
      w: 52,
      h: 4.2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.6,
      fontWeight: '600',
      bgColor: pal.pillBg,
      color: pal.pillText,
      borderColor: pal.pillBorder,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'veg',
      type: 'veg',
      label: '100% Veg Mark',
      x: 132,
      y: 3,
      w: 3.6,
      h: 3.6,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'qr',
      type: 'qr',
      label: 'Instagram QR',
      text: 'https://www.instagram.com/pastrypalaceindia/',
      x: 117.5,
      y: 3.5,
      w: 11,
      h: 11,
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
    {
      id: 'meta',
      type: 'text',
      label: 'Net / Price / Shelf Life',
      text: 'Net: 180g • MRP: ₹249\nBest Before: 3 Days',
      x: 115.5,
      y: 15.5,
      w: 21,
      h: 8,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 4.2,
      fontWeight: '500',
      fontStyle: 'normal',
      color: pal.muted,
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.2,
      textDirection: 'horizontal',
      rotation: 0,
      opacity: 100,
      visible: true,
      locked: false,
    },
  ];
}

function renderFoldControls() {
  const listEl = document.getElementById('foldInputsList');
  if (!listEl) return;
  listEl.replaceChildren();
  const maxAxis = state.orientation === 'vertical' ? state.heightMm : state.widthMm;
  (state.folds || []).forEach((pos, idx) => {
    const chip = document.createElement('span');
    chip.className = 'fold-chip';

    const input = document.createElement('input');
    input.type = 'number';
    input.className = 'mini-num fold-num-input';
    input.min = '1';
    input.max = String(Math.max(2, maxAxis - 1));
    input.step = '0.5';
    input.value = pos;
    input.dataset.foldIndex = String(idx);
    input.title = `Fold ${idx + 1} (mm)`;
    input.addEventListener('input', (e) => {
      const val = Math.min(maxAxis - 1, Math.max(1, Number(e.target.value) || 1));
      state.folds[idx] = val;
      renderAll();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'fold-del-btn';
    delBtn.title = `Remove Fold ${idx + 1}`;
    delBtn.textContent = '×';
    delBtn.addEventListener('click', () => {
      state.folds.splice(idx, 1);
      renderFoldControls();
      renderAll();
    });

    chip.append(input, delBtn);
    listEl.appendChild(chip);
  });
}

function syncThemeControlsUI() {
  document.getElementById('canvasWInput').value = state.widthMm;
  document.getElementById('canvasHInput').value = state.heightMm;
  document.getElementById('customBgColor').value = state.customBg;
  document.getElementById('customAccentColor').value = state.customAccent;
  document.getElementById('cornerSelect').value = state.cornerStyle;
  document.getElementById('frameStyleSelect').value = state.frameStyle;
  document.getElementById('bgPatternSelect').value = state.bgPattern || 'none';
  document.getElementById('showFoldToggle').checked = state.showFoldLines;
  document.getElementById('foldPosControls').hidden = !state.showFoldLines;
  renderFoldControls();
  const activeLayout = state.layoutPreset || state.orientation;
  document.querySelectorAll('#layoutTemplateGrid [data-layout]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.layout === activeLayout);
  });
  document.querySelectorAll('#themeSwatchGrid .theme-swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === state.theme);
  });
}

function applyPresetDataToLayers(preset) {
  if (!preset) return;
  state.layers.forEach((l) => {
    if (l.id === 'category') l.text = preset.category;
    if (l.id === 'title') l.text = preset.title;
    if (l.id === 'desc') l.text = preset.desc;
    if (l.id === 'allergen') l.text = preset.allergen;
    if (l.id === 'pill' && preset.pill) l.text = preset.pill;
    if (l.id === 'meta' && preset.meta) l.text = preset.meta;
    if (l.id === 'veg' && typeof preset.vegVisible === 'boolean') l.visible = preset.vegVisible;
  });
}

const LAYOUT_PRESETS = {
  horizontal: { orientation: 'horizontal', w: 105, h: 32, fold1: 19, fold2: 86, corner: 'rounded', builder: getHorizontalTemplate },
  vertical: { orientation: 'vertical', w: 34, h: 105, fold1: 19, fold2: 86, corner: 'rounded', builder: getVerticalTemplate },
  square: { orientation: 'horizontal', w: 60, h: 60, fold1: 12, fold2: 48, corner: 'rounded', builder: getSquareTemplate },
  round: { orientation: 'horizontal', w: 50, h: 50, fold1: 10, fold2: 40, corner: 'pill', builder: getRoundTemplate },
  shipping: { orientation: 'horizontal', w: 100, h: 44, fold1: 20, fold2: 80, corner: 'rounded', builder: getShippingTemplate },
  wrap: { orientation: 'horizontal', w: 140, h: 26, fold1: 26, fold2: 114, corner: 'rounded', builder: getWrapTemplate },
};

function applyTemplate(layoutKey) {
  const tpl = LAYOUT_PRESETS[layoutKey] || LAYOUT_PRESETS.horizontal;
  state.layoutPreset = LAYOUT_PRESETS[layoutKey] ? layoutKey : 'horizontal';
  state.orientation = tpl.orientation;
  const pal = THEME_PALETTES[state.theme];
  state.customBg = pal.bg;
  state.customAccent = pal.accent;
  state.widthMm = tpl.w;
  state.heightMm = tpl.h;
  state.folds = [tpl.fold1, tpl.fold2];
  state.cornerStyle = tpl.corner;
  state.layers = tpl.builder(pal);

  state.selectedId = 'title';
  syncThemeControlsUI();
  if (window.innerWidth <= 1080 && typeof window.fitMobileCanvas === 'function') {
    window.fitMobileCanvas();
  }
  renderAll();
}

function buildFssaiSvgString() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 24" class="fssai-icon-svg" aria-hidden="true"><rect x="0.5" y="0.5" width="63" height="23" rx="3.5" fill="#ffffff" stroke="#0b3b60" stroke-width="1"/><path d="M5 17.5h54" stroke="#f58220" stroke-width="1.8" stroke-linecap="round"/><path d="M12 20.5h40" stroke="#138808" stroke-width="1.5" stroke-linecap="round"/><text x="32" y="13.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="800" font-size="13.5" fill="#0b3b60" letter-spacing="0.5">fssai</text></svg>`;
}

function buildQrDataUrl(url) {
  if (typeof window.qrcode === 'function') {
    const qr = window.qrcode(0, 'M');
    qr.addData(url || 'https://www.instagram.com/pastrypalaceindia/');
    qr.make();
    return qr.createDataURL(4, 0);
  }
  return null;
}

function buildBarcodeDataUrl(code, showText = true) {
  if (typeof window.JsBarcode === 'function') {
    try {
      const c = document.createElement('canvas');
      window.JsBarcode(c, code || 'PP-TIR-180', {
        format: 'CODE128',
        displayValue: showText !== false,
        fontSize: 13,
        margin: 4,
        height: 40,
        background: '#ffffff',
        lineColor: '#111111',
      });
      return c.toDataURL('image/png');
    } catch {
      return null;
    }
  }
  return null;
}

function formatDateShort(date) {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function applyAutoDates(text) {
  if (!state.autoDateStamp || !text) return text;
  const mfg = new Date();
  const exp = new Date(mfg.getTime() + (state.shelfLifeDays || 3) * 86400000);
  const mfgStr = formatDateShort(mfg);
  const expStr = formatDateShort(exp);

  let out = text
    .replace(/\{\{MFG\}\}/gi, mfgStr)
    .replace(/\{\{EXP\}\}/gi, expStr)
    .replace(/(Best Before\s*:\s*)([^\n•]+)/gi, `$1${expStr}`)
    .replace(/(Use by\s*:\s*)([^\n•]+)/gi, `$1${expStr}`)
    .replace(/(Mfg\s*:\s*)([^\n•]+)/gi, `$1${mfgStr}`);

  if (!/Best Before|Mfg|Use by/i.test(out) && out.includes('\n')) {
    out = `Mfg: ${mfgStr} • Exp: ${expStr}\n${out}`;
  }
  return out;
}

function renderLayerContent(layer) {
  const wrap = document.createElement('div');
  wrap.className = 'layer-content';

  if (layer.type === 'text') {
    if (layer.curve && Number(layer.curve) !== 0) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'layer-curved-svg');
      svg.setAttribute('viewBox', `0 0 ${layer.w} ${layer.h}`);
      const pathId = `curve-${layer.id}-${Math.random().toString(36).slice(2, 7)}`;
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const midY = layer.h / 2;
      const archOffset = (Number(layer.curve) / 80) * (layer.h * 0.85);
      path.setAttribute('id', pathId);
      path.setAttribute('d', `M 0 ${midY} Q ${layer.w / 2} ${midY - archOffset} ${layer.w} ${midY}`);
      defs.appendChild(path);
      svg.appendChild(defs);

      const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      const fontMm = ((layer.fontSize || 8) * 25.4) / 72;
      textEl.setAttribute('fill', layer.color);
      textEl.setAttribute('font-family', layer.fontFamily);
      textEl.setAttribute('font-size', String(fontMm));
      textEl.setAttribute('font-weight', layer.fontWeight || '600');
      textEl.setAttribute('text-anchor', 'middle');
      textEl.setAttribute('dominant-baseline', 'central');

      const tp = document.createElementNS('http://www.w3.org/2000/svg', 'textPath');
      tp.setAttribute('href', `#${pathId}`);
      tp.setAttribute('startOffset', '50%');
      tp.textContent = layer.uppercase ? (layer.text || '').toUpperCase() : layer.text;
      textEl.appendChild(tp);
      if (layer.textShadow) {
        const sx = layer.textShadowX ?? 0.4;
        const sy = layer.textShadowY ?? 0.4;
        const sb = layer.textShadowBlur ?? 0.6;
        const sc = layer.textShadowColor || '#000000';
        textEl.style.filter = `drop-shadow(${sx}mm ${sy}mm ${sb}mm ${sc})`;
      }
      svg.appendChild(textEl);
      wrap.appendChild(svg);
    } else {
      wrap.classList.add('layer-text');
      if (layer.textDirection === 'vertical') wrap.classList.add('is-vertical-text');
      wrap.style.fontFamily = layer.fontFamily;
      wrap.style.fontSize = `${layer.fontSize}pt`;
      wrap.style.fontWeight = layer.fontWeight || '500';
      wrap.style.fontStyle = layer.fontStyle || 'normal';
      wrap.style.color = layer.color;
      wrap.style.textAlign = layer.align || 'center';
      wrap.style.letterSpacing = `${layer.letterSpacing || 0}em`;
      wrap.style.lineHeight = layer.lineHeight || 1.2;
      wrap.style.textTransform = layer.uppercase ? 'uppercase' : 'none';
      if (layer.textShadow) {
        const sx = layer.textShadowX ?? 0.4;
        const sy = layer.textShadowY ?? 0.4;
        const sb = layer.textShadowBlur ?? 0.6;
        const sc = layer.textShadowColor || '#000000';
        wrap.style.textShadow = `${sx}mm ${sy}mm ${sb}mm ${sc}`;
      }
      wrap.textContent = layer.text;
    }
  } else if (layer.type === 'barcode') {
    const bcWrap = document.createElement('div');
    bcWrap.className = 'layer-barcode-wrap';
    const dataUrl = buildBarcodeDataUrl(layer.text, layer.showText !== false);
    if (dataUrl) {
      const img = document.createElement('img');
      img.src = dataUrl;
      img.alt = 'Barcode';
      bcWrap.appendChild(img);
    }
    wrap.appendChild(bcWrap);
  } else if (layer.type === 'image') {
    const imgWrap = document.createElement('div');
    imgWrap.className = layer.circle === false ? 'layer-image-wrap no-circle' : 'layer-image-wrap';
    const img = document.createElement('img');
    img.src = layer.src;
    img.alt = layer.label || 'Image';
    const sx = layer.flipX ? -1 : 1;
    const sy = layer.flipY ? -1 : 1;
    if (sx !== 1 || sy !== 1) img.style.transform = `scale(${sx}, ${sy})`;
    imgWrap.appendChild(img);
    wrap.appendChild(imgWrap);
  } else if (layer.type === 'qr') {
    const qrWrap = document.createElement('div');
    qrWrap.className = 'layer-qr-wrap';
    const dataUrl = buildQrDataUrl(layer.text);
    if (dataUrl) {
      const img = document.createElement('img');
      img.src = dataUrl;
      img.alt = 'QR Code';
      qrWrap.appendChild(img);
    }
    wrap.appendChild(qrWrap);
  } else if (layer.type === 'veg' || layer.type === 'nonveg') {
    const isNonVeg = layer.type === 'nonveg';
    const col = isNonVeg ? '#9b2c1a' : '#138808';
    const fontSize = layer.fontSize || 4.8;
    const iconMm = Math.max(1.6, Math.round(fontSize * 0.52 * 10) / 10);
    const veg = document.createElement('div');
    veg.className = 'layer-veg-wrap';
    veg.style.fontFamily = layer.fontFamily || "'DM Sans', sans-serif";
    veg.style.fontSize = `${fontSize}pt`;
    veg.style.color = layer.color;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'veg-icon-svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.width = `${iconMm}mm`;
    svg.style.height = `${iconMm}mm`;

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', '1.5');
    rect.setAttribute('y', '1.5');
    rect.setAttribute('width', '21');
    rect.setAttribute('height', '21');
    rect.setAttribute('rx', '3');
    rect.setAttribute('fill', 'none');
    rect.setAttribute('stroke', col);
    rect.setAttribute('stroke-width', '2.5');
    svg.appendChild(rect);

    if (isNonVeg) {
      const tri = document.createElementNS(svgNS, 'polygon');
      tri.setAttribute('points', '12,6 18.2,17.5 5.8,17.5');
      tri.setAttribute('fill', col);
      svg.appendChild(tri);
    } else {
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', '12');
      dot.setAttribute('cy', '12');
      dot.setAttribute('r', '5.5');
      dot.setAttribute('fill', col);
      svg.appendChild(dot);
    }

    const showIcon = layer.showIcon !== false;
    const txt = document.createElement('span');
    txt.textContent = layer.text || (isNonVeg ? 'NON-VEG' : '100% VEG');
    if (showIcon) veg.append(svg, txt);
    else veg.append(txt);
    wrap.appendChild(veg);
  } else if (layer.type === 'fssai') {
    const fontSize = layer.fontSize || 4.5;
    const iconH = Math.max(2.2, Math.round(fontSize * 0.85 * 10) / 10);
    const fssai = document.createElement('div');
    fssai.className = 'layer-fssai-wrap';
    fssai.style.fontFamily = layer.fontFamily || "'DM Sans', sans-serif";
    fssai.style.fontSize = `${fontSize}pt`;
    fssai.style.color = layer.color;
    const showIcon = layer.showIcon !== false;
    const img = document.createElement('img');
    img.src = 'assets/fssai-logo.png?v=2';
    img.alt = 'FSSAI';
    img.className = 'fssai-icon-img';
    img.style.height = `${iconH}mm`;
    const txt = document.createElement('span');
    txt.textContent = layer.text || 'Lic. No. 12345678901234';
    if (showIcon) fssai.append(img, txt);
    else fssai.append(txt);
    wrap.appendChild(fssai);
  } else if (layer.type === 'pill') {
    const pill = document.createElement('div');
    pill.className = 'layer-pill-wrap';
    pill.style.fontFamily = layer.fontFamily;
    pill.style.fontSize = `${layer.fontSize}pt`;
    pill.style.background = layer.bgColor;
    pill.style.color = layer.color;
    pill.textContent = layer.text;
    wrap.appendChild(pill);
  } else if (layer.type === 'divider') {
    const div = document.createElement('div');
    div.className = 'layer-divider-wrap';
    div.style.background = layer.color;
    wrap.appendChild(div);
  } else if (layer.type === 'shape') {
    const holder = document.createElement('div');
    holder.className = 'layer-shape-wrap';
    if (layer.shape === 'box' || layer.shape === 'circle') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 84 84');
      svg.setAttribute('preserveAspectRatio', 'none');
      if (layer.shape === 'box') {
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('x', '3');
        r.setAttribute('y', '3');
        r.setAttribute('width', '78');
        r.setAttribute('height', '78');
        r.setAttribute('rx', '8');
        r.setAttribute('fill', layer.color);
        r.setAttribute('stroke', layer.strokeColor || 'none');
        r.setAttribute('stroke-width', '3');
        svg.appendChild(r);
      } else {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', '42');
        c.setAttribute('cy', '42');
        c.setAttribute('r', '38');
        c.setAttribute('fill', layer.color);
        c.setAttribute('stroke', layer.strokeColor || 'none');
        c.setAttribute('stroke-width', '3');
        svg.appendChild(c);
      }
      holder.appendChild(svg);
    } else {
      holder.innerHTML = buildIconSvgString(layer.shape, layer.color, 2);
    }
    wrap.appendChild(holder);
  }

  return wrap;
}

function renderStickerCanvas(container, layersOverride = null, interactive = true, designOverride = null) {
  const cfg = designOverride || state;
  const layers = layersOverride || cfg.layers || state.layers;
  const theme = cfg.theme || state.theme;
  const cornerStyle = cfg.cornerStyle || state.cornerStyle;
  const frameStyle = cfg.frameStyle || state.frameStyle;
  const widthMm = cfg.widthMm || state.widthMm;
  const heightMm = cfg.heightMm || state.heightMm;
  const customBg = cfg.customBg || state.customBg;
  const customAccent = cfg.customAccent || state.customAccent;
  const bgPattern = cfg.bgPattern ?? state.bgPattern;
  const showFoldLines = cfg.showFoldLines ?? state.showFoldLines;
  const orientation = cfg.orientation || state.orientation;
  const folds = Array.isArray(cfg.folds) ? cfg.folds : state.folds;

  container.className = `sticker-canvas theme-${theme} corner-${cornerStyle}`;
  if (frameStyle === 'single') container.classList.add('has-frame');
  if (frameStyle === 'double') container.classList.add('frame-double');

  container.style.width = `${widthMm}mm`;
  container.style.height = `${heightMm}mm`;
  container.style.setProperty('--strip-bg', customBg);
  container.style.setProperty('--strip-accent', customAccent);
  const patInfo = getBgPatternSvg(bgPattern, customAccent);
  if (patInfo) {
    const patUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(patInfo.svg)}")`;
    container.style.backgroundColor = customBg;
    container.style.backgroundImage = patUrl;
    container.style.backgroundSize = `${patInfo.size}mm ${patInfo.size}mm`;
  } else {
    container.style.background = customBg;
    container.style.backgroundImage = 'none';
  }
  container.style.transform = interactive ? `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})` : '';
  container.style.transformOrigin = 'center center';

  const snapV = interactive ? document.getElementById('snapGuideV') : null;
  const snapH = interactive ? document.getElementById('snapGuideH') : null;
  container.replaceChildren();

  if (interactive && state.showGrid) {
    const grid = document.createElement('div');
    grid.className = 'mm-grid-overlay';
    container.appendChild(grid);
  }

  if (interactive && state.showSafeZone) {
    const safe = document.createElement('div');
    safe.className = 'safe-zone-guide';
    container.appendChild(safe);
  }

  if (showFoldLines) {
    const isVert = orientation === 'vertical';
    (folds || []).forEach((pos, idx) => {
      const g = document.createElement('div');
      g.className = isVert ? 'fold-guide horizontal-line' : 'fold-guide vertical-line';
      if (interactive) g.classList.add('is-draggable');
      g.dataset.foldIndex = String(idx);
      if (isVert) g.style.top = `${pos}mm`;
      else g.style.left = `${pos}mm`;

      if (interactive) {
        const badge = document.createElement('span');
        badge.className = 'fold-badge';
        badge.textContent = `${pos}mm`;
        g.appendChild(badge);
      }
      container.appendChild(g);
    });
  }

  layers.forEach((layer) => {
    if (!layer.visible) return;
    const el = document.createElement('div');
    el.className = 'canvas-layer';
    if (layer.locked) el.classList.add('is-locked');
    if (interactive && layer.id === state.selectedId) el.classList.add('is-selected');
    el.dataset.id = layer.id;
    el.style.left = `${layer.x}mm`;
    el.style.top = `${layer.y}mm`;
    el.style.width = `${layer.w}mm`;
    el.style.height = `${layer.h}mm`;
    el.style.opacity = (layer.opacity ?? 100) / 100;
    if (layer.rotation) el.style.transform = `rotate(${layer.rotation}deg)`;

    el.appendChild(renderLayerContent(layer));

    if (interactive && layer.id === state.selectedId && !layer.locked) {
      const stem = document.createElement('div');
      stem.className = 'rotate-stem';
      const rotHandle = document.createElement('div');
      rotHandle.className = 'rotate-handle';
      rotHandle.textContent = '↻';
      rotHandle.title = 'Drag to rotate (Shift = 15° snap)';
      el.append(stem, rotHandle);

      ['nw', 'n', 'ne', 'e', 'sw', 's', 'se', 'w'].forEach((dir) => {
        const h = document.createElement('div');
        h.className = `resize-handle ${dir}`;
        h.dataset.handle = dir;
        el.appendChild(h);
      });
    }

    container.appendChild(el);
  });

  if (snapV && snapH) container.append(snapV, snapH);
}

function renderLayersList() {
  const list = document.getElementById('layersList');
  list.replaceChildren();

  [...state.layers].reverse().forEach((layer) => {
    const item = document.createElement('div');
    item.className = 'layer-item';
    if (layer.id === state.selectedId) item.classList.add('active');
    if (!layer.visible) item.classList.add('is-hidden');

    const name = document.createElement('span');
    name.textContent = (layer.locked ? '🔒 ' : '') + (layer.label || layer.type);
    name.style.overflow = 'hidden';
    name.style.textOverflow = 'ellipsis';
    name.style.whiteSpace = 'nowrap';
    name.style.flex = '1';

    const visBtn = document.createElement('button');
    visBtn.className = 'layer-vis-btn';
    visBtn.textContent = layer.visible ? '👁' : '🚫';
    visBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      layer.visible = !layer.visible;
      renderAll();
    });

    item.addEventListener('click', () => {
      state.selectedId = layer.id;
      renderAll({ skipHistory: true });
    });

    item.append(name, visBtn);
    list.appendChild(item);
  });
}

function renderInspector() {
  const layer = state.layers.find((l) => l.id === state.selectedId);
  const emptyEl = document.getElementById('inspectorEmpty');
  const panelEl = document.getElementById('inspectorPanel');
  const mobileDot = document.getElementById('mobileInspDot');
  if (mobileDot) mobileDot.hidden = !layer;

  if (!layer) {
    emptyEl.hidden = false;
    panelEl.hidden = true;
    return;
  }

  emptyEl.hidden = true;
  panelEl.hidden = false;
  document.getElementById('inspLayerTitle').textContent = layer.label || 'Layer';
  document.getElementById('lockLayerBtn').textContent = layer.locked ? '🔒' : '🔓';

  const isTextLike = layer.type === 'text' || layer.type === 'pill' || layer.type === 'veg' || layer.type === 'nonveg' || layer.type === 'fssai';
  document.getElementById('inspTextGroup').hidden = !isTextLike;
  document.getElementById('inspTextDirRow').hidden = layer.type !== 'text';
  document.getElementById('inspUppercaseWrap').hidden = layer.type !== 'text';
  const hasToggleableIcon = layer.type === 'veg' || layer.type === 'nonveg' || layer.type === 'fssai';
  document.getElementById('inspShowIconWrap').hidden = !hasToggleableIcon;
  if (hasToggleableIcon) {
    document.getElementById('inspShowIcon').checked = layer.showIcon !== false;
  }
  document.getElementById('inspPillGroup').hidden = layer.type !== 'pill';
  document.getElementById('inspShapeGroup').hidden = layer.type !== 'shape';
  document.getElementById('inspDividerGroup').hidden = layer.type !== 'divider';
  document.getElementById('inspQrGroup').hidden = layer.type !== 'qr';
  document.getElementById('inspBarcodeGroup').hidden = layer.type !== 'barcode';
  document.getElementById('inspImageGroup').hidden = layer.type !== 'image';

  if (isTextLike) {
    document.getElementById('inspText').value = layer.text || '';
    document.getElementById('inspFontFamily').value = layer.fontFamily || "'DM Sans', sans-serif";
    document.getElementById('inspFontSize').value = layer.fontSize || 6;
    document.getElementById('inspFontWeight').value = layer.fontWeight || '500';
    document.getElementById('inspAlign').value = layer.align || 'center';
    document.getElementById('inspColor').value = toHexColor(layer.color || '#3c1f43');
    document.getElementById('inspLetterSpacing').value = layer.letterSpacing || 0;
    document.getElementById('inspLineHeight').value = layer.lineHeight || 1.2;
    document.getElementById('inspTextDir').value = layer.textDirection || 'horizontal';
    document.getElementById('inspTextCurve').value = layer.curve || 0;
    document.getElementById('inspCurveVal').textContent = layer.curve || 0;
    document.getElementById('inspUppercase').checked = Boolean(layer.uppercase);
    const hasShadow = Boolean(layer.textShadow);
    document.getElementById('inspTextShadow').checked = hasShadow;
    document.getElementById('inspTextShadowControls').hidden = !hasShadow;
    document.getElementById('inspTextShadowColor').value = toHexColor(layer.textShadowColor || '#000000');
    document.getElementById('inspTextShadowBlur').value = layer.textShadowBlur ?? 0.6;
    document.getElementById('inspTextShadowX').value = layer.textShadowX ?? 0.4;
    document.getElementById('inspTextShadowY').value = layer.textShadowY ?? 0.4;
  }

  if (layer.type === 'barcode') {
    document.getElementById('inspBarcodeVal').value = layer.text || '';
    document.getElementById('inspBarcodeText').checked = layer.showText !== false;
  }

  if (layer.type === 'pill') {
    document.getElementById('inspBgColor').value = toHexColor(layer.bgColor || '#f3ebf6');
    document.getElementById('inspTextColorPill').value = toHexColor(layer.color || '#6d3d75');
  }

  if (layer.type === 'shape') {
    document.getElementById('inspShapeColor').value = toHexColor(layer.color || '#c9a050');
    document.getElementById('inspShapeStroke').value = toHexColor(layer.strokeColor || '#c9a050');
  }

  if (layer.type === 'divider') {
    document.getElementById('inspDividerColor').value = toHexColor(layer.color || '#c9a050');
  }

  if (layer.type === 'qr') {
    document.getElementById('inspQrUrl').value = layer.text || '';
  }

  if (layer.type === 'image') {
    document.getElementById('inspImgCircle').checked = layer.circle !== false;
  }

  document.getElementById('inspX').value = Number(layer.x).toFixed(1);
  document.getElementById('inspY').value = Number(layer.y).toFixed(1);
  document.getElementById('inspW').value = Number(layer.w).toFixed(1);
  document.getElementById('inspH').value = Number(layer.h).toFixed(1);
  document.getElementById('inspRotation').value = layer.rotation || 0;
  document.getElementById('inspOpacity').value = layer.opacity ?? 100;
}

function toHexColor(str) {
  if (!str || !str.startsWith('#')) return '#3c1f43';
  if (str.length === 7) return str;
  return '#3c1f43';
}

// =====================================================
// PRINT SHEET (Repeat, Equal Mix, or Custom Qty Mix)
// =====================================================
function renderBatchRowsUI() {
  const availContainer = document.getElementById('batchAvailableChips');
  if (availContainer) {
    availContainer.replaceChildren();
    const lbl = document.createElement('span');
    lbl.className = 'batch-available-label';
    lbl.textContent = 'Saved Designs (click to add):';
    availContainer.appendChild(lbl);

    getSavedDesigns().forEach((saved) => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.textContent = `+ ★ ${saved.name}`;
      chip.title = 'Add full Saved Design';
      chip.addEventListener('click', () => {
        try {
          const parsed = JSON.parse(saved.snapshot);
          const t = (parsed.layers || []).find((l) => l.id === 'title')?.text || saved.name;
          state.batchSkus.push({ title: saved.name, desc: t, qty: 4, snapshot: parsed });
          renderBatchRowsUI();
          renderA4Sheet();
        } catch {
          // ignore
        }
      });
      availContainer.appendChild(chip);
    });
  }

  const container = document.getElementById('batchRows');
  container.replaceChildren();
  const savedList = getSavedDesigns();

  const updateBatchSummary = () => {
    const badge = document.getElementById('batchSummaryBadge');
    if (!badge) return;
    const totalStickers = state.batchSkus.reduce((sum, s) => sum + (Number(s.qty) || 0), 0);
    badge.textContent = `${state.batchSkus.length} design${state.batchSkus.length === 1 ? '' : 's'} • ${totalStickers} stickers`;
  };
  updateBatchSummary();

  state.batchSkus.forEach((sku, idx) => {
    const row = document.createElement('div');
    row.className = 'batch-row';

    const designSel = document.createElement('select');
    const curOpt = document.createElement('option');
    curOpt.value = '__current__';
    curOpt.textContent = 'Current Canvas';
    designSel.appendChild(curOpt);

    savedList.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = `saved:${s.name}`;
      opt.textContent = `★ ${s.name}`;
      designSel.appendChild(opt);
    });

    const customOpt = document.createElement('option');
    customOpt.value = '__custom__';
    customOpt.textContent = 'Custom Text Override';
    designSel.appendChild(customOpt);

    if (sku.sourceKey) {
      designSel.value = sku.sourceKey;
    } else if (sku.snapshot) {
      const match = savedList.find((s) => s.name === sku.title);
      designSel.value = match ? `saved:${match.name}` : '__current__';
    } else {
      designSel.value = '__custom__';
    }

    designSel.addEventListener('change', (e) => {
      const val = e.target.value;
      sku.sourceKey = val;
      if (val === '__current__') {
        sku.title = 'Current Canvas';
        sku.desc = 'Active Canvas Design';
        sku.snapshot = JSON.parse(snapshotState());
      } else if (val.startsWith('saved:')) {
        const name = val.slice(6);
        const found = savedList.find((s) => s.name === name);
        if (found) {
          try {
            sku.title = found.name;
            sku.desc = '★ Full Saved Design';
            sku.snapshot = JSON.parse(found.snapshot);
          } catch {
            // ignore
          }
        }
      } else {
        delete sku.snapshot;
        if (!sku.title || sku.title === 'Current Canvas') sku.title = 'Product Name';
        if (!sku.desc || sku.desc === 'Active Canvas Design' || sku.desc === '★ Full Saved Design') sku.desc = '';
      }
      renderBatchRowsUI();
      renderA4Sheet();
    });

    const descIn = document.createElement('input');
    if (sku.snapshot) {
      descIn.value = sku.sourceKey === '__current__' ? 'Active Canvas Design' : '★ Full Saved Design';
      descIn.readOnly = true;
      descIn.title = 'Uses all layers, colors & logo from this design';
    } else {
      descIn.value = sku.title || '';
      descIn.placeholder = 'Custom Title';
      descIn.addEventListener('input', (e) => {
        sku.title = e.target.value;
        renderA4Sheet();
      });
    }

    const qtyIn = document.createElement('input');
    qtyIn.type = 'number';
    qtyIn.min = '1';
    qtyIn.max = '60';
    qtyIn.value = sku.qty;
    qtyIn.title = 'Quantity';
    qtyIn.addEventListener('input', (e) => {
      sku.qty = Math.max(1, Number(e.target.value) || 1);
      const badge = document.getElementById('batchSummaryBadge');
      if (badge) {
        const total = state.batchSkus.reduce((sum, s) => sum + (Number(s.qty) || 0), 0);
        badge.textContent = `${state.batchSkus.length} design${state.batchSkus.length === 1 ? '' : 's'} • ${total} stickers`;
      }
      renderA4Sheet();
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn danger';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => {
      state.batchSkus.splice(idx, 1);
      renderBatchRowsUI();
      renderA4Sheet();
    });

    row.append(designSel, descIn, qtyIn, delBtn);
    container.appendChild(row);
  });
}

function buildSheetCell(override, isRotated) {
  const snap = override && override.snapshot ? override.snapshot : null;
  const cellW = snap && snap.widthMm ? snap.widthMm : state.widthMm;
  const cellH = snap && snap.heightMm ? snap.heightMm : state.heightMm;

  const cell = document.createElement('div');
  cell.className = state.showCutMarks ? 'a4-cell with-marks' : 'a4-cell';
  if (isRotated) {
    cell.classList.add('is-rotated');
    cell.style.width = `${cellH}mm`;
    cell.style.height = `${cellW}mm`;
  } else {
    cell.style.width = `${cellW}mm`;
    cell.style.height = `${cellH}mm`;
  }

  const baseLayers = snap && Array.isArray(snap.layers) ? snap.layers : state.layers;
  const clonedLayers = baseLayers.map((l) => ({ ...l }));
  if (!snap && (override.title || override.desc || override.category)) {
    clonedLayers.forEach((l) => {
      if (l.id === 'category' && override.category) l.text = override.category;
      if (l.id === 'title' && override.title) l.text = override.title;
      if (l.id === 'desc' && override.desc) l.text = override.desc;
      if (l.id === 'allergen' && override.allergen) l.text = override.allergen;
      if (l.id === 'pill' && override.pill) l.text = override.pill;
    });
  }
  if (state.autoSeqStamp && typeof override._seqIndex === 'number') {
    const seqStr = String(override._seqIndex + 1).padStart(3, '0');
    let replaced = false;
    clonedLayers.forEach((l) => {
      if (l.type === 'text' && l.text && (/\{\{N\}\}/i.test(l.text) || /#\d{2,}/.test(l.text))) {
        l.text = l.text.replace(/\{\{N\}\}/gi, seqStr).replace(/#\d{2,}/, `#${seqStr}`);
        replaced = true;
      }
    });
    if (!replaced) {
      const target = clonedLayers.find((l) => l.id === 'meta') || clonedLayers.find((l) => l.type === 'text' && l.id !== 'title');
      if (target) target.text = `${target.text ? `${target.text} • ` : ''}#${seqStr}`;
    }
  }
  if (state.autoDateStamp) {
    clonedLayers.forEach((l) => {
      if (l.type === 'text') l.text = applyAutoDates(l.text);
    });
  }
  if (state.autoLotStamp) {
    const lot = (state.lotCode || getDefaultLotCode()).trim();
    if (lot) {
      const target = clonedLayers.find((l) => l.id === 'meta') || clonedLayers.find((l) => l.type === 'text' && l.id !== 'title');
      if (target) {
        target.text = `${target.text ? `${target.text}\n` : ''}Lot: ${lot}`;
      }
    }
  }
  const inner = document.createElement('div');
  inner.className = 'a4-cell-inner';
  const stripEl = document.createElement('div');
  renderStickerCanvas(stripEl, clonedLayers, false, snap);
  if (state.dieCutPreview !== false && (state.cornerStyle === 'pill' || (cellW === cellH && state.cornerStyle === 'rounded'))) {
    const die = document.createElement('div');
    die.className = 'die-cut-guide';
    die.style.borderRadius = state.cornerStyle === 'pill' ? '999px' : `${Math.min(cellW, cellH) / 2}mm`;
    stripEl.appendChild(die);
  }
  inner.appendChild(stripEl);
  cell.appendChild(inner);
  return cell;
}

function packMixedSheetItems(items, usableW, usableH, gap, allowRotate) {
  const binW = usableW + gap;
  const binH = usableH + gap;
  const eps = 1e-6;

  const cmpTuple = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      if (Math.abs(a[i] - b[i]) > eps) return a[i] - b[i];
    }
    return 0;
  };

  const runMaxRects = (orderedItems, scoreFn) => {
    let freeRects = [{ x: 0, y: 0, w: binW, h: binH }];
    const placed = [];
    let unplaced = 0;

    orderedItems.forEach((entry) => {
      const pw = entry.w + gap;
      const ph = entry.h + gap;
      const orientations = [{ rw: pw, rh: ph, rotated: false }];
      if (allowRotate && entry.w !== entry.h) {
        orientations.push({ rw: ph, rh: pw, rotated: true });
      }

      let bestFr = null;
      let bestOrient = null;
      let bestScore = null;

      for (let i = 0; i < freeRects.length; i++) {
        const fr = freeRects[i];
        for (let j = 0; j < orientations.length; j++) {
          const orient = orientations[j];
          if (orient.rw <= fr.w + eps && orient.rh <= fr.h + eps) {
            const score = scoreFn(fr, orient.rw, orient.rh, orient.rotated);
            if (!bestScore || cmpTuple(score, bestScore) < 0) {
              bestScore = score;
              bestFr = fr;
              bestOrient = orient;
            }
          }
        }
      }

      if (!bestFr || !bestOrient) {
        unplaced += 1;
        return;
      }

      const px = bestFr.x;
      const py = bestFr.y;
      const prw = bestOrient.rw;
      const prh = bestOrient.rh;
      placed.push({
        item: entry.item,
        idx: entry.idx,
        x: px,
        y: py,
        w: prw - gap,
        h: prh - gap,
        rotated: bestOrient.rotated,
      });

      const nextFree = [];
      for (let i = 0; i < freeRects.length; i++) {
        const fr = freeRects[i];
        if (px >= fr.x + fr.w - eps || px + prw <= fr.x + eps || py >= fr.y + fr.h - eps || py + prh <= fr.y + eps) {
          nextFree.push(fr);
          continue;
        }
        if (px > fr.x + eps) {
          nextFree.push({ x: fr.x, y: fr.y, w: px - fr.x, h: fr.h });
        }
        if (px + prw < fr.x + fr.w - eps) {
          nextFree.push({ x: px + prw, y: fr.y, w: fr.x + fr.w - (px + prw), h: fr.h });
        }
        if (py > fr.y + eps) {
          nextFree.push({ x: fr.x, y: fr.y, w: fr.w, h: py - fr.y });
        }
        if (py + prh < fr.y + fr.h - eps) {
          nextFree.push({ x: fr.x, y: py + prh, w: fr.w, h: fr.y + fr.h - (py + prh) });
        }
      }

      freeRects = nextFree.filter((a, i) => {
        if (a.w <= 0.1 || a.h <= 0.1) return false;
        for (let j = 0; j < nextFree.length; j++) {
          if (i === j) continue;
          const b = nextFree[j];
          if (
            a.x >= b.x - eps
            && a.y >= b.y - eps
            && a.x + a.w <= b.x + b.w + eps
            && a.y + a.h <= b.y + b.h + eps
          ) {
            return false;
          }
        }
        return true;
      });
    });

    let maxX = 0;
    let maxY = 0;
    placed.forEach((p) => {
      if (p.x + p.w > maxX) maxX = p.x + p.w;
      if (p.y + p.h > maxY) maxY = p.y + p.h;
    });
    return { placed, unplaced, maxX, maxY };
  };

  const strategies = [
    (fr, rw, rh, rot) => [Math.min(fr.w - rw, fr.h - rh), fr.y, fr.x, rot ? 1 : 0],
    (fr, rw, rh, rot) => [Math.max(fr.w - rw, fr.h - rh), fr.y, fr.x, rot ? 1 : 0],
    (fr, rw, rh, rot) => [fr.y + rh, fr.x, Math.min(fr.w - rw, fr.h - rh), rot ? 1 : 0],
  ];
  const orderings = [
    items,
    [...items].sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || (b.w * b.h) - (a.w * a.h)),
  ];

  let best = null;
  orderings.forEach((ord) => {
    strategies.forEach((strat) => {
      const res = runMaxRects(ord, strat);
      if (
        !best
        || res.placed.length > best.placed.length
        || (res.placed.length === best.placed.length && res.maxY < best.maxY - eps)
        || (res.placed.length === best.placed.length && Math.abs(res.maxY - best.maxY) <= eps && res.maxX < best.maxX - eps)
      ) {
        best = res;
      }
    });
  });

  return best;
}

function renderA4Sheet() {
  const sheet = document.getElementById('a4Sheet');
  sheet.replaceChildren();
  sheet.classList.toggle('is-letter', state.pageSize === 'letter');
  sheet.classList.toggle('no-shadows', !state.showSheetShadows);
  sheet.style.zoom = state.sheetZoom || 1;

  let pageStyle = document.getElementById('printPageStyle');
  if (!pageStyle) {
    pageStyle = document.createElement('style');
    pageStyle.id = 'printPageStyle';
    document.head.appendChild(pageStyle);
  }
  pageStyle.textContent = `@page { size: ${state.pageSize === 'letter' ? 'letter' : 'A4'} portrait; margin: 0; }`;

  const pageW = state.pageSize === 'letter' ? 215.9 : 210;
  const pageH = state.pageSize === 'letter' ? 279.4 : 297;
  const margin = state.sheetMarginMm ?? 4;
  const gap = state.sheetGapMm ?? 2;
  const padLeft = Math.max(0, margin + (state.calibXMm || 0));
  const padTop = Math.max(0, margin + (state.calibYMm || 0));
  const usableW = Math.max(20, pageW - padLeft - margin);
  const usableH = Math.max(20, pageH - padTop - margin);

  sheet.style.gap = `${gap}mm`;
  sheet.style.padding = `${margin}mm`;
  sheet.style.paddingLeft = `${padLeft}mm`;
  sheet.style.paddingTop = `${padTop}mm`;

  const presetList = INDUSTRY_PACKS[state.industryPack] || INDUSTRY_PACKS.bakery;
  let itemsToRender = [];
  let savedDesigns = [];

  if (state.sheetMode === 'batch') {
    state.batchSkus.forEach((sku) => {
      for (let q = 0; q < sku.qty; q++) {
        itemsToRender.push(sku.snapshot ? { snapshot: sku.snapshot } : { title: sku.title, desc: sku.desc });
      }
    });
    if (!itemsToRender.length) itemsToRender.push({});
  } else if (state.sheetMode === 'mix') {
    savedDesigns = getSavedDesigns()
      .map((s) => {
        try {
          return JSON.parse(s.snapshot);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  }

  const getItemSize = (item) => {
    const snap = item && item.snapshot ? item.snapshot : null;
    return {
      w: Number(snap && snap.widthMm ? snap.widthMm : state.widthMm),
      h: Number(snap && snap.heightMm ? snap.heightMm : state.heightMm),
    };
  };

  const firstSnap = (state.sheetMode === 'batch' && itemsToRender[0] && itemsToRender[0].snapshot)
    || (state.sheetMode === 'mix' && savedDesigns[0])
    || null;
  const effW = firstSnap && firstSnap.widthMm ? Number(firstSnap.widthMm) : state.widthMm;
  const effH = firstSnap && firstSnap.heightMm ? Number(firstSnap.heightMm) : state.heightMm;

  const cols = Math.max(1, Math.floor((usableW + gap) / (effW + gap)));
  const rows = Math.max(1, Math.floor((usableH + gap) / (effH + gap)));
  const mainCount = cols * rows;
  const usedW = cols * effW + (cols - 1) * gap;
  const usedH = rows * effH + (rows - 1) * gap;

  let rightRotCols = 0;
  let rightRotRows = 0;
  let bottomRotCols = 0;
  let bottomRotRows = 0;

  if (state.maxPack && effW !== effH) {
    const remW = usableW - usedW - gap;
    if (remW >= effH) {
      rightRotCols = Math.floor((remW + gap) / (effH + gap));
      rightRotRows = Math.floor((usableH + gap) / (effW + gap));
    }

    const remH = usableH - usedH - gap;
    if (remH >= effW) {
      const bottomAvailW = rightRotCols > 0 ? usedW : usableW;
      bottomRotCols = Math.floor((bottomAvailW + gap) / (effH + gap));
      bottomRotRows = Math.floor((remH + gap) / (effW + gap));
    }
  }

  const rightCount = rightRotCols * rightRotRows;
  const bottomCount = bottomRotCols * bottomRotRows;
  const extraCount = rightCount + bottomCount;
  const maxPerSheet = mainCount + extraCount;

  if (state.sheetMode === 'mix') {
    if (savedDesigns.length > 0) {
      for (let i = 0; i < maxPerSheet; i++) {
        itemsToRender.push({ snapshot: savedDesigns[i % savedDesigns.length] });
      }
    } else {
      for (let i = 0; i < maxPerSheet; i++) {
        itemsToRender.push(presetList[i % presetList.length]);
      }
    }
  } else if (state.sheetMode !== 'batch') {
    for (let i = 0; i < maxPerSheet; i++) {
      itemsToRender.push({});
    }
  }

  const distinctSizes = new Set(itemsToRender.map((it) => {
    const s = getItemSize(it);
    return `${s.w}x${s.h}`;
  }));
  const hasMixedSizes = distinctSizes.size > 1;
  const label = state.pageSize === 'letter' ? 'US Letter' : 'A4';

  if (hasMixedSizes) {
    const packed = packMixedSheetItems(
      itemsToRender.map((item, idx) => ({ item, idx, ...getItemSize(item) })),
      usableW,
      usableH,
      gap,
      state.maxPack
    );

    const packedCanvas = document.createElement('div');
    packedCanvas.className = 'a4-packed-canvas';
    packedCanvas.style.width = `${usableW}mm`;
    packedCanvas.style.height = `${usableH}mm`;

    let rotatedCount = 0;
    packed.placed.forEach((p) => {
      if (p.rotated) rotatedCount += 1;
      const cell = buildSheetCell({ ...p.item, _seqIndex: p.idx }, p.rotated);
      cell.style.left = `${p.x}mm`;
      cell.style.top = `${p.y}mm`;
      packedCanvas.appendChild(cell);
    });
    sheet.appendChild(packedCanvas);

    const rotMsg = rotatedCount > 0 ? ` (${rotatedCount} rotated)` : '';
    const overflowMsg = packed.unplaced > 0 ? ` • ${packed.unplaced} overflow` : '';
    document.getElementById('sheetCountReadout').textContent =
      `${packed.placed.length} / ${itemsToRender.length} stickers on ${label}${rotMsg}${overflowMsg} • Mixed sizes`;
    return;
  }

  const mainGrid = document.createElement('div');
  mainGrid.className = 'a4-section-grid';
  mainGrid.style.gap = `${gap}mm`;

  const mainItems = itemsToRender.slice(0, mainCount);
  mainItems.forEach((override, idx) => {
    mainGrid.appendChild(buildSheetCell({ ...override, _seqIndex: idx }, false));
  });

  const rightItems = itemsToRender.slice(mainCount, mainCount + rightCount);
  const bottomItems = itemsToRender.slice(mainCount + rightCount, mainCount + rightCount + bottomCount);

  if (rightItems.length > 0 && rightCount > 0) {
    const packRow = document.createElement('div');
    packRow.className = 'a4-pack-row';
    packRow.style.gap = `${gap}mm`;

    const leftCol = document.createElement('div');
    leftCol.className = 'a4-pack-col';
    leftCol.style.width = `${usedW}mm`;
    leftCol.style.gap = `${gap}mm`;
    mainGrid.style.justifyContent = 'flex-start';
    leftCol.appendChild(mainGrid);

    if (bottomItems.length > 0 && bottomCount > 0) {
      const bottomGrid = document.createElement('div');
      bottomGrid.className = 'a4-section-grid';
      bottomGrid.style.gap = `${gap}mm`;
      bottomGrid.style.justifyContent = 'flex-start';
      bottomItems.forEach((override) => {
        bottomGrid.appendChild(buildSheetCell(override, true));
      });
      leftCol.appendChild(bottomGrid);
    }

    const rightW = rightRotCols * effH + (rightRotCols - 1) * gap;
    const rightGrid = document.createElement('div');
    rightGrid.className = 'a4-section-grid';
    rightGrid.style.gap = `${gap}mm`;
    rightGrid.style.width = `${rightW}mm`;
    rightGrid.style.flexShrink = '0';
    rightGrid.style.justifyContent = 'flex-start';
    rightItems.forEach((override) => {
      rightGrid.appendChild(buildSheetCell(override, true));
    });

    packRow.append(leftCol, rightGrid);
    sheet.appendChild(packRow);
  } else {
    sheet.appendChild(mainGrid);
    if (bottomItems.length > 0 && bottomCount > 0) {
      const rotGrid = document.createElement('div');
      rotGrid.className = 'a4-section-grid';
      rotGrid.style.gap = `${gap}mm`;
      bottomItems.forEach((override) => {
        rotGrid.appendChild(buildSheetCell(override, true));
      });
      sheet.appendChild(rotGrid);
    }
  }

  const extraMsg = extraCount > 0 ? ` + ${extraCount} rotated` : '';
  document.getElementById('sheetCountReadout').textContent =
    `${itemsToRender.length} stickers per ${label} (${cols}×${rows}${extraMsg}) • ${effW} × ${effH} mm`;
}

function renderAll(opts = {}) {
  const canvasEl = document.getElementById('stickerCanvas');
  renderStickerCanvas(canvasEl, state.layers, true);
  document.getElementById('canvasMetaReadout').textContent = `${state.widthMm} × ${state.heightMm} mm`;
  renderLayersList();
  renderInspector();
  renderA4Sheet();
  if (!opts.skipHistory) pushHistory();
}

// =====================================================
// SAVED DESIGNS LIBRARY
// =====================================================
let savedDesignsCache = (() => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_DESIGNS_KEY) || '[]');
  } catch {
    return [];
  }
})();
let savedDesignsDirty = false;

function getSavedDesigns() {
  return Array.isArray(savedDesignsCache) ? savedDesignsCache : [];
}

function shrinkImageDataUrl(dataUrl, maxDim, quality, cb) {
  if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.startsWith('data:image/svg+xml')) {
    cb(dataUrl);
    return;
  }
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
    if (scale >= 1 && dataUrl.length < 200000) {
      cb(dataUrl);
      return;
    }
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * scale));
    c.height = Math.max(1, Math.round(img.height * scale));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    try {
      const out = c.toDataURL('image/webp', quality);
      cb(out && out.length < dataUrl.length ? out : c.toDataURL('image/png'));
    } catch (_) {
      cb(dataUrl);
    }
  };
  img.onerror = () => cb(dataUrl);
  img.src = dataUrl;
}

function setSavedDesigns(list) {
  savedDesignsCache = list;
  savedDesignsDirty = true;
  if (window.SSSStorage) {
    window.SSSStorage.set(SAVED_DESIGNS_KEY, list).then((ok) => {
      if (ok) {
        try { localStorage.removeItem(SAVED_DESIGNS_KEY); } catch { /* ignore */ }
      } else {
        try { localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(list)); }
        catch { showStudioToast('Storage error — use Export (.json) to back up'); }
      }
    });
  } else {
    try {
      localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(list));
    } catch (err) {
      showStudioToast('Browser storage full — remove large images or use Export (.json)');
      return false;
    }
  }
  renderSavedDesignsList();
  updateCopyPasteLayoutUI();
  return true;
}

function renderSavedDesignsList() {
  const container = document.getElementById('savedDesignsList');
  container.replaceChildren();
  const list = getSavedDesigns();
  if (!list.length) {
    const empty = document.createElement('div');
    empty.className = 'hint-text';
    empty.textContent = 'No saved designs yet.';
    container.appendChild(empty);
    return;
  }

  list.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'saved-design-item';
    if (state.activeSavedName && state.activeSavedName === item.name) {
      row.classList.add('active');
    }

    const titleSpan = document.createElement('span');
    titleSpan.textContent = item.name;
    titleSpan.title = 'Click to load onto canvas';
    titleSpan.addEventListener('click', () => {
      state.activeSavedName = item.name;
      document.getElementById('designNameInput').value = item.name;
      restoreSnapshot(item.snapshot);
      pushHistory();
      renderSavedDesignsList();
updateCopyPasteLayoutUI();
if (window.SSSStorage) {
  window.SSSStorage.loadAndMigrate(SAVED_DESIGNS_KEY, []).then((list) => {
    if (!savedDesignsDirty && Array.isArray(list)) {
      savedDesignsCache = list;
      renderSavedDesignsList();
      renderA4Sheet();
    }
  });
}
    });

    const updateBtn = document.createElement('button');
    updateBtn.className = 'saved-update-btn';
    updateBtn.type = 'button';
    updateBtn.textContent = '↻';
    updateBtn.title = `Update "${item.name}" with current canvas`;
    updateBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const designs = getSavedDesigns();
      if (designs[idx]) {
        designs[idx] = { ...designs[idx], snapshot: snapshotState(), savedAt: Date.now() };
        state.activeSavedName = designs[idx].name;
        setSavedDesigns(designs);
        renderA4Sheet();
      }
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.textContent = '✕';
    delBtn.title = `Delete "${item.name}"`;
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.activeSavedName === item.name) state.activeSavedName = null;
      setSavedDesigns(getSavedDesigns().filter((_, i) => i !== idx));
    });

    row.append(titleSpan, updateBtn, delBtn);
    container.appendChild(row);
  });
}

// =====================================================
// COPY / PASTE & BATCH APPLY LAYOUT
// =====================================================
const COPIED_LAYOUT_KEY = 'pastrypalace_copied_layout_v1';
const LAYOUT_GEOMETRY_PROPS = [
  'x', 'y', 'w', 'h', 'rotation', 'fontFamily', 'fontSize', 'fontWeight',
  'fontStyle', 'align', 'letterSpacing', 'lineHeight', 'textDirection',
  'opacity', 'visible', 'circle', 'borderRadius', 'padding', 'strokeWidth',
  'dashed', 'thickness',
];
const LAYOUT_COLOR_PROPS = ['color', 'bgColor', 'borderColor', 'fillColor', 'strokeColor'];

let copiedLayoutData = (() => {
  try {
    const raw = localStorage.getItem(COPIED_LAYOUT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

let toastTimer = null;
function showStudioToast(message) {
  const el = document.getElementById('studioToast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

function updateCopyPasteLayoutUI() {
  const pasteBtn = document.getElementById('pasteLayoutBtn');
  if (!pasteBtn) return;
  if (copiedLayoutData && copiedLayoutData.widthMm && copiedLayoutData.heightMm) {
    pasteBtn.disabled = false;
    pasteBtn.textContent = `Paste (${copiedLayoutData.widthMm}×${copiedLayoutData.heightMm})`;
  } else {
    pasteBtn.disabled = true;
    pasteBtn.textContent = 'Paste Layout';
  }
}

function extractLayoutFromSnapshot(snapInput) {
  const src = typeof snapInput === 'string' ? JSON.parse(snapInput) : JSON.parse(JSON.stringify(snapInput));
  return {
    layoutPreset: src.layoutPreset,
    orientation: src.orientation,
    widthMm: src.widthMm,
    heightMm: src.heightMm,
    cornerStyle: src.cornerStyle,
    frameStyle: src.frameStyle,
    bgPattern: src.bgPattern,
    showFoldLines: src.showFoldLines,
    folds: [...(src.folds || [])],
    theme: src.theme,
    customBg: src.customBg,
    customAccent: src.customAccent,
    layers: (src.layers || []).map((l) => {
      const clone = JSON.parse(JSON.stringify(l));
      delete clone.src;
      return clone;
    }),
  };
}

function roundMm(val) {
  return Math.round(val * 10) / 10;
}

function applyLayoutToDesignSnapshot(targetSnapInput, layoutData, opts = { keepColors: true }) {
  const target = typeof targetSnapInput === 'string'
    ? JSON.parse(targetSnapInput)
    : JSON.parse(JSON.stringify(targetSnapInput));

  const targetW = Number(target.widthMm) || 105;
  const targetH = Number(target.heightMm) || 32;
  const sourceW = Number(layoutData.widthMm) || 60;
  const sourceH = Number(layoutData.heightMm) || 60;
  const scaleX = sourceW / targetW;
  const scaleY = sourceH / targetH;
  const scaleMin = Math.min(scaleX, scaleY);

  target.layoutPreset = layoutData.layoutPreset;
  target.orientation = layoutData.orientation;
  target.widthMm = sourceW;
  target.heightMm = sourceH;
  target.cornerStyle = layoutData.cornerStyle;
  target.frameStyle = layoutData.frameStyle;
  target.showFoldLines = layoutData.showFoldLines;
  target.folds = [...(layoutData.folds || [])];

  if (!opts.keepColors) {
    target.theme = layoutData.theme;
    target.customBg = layoutData.customBg;
    target.customAccent = layoutData.customAccent;
    target.bgPattern = layoutData.bgPattern;
  }

  const targetLayers = Array.isArray(target.layers) ? target.layers : [];
  const targetById = new Map();
  targetLayers.forEach((l) => {
    if (l && l.id) targetById.set(l.id, l);
  });

  const matchedIds = new Set();
  const nextLayers = [];

  (layoutData.layers || []).forEach((srcLayer) => {
    const match = srcLayer.id ? targetById.get(srcLayer.id) : null;
    if (match) {
      matchedIds.add(match.id);
      const merged = JSON.parse(JSON.stringify(match));
      LAYOUT_GEOMETRY_PROPS.forEach((prop) => {
        if (srcLayer[prop] !== undefined) {
          merged[prop] = srcLayer[prop];
        }
      });
      if (!opts.keepColors) {
        LAYOUT_COLOR_PROPS.forEach((prop) => {
          if (srcLayer[prop] !== undefined) {
            merged[prop] = srcLayer[prop];
          }
        });
      }
      nextLayers.push(merged);
    } else if (srcLayer.type === 'divider' || srcLayer.type === 'shape') {
      const deco = JSON.parse(JSON.stringify(srcLayer));
      if (opts.keepColors && target.customAccent) {
        if (deco.color) deco.color = target.customAccent;
        if (deco.borderColor) deco.borderColor = target.customAccent;
      }
      nextLayers.push(deco);
    }
  });

  // Preserve any extra target layers not present in the source layout, scaled into bounds
  targetLayers.forEach((tLayer) => {
    if (tLayer.id && matchedIds.has(tLayer.id)) return;
    const scaled = JSON.parse(JSON.stringify(tLayer));
    const newW = Math.max(2, Math.min(sourceW - 2, roundMm((scaled.w || 10) * scaleX)));
    const newH = Math.max(1, Math.min(sourceH - 2, roundMm((scaled.h || 5) * scaleY)));
    const newX = Math.max(1, Math.min(sourceW - newW - 1, roundMm((scaled.x || 0) * scaleX)));
    const newY = Math.max(1, Math.min(sourceH - newH - 1, roundMm((scaled.y || 0) * scaleY)));
    scaled.w = newW;
    scaled.h = newH;
    scaled.x = newX;
    scaled.y = newY;
    if (typeof scaled.fontSize === 'number') {
      scaled.fontSize = Math.max(3.5, roundMm(scaled.fontSize * scaleMin));
    }
    nextLayers.push(scaled);
  });

  target.layers = nextLayers;
  return target;
}

function getDefaultLayoutSuffix() {
  const presetNames = {
    horizontal: 'Horizontal',
    vertical: 'Vertical',
    square: 'Square',
    round: 'Round',
    shipping: 'SKU',
    wrap: 'Wrap',
  };
  return presetNames[state.layoutPreset] || `${state.widthMm}x${state.heightMm}`;
}

function buildUniqueDesignName(baseName, list, suffix = '') {
  const trimmed = (baseName || 'Untitled Sticker').trim();
  const candidate = suffix && !trimmed.toLowerCase().includes(suffix.toLowerCase())
    ? `${trimmed} (${suffix})`
    : trimmed;
  if (!list.some((d) => d.name.toLowerCase() === candidate.toLowerCase())) {
    return candidate;
  }
  let counter = 2;
  let unique = `${candidate} ${counter}`;
  while (list.some((d) => d.name.toLowerCase() === unique.toLowerCase())) {
    counter += 1;
    unique = `${candidate} ${counter}`;
  }
  return unique;
}

function updateBatchSelectedCount() {
  const checked = document.querySelectorAll('#batchDesignChecklist input[type="checkbox"]:checked').length;
  const countEl = document.getElementById('batchSelectedCount');
  const confirmBtn = document.getElementById('confirmApplyLayoutBtn');
  if (countEl) countEl.textContent = `${checked} selected`;
  if (confirmBtn) confirmBtn.disabled = checked === 0;
}

function openBatchApplyModal() {
  const designs = getSavedDesigns();
  if (!designs.length) {
    showStudioToast('Save at least one design first to use batch apply.');
    return;
  }

  const modal = document.getElementById('applyLayoutModal');
  const desc = document.getElementById('applyLayoutModalDesc');
  const checklist = document.getElementById('batchDesignChecklist');
  const suffixInput = document.getElementById('batchSuffixInput');
  if (!modal || !checklist) return;

  desc.textContent = `Resizes selected designs to match the current canvas (${state.widthMm} × ${state.heightMm} mm) and repositions matching layers while keeping each design's own text, images, QR, and barcode.`;
  suffixInput.value = getDefaultLayoutSuffix();

  checklist.replaceChildren();
  designs.forEach((item, idx) => {
    let meta = '';
    try {
      const parsed = JSON.parse(item.snapshot);
      if (parsed.widthMm && parsed.heightMm) {
        meta = `${parsed.widthMm}×${parsed.heightMm} mm`;
      }
    } catch {
      meta = '';
    }

    const isCurrent = state.activeSavedName && state.activeSavedName === item.name;
    const label = document.createElement('label');
    label.className = 'batch-check-item';

    const left = document.createElement('div');
    left.className = 'batch-check-left';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = String(idx);
    cb.checked = !isCurrent;
    cb.addEventListener('change', updateBatchSelectedCount);

    const nameSpan = document.createElement('span');
    nameSpan.textContent = item.name;

    left.append(cb, nameSpan);

    const metaSpan = document.createElement('span');
    metaSpan.className = 'batch-check-meta';
    metaSpan.textContent = isCurrent ? `${meta} • active` : meta;

    label.append(left, metaSpan);
    checklist.appendChild(label);
  });

  updateBatchSelectedCount();
  modal.hidden = false;
}

function closeBatchApplyModal() {
  const modal = document.getElementById('applyLayoutModal');
  if (modal) modal.hidden = true;
}

// =====================================================
// DRAG, RESIZE, ROTATE & SMART SNAP
// =====================================================
let dragSession = null;

function setupCanvasPointerEvents() {
  const canvasEl = document.getElementById('stickerCanvas');

  canvasEl.addEventListener('pointerdown', (e) => {
    const foldEl = e.target.closest('.fold-guide');
    if (foldEl) {
      const foldIndex = Number(foldEl.dataset.foldIndex);
      const pxPerMmScaled = PX_PER_MM_96 * state.zoom;
      dragSession = {
        mode: 'fold',
        foldIndex,
        startX: e.clientX,
        startY: e.clientY,
        origPos: (state.folds || [])[foldIndex] ?? 10,
        pxPerMmScaled,
        moved: false,
      };
      e.preventDefault();
      return;
    }

    const rotEl = e.target.closest('.rotate-handle');
    const handleEl = e.target.closest('.resize-handle');
    const layerEl = e.target.closest('.canvas-layer');

    if (!layerEl) {
      state.selectedId = null;
      if (window.multiSelectedIds) window.multiSelectedIds.clear();
      renderAll({ skipHistory: true });
      return;
    }

    const layerId = layerEl.dataset.id;
    const layer = state.layers.find((l) => l.id === layerId);
    if (!layer) return;

    if (!window.multiSelectedIds) window.multiSelectedIds = new Set();
    if (e.shiftKey) {
      if (window.multiSelectedIds.has(layerId)) window.multiSelectedIds.delete(layerId);
      else window.multiSelectedIds.add(layerId);
      state.selectedId = layerId;
      renderAll({ skipHistory: true });
      return;
    }
    window.multiSelectedIds.clear();
    if (state.selectedId !== layerId) {
      state.selectedId = layerId;
      renderAll({ skipHistory: true });
    }

    if (layer.locked) return;

    const rect = layerEl.getBoundingClientRect();
    const pxPerMmScaled = PX_PER_MM_96 * state.zoom;
    dragSession = {
      mode: rotEl ? 'rotate' : handleEl ? 'resize' : 'move',
      handle: handleEl ? handleEl.dataset.handle : null,
      layer,
      startX: e.clientX,
      startY: e.clientY,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      origX: layer.x,
      origY: layer.y,
      origW: layer.w,
      origH: layer.h,
      origFontSize: layer.fontSize || 6,
      pxPerMmScaled,
      moved: false,
    };

    e.preventDefault();
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragSession) return;
    const { mode, handle, layer, startX, startY, centerX, centerY, origX, origY, origW, origH, origFontSize, pxPerMmScaled } = dragSession;
    const dxMm = (e.clientX - startX) / pxPerMmScaled;
    const dyMm = (e.clientY - startY) / pxPerMmScaled;
    if (Math.abs(dxMm) > 0.1 || Math.abs(dyMm) > 0.1) dragSession.moved = true;

    const snapV = document.getElementById('snapGuideV');
    const snapH = document.getElementById('snapGuideH');

    if (mode === 'fold') {
      const isVert = state.orientation === 'vertical';
      const maxAxis = isVert ? state.heightMm : state.widthMm;
      const deltaMm = isVert ? dyMm : dxMm;
      const nextPos = Math.round(Math.min(maxAxis - 1, Math.max(1, dragSession.origPos + deltaMm)) * 2) / 2;
      state.folds[dragSession.foldIndex] = nextPos;
      dragSession.moved = true;
      const numInput = document.querySelector(`.fold-num-input[data-fold-index="${dragSession.foldIndex}"]`);
      if (numInput) numInput.value = nextPos;
      renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
      return;
    }

    if (mode === 'rotate') {
      const rad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      let deg = Math.round((rad * 180) / Math.PI + 90);
      if (deg > 180) deg -= 360;
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      layer.rotation = deg;
      dragSession.moved = true;
    } else if (mode === 'move') {
      let nx = origX + dxMm;
      let ny = origY + dyMm;
      let snappedV = false;
      let snappedH = false;

      if (state.snapCenter) {
        const targetXs = [state.widthMm / 2];
        const targetYs = [state.heightMm / 2];

        state.layers.forEach((other) => {
          if (other.id === layer.id || !other.visible) return;
          targetXs.push(other.x + other.w / 2);
          targetYs.push(other.y + other.h / 2);
        });

        const cx = nx + layer.w / 2;
        const cy = ny + layer.h / 2;

        for (const tx of targetXs) {
          if (Math.abs(cx - tx) < 1.0) {
            nx = tx - layer.w / 2;
            snappedV = true;
            snapV.style.left = `${(tx / state.widthMm) * 100}%`;
            break;
          }
        }
        for (const ty of targetYs) {
          if (Math.abs(cy - ty) < 1.0) {
            ny = ty - layer.h / 2;
            snappedH = true;
            snapH.style.top = `${(ty / state.heightMm) * 100}%`;
            break;
          }
        }
      }

      snapV.classList.toggle('visible', snappedV);
      snapH.classList.toggle('visible', snappedH);

      layer.x = Math.round(nx * 2) / 2;
      layer.y = Math.round(ny * 2) / 2;
    } else if (mode === 'resize') {
      const rad = ((layer.rotation || 0) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const localDx = dxMm * cos + dyMm * sin;
      const localDy = -dxMm * sin + dyMm * cos;

      let nw = origW;
      let nh = origH;
      let shiftLocalX = 0;
      let shiftLocalY = 0;

      if (handle.includes('e')) {
        nw = Math.max(2, origW + localDx);
        shiftLocalX = (nw - origW) / 2;
      } else if (handle.includes('w')) {
        nw = Math.max(2, origW - localDx);
        shiftLocalX = -(nw - origW) / 2;
      }

      if (handle.includes('s')) {
        nh = Math.max(0.5, origH + localDy);
        shiftLocalY = (nh - origH) / 2;
      } else if (handle.includes('n')) {
        nh = Math.max(0.5, origH - localDy);
        shiftLocalY = -(nh - origH) / 2;
      }

      const origCx = origX + origW / 2;
      const origCy = origY + origH / 2;
      const newCx = origCx + shiftLocalX * cos - shiftLocalY * sin;
      const newCy = origCy + shiftLocalX * sin + shiftLocalY * cos;
      const nx = newCx - nw / 2;
      const ny = newCy - nh / 2;

      const scalableTypes = ['text', 'pill', 'veg', 'nonveg', 'fssai'];
      if (scalableTypes.includes(layer.type) && (handle === 'nw' || handle === 'ne' || handle === 'sw' || handle === 'se')) {
        const scale = nw / Math.max(1, origW);
        layer.fontSize = Math.round(Math.max(4, Math.min(36, origFontSize * scale)) * 2) / 2;
      }

      layer.x = Math.round(nx * 2) / 2;
      layer.y = Math.round(ny * 2) / 2;
      layer.w = Math.round(nw * 2) / 2;
      layer.h = Math.round(nh * 2) / 2;
    }

    renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
    renderInspector();
  });

  window.addEventListener('pointerup', () => {
    if (!dragSession) return;
    const didMove = dragSession.moved;
    dragSession = null;
    document.getElementById('snapGuideV').classList.remove('visible');
    document.getElementById('snapGuideH').classList.remove('visible');
    if (didMove) {
      pushHistory();
      renderA4Sheet();
    }
  });

  canvasEl.addEventListener('dblclick', (e) => {
    const layerEl = e.target.closest('.canvas-layer');
    if (!layerEl) return;
    const layer = state.layers.find((l) => l.id === layerEl.dataset.id);
    if (layer && !layer.locked && (layer.type === 'text' || layer.type === 'pill' || layer.type === 'veg' || layer.type === 'nonveg' || layer.type === 'fssai')) {
      const ta = document.getElementById('inspText');
      ta.focus();
      ta.select();
    }
  });
}

// =====================================================
// VECTOR SVG EXPORT
// =====================================================
function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function downloadSvg() {
  const pal = THEME_PALETTES[state.theme];
  const r = state.cornerStyle === 'sharp' ? 0 : state.cornerStyle === 'pill' ? state.heightMm / 2 : 1.6;
  const parts = [];

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${state.widthMm}mm" height="${state.heightMm}mm" viewBox="0 0 ${state.widthMm} ${state.heightMm}">`
  );
  if (window.SSSBrandKit?.SVG_FONT_STYLE) {
    parts.push(window.SSSBrandKit.SVG_FONT_STYLE);
  }
  const svgPat = getBgPatternSvg(state.bgPattern, state.customAccent);
  if (svgPat) {
    const inner = svgPat.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    parts.push(`<defs><pattern id="bgTex" width="${svgPat.size}" height="${svgPat.size}" patternUnits="userSpaceOnUse">${inner}</pattern></defs>`);
  }
  parts.push(
    `<rect x="0" y="0" width="${state.widthMm}" height="${state.heightMm}" rx="${r}" fill="${state.customBg}" stroke="${pal.border}" stroke-width="0.25"/>`
  );
  if (svgPat) {
    parts.push(`<rect x="0" y="0" width="${state.widthMm}" height="${state.heightMm}" rx="${r}" fill="url(#bgTex)"/>`);
  }

  if (state.frameStyle !== 'none') {
    parts.push(
      `<rect x="1.2" y="1.2" width="${state.widthMm - 2.4}" height="${state.heightMm - 2.4}" rx="${Math.max(0, r - 0.5)}" fill="none" stroke="${state.customAccent}" stroke-width="0.3" opacity="0.7"/>`
    );
    if (state.frameStyle === 'double') {
      parts.push(
        `<rect x="1.9" y="1.9" width="${state.widthMm - 3.8}" height="${state.heightMm - 3.8}" rx="${Math.max(0, r - 0.8)}" fill="none" stroke="${state.customAccent}" stroke-width="0.18" opacity="0.5"/>`
      );
    }
  }

  state.layers.forEach((l) => {
    if (!l.visible) return;
    const op = (l.opacity ?? 100) / 100;
    const cx = l.x + l.w / 2;
    const cy = l.y + l.h / 2;
    const tf = l.rotation ? ` transform="rotate(${l.rotation} ${cx} ${cy})"` : '';

    if (l.type === 'divider') {
      parts.push(`<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" fill="${l.color}" opacity="${op}"${tf}/>`);
    } else if (l.type === 'pill') {
      const fontMm = ((l.fontSize || 4.5) * 25.4) / 72;
      parts.push(
        `<g opacity="${op}"${tf}><rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="0.9" fill="${l.bgColor}"/><text x="${cx}" y="${cy}" fill="${l.color}" font-size="${fontMm}" font-weight="600" text-anchor="middle" dominant-baseline="central">${escapeXml(l.text)}</text></g>`
      );
    } else if (l.type === 'veg' || l.type === 'nonveg') {
      const fontPt = l.fontSize || 4.8;
      const fontMm = (fontPt * 25.4) / 72;
      const boxMm = Math.max(1.6, Math.round(fontPt * 0.52 * 10) / 10);
      const bx = l.x;
      const by = l.y + (l.h - boxMm) / 2;
      const showIcon = l.showIcon !== false;
      const textX = showIcon ? (l.x + boxMm + 0.9) : l.x;
      if (!showIcon) {
        parts.push(`<g opacity="${op}"${tf}><text x="${textX}" y="${cy}" fill="${l.color}" font-size="${fontMm}" font-weight="700" dominant-baseline="central">${escapeXml(l.text)}</text></g>`);
      } else if (l.type === 'nonveg') {
        parts.push(
          `<g opacity="${op}"${tf}><rect x="${bx}" y="${by}" width="${boxMm}" height="${boxMm}" rx="${boxMm * 0.125}" fill="none" stroke="#9b2c1a" stroke-width="${boxMm * 0.11}"/><polygon points="${bx + boxMm * 0.5},${by + boxMm * 0.25} ${bx + boxMm * 0.76},${by + boxMm * 0.73} ${bx + boxMm * 0.24},${by + boxMm * 0.73}" fill="#9b2c1a"/><text x="${textX}" y="${cy}" fill="${l.color}" font-size="${fontMm}" font-weight="700" dominant-baseline="central">${escapeXml(l.text)}</text></g>`
        );
      } else {
        parts.push(
          `<g opacity="${op}"${tf}><rect x="${bx}" y="${by}" width="${boxMm}" height="${boxMm}" rx="${boxMm * 0.125}" fill="none" stroke="#138808" stroke-width="${boxMm * 0.11}"/><circle cx="${bx + boxMm * 0.5}" cy="${cy}" r="${boxMm * 0.23}" fill="#138808"/><text x="${textX}" y="${cy}" fill="${l.color}" font-size="${fontMm}" font-weight="700" dominant-baseline="central">${escapeXml(l.text)}</text></g>`
        );
      }
    } else if (l.type === 'fssai') {
      const fontPt = l.fontSize || 4.5;
      const fontMm = (fontPt * 25.4) / 72;
      const iconH = Math.max(2.2, Math.round(fontPt * 0.85 * 10) / 10);
      const iconW = iconH * 2;
      const iconY = l.y + (l.h - iconH) / 2;
      const showIcon = l.showIcon !== false;
      const imgTag = showIcon ? `<image href="assets/fssai-logo.png?v=2" x="${l.x}" y="${iconY}" width="${iconW}" height="${iconH}" preserveAspectRatio="xMidYMid meet"/>` : '';
      const textX = showIcon ? (l.x + iconW + 1.1) : l.x;
      parts.push(
        `<g opacity="${op}"${tf}>${imgTag}<text x="${textX}" y="${cy}" fill="${l.color}" font-size="${fontMm}" font-weight="600" dominant-baseline="central">${escapeXml(l.text || 'Lic. No. 12345678901234')}</text></g>`
      );
    } else if (l.type === 'shape') {
      if (l.shape === 'box' || l.shape === 'circle') {
        const sx = l.w / 84;
        const sy = l.h / 84;
        parts.push(`<g transform="translate(${l.x} ${l.y}) scale(${sx} ${sy})" opacity="${op}">`);
        if (l.shape === 'box') {
          parts.push(`<rect x="3" y="3" width="78" height="78" rx="8" fill="${l.color}" stroke="${l.strokeColor || 'none'}" stroke-width="3"/>`);
        } else {
          parts.push(`<circle cx="42" cy="42" r="38" fill="${l.color}" stroke="${l.strokeColor || 'none'}" stroke-width="3"/>`);
        }
        parts.push(`</g>`);
      } else {
        const inner = ICON_SVGS[l.shape] || ICON_SVGS.star;
        parts.push(`<svg x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" viewBox="0 0 24 24" fill="none" stroke="${l.color || '#3c1f43'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${op}">${inner}</svg>`);
      }
    } else if (l.type === 'text') {
      const fontMm = ((l.fontSize || 6) * 25.4) / 72;
      const anchor = l.align === 'left' ? 'start' : l.align === 'right' ? 'end' : 'middle';
      const ax = l.align === 'left' ? l.x : l.align === 'right' ? l.x + l.w : cx;
      const rawText = l.uppercase ? (l.text || '').toUpperCase() : (l.text || '');
      const lines = rawText.split('\n');
      const shadowStyle = l.textShadow
        ? ` style="filter: drop-shadow(${l.textShadowX ?? 0.4}mm ${l.textShadowY ?? 0.4}mm ${l.textShadowBlur ?? 0.6}mm ${l.textShadowColor || '#000000'});"`
        : '';
      parts.push(`<g opacity="${op}"${tf}${shadowStyle}>`);
      lines.forEach((line, idx) => {
        const ly = l.y + fontMm + idx * fontMm * (l.lineHeight || 1.2);
        parts.push(
          `<text x="${ax}" y="${ly}" fill="${l.color}" font-family="${escapeXml(l.fontFamily)}" font-size="${fontMm}" font-weight="${l.fontWeight || '500'}" text-anchor="${anchor}">${escapeXml(line)}</text>`
        );
      });
      parts.push(`</g>`);
    } else if (l.type === 'image') {
      parts.push(`<image href="${escapeXml(l.src)}" x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" opacity="${op}"${tf}/>`);
    } else if (l.type === 'qr') {
      const qrUrl = buildQrDataUrl(l.text);
      if (qrUrl) {
        parts.push(`<image href="${qrUrl}" x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" opacity="${op}"${tf}/>`);
      }
    } else if (l.type === 'barcode') {
      const bcUrl = buildBarcodeDataUrl(l.text, l.showText !== false);
      if (bcUrl) {
        parts.push(`<image href="${bcUrl}" x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" opacity="${op}"${tf}/>`);
      }
    }
  });

  parts.push('</svg>');
  const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sticker-${state.widthMm}x${state.heightMm}mm.svg`;
  a.click();
  URL.revokeObjectURL(url);
}

// =====================================================
// 300 DPI PNG EXPORT
// =====================================================
async function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

async function downloadHighResPng(withBleed = false) {
  const pxPerMm = 300 / 25.4;
  const ptToPx = (pt) => (pt * 300) / 72;
  const bleedMm = withBleed ? 3 : 0;
  const trimW = Math.round(state.widthMm * pxPerMm);
  const trimH = Math.round(state.heightMm * pxPerMm);
  const bleedPx = Math.round(bleedMm * pxPerMm);
  const widthPx = trimW + bleedPx * 2;
  const heightPx = trimH + bleedPx * 2;

  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d');

  const pal = THEME_PALETTES[state.theme];
  const cornerRadiusPx = withBleed
    ? 0
    : state.cornerStyle === 'sharp'
    ? 0
    : state.cornerStyle === 'pill'
    ? trimH / 2
    : 1.6 * pxPerMm;

  ctx.save();
  if (!withBleed) {
    drawRoundedRect(ctx, 0, 0, widthPx, heightPx, cornerRadiusPx);
    ctx.clip();
  }

  ctx.fillStyle = state.customBg;
  ctx.fillRect(0, 0, widthPx, heightPx);

  const pngPat = getBgPatternSvg(state.bgPattern, state.customAccent);
  if (pngPat) {
    try {
      const patUrl = `data:image/svg+xml;utf8,${encodeURIComponent(pngPat.svg)}`;
      const patImg = await loadImage(patUrl);
      const tileCanvas = document.createElement('canvas');
      tileCanvas.width = Math.max(8, Math.round(pngPat.size * pxPerMm));
      tileCanvas.height = Math.max(8, Math.round(pngPat.size * pxPerMm));
      tileCanvas.getContext('2d').drawImage(patImg, 0, 0, tileCanvas.width, tileCanvas.height);
      const pat = ctx.createPattern(tileCanvas, 'repeat');
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, widthPx, heightPx);
      }
    } catch {
      // ignore pattern draw error
    }
  }

  ctx.save();
  ctx.translate(bleedPx, bleedPx);

  if (state.frameStyle !== 'none') {
    const inset = 1.2 * pxPerMm;
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = state.customAccent;
    ctx.lineWidth = 0.3 * pxPerMm;
    drawRoundedRect(ctx, inset, inset, trimW - inset * 2, trimH - inset * 2, Math.max(0, cornerRadiusPx - inset * 0.4));
    ctx.stroke();
    if (state.frameStyle === 'double') {
      const inset2 = 1.9 * pxPerMm;
      ctx.globalAlpha = 0.48;
      ctx.lineWidth = 0.18 * pxPerMm;
      drawRoundedRect(ctx, inset2, inset2, trimW - inset2 * 2, trimH - inset2 * 2, Math.max(0, cornerRadiusPx - inset2 * 0.4));
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const layer of state.layers) {
    if (!layer.visible) continue;
    const lx = layer.x * pxPerMm;
    const ly = layer.y * pxPerMm;
    const lw = layer.w * pxPerMm;
    const lh = layer.h * pxPerMm;

    ctx.save();
    ctx.globalAlpha = (layer.opacity ?? 100) / 100;
    if (layer.rotation) {
      const cx = lx + lw / 2;
      const cy = ly + lh / 2;
      ctx.translate(cx, cy);
      ctx.rotate((layer.rotation * Math.PI) / 180);
      ctx.translate(-cx, -cy);
    }

    if (layer.type === 'divider') {
      ctx.fillStyle = layer.color;
      ctx.fillRect(lx, ly, lw, lh);
    } else if (layer.type === 'image') {
      try {
        const img = await loadImage(layer.src);
        const lineW = 0.35 * pxPerMm;
        const r = Math.max(1, Math.min(lw, lh) / 2 - lineW / 2);
        const cx = lx + lw / 2;
        const cy = ly + lh / 2;
        ctx.save();
        if (layer.circle !== false) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.clip();
        }
        const pad = layer.circle === false ? 0 : 0.6 * pxPerMm;
        if (layer.flipX || layer.flipY) {
          ctx.translate(cx, cy);
          ctx.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1);
          ctx.translate(-cx, -cy);
        }
        ctx.drawImage(img, lx + pad, ly + pad, lw - pad * 2, lh - pad * 2);
        ctx.restore();
        if (layer.circle !== false) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.lineWidth = lineW;
          ctx.strokeStyle = state.customAccent;
          ctx.stroke();
        }
      } catch {
        // ignore
      }
    } else if (layer.type === 'qr') {
      const url = buildQrDataUrl(layer.text);
      if (url) {
        try {
          const qrImg = await loadImage(url);
          ctx.fillStyle = '#ffffff';
          drawRoundedRect(ctx, lx, ly, lw, lh, 0.7 * pxPerMm);
          ctx.fill();
          ctx.strokeStyle = state.customAccent;
          ctx.lineWidth = 0.25 * pxPerMm;
          ctx.stroke();
          const pad = 0.6 * pxPerMm;
          ctx.drawImage(qrImg, lx + pad, ly + pad, lw - pad * 2, lh - pad * 2);
        } catch {
          // ignore
        }
      }
    } else if (layer.type === 'barcode') {
      const bcUrl = buildBarcodeDataUrl(layer.text, layer.showText !== false);
      if (bcUrl) {
        try {
          const bcImg = await loadImage(bcUrl);
          ctx.fillStyle = '#ffffff';
          drawRoundedRect(ctx, lx, ly, lw, lh, 0.7 * pxPerMm);
          ctx.fill();
          const pad = 0.6 * pxPerMm;
          ctx.drawImage(bcImg, lx + pad, ly + pad, lw - pad * 2, lh - pad * 2);
        } catch {
          // ignore
        }
      }
    } else if (layer.type === 'shape') {
      if (layer.shape === 'box' || layer.shape === 'circle') {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.scale(lw / 84, lh / 84);
        ctx.fillStyle = layer.color;
        if (layer.shape === 'box') {
          drawRoundedRect(ctx, 3, 3, 78, 78, 8);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(42, 42, 38, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else {
        try {
          const iconUrl = `data:image/svg+xml;utf8,${encodeURIComponent(buildIconSvgString(layer.shape, layer.color, 2))}`;
          const iconImg = await loadImage(iconUrl);
          ctx.drawImage(iconImg, lx, ly, lw, lh);
        } catch {
          // ignore
        }
      }
    } else if (layer.type === 'pill') {
      ctx.fillStyle = layer.bgColor;
      drawRoundedRect(ctx, lx, ly, lw, lh, 0.9 * pxPerMm);
      ctx.fill();
      ctx.font = `600 ${ptToPx(layer.fontSize)}px ${layer.fontFamily}`;
      ctx.fillStyle = layer.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(layer.text, lx + lw / 2, ly + lh / 2, lw - 2 * pxPerMm);
    } else if (layer.type === 'veg' || layer.type === 'nonveg') {
      const fontPt = layer.fontSize || 4.8;
      const boxMm = Math.max(1.6, Math.round(fontPt * 0.52 * 10) / 10);
      const boxSize = boxMm * pxPerMm;
      const boxTop = ly + (lh - boxSize) / 2;
      const isNonVeg = layer.type === 'nonveg';
      const strokeCol = isNonVeg ? '#9b2c1a' : '#138808';
      const showIcon = layer.showIcon !== false;
      if (showIcon) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = boxSize * 0.11;
        ctx.strokeRect(lx, boxTop, boxSize, boxSize);
        ctx.fillStyle = strokeCol;
        if (isNonVeg) {
          ctx.beginPath();
          ctx.moveTo(lx + boxSize / 2, boxTop + boxSize * 0.25);
          ctx.lineTo(lx + boxSize * 0.76, boxTop + boxSize * 0.73);
          ctx.lineTo(lx + boxSize * 0.24, boxTop + boxSize * 0.73);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(lx + boxSize / 2, ly + lh / 2, boxSize * 0.23, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.font = `700 ${ptToPx(fontPt)}px ${layer.fontFamily || "'DM Sans', sans-serif"}`;
      ctx.fillStyle = layer.color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(layer.text || (isNonVeg ? 'NON-VEG' : '100% VEG'), showIcon ? (lx + boxSize + 0.9 * pxPerMm) : lx, ly + lh / 2);
    } else if (layer.type === 'fssai') {
      const fontPt = layer.fontSize || 4.5;
      const iconMm = Math.max(2.2, Math.round(fontPt * 0.85 * 10) / 10);
      const iconH = iconMm * pxPerMm;
      const showIcon = layer.showIcon !== false;
      let iconW = 0;
      if (showIcon) {
        iconW = iconH * 2;
        try {
          const fssaiImg = await loadImage('assets/fssai-logo.png?v=2');
          if (fssaiImg.naturalWidth && fssaiImg.naturalHeight) {
            iconW = (fssaiImg.naturalWidth / fssaiImg.naturalHeight) * iconH;
          }
          const iconTop = ly + (lh - iconH) / 2;
          ctx.drawImage(fssaiImg, lx, iconTop, iconW, iconH);
        } catch {
          // ignore
        }
      }
      ctx.font = `600 ${ptToPx(fontPt)}px ${layer.fontFamily || "'DM Sans', sans-serif"}`;
      ctx.fillStyle = layer.color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(layer.text || 'Lic. No. 12345678901234', showIcon ? (lx + iconW + 1.1 * pxPerMm) : lx, ly + lh / 2);
    } else if (layer.type === 'text') {
      const fontPx = ptToPx(layer.fontSize || 6);
      const txtVal = layer.uppercase ? (layer.text || '').toUpperCase() : (layer.text || '');
      ctx.font = `${layer.fontStyle || 'normal'} ${layer.fontWeight || '500'} ${fontPx}px ${layer.fontFamily}`;
      ctx.fillStyle = layer.color;
      if (layer.textShadow) {
        ctx.shadowColor = layer.textShadowColor || '#000000';
        ctx.shadowBlur = (layer.textShadowBlur ?? 0.6) * pxPerMm;
        ctx.shadowOffsetX = (layer.textShadowX ?? 0.4) * pxPerMm;
        ctx.shadowOffsetY = (layer.textShadowY ?? 0.4) * pxPerMm;
      }
      if (layer.textDirection === 'vertical') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const chars = Array.from(txtVal);
        const step = fontPx * (layer.lineHeight || 1.05);
        chars.forEach((ch, idx) => ctx.fillText(ch, lx + lw / 2, ly + fontPx / 2 + idx * step));
      } else {
        ctx.textBaseline = 'top';
        ctx.textAlign = layer.align || 'center';
        const anchorX = layer.align === 'left' ? lx : layer.align === 'right' ? lx + lw : lx + lw / 2;
        const lineStep = fontPx * (layer.lineHeight || 1.2);
        let curY = ly;
        txtVal.split('\n').forEach((para) => {
          let line = '';
          para.split(/\s+/).forEach((word) => {
            const test = line ? `${line} ${word}` : word;
            if (ctx.measureText(test).width > lw && line) {
              ctx.fillText(line, anchorX, curY);
              curY += lineStep;
              line = word;
            } else {
              line = test;
            }
          });
          if (line) {
            ctx.fillText(line, anchorX, curY);
            curY += lineStep;
          }
        });
      }
    }

    ctx.restore();
  }

  ctx.restore();
  ctx.restore();

  if (withBleed) {
    // Draw commercial print-shop crop marks at trim edges
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 0.25 * pxPerMm;
    const markLen = 2.2 * pxPerMm;
    [
      [bleedPx, 0, bleedPx, markLen],
      [0, bleedPx, markLen, bleedPx],
      [bleedPx + trimW, 0, bleedPx + trimW, markLen],
      [widthPx, bleedPx, widthPx - markLen, bleedPx],
      [bleedPx, heightPx, bleedPx, heightPx - markLen],
      [0, bleedPx + trimH, markLen, bleedPx + trimH],
      [bleedPx + trimW, heightPx, bleedPx + trimW, heightPx - markLen],
      [widthPx, bleedPx + trimH, widthPx - markLen, bleedPx + trimH],
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });
  } else {
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 0.25 * pxPerMm;
    drawRoundedRect(ctx, 0, 0, widthPx, heightPx, cornerRadiusPx);
    ctx.stroke();
  }

  const titleLayer = state.layers.find((l) => l.id === 'title');
  const slug = ((titleLayer && titleLayer.text) || 'sticker')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const link = document.createElement('a');
  link.download = `sticker-${slug}-${state.widthMm}x${state.heightMm}mm${withBleed ? '-3mm-bleed' : ''}-300dpi.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// =====================================================
// EVENT BINDINGS
// =====================================================
function bindEvents() {
  // Tabs
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tab]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      const target = btn.dataset.tab;
      const isEditor = target === 'editor';
      document.getElementById('editorView').classList.toggle('active', isEditor);
      document.getElementById('sheetView').classList.toggle('active', target === 'sheet');
      document.body.classList.toggle('mode-sheet', target === 'sheet');
      const checks = document.getElementById('stickerEditorChecks');
      const tools = document.getElementById('stickerEditorTools');
      if (checks) checks.hidden = !isEditor;
      if (tools) tools.hidden = !isEditor;
    });
  });
  if (window.location.hash === '#sheet') {
    const sheetBtn = document.querySelector('[data-tab="sheet"]');
    if (sheetBtn) sheetBtn.click();
  }
  document.querySelectorAll('[data-sticker-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.stickerTab;
      document.querySelectorAll('[data-sticker-tab]').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('stickerTabDesign').hidden = tab !== 'design';
      document.getElementById('stickerTabElements').hidden = tab !== 'elements';
      document.getElementById('stickerTabSaved').hidden = tab !== 'saved';
    });
  });

  // Undo / Redo
  document.getElementById('undoBtn').addEventListener('click', undo);
  document.getElementById('redoBtn').addEventListener('click', redo);

  // Templates
  document.querySelectorAll('#layoutTemplateGrid [data-layout]').forEach((btn) => {
    btn.addEventListener('click', () => applyTemplate(btn.dataset.layout));
  });
  document.getElementById('resetLayoutBtn').addEventListener('click', () => applyTemplate(state.layoutPreset || state.orientation));

  // Brand Logo Upload & Blank Template
  document.getElementById('replaceLogoBtn').addEventListener('click', () => {
    document.getElementById('brandLogoInput').click();
  });
  document.getElementById('brandLogoInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.brandLogoSrc = reader.result;
      const logoLayer = state.layers.find((l) => l.id === 'logo');
      if (logoLayer) {
        logoLayer.src = reader.result;
        logoLayer.visible = true;
      } else {
        state.layers.unshift({
          id: 'logo',
          type: 'image',
          label: 'Brand Logo',
          src: reader.result,
          circle: true,
          x: 3.5,
          y: 5.5,
          w: 21,
          h: 21,
          rotation: 0,
          opacity: 100,
          visible: true,
          locked: false,
        });
      }
      renderAll();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  document.getElementById('blankTemplateBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    state.orientation = 'horizontal';
    state.widthMm = 100;
    state.heightMm = 30;
    state.layers = [
      { id: 'logo', type: 'image', label: 'Brand Logo', src: state.brandLogoSrc, circle: true, x: 4, y: 4.5, w: 21, h: 21, rotation: 0, opacity: 100, visible: true, locked: false },
      { id: 'title', type: 'text', label: 'Product Name', text: 'Your Product Name', x: 28, y: 6.5, w: 44, h: 7, fontFamily: "'Cormorant Garamond', serif", fontSize: 14, fontWeight: '700', fontStyle: 'normal', color: pal.ink, align: 'center', letterSpacing: 0, lineHeight: 1.05, textDirection: 'horizontal', rotation: 0, opacity: 100, visible: true, locked: false },
      { id: 'desc', type: 'text', label: 'Subtitle / Details', text: 'Add flavour, batch code, or tagline here', x: 28, y: 15, w: 44, h: 7, fontFamily: "'DM Sans', sans-serif", fontSize: 5.5, fontWeight: '500', fontStyle: 'normal', color: pal.muted, align: 'center', letterSpacing: 0, lineHeight: 1.2, textDirection: 'horizontal', rotation: 0, opacity: 100, visible: true, locked: false },
      { id: 'qr', type: 'qr', label: 'Website / Social QR', text: 'https://yourbrand.com', x: 84, y: 9.5, w: 11, h: 11, rotation: 0, opacity: 100, visible: true, locked: false },
    ];
    state.selectedId = 'title';
    syncThemeControlsUI();
    renderAll();
  });

  // Canvas dimensions & theme
  document.getElementById('canvasWInput').addEventListener('input', (e) => {
    state.widthMm = Math.min(190, Math.max(20, Number(e.target.value) || 105));
    renderAll();
  });
  document.getElementById('canvasHInput').addEventListener('input', (e) => {
    state.heightMm = Math.min(190, Math.max(20, Number(e.target.value) || 32));
    renderAll();
  });
  document.querySelectorAll('#themeSwatchGrid .theme-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const oldPal = THEME_PALETTES[state.theme];
      state.theme = btn.dataset.theme;
      const newPal = THEME_PALETTES[state.theme];
      state.customBg = newPal.bg;
      state.customAccent = newPal.accent;
      state.layers.forEach((l) => {
        if (l.color === oldPal.ink) l.color = newPal.ink;
        if (l.color === oldPal.muted) l.color = newPal.muted;
        if (l.color === oldPal.accent) l.color = newPal.accent;
        if (l.color === oldPal.pillInk) l.color = newPal.pillInk;
        if (l.bgColor === oldPal.pillBg) l.bgColor = newPal.pillBg;
      });
      syncThemeControlsUI();
      renderAll();
    });
  });
  document.getElementById('customBgColor').addEventListener('input', (e) => {
    state.customBg = e.target.value;
    renderAll();
  });
  document.getElementById('customAccentColor').addEventListener('input', (e) => {
    state.customAccent = e.target.value;
    renderAll();
  });
  document.getElementById('cornerSelect').addEventListener('change', (e) => {
    state.cornerStyle = e.target.value;
    renderAll();
  });
  document.getElementById('frameStyleSelect').addEventListener('change', (e) => {
    state.frameStyle = e.target.value;
    renderAll();
  });
  document.getElementById('bgPatternSelect').addEventListener('change', (e) => {
    state.bgPattern = e.target.value;
    renderAll();
  });

  // Save & Reuse
  const saveDesignInput = document.getElementById('designNameInput');
  const saveDesignBtn = document.getElementById('saveDesignBtn');
  saveDesignBtn.addEventListener('click', () => {
    const titleLayer = state.layers.find((l) => l.id === 'title');
    const name = saveDesignInput.value.trim() || state.activeSavedName || (titleLayer ? titleLayer.text : 'Untitled Sticker');
    const list = getSavedDesigns();
    const existingIdx = list.findIndex((d) => d.name.toLowerCase() === name.toLowerCase());
    if (existingIdx >= 0) {
      list[existingIdx] = { name: list[existingIdx].name, snapshot: snapshotState(), savedAt: Date.now() };
      state.activeSavedName = list[existingIdx].name;
    } else {
      list.unshift({ name, snapshot: snapshotState(), savedAt: Date.now() });
      state.activeSavedName = name;
    }
    if (setSavedDesigns(list.slice(0, 50))) {
      saveDesignInput.value = '';
      renderA4Sheet();
      showStudioToast(`Saved "${state.activeSavedName}"`);
    }
  });

  saveDesignInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveDesignBtn.click();
    }
  });

  document.getElementById('saveAsNewBtn').addEventListener('click', () => {
    const input = document.getElementById('designNameInput');
    const titleLayer = state.layers.find((l) => l.id === 'title');
    const baseName = input.value.trim() || state.activeSavedName || (titleLayer ? titleLayer.text : 'Untitled Sticker');
    const list = getSavedDesigns();
    const exists = list.some((d) => d.name.toLowerCase() === baseName.toLowerCase());
    const newName = exists
      ? buildUniqueDesignName(baseName, list, getDefaultLayoutSuffix())
      : baseName;

    list.unshift({ name: newName, snapshot: snapshotState(), savedAt: Date.now() });
    state.activeSavedName = newName;
    if (setSavedDesigns(list.slice(0, 50))) {
      input.value = newName;
      renderA4Sheet();
      showStudioToast(`Saved new design "${newName}"`);
    }
  });

  document.getElementById('copyLayoutBtn').addEventListener('click', () => {
    copiedLayoutData = extractLayoutFromSnapshot(snapshotState());
    try {
      localStorage.setItem(COPIED_LAYOUT_KEY, JSON.stringify(copiedLayoutData));
    } catch {
      // ignore storage quota
    }
    updateCopyPasteLayoutUI();
    showStudioToast(`Copied ${copiedLayoutData.widthMm}×${copiedLayoutData.heightMm} mm layout`);
  });

  document.getElementById('pasteLayoutBtn').addEventListener('click', () => {
    if (!copiedLayoutData) return;
    const prevName = state.activeSavedName;
    const updated = applyLayoutToDesignSnapshot(snapshotState(), copiedLayoutData, { keepColors: true });
    restoreSnapshot(JSON.stringify(updated));
    if (prevName) {
      state.activeSavedName = null;
      const suggested = buildUniqueDesignName(prevName, getSavedDesigns(), getDefaultLayoutSuffix());
      document.getElementById('designNameInput').value = suggested;
      renderSavedDesignsList();
    }
    pushHistory();
    showStudioToast(`Applied ${copiedLayoutData.widthMm}×${copiedLayoutData.heightMm} mm layout`);
  });

  document.getElementById('batchApplyLayoutBtn').addEventListener('click', openBatchApplyModal);
  document.getElementById('closeApplyLayoutModalBtn').addEventListener('click', closeBatchApplyModal);
  document.getElementById('cancelApplyLayoutBtn').addEventListener('click', closeBatchApplyModal);
  document.getElementById('applyLayoutModal').addEventListener('click', (e) => {
    if (e.target.id === 'applyLayoutModal') closeBatchApplyModal();
  });
  document.getElementById('batchSelectAllBtn').addEventListener('click', () => {
    document.querySelectorAll('#batchDesignChecklist input[type="checkbox"]').forEach((cb) => {
      cb.checked = true;
    });
    updateBatchSelectedCount();
  });
  document.getElementById('batchSelectNoneBtn').addEventListener('click', () => {
    document.querySelectorAll('#batchDesignChecklist input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
    });
    updateBatchSelectedCount();
  });
  document.getElementById('batchSaveAsCopy').addEventListener('change', (e) => {
    document.getElementById('batchSuffixInput').disabled = !e.target.checked;
  });
  document.getElementById('confirmApplyLayoutBtn').addEventListener('click', () => {
    const selectedIndices = Array.from(
      document.querySelectorAll('#batchDesignChecklist input[type="checkbox"]:checked')
    ).map((cb) => Number(cb.value));

    if (!selectedIndices.length) return;

    const keepColors = document.getElementById('batchKeepColors').checked;
    const saveAsCopy = document.getElementById('batchSaveAsCopy').checked;
    const suffix = document.getElementById('batchSuffixInput').value.trim() || getDefaultLayoutSuffix();
    const layoutData = extractLayoutFromSnapshot(snapshotState());

    const designs = getSavedDesigns();
    const nextDesigns = [...designs];
    let appliedCount = 0;

    selectedIndices.forEach((idx) => {
      const item = designs[idx];
      if (!item) return;
      const updatedSnapObj = applyLayoutToDesignSnapshot(item.snapshot, layoutData, { keepColors });
      const updatedSnapStr = JSON.stringify(updatedSnapObj);
      appliedCount += 1;

      if (saveAsCopy) {
        const uniqueName = buildUniqueDesignName(item.name, nextDesigns, suffix);
        nextDesigns.unshift({ name: uniqueName, snapshot: updatedSnapStr, savedAt: Date.now() });
      } else {
        nextDesigns[idx] = { ...item, snapshot: updatedSnapStr, savedAt: Date.now() };
      }
    });

    setSavedDesigns(nextDesigns.slice(0, 50));
    renderA4Sheet();
    closeBatchApplyModal();
    showStudioToast(
      saveAsCopy
        ? `Created ${appliedCount} ${suffix} design${appliedCount === 1 ? '' : 's'}`
        : `Updated ${appliedCount} design${appliedCount === 1 ? '' : 's'}`
    );
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('applyLayoutModal');
      if (modal && !modal.hidden) closeBatchApplyModal();
    }
  });
  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const blob = new Blob([snapshotState()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sticker-design-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById('exportAllJsonBtn').addEventListener('click', () => {
    const payload = {
      type: 'sticker-studio-library',
      version: 1,
      exportedAt: Date.now(),
      current: JSON.parse(snapshotState()),
      designs: getSavedDesigns(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sticker-studio-library-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById('importJsonBtn').addEventListener('click', () => {
    document.getElementById('importJsonInput').click();
  });
  document.getElementById('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && parsed.type === 'sticker-studio-library' && Array.isArray(parsed.designs)) {
          const existing = getSavedDesigns();
          const merged = [...existing];
          parsed.designs.forEach((item) => {
            if (!item || !item.name || !item.snapshot) return;
            const idx = merged.findIndex((d) => d.name === item.name);
            if (idx >= 0) merged[idx] = item;
            else merged.push(item);
          });
          setSavedDesigns(merged.slice(0, 50));
          if (parsed.current) {
            restoreSnapshot(JSON.stringify(parsed.current));
            pushHistory();
          }
        } else if (Array.isArray(parsed)) {
          const existing = getSavedDesigns();
          const merged = [...existing];
          parsed.forEach((item) => {
            if (!item || !item.name || !item.snapshot) return;
            const idx = merged.findIndex((d) => d.name === item.name);
            if (idx >= 0) merged[idx] = item;
            else merged.push(item);
          });
          setSavedDesigns(merged.slice(0, 50));
        } else {
          restoreSnapshot(reader.result);
          pushHistory();
        }
      } catch {
        // invalid json
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Toolbar toggles & zoom
  document.getElementById('showSafeZoneToggle').addEventListener('change', (e) => {
    state.showSafeZone = e.target.checked;
    renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
  });
  document.getElementById('showGridToggle').addEventListener('change', (e) => {
    state.showGrid = e.target.checked;
    renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
  });
  document.getElementById('showFoldToggle').addEventListener('change', (e) => {
    state.showFoldLines = e.target.checked;
    document.getElementById('foldPosControls').hidden = !state.showFoldLines;
    renderFoldControls();
    renderAll();
  });
  document.getElementById('addFoldBtn').addEventListener('click', () => {
    const maxAxis = state.orientation === 'vertical' ? state.heightMm : state.widthMm;
    const mid = Math.round((maxAxis / 2) * 2) / 2;
    const existing = state.folds || [];
    let candidate = mid;
    if (existing.includes(candidate)) {
      candidate = Math.min(maxAxis - 2, Math.max(2, Math.round((existing[existing.length - 1] + 10) * 2) / 2));
      if (candidate >= maxAxis - 1 || existing.includes(candidate)) {
        candidate = Math.max(2, Math.round((maxAxis * 0.25) * 2) / 2);
      }
    }
    state.folds = [...existing, candidate];
    if (!state.showFoldLines) {
      state.showFoldLines = true;
      document.getElementById('showFoldToggle').checked = true;
      document.getElementById('foldPosControls').hidden = false;
    }
    renderFoldControls();
    renderAll();
  });
  document.getElementById('snapCenterToggle').addEventListener('change', (e) => {
    state.snapCenter = e.target.checked;
  });
  const applyZoom = (nextZoom) => {
    state.zoom = Math.round(Math.min(5, Math.max(0.35, nextZoom)) * 100) / 100;
    document.getElementById('zoomReadout').textContent = `${Math.round(state.zoom * 100)}%`;
    renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
  };

  const setPanMode = (active) => {
    state.panMode = active;
    document.getElementById('panModeBtn').classList.toggle('active', active);
    document.getElementById('canvasWorkspace').classList.toggle('is-panning', active);
  };

  document.getElementById('panModeBtn').addEventListener('click', () => setPanMode(!state.panMode));
  document.getElementById('zoomOutBtn').addEventListener('click', () => applyZoom(state.zoom - 0.25));
  document.getElementById('zoomInBtn').addEventListener('click', () => applyZoom(state.zoom + 0.25));

  const computeFitZoom = () => {
    const wsEl = document.getElementById('canvasWorkspace');
    if (!wsEl || !wsEl.clientWidth) return 2.2;
    const availW = Math.max(180, wsEl.clientWidth - 32);
    const availH = Math.max(140, wsEl.clientHeight - 32);
    const pxPerMm = 3.7795275591;
    const rawW = state.widthMm * pxPerMm;
    const rawH = state.heightMm * pxPerMm;
    const fit = Math.min(availW / rawW, availH / rawH, 2.2);
    return Math.round(Math.min(5, Math.max(0.35, fit)) * 100) / 100;
  };

  window.fitMobileCanvas = () => {
    state.panX = 0;
    state.panY = 0;
    state.zoom = computeFitZoom();
    document.getElementById('zoomReadout').textContent = `${Math.round(state.zoom * 100)}%`;
  };

  document.getElementById('zoomFitBtn').addEventListener('click', () => {
    state.panX = 0;
    state.panY = 0;
    applyZoom(computeFitZoom());
  });

  // Mobile panel switcher
  const editorLayoutEl = document.querySelector('.editor-layout');
  document.querySelectorAll('.mobile-panel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.mobilePanel;
      if (editorLayoutEl) editorLayoutEl.setAttribute('data-mobile-panel', target);
      document.querySelectorAll('.mobile-panel-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  if (window.innerWidth <= 1080) {
    requestAnimationFrame(() => applyZoom(computeFitZoom()));
  }

  // Pan & Wheel Zoom on Canvas Workspace
  const ws = document.getElementById('canvasWorkspace');
  let panSession = null;

  ws.addEventListener('pointerdown', (e) => {
    const isBg = e.target === ws;
    if (state.panMode || e.button === 1 || isBg) {
      panSession = {
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.panX,
        origPanY: state.panY,
      };
      e.preventDefault();
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!panSession) return;
    state.panX = panSession.origPanX + (e.clientX - panSession.startX);
    state.panY = panSession.origPanY + (e.clientY - panSession.startY);
    document.getElementById('stickerCanvas').style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  });

  window.addEventListener('pointerup', () => {
    panSession = null;
  });

  ws.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const delta = e.deltaY > 0 ? -0.15 : 0.15;
        applyZoom(state.zoom + delta);
      } else {
        state.panX -= e.deltaX;
        state.panY -= e.deltaY;
        document.getElementById('stickerCanvas').style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
      }
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      if (!state.panMode) setPanMode(true);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      setPanMode(false);
    }
  });

  // Add elements & icons
  document.getElementById('addTextBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    const id = nextId('text');
    state.layers.push({ id, type: 'text', label: 'Custom Text', text: 'Freshly Crafted', x: Math.max(2, state.widthMm / 2 - 15), y: Math.max(2, state.heightMm / 2 - 3), w: 30, h: 6, fontFamily: "'DM Sans', sans-serif", fontSize: 6.5, fontWeight: '600', fontStyle: 'normal', color: pal.ink, align: 'center', letterSpacing: 0, lineHeight: 1.2, textDirection: 'horizontal', rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addPillBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    const id = nextId('pill');
    state.layers.push({ id, type: 'pill', label: 'Custom Badge', text: 'Small Batch Quality', x: Math.max(2, state.widthMm / 2 - 12), y: Math.max(2, state.heightMm / 2 - 2), w: 24, h: 4.5, fontFamily: "'DM Sans', sans-serif", fontSize: 4.5, bgColor: pal.pillBg, color: pal.pillInk, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addVegBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    const id = nextId('veg');
    state.layers.push({ id, type: 'veg', label: '100% Veg Badge', text: '100% VEG', x: Math.max(2, state.widthMm / 2 - 6.5), y: Math.max(2, state.heightMm / 2 - 1.75), w: 13, h: 3.5, fontFamily: "'DM Sans', sans-serif", fontSize: 4.8, color: pal.ink, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addNonVegBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    const id = nextId('nonveg');
    state.layers.push({ id, type: 'nonveg', label: 'Non-Veg Badge', text: 'NON-VEG', x: Math.max(2, state.widthMm / 2 - 6.5), y: Math.max(2, state.heightMm / 2 - 1.75), w: 13, h: 3.5, fontFamily: "'DM Sans', sans-serif", fontSize: 4.8, color: pal.ink, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addFssaiBtn').addEventListener('click', () => {
    const pal = THEME_PALETTES[state.theme];
    const id = nextId('fssai');
    state.layers.push({ id, type: 'fssai', label: 'FSSAI Lic.', text: 'Lic. No. 12345678901234', x: Math.max(2, state.widthMm / 2 - 14), y: Math.max(2, state.heightMm / 2 - 2), w: 28, h: 4, fontFamily: "'DM Sans', sans-serif", fontSize: 4.5, color: pal.ink, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addQrBtn').addEventListener('click', () => {
    const id = nextId('qr');
    state.layers.push({ id, type: 'qr', label: 'QR Code', text: 'https://yourbrand.com', x: Math.max(2, state.widthMm / 2 - 5.5), y: Math.max(2, state.heightMm / 2 - 5.5), w: 11, h: 11, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addBarcodeBtn').addEventListener('click', () => {
    const id = nextId('barcode');
    state.layers.push({ id, type: 'barcode', label: 'Retail Barcode', text: 'PP-TIR-180', showText: true, x: Math.max(2, state.widthMm / 2 - 12), y: Math.max(2, state.heightMm / 2 - 4), w: 24, h: 8, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.getElementById('addDividerBtn').addEventListener('click', () => {
    const id = nextId('line');
    state.layers.push({ id, type: 'divider', label: 'Accent Line', x: Math.max(2, state.widthMm / 2 - 12), y: state.heightMm / 2, w: 24, h: 0.4, color: state.customAccent, rotation: 0, opacity: 100, visible: true, locked: false });
    state.selectedId = id;
    renderAll();
  });
  document.querySelectorAll('#iconPalette .icon-chip').forEach((btn) => {
    const shape = btn.dataset.shape;
    if (ICON_SVGS[shape]) {
      btn.innerHTML = buildIconSvgString(shape, 'currentColor', 2);
    }
    btn.addEventListener('click', () => {
      const id = nextId('shape');
      state.layers.push({ id, type: 'shape', shape, label: `${shape[0].toUpperCase()}${shape.slice(1)} Icon`, x: Math.max(2, state.widthMm / 2 - 4), y: Math.max(2, state.heightMm / 2 - 4), w: 8, h: 8, color: state.customAccent, strokeColor: state.customAccent, rotation: 0, opacity: 100, visible: true, locked: false });
      state.selectedId = id;
      renderAll();
    });
  });
  document.getElementById('uploadImageBtn').addEventListener('click', () => {
    document.getElementById('imageFileInput').click();
  });
  document.getElementById('imageFileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      shrinkImageDataUrl(reader.result, 512, 0.88, (compactUrl) => {
        const id = nextId('img');
        state.layers.push({ id, type: 'image', label: file.name.slice(0, 18), src: compactUrl, circle: false, x: 4, y: 4, w: 14, h: 14, rotation: 0, opacity: 100, visible: true, locked: false });
        state.selectedId = id;
        renderAll();
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  // Inspector bindings
  const getSel = () => state.layers.find((l) => l.id === state.selectedId);

  document.getElementById('lockLayerBtn').addEventListener('click', () => {
    const l = getSel();
    if (!l) return;
    l.locked = !l.locked;
    renderAll();
  });

  document.getElementById('autoFitTextBtn').addEventListener('click', () => {
    const l = getSel();
    if (!l || l.type !== 'text') return;
    const targetEl = document.querySelector(`.canvas-layer[data-id="${l.id}"] .layer-text`);
    if (!targetEl) return;
    let size = l.fontSize || 8;
    const maxH = l.h * PX_PER_MM_96;
    while (targetEl.scrollHeight > maxH && size > 4) {
      size -= 0.5;
      targetEl.style.fontSize = `${size}pt`;
    }
    l.fontSize = size;
    renderAll();
  });

  document.getElementById('inspText').addEventListener('input', (e) => {
    const l = getSel();
    if (!l) return;
    l.text = e.target.value;
    renderStickerCanvas(document.getElementById('stickerCanvas'), state.layers, true);
    renderA4Sheet();
    pushHistory();
  });
  document.getElementById('inspFontFamily').addEventListener('change', (e) => { const l = getSel(); if (l) { l.fontFamily = e.target.value; renderAll(); } });
  document.getElementById('inspFontSize').addEventListener('input', (e) => { const l = getSel(); if (l) { l.fontSize = Number(e.target.value) || 6; renderAll(); } });
  document.getElementById('inspFontWeight').addEventListener('change', (e) => { const l = getSel(); if (l) { l.fontWeight = e.target.value; renderAll(); } });
  document.getElementById('inspAlign').addEventListener('change', (e) => { const l = getSel(); if (l) { l.align = e.target.value; renderAll(); } });
  document.getElementById('inspColor').addEventListener('input', (e) => { const l = getSel(); if (l) { l.color = e.target.value; renderAll(); } });
  document.getElementById('inspLetterSpacing').addEventListener('input', (e) => { const l = getSel(); if (l) { l.letterSpacing = Number(e.target.value) || 0; renderAll(); } });
  document.getElementById('inspLineHeight').addEventListener('input', (e) => { const l = getSel(); if (l) { l.lineHeight = Number(e.target.value) || 1.2; renderAll(); } });
  document.getElementById('inspTextDir').addEventListener('change', (e) => { const l = getSel(); if (l) { l.textDirection = e.target.value; renderAll(); } });
  document.getElementById('inspTextCurve').addEventListener('input', (e) => {
    const l = getSel();
    if (!l) return;
    l.curve = Number(e.target.value) || 0;
    document.getElementById('inspCurveVal').textContent = l.curve;
    renderAll();
  });
  document.getElementById('inspUppercase').addEventListener('change', (e) => {
    const l = getSel();
    if (!l) return;
    l.uppercase = e.target.checked;
    renderAll();
  });
  document.getElementById('inspShowIcon').addEventListener('change', (e) => {
    const l = getSel();
    if (!l) return;
    l.showIcon = e.target.checked;
    pushHistory();
    renderAll();
  });
  document.getElementById('inspTextShadow').addEventListener('change', (e) => {
    const l = getSel();
    if (!l) return;
    l.textShadow = e.target.checked;
    if (l.textShadow) {
      if (!l.textShadowColor) l.textShadowColor = '#000000';
      if (l.textShadowBlur == null) l.textShadowBlur = 0.6;
      if (l.textShadowX == null) l.textShadowX = 0.4;
      if (l.textShadowY == null) l.textShadowY = 0.4;
    }
    document.getElementById('inspTextShadowControls').hidden = !l.textShadow;
    renderAll();
  });
  document.getElementById('inspTextShadowColor').addEventListener('input', (e) => { const l = getSel(); if (l) { l.textShadowColor = e.target.value; renderAll(); } });
  document.getElementById('inspTextShadowBlur').addEventListener('input', (e) => { const l = getSel(); if (l) { l.textShadowBlur = Math.max(0, Number(e.target.value) || 0); renderAll(); } });
  document.getElementById('inspTextShadowX').addEventListener('input', (e) => { const l = getSel(); if (l) { l.textShadowX = Number(e.target.value) || 0; renderAll(); } });
  document.getElementById('inspTextShadowY').addEventListener('input', (e) => { const l = getSel(); if (l) { l.textShadowY = Number(e.target.value) || 0; renderAll(); } });
  document.getElementById('inspBarcodeVal').addEventListener('input', (e) => { const l = getSel(); if (l) { l.text = e.target.value; renderAll(); } });
  document.getElementById('inspBarcodeText').addEventListener('change', (e) => { const l = getSel(); if (l) { l.showText = e.target.checked; renderAll(); } });
  document.getElementById('inspBgColor').addEventListener('input', (e) => { const l = getSel(); if (l) { l.bgColor = e.target.value; renderAll(); } });
  document.getElementById('inspTextColorPill').addEventListener('input', (e) => { const l = getSel(); if (l) { l.color = e.target.value; renderAll(); } });
  document.getElementById('inspShapeColor').addEventListener('input', (e) => { const l = getSel(); if (l) { l.color = e.target.value; renderAll(); } });
  document.getElementById('inspDividerColor').addEventListener('input', (e) => { const l = getSel(); if (l) { l.color = e.target.value; renderAll(); } });
  document.getElementById('inspShapeStroke').addEventListener('input', (e) => { const l = getSel(); if (l) { l.strokeColor = e.target.value; renderAll(); } });
  document.getElementById('inspQrUrl').addEventListener('input', (e) => { const l = getSel(); if (l) { l.text = e.target.value; renderAll(); } });
  document.getElementById('inspImgCircle').addEventListener('change', (e) => { const l = getSel(); if (l) { l.circle = e.target.checked; renderAll(); } });
  document.getElementById('flipHBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.flipX = !l.flipX; renderAll(); } });
  document.getElementById('flipVBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.flipY = !l.flipY; renderAll(); } });
  document.getElementById('rotLeftBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.rotation = ((l.rotation || 0) - 90 + 540) % 360 - 180; renderAll(); } });
  document.getElementById('rotResetBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.rotation = 0; renderAll(); } });
  document.getElementById('rotRightBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.rotation = ((l.rotation || 0) + 90 + 540) % 360 - 180; renderAll(); } });

  ['inspX', 'inspY', 'inspW', 'inspH', 'inspRotation', 'inspOpacity'].forEach((id) => {
    document.getElementById(id).addEventListener('input', (e) => {
      const l = getSel();
      if (!l) return;
      l[id.replace('insp', '').toLowerCase()] = Number(e.target.value) || 0;
      renderAll();
    });
  });

  document.getElementById('alignLeftBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.x = 2; renderAll(); } });
  document.getElementById('centerHBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.x = Math.round(((state.widthMm - l.w) / 2) * 2) / 2; renderAll(); } });
  document.getElementById('alignRightBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.x = Math.max(0, Math.round((state.widthMm - l.w - 2) * 2) / 2); renderAll(); } });
  document.getElementById('alignTopBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.y = 2; renderAll(); } });
  document.getElementById('centerVBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.y = Math.round(((state.heightMm - l.h) / 2) * 2) / 2; renderAll(); } });
  document.getElementById('alignBottomBtn').addEventListener('click', () => { const l = getSel(); if (l) { l.y = Math.max(0, Math.round((state.heightMm - l.h - 2) * 2) / 2); renderAll(); } });
  document.getElementById('bringForwardBtn').addEventListener('click', () => {
    const idx = state.layers.findIndex((l) => l.id === state.selectedId);
    if (idx >= 0 && idx < state.layers.length - 1) {
      [state.layers[idx], state.layers[idx + 1]] = [state.layers[idx + 1], state.layers[idx]];
      renderAll();
    }
  });
  document.getElementById('sendBackwardBtn').addEventListener('click', () => {
    const idx = state.layers.findIndex((l) => l.id === state.selectedId);
    if (idx > 0) {
      [state.layers[idx], state.layers[idx - 1]] = [state.layers[idx - 1], state.layers[idx]];
      renderAll();
    }
  });
  document.getElementById('duplicateLayerBtn').addEventListener('click', () => {
    const l = getSel();
    if (!l) return;
    const copy = { ...l, id: nextId(l.type), label: `${l.label} Copy`, x: l.x + 2, y: l.y + 2, locked: false };
    state.layers.push(copy);
    state.selectedId = copy.id;
    renderAll();
  });
  document.getElementById('deleteLayerBtn').addEventListener('click', () => {
    const l = getSel();
    if (!l || l.locked) return;
    state.layers = state.layers.filter((item) => item.id !== state.selectedId);
    state.selectedId = state.layers[0]?.id || null;
    renderAll();
  });

  // Keyboard shortcuts
  let clipboardLayer = null;
  window.addEventListener('keydown', (e) => {
    const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if ((e.metaKey || e.ctrlKey) && !inInput) {
      const key = e.key.toLowerCase();
      if (key === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if (key === 'c') {
        const l = getSel();
        if (l) {
          clipboardLayer = JSON.parse(JSON.stringify(l));
        }
        return;
      }
      if (key === 'v' && clipboardLayer) {
        e.preventDefault();
        const pasted = { ...JSON.parse(JSON.stringify(clipboardLayer)), id: nextId(clipboardLayer.type), label: `${clipboardLayer.label} Copy`, x: clipboardLayer.x + 2, y: clipboardLayer.y + 2, locked: false };
        state.layers.push(pasted);
        state.selectedId = pasted.id;
        renderAll();
        return;
      }
      if (key === 'd') {
        const l = getSel();
        if (l) {
          e.preventDefault();
          const copy = { ...JSON.parse(JSON.stringify(l)), id: nextId(l.type), label: `${l.label} Copy`, x: l.x + 2, y: l.y + 2, locked: false };
          state.layers.push(copy);
          state.selectedId = copy.id;
          renderAll();
        }
        return;
      }
    }
    if (inInput) return;
    const multiIds = window.multiSelectedIds && window.multiSelectedIds.size > 1 ? Array.from(window.multiSelectedIds) : null;
    if (multiIds) {
      const step = e.shiftKey ? 2 : 0.5;
      const targets = state.layers.filter(item => multiIds.includes(item.id) && !item.locked);
      if (e.key === 'ArrowLeft') { targets.forEach(t => t.x -= step); e.preventDefault(); renderAll(); return; }
      if (e.key === 'ArrowRight') { targets.forEach(t => t.x += step); e.preventDefault(); renderAll(); return; }
      if (e.key === 'ArrowUp') { targets.forEach(t => t.y -= step); e.preventDefault(); renderAll(); return; }
      if (e.key === 'ArrowDown') { targets.forEach(t => t.y += step); e.preventDefault(); renderAll(); return; }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        state.layers = state.layers.filter(item => !multiIds.includes(item.id));
        window.multiSelectedIds.clear();
        state.selectedId = state.layers[0]?.id || null;
        renderAll();
        return;
      }
    }
    const l = getSel();
    if (!l || l.locked) return;
    const step = e.shiftKey ? 2 : 0.5;
    if (e.key === 'ArrowLeft') { l.x -= step; e.preventDefault(); renderAll(); }
    if (e.key === 'ArrowRight') { l.x += step; e.preventDefault(); renderAll(); }
    if (e.key === 'ArrowUp') { l.y -= step; e.preventDefault(); renderAll(); }
    if (e.key === 'ArrowDown') { l.y += step; e.preventDefault(); renderAll(); }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      state.layers = state.layers.filter((item) => item.id !== state.selectedId);
      state.selectedId = state.layers[0]?.id || null;
      renderAll();
    }
  });

  // Print Sheet controls
  document.getElementById('sheetPresetSelect').addEventListener('change', (e) => {
    const preset = SHEET_PRESETS[e.target.value];
    if (!preset) return;
    state.widthMm = preset.w;
    state.heightMm = preset.h;
    state.sheetGapMm = preset.gap;
    state.pageSize = preset.page;
    document.getElementById('canvasWInput').value = preset.w;
    document.getElementById('canvasHInput').value = preset.h;
    document.getElementById('sheetGapInput').value = preset.gap;
    document.getElementById('pageSizeSelect').value = preset.page;
    renderAll();
  });
  document.getElementById('autoDateToggle').addEventListener('change', (e) => {
    state.autoDateStamp = e.target.checked;
    document.getElementById('shelfLifeWrap').hidden = !state.autoDateStamp;
    renderA4Sheet();
  });
  document.getElementById('shelfLifeDaysInput').addEventListener('input', (e) => {
    state.shelfLifeDays = Math.max(1, Number(e.target.value) || 3);
    renderA4Sheet();
  });
  document.getElementById('autoLotToggle').addEventListener('change', (e) => {
    state.autoLotStamp = e.target.checked;
    const lotInput = document.getElementById('lotCodeInput');
    lotInput.hidden = !state.autoLotStamp;
    if (state.autoLotStamp && !state.lotCode) {
      state.lotCode = getDefaultLotCode();
      lotInput.value = state.lotCode;
    }
    renderA4Sheet();
  });
  document.getElementById('lotCodeInput').addEventListener('input', (e) => {
    state.lotCode = e.target.value;
    renderA4Sheet();
  });
  document.getElementById('autoSeqCheck')?.addEventListener('change', (e) => {
    state.autoSeqStamp = e.target.checked;
    renderA4Sheet();
  });
  document.getElementById('dieCutPreviewCheck')?.addEventListener('change', (e) => {
    state.dieCutPreview = e.target.checked;
    renderA4Sheet();
  });
  document.getElementById('saveStickerBrandKitBtn')?.addEventListener('click', () => {
    const titleLayer = state.layers.find(l => l.id === 'title');
    const descLayer = state.layers.find(l => l.id === 'desc');
    const qrLayer = state.layers.find(l => l.type === 'qr');
    window.SSSBrandKit?.save({
      name: titleLayer?.text || 'Brand',
      tagline: descLayer?.text || '',
      logoDataUrl: state.brandLogoSrc || '',
      primaryColor: state.customAccent || '#844b8c',
      bgColor: state.customBg || '#fdfbf7',
      qrUrl: qrLayer?.text || '',
    });
    showToast('Saved to Shared Brand Kit');
  });
  document.getElementById('loadStickerBrandKitBtn')?.addEventListener('click', () => {
    const kit = window.SSSBrandKit?.load();
    if (!kit) { showToast('No Brand Kit saved yet'); return; }
    if (kit.logoDataUrl) {
      state.brandLogoSrc = kit.logoDataUrl;
      const logoLayer = state.layers.find(l => l.id === 'logo');
      if (logoLayer) { logoLayer.src = kit.logoDataUrl; logoLayer.visible = true; }
    }
    const titleLayer = state.layers.find(l => l.id === 'title');
    if (titleLayer && kit.name) titleLayer.text = kit.name;
    if (kit.primaryColor) state.customAccent = kit.primaryColor;
    if (kit.bgColor) state.customBg = kit.bgColor;
    const qrLayer = state.layers.find(l => l.type === 'qr');
    if (qrLayer && kit.qrUrl) qrLayer.text = kit.qrUrl;
    renderAll();
    showToast('Brand Kit loaded');
  });
  document.getElementById('importCsvBtn').addEventListener('click', () => {
    document.getElementById('importCsvInput').click();
  });
  document.getElementById('importCsvInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const parsed = [];
      lines.forEach((line, idx) => {
        const cols = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
        const clean = cols.map((c) => c.replace(/^"|"$/g, '').trim());
        if (idx === 0 && /^(title|name|sku)$/i.test(clean[0] || '')) return;
        if (!clean[0]) return;
        parsed.push({
          title: clean[0],
          desc: clean[1] || '',
          qty: Math.max(1, parseInt(clean[2], 10) || 4),
        });
      });
      if (parsed.length) {
        state.batchSkus = parsed;
        renderBatchBuilder();
        renderA4Sheet();
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
  document.getElementById('calibXInput').addEventListener('input', (e) => {
    state.calibXMm = Number(e.target.value) || 0;
    renderA4Sheet();
  });
  document.getElementById('calibYInput').addEventListener('input', (e) => {
    state.calibYMm = Number(e.target.value) || 0;
    renderA4Sheet();
  });
  document.getElementById('pageSizeSelect').addEventListener('change', (e) => {
    state.pageSize = e.target.value;
    renderA4Sheet();
  });
  document.getElementById('sheetModeSelect').addEventListener('change', (e) => {
    state.sheetMode = e.target.value;
    document.getElementById('batchDrawer').hidden = state.sheetMode !== 'batch';
    if (state.sheetMode === 'batch') {
      const saved = getSavedDesigns();
      if (saved.length > 0 && state.batchSkus.every((s) => !s.snapshot)) {
        state.batchSkus = saved
          .map((s) => {
            try {
              return { title: s.name, desc: '★ Full Saved Design', qty: 3, sourceKey: `saved:${s.name}`, snapshot: JSON.parse(s.snapshot) };
            } catch {
              return null;
            }
          })
          .filter(Boolean);
      }
      renderBatchRowsUI();
    }
    renderA4Sheet();
  });
  document.getElementById('toggleBatchDrawerBtn').addEventListener('click', () => {
    const drawer = document.getElementById('batchDrawer');
    const body = document.getElementById('batchDrawerBody');
    const btn = document.getElementById('toggleBatchDrawerBtn');
    const willCollapse = !body.hidden;
    body.hidden = willCollapse;
    drawer.classList.toggle('is-collapsed', willCollapse);
    btn.textContent = willCollapse ? 'Expand ▾' : 'Collapse ▴';
  });
  document.getElementById('loadSavedSkusBtn').addEventListener('click', () => {
    const saved = getSavedDesigns();
    if (!saved.length) return;
    state.batchSkus = saved
      .map((s) => {
        try {
          return { title: s.name, desc: '★ Full Saved Design', qty: 4, sourceKey: `saved:${s.name}`, snapshot: JSON.parse(s.snapshot) };
        } catch {
          return null;
        }
      })
      .filter(Boolean);
    renderBatchRowsUI();
    renderA4Sheet();
  });
  document.getElementById('addBatchRowBtn').addEventListener('click', () => {
    const saved = getSavedDesigns();
    if (saved.length > 0) {
      const first = saved[0];
      try {
        state.batchSkus.push({ title: first.name, desc: '★ Full Saved Design', qty: 3, sourceKey: `saved:${first.name}`, snapshot: JSON.parse(first.snapshot) });
      } catch {
        state.batchSkus.push({ title: 'Current Canvas', desc: 'Active Canvas Design', qty: 3, sourceKey: '__current__', snapshot: JSON.parse(snapshotState()) });
      }
    } else {
      state.batchSkus.push({ title: 'Current Canvas', desc: 'Active Canvas Design', qty: 3, sourceKey: '__current__', snapshot: JSON.parse(snapshotState()) });
    }
    renderBatchRowsUI();
    renderA4Sheet();
  });
  document.getElementById('sheetGapInput').addEventListener('input', (e) => {
    state.sheetGapMm = Math.min(15, Math.max(0, Number(e.target.value) || 0));
    renderA4Sheet();
  });
  document.getElementById('sheetMarginInput').addEventListener('input', (e) => {
    state.sheetMarginMm = Math.min(20, Math.max(0, Number(e.target.value) || 0));
    renderA4Sheet();
  });
  document.getElementById('maxPackToggle').addEventListener('change', (e) => {
    state.maxPack = e.target.checked;
    renderA4Sheet();
  });
  document.getElementById('showCutMarks').addEventListener('change', (e) => {
    state.showCutMarks = e.target.checked;
    renderA4Sheet();
  });

  const applySheetZoom = (nextZoom) => {
    state.sheetZoom = Math.round(Math.min(2.5, Math.max(0.35, nextZoom)) * 100) / 100;
    document.getElementById('sheetZoomReadout').textContent = `${Math.round(state.sheetZoom * 100)}%`;
    document.getElementById('a4Sheet').style.zoom = state.sheetZoom;
  };
  const computeSheetFitZoom = () => {
    const wrap = document.querySelector('.a4-scroll-wrapper');
    if (!wrap || !wrap.clientWidth) return 0.75;
    const pxPerMm = 3.7795275591;
    const pageW = (state.pageSize === 'letter' ? 215.9 : 210) * pxPerMm;
    const pageH = (state.pageSize === 'letter' ? 279.4 : 297) * pxPerMm;
    const availW = Math.max(200, wrap.clientWidth - 48);
    const availH = Math.max(200, wrap.clientHeight - 56);
    return Math.round(Math.min(2.5, Math.max(0.35, Math.min(availW / pageW, availH / pageH))) * 100) / 100;
  };
  document.getElementById('sheetZoomOutBtn').addEventListener('click', () => applySheetZoom((state.sheetZoom || 1) - 0.15));
  document.getElementById('sheetZoomInBtn').addEventListener('click', () => applySheetZoom((state.sheetZoom || 1) + 0.15));
  document.getElementById('sheetZoomFitBtn').addEventListener('click', () => applySheetZoom(computeSheetFitZoom()));
  document.getElementById('sheetZoomReadout').addEventListener('click', () => applySheetZoom(1));

  document.getElementById('toggleSheetControlsBtn').addEventListener('click', () => {
    const body = document.getElementById('sheetControlsBody');
    const btn = document.getElementById('toggleSheetControlsBtn');
    const willCollapse = !body.hidden;
    body.hidden = willCollapse;
    btn.textContent = willCollapse ? 'Options ▾' : 'Collapse ▴';
  });
  document.getElementById('showSheetShadows').addEventListener('change', (e) => {
    state.showSheetShadows = e.target.checked;
    renderA4Sheet();
  });

  // Exports
  document.getElementById('downloadSvgBtn').addEventListener('click', downloadSvg);
  document.getElementById('downloadPngBtn').addEventListener('click', () => downloadHighResPng(false));
  document.getElementById('downloadBleedBtn').addEventListener('click', () => downloadHighResPng(true));
  document.getElementById('printSheetBtn').addEventListener('click', () => {
    renderA4Sheet();
    window.print();
  });
  document.getElementById('printFromSheetBtn').addEventListener('click', () => {
    renderA4Sheet();
    window.print();
  });
}

setupCanvasPointerEvents();
bindEvents();
renderSavedDesignsList();
updateCopyPasteLayoutUI();
if (window.SSSStorage) {
  window.SSSStorage.loadAndMigrate(SAVED_DESIGNS_KEY, []).then((list) => {
    if (!savedDesignsDirty && Array.isArray(list)) {
      savedDesignsCache = list;
      renderSavedDesignsList();
      renderA4Sheet();
    }
  });
}

try {
  const saved = localStorage.getItem(AUTOSAVE_KEY);
  if (saved) {
    restoreSnapshot(saved);
    pushHistory();
  } else {
    applyTemplate('horizontal');
  }
} catch {
  applyTemplate('horizontal');
}

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // ignore registration failure in restricted contexts
  });
}
