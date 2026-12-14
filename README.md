# Presskit Studio

**A browser-based packaging label, sticker strip, tamper-seal, and dynamic menu designer with 1:1 A4/US Letter print sheet generation and print-ready SVG / 300 DPI PNG export.**

Zero build tools, zero backend, and zero dependencies to install — runs completely in the browser using vanilla HTML, CSS, and JavaScript. Built for home bakers, cloud kitchens, and small-batch makers who need fast, print-ready labels and dynamic menus without subscription design tools.

---

## Table of Contents

- [Features](#features)
- [Setup & Running Locally](#setup--running-locally)
- [User Guide](#user-guide)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Project Structure](#project-structure)
- [Dependencies](#dependencies)
- [Contributing](#contributing)
- [License](#license)

---
## Screenshot
#### Sticker Designer
<img width="1898" height="1026" alt="Screenshot 2026-12-12 at 10 04 17 PM" src="https://github.com/user-attachments/assets/d9dbb7cc-e9dd-4300-8197-c662c4934199" />

#### Menu Designer
<img width="1904" height="1025" alt="Screenshot 2026-12-12 at 10 04 28 PM" src="https://github.com/user-attachments/assets/6165a3cf-d9df-41a5-9911-000074809eb8" />


## Features

### 1. Precision Canvas Editor
- **6 Standard Business Layouts:** One-click templates for **Horizontal Strip (`105 × 32 mm`)**, **Vertical Seal (`34 × 105 mm`)**, **Square Jar (`60 × 60 mm`)**, **Round Seal (`50 × 50 mm`)**, **SKU / Barcode (`100 × 44 mm`)**, and **Wrap Seal (`140 × 26 mm`)** — plus custom dimensions from `20 mm` up to `190 mm`.
- **Smart Snapping & Dynamic Fold Guides:** Toggleable `2mm Safe Zone` overlay, `mm Grid` (1 mm / 5 mm), dynamic `Fold Guides` (add `+ Fold`, remove `×`, or drag directly on canvas for wrap-around seals), and `Smart Snap` alignment to canvas edges and centerlines.
- **Context-Aware Element Inspector:** Dynamically shows only the controls relevant to the selected element (Text, Badge, Veg/Non-Veg, FSSAI, Line Color, Shape, QR, Barcode, or Image), plus 6-way edge alignment (`Left`, `Center`, `Right`, `Top`, `Middle`, `Bottom`), layer lock/hide/duplicate/reorder, opacity (`10%–100%`), and rotation (`-180°` to `180°`).
- **Mobile-Friendly Studio:** Responsive layout on phones and tablets across both designers (`Tools & Theme / Inspector / Full Canvas` on Sticker Designer; `Menu & Elements / Canvas / Style & Layout` on Menu Designer), with touch-scrollable canvases, touch-friendly drag/resize/rotate handles, and automatic fit-to-screen zoom.
- **Undo / Redo History:** Full undo/redo support across canvas edits.

### 2. Brand, Themes & Textures
- **Custom Brand Logo & Blank Minimal:** Upload your own logo (optionally framed in a circular medallion or flipped horizontally/vertically) or start from a clean **Blank Minimal** canvas.
- **8 Curated Color Themes:** Royal Plum & Gold, Ivory & Lavender, Obsidian & Gold, Espresso & Cream, Rose Gold & Blush, Pistachio & Sage, Festive Maroon & Gold, and Kraft & Charcoal — plus custom background & accent color pickers.
- **Corner, Frame & Texture Styles:** Soft rounded, sharp, or pill corners; single hairline, double royal, or frameless inner borders; and 5 built-in SVG background textures (**Kraft Grain**, **Fine Linen**, **Polka Dots**, **Diagonal**, **Soft Marble**) that export cleanly in SVG and 300 DPI PNG.

### 3. Rich Design Elements
- **Typography & Text Shadow:** 7 curated Google Fonts (`Cormorant Garamond`, `Playfair Display`, `Cinzel`, `Great Vibes`, `Lora`, `DM Sans`, `Poppins`), auto-fit text sizing, Uppercase (`AA`) toggle, letter spacing, line height, horizontal/vertical text direction, curved/arched text (`-80°` to `80°`), and customizable **Text Shadow** (color, blur, X/Y offset) across canvas, SVG, and 300 DPI PNG exports.
- **Scannable Codes:** Built-in **QR Code** generator (custom destination URL) and **Code 128 Barcode** generator (with toggleable human-readable text).
- **Transparent Badges, Compliance & Packaging Marks:** One-click `+ Badge` pill, `+ 100% Veg`, `+ Non-Veg`, `+ FSSAI Lic.` (official transparent-background FSSAI logo + editable license number), `+ Line` divider, `+ Image` upload, and vector icons/marks (Crown, Vegan/Leaf, Star, Cruelty-Free/Heart, Coffee/Bean, Recyclable, Keep Refrigerated, Fragile, Eggless, Rectangle, Circle) — with proportional icon scaling on corner-drag or size change.

### 4. Print Sheet Generator (A4 & US Letter)
- **Pre-Cut Label Sheet Presets:** Auto-Fit (Custom), Avery 5160 (`66.7 × 25.4 mm`), Oddy ST-12 (`100 × 44 mm`), Square 12-up (`60 × 60 mm`), and Wrap Seal (`140 × 26 mm`).
- **3 Sheet Modes:**
  - **Repeat Current:** Fill the sheet with your active label.
  - **Equal Mix (Saved):** Evenly distribute all designs from **Save & Reuse Designs** across the sheet (preserving each design's full theme, colors, logo, and layers).
  - **Custom Qty Mix:** Pick specific saved designs (or **Current Canvas** / custom text overrides) from dropdowns and set exact quantities per design.
- **Print Shop Controls:** Custom gap & margin (mm), `Max-Pack` 2D orientation optimization (packs rotated vertical columns on the right + bottom strip alongside main labels), `Cut Marks`, `Shadows` toggle (off by default to prevent overlapping shadows in print/PDF), **Auto-Stamp Today's Mfg & Best Before** dates, **Auto-Lot / Batch #** stamping, **CSV Bulk Import** (`Title, Description, Qty`), and **X/Y Printer Calibration** offsets (`-15 mm` to `+15 mm`).

### 5. Exports & Local Persistence
- **SVG:** Scalable vector export.
- **300 DPI PNG:** High-resolution raster export.
- **Bleed PNG:** 300 DPI PNG with `3 mm` print-shop bleed and crop marks.
- **Print / Save PDF:** Browser print stylesheet with dynamic `@page` A4/Letter sizing formatted for 1:1 edge-to-edge output (set **Margins: None** in the browser print dialog).
- **Save, Reuse & Full Library Backup:** Auto-saves your workspace to `localStorage`, lets you save named designs locally, and supports **Export** (single design `.json`), **Export All** (full saved library + current canvas `.json` backup), and **Import** (auto-detects single designs or full library backups).
- **Offline PWA Support:** Includes `manifest.json` and a network-first Service Worker (`sw.js`) so the app can be installed on desktop/mobile and used offline when served over HTTP/HTTPS.

### 6. Dynamic Menu Designer (`menu.html`)
- **Print & Social Formats:** One-click presets for **A4 Landscape/Portrait**, **A5 Landscape/Portrait**, **Square Social (`1080 × 1080 px`)**, **Vertical Story (`1080 × 1920 px`)**, and custom `mm` / `px` dimensions.
- **Multi-Page Menus & Fast Editing:** Build single- or multi-page menus (`+ Page` to add 2, 3, or more pages; `✕` to remove extra pages) with **Sections & Dishes**, optional section callout pills, **Bulk Paste** import (`Section, Item, Price, Sub-note, Tag`), one-click **Adjust Prices** (supports `+10`, `-10`, `+10%`, `-5%`), Veg/Egg/Non-Veg indicators, dish tags, **Sold Out** / **Hide** toggles, and dish thumbnail photos.
- **Size Column Pricing (`Size Cols`):** Add up to 5 size/variant column headings per section (e.g., `Reg | Med | Lrg` or `250g | 500g | 1kg`) with per-section **Col Width** (`20–80px`) and **Col Gap** (`0–40px`) sliders to render aligned column headers and per-size price inputs that stay synced with **Adjust Prices**, leader lines, and **Live Web Menu** exports.
- **Layout, Styling & Branding:** Choose Auto / 1 / 2 columns with adjustable **Column Gap** (`0–80px`) and **Column Width** (`60%–100%`), 4 font pairings, 4 card styles (**Rounded Outline**, **Soft Filled**, **Minimal Line**, **Borderless**), dotted/dashed price leaders, text & row scale (`75%–125%`), custom currency symbol, background textures, page frames, top-right dietary badges, vertical `"MENU"` watermark, side tagline, and a scannable **Social / Menu QR Code**.
- **Shared Brand Kit Sync:** Save your logo (with optional auto-remove solid background), brand name, colors, and contact details once and sync them seamlessly between the **Label & Seal Designer** and **Menu Designer** (`brand-kit.js`).
- **Copy/Paste Style & Freeform Elements:** Copy theme/typography/brand styling across menus while keeping items intact, add custom shapes/badges/icons/dividers/images, and arrange menus onto A4/Letter **Print Sheets**.
- **Export Live Web Menu (`.html`):** Generate a self-contained, searchable, mobile-friendly HTML menu file (including multi-size price columns) ready to host on GitHub Pages or link directly from your packaging QR codes.

---

## Setup & Running Locally

Because Presskit Studio is a pure client-side web app, there is no build step or package installation required.

### Option 1: Serve with a Local HTTP Server (Recommended)

Using a local server ensures browser features like `<canvas>` image exports, fonts, and `localStorage` work cleanly without `file://` origin restrictions.

```bash
# Clone the repository
git clone https://github.com/nivas-baskaran/presskit-studio.git
cd presskit-studio

# Start any static server (pick one):
python3 -m http.server 8080
# or with Node.js:
npx serve .
```

Then open `http://localhost:8080` in your browser.

### Option 2: Open Directly

You can also open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari). Note that some browsers restrict canvas pixel export when loading local images over `file://`; if you hit that, use Option 1.

### Deploying to GitHub Pages (Static Hosting)

1. Push this repository to GitHub.
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your app will be live at `https://nivas-baskaran.github.io/presskit-studio/`.

---

## User Guide

1. **Choose a Brand Logo, Layout & Theme**
   - In the left panel under **Brand & Template**, click **Upload Brand Logo** to replace the default logo with yours, or click **Blank Minimal** to start from scratch.
   - Select one of the **6 Standard Business Layouts** (*Horizontal*, *Vertical*, *Square Jar*, *Round Seal*, *SKU / Barcode*, or *Wrap Seal*) or enter custom Width/Height in `mm`, then choose a color theme, corner style, frame, and background **Texture**.

2. **Edit & Customize on the Canvas**
   - Click any element on the canvas to select it, drag to reposition (Smart Snap aligns to centers and edges), drag the `↻` handle to rotate, or double-click text to edit inline.
   - Use the **Right Panel (Element Inspector)** to fine-tune fonts, Uppercase (`AA`), arched text, QR URLs, barcode values, colors, 6-way edge alignment, exact `X`/`Y`/`W`/`H` millimeter coordinates, or layer locking/ordering.
   - Enable **2mm Safe Zone**, **mm Grid**, and **Fold Guides** in the top canvas toolbar when designing wrap-around box seals.

3. **Generate a Print Sheet or Export**
   - Switch to the **Print Sheet** tab to arrange labels on **A4** or **US Letter** paper, choose **Repeat Current**, **Equal Mix (Saved)**, or **Custom Qty Mix** (pick each saved design and its exact quantity, or **Import .csv**), toggle **Cut Marks** / **Shadows**, optionally enable **Auto-Stamp Today's Mfg & Best Before** and **Lot #**, and click **Print / Save PDF**.
   - Or use the top-right buttons anytime to download **SVG**, **300 DPI PNG**, or **Bleed PNG** (with 3 mm bleed & crop marks).

4. **Save & Back Up Designs**
   - Enter a name under **Save & Reuse Designs** and click **Save** to store it in your browser.
   - Use **Export** to save the active design as `.json`, **Export All** to back up your entire saved designs library + current canvas, and **Import** to restore either a single design or a full library backup.

5. **Design & Publish Dynamic Menus (`menu.html`)**
   - Switch to **Menu Designer** in the top navigation bar and click **Load Brand Kit** (after clicking **Save Brand Kit** in the Label Designer) to sync your logo, brand name, and colors.
   - Add sections and dishes manually or via **Bulk Paste**, optionally enter **Size Cols** (e.g., `Reg | Med | Lrg`) on any section for aligned multi-size pricing, add extra pages with **+ Page**, choose a print or social format (or switch to **Print Sheet**), and export as **SVG**, **300 DPI PNG**, **Print / Save PDF**, or **Export Live Web Menu (`.html`)** for QR-code sharing.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd + Z` | Undo |
| `Ctrl/Cmd + Shift + Z` | Redo |
| `Ctrl/Cmd + C` / `Ctrl/Cmd + V` | Copy / Paste selected layer |
| `Ctrl/Cmd + D` | Duplicate selected layer |
| `Arrow Keys` | Nudge selected layer by `0.5 mm` |
| `Shift + Arrow Keys` | Nudge selected layer by `2 mm` |
| `Space + Drag` | Pan around the canvas workspace |
| `Shift + Rotate` | Snap rotation to `15°` increments |
| `Delete` / `Backspace` | Delete selected layer |

---

## Project Structure

```text
├── index.html          # Label & seal designer shell, panels, tabs, and inspector UI
├── menu.html           # Dynamic Menu Designer shell
├── styles.css          # Layout, theming, mockup styles, and @media print rules
├── menu.css            # Menu Designer styles
├── brand-kit.js        # Shared Brand Kit & SVG font embedding helper
├── app.js              # Canvas state, rendering, presets, SVG/PNG export, print sheet engine
├── menu.js             # Menu Designer canvas, layout presets, and export engine
├── manifest.json       # PWA web app manifest
├── sw.js               # Service Worker for offline caching
├── assets/             # App icon, FSSAI logo & branding assets
├── .gitignore          # Git ignore rules for OS, editor, and temp files
├── CONTRIBUTING.md     # Contribution guidelines
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

---

## Dependencies

All external dependencies are loaded via CDN in `index.html` and `menu.html`:
- [qrcode-generator](https://www.npmjs.com/package/qrcode-generator) (`1.4.4`) — Client-side QR code generation
- [JsBarcode](https://www.npmjs.com/package/jsbarcode) (`3.11.6`) — Code 128 barcode generation
- [Google Fonts](https://fonts.google.com/) — `Cinzel`, `Cormorant Garamond`, `DM Sans`, `Great Vibes`, `Lora`, `Playfair Display`, `Poppins`

---

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on reporting issues and submitting pull requests.

---

## License

This project is licensed under the [MIT License](LICENSE).
