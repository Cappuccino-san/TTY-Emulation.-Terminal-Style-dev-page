---
name: Bug Report
about: Create a report to help us fix a defect in the terminal emulator, VFS, or CRT UI
title: "[BUG]: "
labels: ["bug"]
assignees: ""
---

### Component Affected
- [ ] Terminal Shell & Command Registry (`src/commands/`)
- [ ] Virtual File System & Data (`src/vfs/`)
- [ ] Autocomplete & History Hooks (`src/hooks/`)
- [ ] CRT Visual Effects & Phosphor Themes (`src/styles/`, `src/components/CrtOverlay.tsx`)
- [ ] Procedural Web Audio Synthesizer (`src/audio/`)
- [ ] Interactive Modules (`MailComposer`, `DinoGame`, `MatrixRain`, `FlightTracker`)
- [ ] Build / CI / GitHub Pages Deployment

### Describe the Bug
A clear and concise description of what went wrong.

### Steps to Reproduce
1. Open the terminal (or run command `...`)
2. Switch theme / toggle CRT / enter `...`
3. Observe unexpected output or visual glitch

### Expected Behavior
A clear description of what you expected to happen.

### Environment
- **OS**: [e.g., Windows 11, macOS 15, Ubuntu 24.04]
- **Browser & Version**: [e.g., Chrome 131, Firefox 133, Safari 18]
- **Node.js Version** *(if local build)*: [e.g., 22.x]

### Additional Context / Screenshots
Add console logs, command transcripts, or screenshots here.
