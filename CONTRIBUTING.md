# Contributing

Thank you for your interest in contributing to **TTY-Emulation // Terminal-Style Developer Page & Blog**!

## Development Workflow

1. Fork the repository and create a short-lived branch off `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Verify your changes before committing:
   ```bash
   npm run lint
   npm run build
   ```

## Commit & Pull Request Guidelines

- Use **Conventional Commits**: `<type>(<scope>): <imperative summary>` (e.g., `feat(shell): add history search`, `fix(crt): clamp degauss wobble`).
- Keep PRs focused and include verification steps in the PR template.
- Never commit `.env*` files, credentials, or `dist/` build artifacts.
