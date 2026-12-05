## Summary of Changes

Provide a concise overview of the motivation and changes introduced in this pull request.

### Type of Change
- [ ] :bug: Bug fix (non-breaking change fixing an issue)
- [ ] :sparkles: New feature (non-breaking change adding functionality)
- [ ] :art: CRT styling, theme, or audio enhancement
- [ ] :books: Documentation or governance standards update
- [ ] :hammer_and_wrench: CI/CD, GitHub Pages, or build tooling update

---

## Verification Checklist

Run the full local validation suite before requesting review:

| Check | Command | Status |
| :--- | :--- | :--- |
| **Linter (oxlint)** | `npm run lint` | [ ] Pass |
| **TypeScript Typecheck** | `npm run typecheck` | [ ] Pass |
| **Unit & Smoke Tests** | `npm test` | [ ] Pass |
| **Production Build** | `npm run build` | [ ] Pass |

### Additional Checks
- [ ] No `.env` files, tokens, or secrets were introduced (Gitleaks clean).
- [ ] New or modified VFS/command behaviors are covered by offline deterministic tests in `tests/`.
- [ ] Interactive CRT UI / responsive layout verified in the browser (`npm run dev` or `npm run preview`).

---

## Related Issues / Tickets

Closes #
