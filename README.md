# TTY-Emulation: Retro CRT Terminal Developer Page & Blog

[![CI Pipeline](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/actions/workflows/ci.yml/badge.svg)](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/actions/workflows/pages.yml/badge.svg)](https://cappuccino-san.github.io/TTY-Emulation.-Terminal-Style-dev-page/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript 6.0](https://img.shields.io/badge/TypeScript-6.0-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 5.4](https://img.shields.io/badge/Vite-5.4-646CFF.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS 4.3](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**TTY-Emulation** is a high-fidelity, interactive CRT terminal developer portfolio and technical blog inspired by vintage phosphor displays (VT100, VT220, and Apple II), engineered with React 19, TypeScript, Tailwind CSS, Vite, a pure Virtual File System (VFS), and a zero-asset procedural Web Audio API synthesizer.

> **Live Terminal Demo (GitHub Pages):** [https://cappuccino-san.github.io/TTY-Emulation.-Terminal-Style-dev-page/](https://cappuccino-san.github.io/TTY-Emulation.-Terminal-Style-dev-page/) | **Production Portfolio:** [https://napnet.click/](https://napnet.click/)

---

## Quickstart

### Prerequisites
- **Node.js** `>= 22.x` and **npm** `>= 10.x`

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page.git
cd TTY-Emulation.-Terminal-Style-dev-page
npm ci
```

### 2. Run Locally (Hot-Reload Dev Server)
```bash
npm run dev
# Serves interactive CRT terminal at http://localhost:3000
```

### 3. Lint, Typecheck, Test & Build
```bash
# Run oxlint across src/, tests/, and scripts/
npm run lint

# Run strict TypeScript project-reference typecheck
npm run typecheck

# Run offline deterministic unit & smoke test suite (node:test)
npm test

# Compile production static bundle into dist/
npm run build
npm run preview
```

---

## System Architecture

TTY-Emulation separates pure shell semantics and virtual filesystem state from React rendering, CSS phosphor physics, and procedural browser audio:

- **Terminal Session & UI Shell (`src/components/Terminal.tsx`, `src/hooks/useTerminal.ts`, `src/hooks/useAutocomplete.ts`)**: Manages persistent terminal preferences (`localStorage` for theme, audio, scanlines, and curvature), command history navigation, inline ghost-text tab completion, CRT power/degauss lifecycles, and scrollback ergonomics.
- **Command Registry & Documentation Engine (`src/commands/commandRegistry.ts`, `src/commands/manPages.ts`, `src/commands/agentToolsData.ts`)**: Tokenizes quoted shell arguments, dispatches 30+ Unix-style commands and shortcuts (`ls`, `cat`, `cd`, `grep`, `tree`, `theme`, `tools`, `dino`, `radar`, `mail`), and isolates side effects through a typed `CommandContext` interface so command behavior is 100% unit-testable offline.
- **Virtual File System (`src/vfs/fileSystem.ts`, `src/vfs/postsData.ts`, `src/vfs/projectsData.ts`)**: Models an immutable POSIX-like tree (`/about`, `/projects`, `/posts`, `/config`, `/bin`) with pure path normalization (`normalizePath`, `resolvePath`), node lookup (`getNodeAtPath`), and cross-content tag indexing (`getAllTags`, `findPostsAndProjectsByTag`).
- **CRT Optical Simulation & Theme Registry (`src/components/CrtOverlay.tsx`, `src/styles/crt.css`, `src/styles/themes.ts`)**: Renders monitor chassis enclosure, 8-second rolling raster sweep, analog stepped flicker, curvature vignette, and 7 phosphor palettes (`green`, `amber`, `matrix`, `dracula`, `synthwave`, `nord`, `cyberpunk`) via CSS custom properties.
- **Procedural Audio Synthesizer (`src/audio/soundEffects.ts`)**: Synthesizes mechanical keystrokes, return clacks, error buzzes, magnetic coil degauss hums, and tube power-on/power-off frequency sweeps directly through Web Audio oscillators with zero external `.wav`/`.mp3` assets.
- **Interactive Output Renderers & Mini-Apps (`src/components/`)**: Dispatches typed `CommandResult` payloads into specialized views (`MarkdownViewer`, `ManPager`, `NeofetchView`, `MailComposer`, `MatrixRain`, `DinoGame`, and `FlightTracker` powered by Leaflet).

```mermaid
%%{init: {'flowchart': {'htmlLabels': false}}}%%
graph TD
    User["User Keyboard & Pointer Input"] --> Prompt["TerminalPrompt.tsx"]
    User --> Toolbar["QuickToolbar.tsx"]

    subgraph ShellLayer["Session & Completion Layer (src/hooks)"]
        UseTerminal["useTerminal.ts (State & localStorage)"]
        Autocomplete["useAutocomplete.ts (Ghost Text & LCP)"]
    end

    subgraph CoreEngine["Pure Shell & Data Core (Offline Testable)"]
        Registry["commandRegistry.ts (Tokenizer & Dispatcher)"]
        VFS["fileSystem.ts (VFS Tree & Path Resolver)"]
        Content["postsData.ts / projectsData.ts / agentToolsData.ts"]
        ManPages["manPages.ts (Manuals)"]
        Themes["themes.ts (7 Phosphor Palettes)"]
    end

    subgraph Presentation["CRT Optical & Audio Layer"]
        TerminalView["Terminal.tsx (Monitor Chassis & Tube)"]
        CrtOverlay["CrtOverlay.tsx & crt.css (Scanlines & Degauss)"]
        AudioSynth["soundEffects.ts (Procedural Web Audio API)"]
        Renderers["OutputEntry.tsx (Markdown / Table / Grep / Mail / Dino / Matrix / Radar)"]
    end

    Prompt --> Autocomplete
    Prompt --> UseTerminal
    Toolbar --> UseTerminal
    Autocomplete --> VFS
    Autocomplete --> Themes

    UseTerminal -->|CommandContext| Registry
    Registry --> VFS
    Registry --> ManPages
    Registry --> Themes
    VFS --> Content

    UseTerminal --> TerminalView
    TerminalView --> CrtOverlay
    TerminalView --> AudioSynth
    TerminalView --> Renderers
```

---

## Engineering Differentiation

- **Hardware-Accurate CRT Physics**: Real vertical-line collapse on `exit` (`poff`), electron-beam flare on wake (`pon`), magnetic coil `degauss` wobble animation, 1.06-second oscillator cursor duty cycle, and dynamic phosphor glow via CSS variables.
- **Zero-Asset Procedural Audio**: Every mechanical keypress, backspace, enter clack, power sweep, and degauss pulse is generated mathematically on the fly using Web Audio API oscillators and gain envelopes—eliminating audio network requests while gracefully degrading when browser autoplay policies restrict audio.
- **Decoupled, Offline-Testable Architecture**: Pure path resolution (`src/vfs/fileSystem.ts`), autocomplete (`src/hooks/useAutocomplete.ts`), theme contracts (`src/styles/themes.ts`), and shell execution (`src/commands/commandRegistry.ts`) run in Node's native test runner (`npm test`) in ~115 ms with zero browser or network dependencies.
- **Portable Static Deployment**: Configured with relative Vite asset resolution (`base: './'`) and `.nojekyll` packaging so the same build runs cleanly on custom domains (`https://napnet.click/`), GitHub Pages subpaths, or local `vite preview`.

---

## Available Terminal Commands

| Command | Description |
| :--- | :--- |
| `ls [-l] [dir]` | List posts, projects, and directory contents (`-l` for long view) |
| `cat <file>` | Render and view markdown essays, project write-ups, and profile files |
| `cd <dir\|#tag>` | Change directory or filter articles and projects by `#tag` |
| `pwd` | Print current working directory |
| `whoami` / `resume` / `skills` | Inspect author biography, full CV, and JSON technical skills matrix |
| `projects` / `posts` / `tools` | Browse projects, technical blog posts, or the 15 Agentic AI Patterns catalog |
| `grep <pattern>` | Search across all blog posts and project write-ups |
| `tree [dir]` | Display full virtual filesystem tree hierarchy |
| `theme <name>` | Switch phosphor theme (`green`, `amber`, `matrix`, `dracula`, `synthwave`, `nord`, `cyberpunk`) |
| `crt on\|off` | Toggle CRT scanlines, 8s rolling raster beam, and screen curvature |
| `audio on\|off` | Toggle procedural mechanical keyboard sound effects |
| `degauss` | Trigger magnetic coil degaussing screen wobble and hum |
| `mail [addr]` | Launch interactive terminal mail composer |
| `neofetch` | Display system specifications, skills parity, and active theme telemetry |
| `dino` / `matrix` / `radar` | Launch CRT Dinosaur Runner arcade game, Matrix rain, or MA Flight Radar |
| `weather [city]` / `fortune` | Display ASCII weather report or engineering fortune via `cowsay` |
| `clear` / `exit` | Clear terminal scrollback (`Ctrl+L`) or power down the CRT monitor |

---

## Governance, Licensing & Standards

This repository follows standardized open-source governance and automated DevSecOps checks:

- [LICENSE](LICENSE): MIT License — Copyright (c) 2026 Nicholas Napoli (Cappuccino-san).
- [SECURITY.md](SECURITY.md): Vulnerability reporting policy, coordinated disclosure procedure, and response SLAs.
- [CONTRIBUTING.md](CONTRIBUTING.md): Local setup, lint/typecheck/test/build workflow, code standards, and PR guidelines.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): Contributor Covenant v2.1 community standards.
- [Issue Templates](.github/ISSUE_TEMPLATE/): Structured [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) and [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) forms.
- [Pull Request Template](.github/pull_request_template.md): Verification checklist for linting, typechecking, unit tests, and production builds.
- [Dependabot Configuration](.github/dependabot.yml) & [Pre-Commit Hooks](.pre-commit-config.yaml): Automated weekly dependency monitoring (`npm`, `github-actions`) and local/CI Gitleaks secret scanning.
