# Changelog

All notable changes to **Swiss Layout Studio Pro** are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-12-06

### Added
- **Modular ExtendScript ES3 Architecture:** Closed-scope IIFE entry point (`SwissLayoutStudioPro.jsx`) loading 11 isolated `.jsxinc` modules from `(SwissGrid_Modules)/` with zero global scope pollution and zero external dependencies.
- **72 Built-In Grid & Composition Models across 10 Categories:**
  - *Composition:* Rule of Thirds, Golden Section, Golden Triangle, Golden Triangle (Inv), Golden Spiral, Spiral Section, 14-line Dynamic Symmetry, V Arrangement, Diagonal Grid, Circles, Polar Grid.
  - *Modular & Columns:* Modular (4x4, 6x6, 12x12), Columns (1–6), Rows (1–6), Golden Rows, Isometric (30°), Dimetric (2:1), Triangles.
  - *Social Media:* IG Post (4:5), IG Reels (9:16 + 3:4), IG Story (9:16), IG Reels Text Safe, TikTok Safe Zone, YT Shorts Safe Zone, YT End-Screen / Lower 3rd.
  - *Cinema & Broadcast:* Multi-Aspect 16:9+4:5+9:16, Anamorphic 2.39:1, CinemaScope 2.35:1, Flat 1.85:1, Classic 4:3, SMPTE Action/Title Safe, Headroom & Eye-Line, Split / Manga Panels (with optional 75% Letterbox Matte).
  - *Perspective:* Live Null-driven 1-Point, 2-Point, and 3-Point Perspective rigs (`SwissGrid_VP1..3`).
  - *Typography & Logo:* Baseline Grid, Tschichold Canon, Adv Van de Graaf, Swiss Compound 3+4, Dot Matrix, Registration Crosshairs, Optical vs. Geometric Center.
  - *UI & Web:* Bento Box Grid, 4pt / 8pt Soft Grid, Device Chrome Safe (iOS Dynamic Island / Desktop Browser), Responsive 12-Col Web.
  - *Editorial & Kinetic:* Slanted / Italic Grid, Harmonic Fibonacci Columns (`1:2:3:5`), Manuscript + Marginalia, Masonry Brick Grid.
  - *HUD & Blueprint:* CAD & Blueprint Frame, HUD / Viewfinder Reticle, Logarithmic / Warp Grid, Curvilinear 4/5-Pt Fisheye.
  - *Generative & Arch:* Axonometric 45°, Sacred Geometry / Mandala, Sine-Wave / Fluid Grid, Golden-Angle Scatter (Phyllotaxis), Hexagonal Mesh.
- **Workflow & Automation Engine:**
  - Dedicated **AE Ruler Guides** tab filtered to guide-compatible grids, with AE 16.1+ API guard and tab-aware `Show/Hide`.
  - **Solo vs. Stack** mode, **Flip H/V**, **Rotate 90°** (`0°/90°/180°/270°`), **Full Comp vs. Selected Layer** target bounds, and **Pixel Aspect Ratio (PAR)** compensation.
  - **Snap & Fit Engine** (`Snap Position to Grid` and `Fit & Center to Cell`), **Custom Grid Builder** (1–24 cols/rows, lines/dots/crosshairs), and **JSON Preset** save/delete/import/export.
  - **Optional Auto-Responsive Expressions**, **Shy toggle**, **KBar headless commands** (`__SWISS_GRID_CMD__`), and persistent `app.settings` state.
  - **Persistent File Logger** (`SwissGrid_Logs`) and compact `?` (`About`) dialog.
- **Isolated `Style & Render` Tab:**
  - Major/Minor hierarchy controls, Figma-style Tint Fill, Auto-Contrast Blend Modes (`Normal`, `Difference`, `Exclusion`, `Overlay`, `Screen`, `Multiply`), Line Style Presets (`Solid`, `Dashed`, `Dotted Round`, `Corner Brackets`, `Edge Ticks`), Corner Radius, Global Skew, Renderable Mode toggle, one-click Trim Paths animation, and optional Overlay Labels.

### Fixed
- Eliminated preview-to-comp mismatches in Golden Spiral, V Arrangement circles, Tschichold Canon, and Adv Van de Graaf.
- Fixed IG Story 6-argument `addLine` bug, IG Reels center line offset, and IG Reels Text Safe aspect distortion.
- Replaced hardcoded pixel margins/steps with percentage-based scaling and strict primitive caps (`30` preview / `120–150` comp) for 4K/8K safety.
- Prevented ScriptUI `onResize` layout recursion, eliminated flicker using `notify("onDraw")` and cached `ThemeCache` brushes/pens, and fixed adaptive multi-column wrapping for narrow docked panels.
