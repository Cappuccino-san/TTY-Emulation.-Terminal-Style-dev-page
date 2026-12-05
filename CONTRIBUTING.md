# Contributing to TTY-Emulation

Thank you for your interest in contributing to **TTY-Emulation (Terminal-Style Developer Page & Blog)**! This project emulates vintage CRT phosphor terminals (VT100 / VT220 / Apple II) with a React 19, TypeScript, Tailwind CSS, and Vite architecture.

---

## Code of Conduct

All contributors are expected to uphold the [Contributor Covenant v2.1](CODE_OF_CONDUCT.md). Please report unacceptable behavior via `njnapoli99@gmail.com`.

---

## Local Development Setup

### Prerequisites

- **Node.js**: >= 22.x (LTS)
- **npm**: >= 10.x
- **Git**: >= 2.40
- **pre-commit** *(optional, recommended)*: `pip install pre-commit && pre-commit install` to run local Gitleaks secret checks before commit.

### Quick Environment Setup

```bash
git clone https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page.git
cd TTY-Emulation.-Terminal-Style-dev-page
npm ci
npm run dev
```

The development server runs at `http://localhost:3000`.

---

## Build, Lint, Typecheck & Test Commands

Every pull request must pass the same checks enforced in `.github/workflows/ci.yml`:

```bash
# Run oxlint across src/, tests/, and scripts/
npm run lint

# Run strict TypeScript project-reference typecheck
npm run typecheck

# Run offline deterministic unit & smoke tests
npm test

# Build production static bundle (outputs to dist/)
npm run build

# Preview production bundle locally
npm run preview
```

---

## Code Standards & Architecture Conventions

- **Virtual File System (`src/vfs/`)**: Keep VFS path resolution (`normalizePath`, `resolvePath`, `getNodeAtPath`) pure and deterministic. Update `tests/vfs.test.ts` when adding new root directories or resolution rules.
- **Command Registry (`src/commands/commandRegistry.ts`)**: Keep command handlers side-effect isolated through `CommandContext` callbacks so they remain 100% unit-testable offline. Add unit test coverage in `tests/commandRegistry.test.ts` for new commands.
- **CRT Physics & Themes (`src/styles/themes.ts`, `src/styles/crt.css`)**: Maintain accessible contrast and valid 6-digit hex color tokens across all phosphor themes (`tests/themes.test.ts`).
- **Procedural Audio (`src/audio/soundEffects.ts`)**: Guard Web Audio API calls gracefully so browsers blocking autoplay prior to user interaction never throw unhandled exceptions.
- **Zero Secrets**: Never commit `.env` files, personal tokens, or API keys.

---

## Pull Request Guidelines

1. **Branch Naming**:
   - `feat/<short-description>` for new terminal commands, themes, or UI features
   - `fix/<short-description>` for bug fixes or visual/audio regressions
   - `chore/<short-description>` for CI, tooling, dependency, or documentation updates
2. **Commit Messages**:
   - Use Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).
3. **Verification**:
   - Confirm `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` all exit `0`.
   - Complete the checklist in `.github/pull_request_template.md`.
