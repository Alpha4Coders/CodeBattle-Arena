# CodeBattle Arena - GitHub Branch Protection & DevOps Governance

This document outlines the standard DevOps, branch governance, and automated status check configuration required for `main` and production release branches.

---

## 1. Branch Strategy

```
main (Production Protected)
  ▲
  │ (Pull Request via CI/CD gate)
develop (Staging / Integration)
  ▲
  │ (Feature / Fix branch)
feat/* | fix/* | chore/*
```

- **`main`**: Production-ready code only. Direct pushes are disabled. All changes must arrive via verified Pull Requests with passing CI/CD checks.
- **`develop`**: Active integration branch for upcoming releases.
- **Feature Branches**: `feat/<topic>`, `fix/<issue>`, `perf/<module>`, `ci/<workflow>`.

---

## 2. Recommended GitHub Ruleset Configuration (Branch Protection)

Navigate to **Repository Settings** > **Rules** > **Rulesets** (or **Branches** > **Branch protection rules**) and create a rule for `main`:

### Target Branches
- Pattern: `main`

### Core Protection Settings
1. **Restrict Deletions**: Enabled (prevents deleting `main`).
2. **Block Force Pushes**: Enabled (prevents destructive history overwrites).
3. **Require a Pull Request before merging**:
   - Required approvals: **1**
   - Dismiss stale pull request approvals when new commits are pushed: **Enabled**
   - Require review from Code Owners: **Enabled** (enforces `.github/CODEOWNERS`).
   - Require approval of the most recent reviewable push: **Enabled**.
4. **Require Status Checks to Pass before merging**:
   - Status checks must succeed:
     - `📝 Commit & PR Metadata Validation`
     - `🔍 Syntax & Code Quality Verification`
     - `🧪 Automated Test Suites (Node 20.x)`
     - `🧪 Automated Test Suites (Node 22.x)`
     - `🌐 System End-to-End API Health Check`
     - `🔒 Security & Vulnerability Scan`
     - `🚨 Gitleaks Automated Secret Scan`
     - `📦 Dependency Vulnerability Review`
   - Require branches to be up to date before merging: **Enabled**.
5. **Require Conversation Resolution before merging**: Enabled (all review comments must be marked resolved).
6. **Require Linear History**: Enabled (squash merge or rebase merge for clean git history).

---

## 3. Automated GitHub Security Ecosystem

| Security System | Trigger | Purpose |
| :--- | :--- | :--- |
| **Gitleaks** | Every push & PR | Blocks committed API keys, tokens, Clerk secrets, and private keys. |
| **Dependency Review** | Every PR | Blocks new packages with High/Critical CVEs or restrictive licenses. |
| **Dependabot** | Weekly | Automated PRs for outdated or vulnerable npm dependencies and GitHub Actions. |
| **Lint & Syntax (ESLint)** | Every push & PR | Verifies syntax across all JavaScript/Node.js files. |
| **Zero-Leakage Test** | Every push & PR | Asserts that exam question API endpoints never expose `correctOption` in payloads. |
| **Health Check & SDE Tests** | Every push & PR | Spins up test server and live MongoDB container to run 10 integration suites. |
