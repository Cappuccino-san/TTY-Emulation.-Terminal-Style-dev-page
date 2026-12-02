# Security Policy & Vulnerability Reporting

## Overview

**TTY-Emulation (Terminal-Style Developer Page & Blog)** is a client-side React 19, TypeScript, and Vite web application. Even for static frontend applications, we take client-side security seriously—including Cross-Site Scripting (XSS) prevention in markdown rendering, dependency supply-chain hygiene, and secret-free builds.

---

## Supported Versions

Security fixes are applied to the active `main` branch and latest published GitHub Pages deployment:

| Version / Branch | Supported          | Scope |
| ---------------- | ------------------ | ----- |
| `main` (latest)  | :white_check_mark: | Critical, High, Medium |
| Older commits    | :x:                | Unsupported |

---

## Reporting a Security Vulnerability

If you discover a security vulnerability, please **do not open a public GitHub issue**. Responsible private disclosure allows us to validate and ship a fix before public exposure.

### Coordinated Disclosure Procedure

1. **Private Report**:
   - Use [GitHub Private Vulnerability Reporting](https://github.com/Cappuccino-san/TTY-Emulation.-Terminal-Style-dev-page/security/advisories/new) on this repository, or email `njnapoli99@gmail.com` with subject `[SECURITY] TTY-Emulation - <Component> - <Brief Summary>`.

2. **Required Information**:
   - **Affected Component**: (e.g., `src/components/MarkdownViewer.tsx`, `src/commands/commandRegistry.ts`, `src/components/FlightTracker/`, build/workflow pipeline).
   - **Vulnerability Class**: XSS / HTML injection, vulnerable transitive dependency, CSP/clickjacking gap, or CI/CD workflow injection.
   - **Reproduction Steps**: Exact terminal commands, input strings, or browser environment needed to reproduce the issue.
   - **Impact Assessment** & **Suggested Fix** (if available).

3. **Response SLAs**:
   - **Initial Acknowledgement**: Within 48 hours.
   - **Triage & Severity Assessment**: Within 5 business days.
   - **Patch & Coordinated Disclosure**: Within 14 business days for Critical/High issues.

---

## Secure Engineering Practices

- **Automated Secret Scanning**: Full-history Gitleaks scanning runs in GitHub Actions on every push and pull request, paired with local `.pre-commit-config.yaml` hooks.
- **Automated Dependency Hygiene**: Dependabot monitors both `npm` packages and `github-actions` workflows weekly for security advisories and version updates.
- **Strict Static Verification**: CI enforces `oxlint`, TypeScript `tsc -b` typechecking, deterministic offline unit tests, and production bundle verification on every PR.
