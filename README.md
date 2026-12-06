🇬🇧 English | [🇮🇷 نسخه فارسی (Persian)](./README.fa.md)

# Swiss Layout Studio Pro

[![Version](https://img.shields.io/badge/Version-v1.0.0-FF5E00?style=flat-square)](./CHANGELOG.md)
[![After Effects](https://img.shields.io/badge/After%20Effects-CC%202018%2B-9999FF?style=flat-square)](https://www.adobe.com/products/aftereffects.html)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%26%20macOS-4B66F5?style=flat-square)](#installation)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)
[![ExtendScript ES3](https://img.shields.io/badge/Dependencies-Zero%20(ExtendScript%20ES3)-222222?style=flat-square)](#architecture--jsxbin-build)

> **Created by [MR-TRADER-co](https://github.com/MR-TRADER-co)** — A modular, precision-engineered **72-grid layout, guide, perspective, snap, and renderable styling suite** for Adobe After Effects.

![Swiss Layout Studio Pro Banner](./assets/banner.png)

Swiss Layout Studio Pro brings Swiss typographic rigor, broadcast/social safe zones, live Null-driven perspective rigs, layer snapping, and optional renderable vector styling into a lightweight, dockable ScriptUI panel with **zero external dependencies**.

---

## Demo & Video Walkthrough

![Swiss Layout Studio Pro Demo](./assets/demo.gif)

- [▶ **Watch Full HD Video Walkthrough (MP4, 3:13)**](./assets/demo.mp4)

---

## Key Highlights & Dual-Mode Design

### 1. Guide-First & Low-Spec Friendly by Default
Every core workflow is tuned for fast, zero-overhead daily layout work—even on 4K/8K compositions and modest hardware:
- **Non-Rendering by Default:** Generated shape grids start with `guideLayer = true`, solid strokes, `Normal` blend mode, `0%` tint fill, `0°` skew, `0` corner radius, and no overlay labels so they never pollute final renders.
- **Single Source of Truth Geometry:** Vector thumbnails, Shape Layers, Native Ruler Guides, and Snap cells share one unified descriptor engine (`GeometryEngine`) for 100% preview-to-composition parity.
- **Resolution-Independent & Capped:** Margins, gutters, and spacing scale proportionally to `Math.min(w, h)` with strict primitive safety caps (`30` in thumbnail previews, `120–150` in compositions) to prevent hangs on dense grids.
- **Zero-Flicker ScriptUI:** Cached `ScriptUIBrush` / `ScriptUIPen` handles (`ThemeCache`), targeted `notify("onDraw")` redraws, adaptive multi-column wrapping (`4 → 3 → 2 → 1` columns) for narrow sidebars, and clipped viewport scrolling.

### 2. Isolated `Style & Render` Mode (Zero Clutter)
Motion designers who want stylized, animated, or renderable grids get a dedicated **`Style & Render`** tab—completely isolated so the main `Shape Grids` and `AE Ruler Guides` tabs remain clean and fast.

---

## Complete Grid Library (72 Models across 10 Categories)

| Category | Models Included | Guides |
| :--- | :--- | :---: |
| **Composition** *(11)* | Rule of Thirds, Golden Section, Golden Triangle, Golden Triangle (Inv), Golden Spiral, Spiral Section, Dynamic Symmetry (14-line armature), V Arrangement, Diagonal Grid, Circles, Polar Grid | Orthogonal |
| **Modular & Columns** *(19)* | Modular (`4×4`, `6×6`, `12×12`), Columns (`1-Col` to `6-Col`), Rows (`1-Row` to `6-Row`), Golden Rows, Isometric (`30°`), Dimetric (`2:1`), Triangles | Orthogonal |
| **Social Media** *(7)* | IG Post (`4:5`), IG Reels (`9:16 + 3:4`), IG Story (`9:16`), IG Reels Text Safe, TikTok Safe Zone, YT Shorts Safe Zone, YT End-Screen / Lower 3rd | Yes |
| **Cinema & Broadcast** *(8)* | Multi-Aspect (`16:9 + 4:5 + 9:16`), Anamorphic `2.39:1`, CinemaScope `2.35:1`, Flat `1.85:1`, Classic `4:3`, SMPTE Action/Title Safe, Headroom & Eye-Line, Split / Manga Panels *(with optional Letterbox Matte)* | Frame & Safe |
| **Perspective** *(3)* | 1-Point Perspective, 2-Point Perspective, 3-Point Perspective *(live Null-driven `SwissGrid_VP1..3` rigs)* | — |
| **Typography & Logo** *(7)* | Baseline Grid, Tschichold Canon (`9×9`), Adv Van de Graaf (`9×9`), Swiss Compound `3+4`, Dot Matrix Grid, Registration Crosshairs, Optical vs. Geometric Center | Orthogonal |
| **UI & Web** *(4)* | Bento Box Grid, 4pt / 8pt Soft Grid, Device Chrome Safe (iOS Dynamic Island & Desktop Browser), Responsive 12-Col Web (`12 / 8 / 4` overlay) | Yes |
| **Editorial & Kinetic** *(4)* | Slanted / Italic Grid (`12°`), Harmonic Fibonacci Columns (`1:2:3:5`), Manuscript + Marginalia, Masonry Brick Grid | Orthogonal |
| **HUD & Blueprint** *(4)* | CAD / Blueprint Frame (with Title Block & coordinates), HUD / Viewfinder Reticle (`15°` ticks), Logarithmic / Warp Grid, Curvilinear 5-Pt Fisheye | Orthogonal |
| **Generative & Arch** *(5)* | Axonometric `45°`, Sacred Geometry / Mandala, Sine-Wave / Fluid Grid, Golden-Angle Scatter (`137.508°` Phyllotaxis), Hexagonal Mesh | — |

---

## Workflow & Styling Features

### Precision Layout & AE Workflow
- **Native `AE Ruler Guides` Tab:** Automatically filtered to orthogonal/safe-zone grids (`supportsGuides === true`), with an After Effects `16.1+` API guard and non-destructive **tab-aware `Show/Hide`** that saves and restores guide positions.
- **Solo vs. Stack Mode:** Replace the active grid with one click (`Solo`) or layer multiple complementary grids (`Stack`).
- **Live Geometric Transforms:** `Flip H`, `Flip V`, and `Rot 90°` (`0° / 90° / 180° / 270°`) update previews and generated layers uniformly, with automatic **Pixel Aspect Ratio (`comp.pixelAspect`)** compensation.
- **Target Scope (`Full Comp` vs. `Selected Layer`):** Fit any grid to the full composition or directly to a selected layer's transformed bounding box (`sourceRectAtTime`).
- **Snap & Fit Engine (`Custom & Snap` Tab):** `Snap Position to Grid` aligns selected layers to the nearest grid intersection or cell center; `Fit & Center to Cell` proportionally scales and centers layers inside the enclosing grid cell or safe zone.
- **Custom Grid Builder & JSON Presets:** Build custom `1–24 × 1–24` grids (`Lines`, `Dots`, or `Crosshairs`), save/delete named presets in `app.settings`, and share presets via `.json` Import/Export.
- **Timeline, KBar & Diagnostics:** Live color swatches + `$.colorPicker`, Stroke Width (`1–20`), Opacity (`10–100%`), `Shy` layer sync, `Clear Grids` / `Clear Guides`, KBar headless command hook (`$.global.__SWISS_GRID_CMD__`), and a built-in `(SwissGrid_Logs)` file logger (`Log` button).

### Isolated `Style & Render` Tab
- **Line Hierarchy & Presets:** Independent `Major/Minor` width %, opacity %, and dash controls, plus 5 line presets: `Solid`, `Dashed`, `Dotted Round`, `Corner Brackets`, and `Edge Ticks`.
- **Fill & Auto-Contrast:** Optional Figma-style **Tint Fill** (`5–40%` opacity) and live `layer.blendingMode` switching (`Normal`, `Difference`, `Exclusion`, `Overlay`, `Screen`, `Multiply`).
- **Geometry Modifiers:** Live `Corner Radius` (`0–100px`) and center-pivoted `Global Skew` (`-35°` to `+35°`).
- **Renderable Asset & Motion:** Toggle `Renderable Mode` (`guideLayer = false`), add **Trim Paths** draw-on keyframes (`Simultaneous` or `Sequential` Easy-Ease) in one click, attach parented `Overlay Labels`, or click **Reset Styles to Lightweight Defaults**.

---

## Installation

### Windows
1. Download or clone this repository.
2. Copy **both** `SwissLayoutStudioPro.jsx` and the `(SwissGrid_Modules)` folder together into:
   ```text
   C:\Program Files\Adobe\Adobe After Effects <version>\Support Files\Scripts\ScriptUI Panels\
   ```
3. *(Optional, for JSON Preset Import/Export)* In After Effects, open **Edit → Preferences → Scripting & Expressions** and enable **Allow Scripts to Write Files and Access Network**.
4. Restart After Effects and open **Window → SwissLayoutStudioPro.jsx**.

### macOS
1. Download or clone this repository.
2. Copy **both** `SwissLayoutStudioPro.jsx` and the `(SwissGrid_Modules)` folder together into:
   ```text
   /Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels/
   ```
3. *(Optional, for JSON Preset Import/Export)* Enable **After Effects → Settings → Scripting & Expressions → Allow Scripts to Write Files and Access Network**.
4. Restart After Effects and open **Window → SwissLayoutStudioPro.jsx**.

> **Why `(SwissGrid_Modules)` is in parentheses:** After Effects ignores folders wrapped in `(...)` and files with `.jsxinc` extensions when scanning `ScriptUI Panels`, keeping your **Window** menu clean with only `SwissLayoutStudioPro.jsx`.

### Troubleshooting: Not Showing in the `Window` Menu or Unsigned Warning

1. **Check Folder Nesting (Most Common):** Make sure `SwissLayoutStudioPro.jsx` and `(SwissGrid_Modules)` are placed **directly** inside `ScriptUI Panels`—not inside an extracted wrapper folder like `swiss-layout-studio-pro-main/`.
2. **Windows Permissions Alternative:** If `Program Files` blocks copying or log writing, you can install into your user-level scripts folder instead:
   ```text
   C:\Users\<YourUsername>\Documents\Adobe\After Effects <version>\Scripts\ScriptUI Panels\
   ```
   *(Or `%APPDATA%\Adobe\After Effects\<version>\Scripts\ScriptUI Panels\`)*
3. **Restart After Effects:** AE only scans `ScriptUI Panels` at startup.
4. **Windows Registry / macOS `PlayerDebugMode` (For Unsigned Adobe Panels/Extensions):**
   While native `.jsx` ScriptUI scripts do not require Adobe signing, if your system or an Adobe CC update restricts unsigned panels/extensions, enable `PlayerDebugMode` and restart After Effects:
   - **Windows Registry (`regedit` or Command Prompt):**
     1. Press `Win + R`, type `regedit`, and press **Enter**.
     2. Navigate to `HKEY_CURRENT_USER\Software\Adobe\CSXS.11` and `HKEY_CURRENT_USER\Software\Adobe\CSXS.12` *(create the `CSXS.11` / `CSXS.12` keys if missing; `CSXS.12` applies to AE 2024/2025+)*.
     3. Create a **New → String Value (`REG_SZ`)** named `PlayerDebugMode` and set its value to `1`.
     4. Or run these two commands in **Command Prompt**:
        ```cmd
        reg add HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.11 /t REG_SZ /v PlayerDebugMode /d 1 /f
        reg add HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.12 /t REG_SZ /v PlayerDebugMode /d 1 /f
        ```
   - **macOS Terminal:**
     ```bash
     defaults write com.adobe.CSXS.11 PlayerDebugMode 1
     defaults write com.adobe.CSXS.12 PlayerDebugMode 1
     killall -u $(whoami) cfprefsd
     ```

---

## Architecture & `.jsxbin` Build

```text
SwissLayoutStudioPro.jsx                 # Closed-scope IIFE entry point + //@include loader + KBar hook
(SwissGrid_Modules)/
├── 01_polyfills_utils.jsxinc            # ES3 JSONHelper, Array/String/Math/Color helpers & File Logger
├── 02_config_storage.jsxinc             # Metadata, palettes, categories, defaults & app.settings storage
├── 03_geometry_core.jsxinc              # GridRegistry, descriptor contract, Flip/Rotate/PAR pipeline
├── 04_grids_classic.jsxinc              # 33 classic composition, modular, column/row & geometric grids
├── 05_grids_media_cinema.jsxinc         # 12 social media (IG/TikTok/YT) & cinema/broadcast safe frames
├── 06_grids_advanced.jsxinc             # 8 null-driven perspective (1/2/3-pt) & typography/logo grids
├── 06b_grids_stylized.jsxinc            # 19 stylized UI/Web, Editorial, HUD/Blueprint & Generative grids
├── 07_expressions_ae.jsxinc             # AEAdapter, Undo wrapper, Shape/Guide/Matte/VP Null builders
├── 07b_render_styling.jsxinc            # Major/Minor hierarchy, Tint, Blend Modes, Skew, Trim Paths, Labels
├── 08_snap_presets.jsxinc               # SnapEngine (Snap/Fit) & PresetManager (Custom Grid + JSON I/O)
└── 09_ui_controller.jsxinc              # ThemeCache, 4-tab ScriptUI, responsive wrapping & About dialog
```

### Exporting a Standalone `.jsxbin`
1. Open the repository folder in **VS Code** with Adobe's **ExtendScript Debugger** extension installed.
2. Open `SwissLayoutStudioPro.jsx`, press `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS), and run **`ExtendScript: Export as Binary`**.
3. The exporter resolves all `//@include` directives into a single standalone `SwissLayoutStudioPro.jsxbin`.

---

## Author & License

- **Creator:** [MR-TRADER-co](https://github.com/MR-TRADER-co)
- **Repository:** [https://github.com/MR-TRADER-co/swiss-layout-studio-pro](https://github.com/MR-TRADER-co/swiss-layout-studio-pro)
- **License:** Released under the [MIT License](./LICENSE).
