# Contributing to Swiss Layout Studio Pro

Thank you for your interest in contributing to **Swiss Layout Studio Pro**!

## Architecture & Module Convention

The plugin uses a modular ExtendScript `//@include` architecture designed for After Effects `ScriptUI Panels`:

- `SwissLayoutStudioPro.jsx` — Closed-scope IIFE entry point and `//@include` loader.
- `(SwissGrid_Modules)/` — All `.jsxinc` modules are placed inside a parenthesized directory with `.jsxinc` extensions so After Effects does not clutter its `Window` menu with module files.

## Strict ExtendScript (ECMAScript 3) Rules

Adobe After Effects ExtendScript runs on an **ECMAScript 3 (ES3)** engine. All code contributions **must** strictly follow ES3:

- **Allowed:** `var`, `function(...) {}`, `for` loops, `SwissStudio.Utils` (`JSONHelper`, `ArrayHelper`, `StringHelper`, `MathHelper`, `ColorHelper`).
- **Forbidden:** `let`, `const`, arrow functions (`=>`), template literals (`` `...` ``), destructuring, spread (`...`), `class`, `Object.keys()`, native `JSON`, or ES5 array methods (`forEach`, `map`, `filter`).

## Adding a New Grid Model

1. Register new descriptors inside the appropriate module (`04_grids_classic.jsxinc`, `05_grids_media_cinema.jsxinc`, `06_grids_advanced.jsxinc`, or `06b_grids_stylized.jsxinc`) via `SwissStudio.GridRegistry.register({...})`.
2. Consume `w`, `h`, and `opts` inside `generate(w, h, opts)` using percentage-based proportions of `Math.min(w, h)` and honor `opts.maxPrimitives` (`30` in preview, `120` in comp).
3. Populate `guidesV`, `guidesH`, and `snapCells` for orthogonal grids and set `supportsGuides: true` accurately.
4. Test across landscape (`1920x1080`), portrait (`1080x1920`), thumbnail (`96x58`), non-square PAR (`1440x1080 PAR 1.333`), and Flip/Rotate combinations.

## Submitting Bug Reports & Pull Requests

- Use the GitHub Issue Templates in `.github/ISSUE_TEMPLATE/` for bug reports and feature requests.
- Keep PRs focused, ES3-verified, and free of external dependencies or hardcoded local paths.
