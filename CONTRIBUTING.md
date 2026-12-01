# Contributing to CodeBattle Arena

Welcome! All changes to `main` must go through a **feature/fix branch** and a **Pull Request** reviewed by the Code Owners.

## 👥 Code Owners
- `@Vortex-16` (Vikash)
- `@Rouvik` (Rouvik Maji)
- `@Dealer-09` (Archisman Paul)
- `@PixelPioneer404` (Rajbeer Saha)

---

## 🚀 Contributor Workflow

### 1. Create a Branch from `main`
Never push directly to `main`. Always branch from the latest `main`:
```bash
git checkout main
git pull origin main
git checkout -b feat/your-feature-name
# or: fix/issue-description, docs/topic, refactor/module
```

### 2. Make Your Changes & Run Local Checks
Before pushing, verify syntax, linting, and tests inside `v2.0/`:
```bash
cd v2.0
npm run lint
npm test
```
Make sure `npm run lint` reports **0 errors** and all 10 tests in `npm test` pass.

### 3. Commit Using Conventional Commits
```bash
git add .
git commit -m "feat(aptitude): short summary of what you did"
git push -u origin feat/your-feature-name
```
Supported prefixes: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

### 4. Open a Pull Request to `main`
1. Open a Pull Request targeting **`main`**.
2. **PR Title**: Must follow Conventional Commits (e.g., `feat(arena): add rematch button`).
3. **PR Description**: Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md):
   - Check (`[x]`) at least one **Type of Change**.
   - Check all **Affected Components & Systems**.
   - Write a clear bulleted summary under **Detailed Description of Updates**.
   - Check (`[x]`) the **Tests Passed & Verification Checklist** and paste your test output/screenshots if applicable.

> ⚠️ **Automated Enforcement**: The CI/CD pipeline (`📝 Commit & PR Metadata Validation`) will automatically block PRs with missing descriptions, unchecked types, or unverified test checklists.

---

## 🛡️ Required CI/CD & Security Checks
Every PR to `main` must pass:
- **PR Metadata & Format Validation**
- **ESLint & Server Syntax Verification**
- **Automated Test Suites** (Node 20.x & 22.x with MongoDB)
- **End-to-End API Health & Zero-Leakage Check**
- **CodeQL SAST Security Scan**
- **Gitleaks Secret Scan**
- **Dependency Security Review**
- **1+ Code Owner Approval**
