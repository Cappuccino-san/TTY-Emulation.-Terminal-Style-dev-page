# TTY-Emulation // Terminal-Style Developer Page & Blog

[![CI](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page)](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/releases)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple)](https://vitejs.dev/)
[![oxlint](https://img.shields.io/badge/Linter-oxlint-yellow)](https://oxc.rs/)
[![License: MIT](https://img.shields.io/badge/License-MIT-orange)](LICENSE)

An interactive, hardware-inspired CRT terminal portfolio and developer blog built with React 19, TypeScript, Vite, and Tailwind CSS. It combines a simulated VT100/VT220/Apple II phosphor display, procedural Web Audio synthesis, and an in-memory Unix-style Virtual File System (`blogsh`) with zero backend dependencies.

---

## Key Systems & Features

- **Hardware-Accurate CRT Simulation**: Floating monitor chassis with dynamic `PWR LED`, 8-second rolling electron sweep, stepped analog flicker, spherical vignette curvature, `pon`/`poff` power-state physics, and `degauss` coil wobble.
- **Phosphor Themes (`color-mix()` Bloom)**: `amber` (P3), `green` (P1), `matrix`, `dracula`, `synthwave`, `nord`, and `cyberpunk`.
- **Procedural Web Audio Synthesizer**: Real-time Web Audio API synthesis for keypresses, backspaces, enter clicks, error beeps, power-down sweeps, and degauss hums.
- **Virtual File System (VFS) & `blogsh` Shell**: Navigate posts, projects, and manuals via `ls`, `cat`, `cd`, `pwd`, `tree`, and `grep` with inline ghost-text tab completion, command history (`↑`/`↓`), `mail` composer, and `matrix` screensaver.

---

## Quick Start / Installation

```bash
git clone https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page.git
cd TTY-Emulation.-Terminal-Style-dev-page
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Verification / Testing

```bash
npm run lint    # Run oxlint static analysis
npm run build   # Run TypeScript typecheck (tsc -b) and Vite production build
```

---

## Latest Release Highlights (`v0.1.0`)

- Initial SemVer baseline (`v0.1.0`) with GitHub Actions CI (`oxlint`, `tsc -b`, `vite build`).
- Added repository governance (`CONTRIBUTING.md`, `SECURITY.md`, PR/Issue templates, Dependabot).
- Added `MIT` license and standardized project metadata.

---

## Roadmap

- Add unit and component tests for `blogsh` command parsing and VFS navigation.
- Add keyboard accessibility shortcuts and reduced-motion CRT fallback mode.
- Expand interactive project showcases and blog post RSS/JSON export.
