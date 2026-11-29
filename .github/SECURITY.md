# Security Policy

## Supported Versions

The following table indicates which versions of **CodeBattle Arena** are actively receiving security updates and vulnerability patches:

| Version | Supported          |
| ------- | ------------------ |
| 2.0.x (Current) | :white_check_mark: |
| 1.0.x   | :x:                |

---

## Reporting a Vulnerability

We prioritize the security and integrity of CodeBattle Arena, including candidate assessment security, anti-cheat mechanisms, WebSocket communication, and authentication systems.

If you believe you have discovered a vulnerability, **do not open a public GitHub issue**. Instead, follow responsible disclosure procedures:

1. **Private Vulnerability Reporting (Recommended)**:
   Navigate to the repository's **Security** tab, click **Advisories**, and click **Report a vulnerability**. This will open a private, confidential channel directly with repository maintainers.
2. **Alternative Contact**:
   If private reporting is unavailable, contact the team at [security@alpha4coders.dev](mailto:security@alpha4coders.dev) with:
   - Detailed description of the vulnerability.
   - Proof-of-concept (PoC) code or reproduction steps.
   - Potential impact assessment.

---

## Security Response SLA

- **Initial Acknowledgment**: Within 24 hours of submission.
- **Triage & Severity Assessment**: Within 48 hours.
- **Patch Deployment**: Critical vulnerabilities will be patched within 5 business days; high vulnerabilities within 14 business days.

---

## Automated Security Measures in Place

- **CodeQL SAST**: Automated static analysis on all branches and Pull Requests to identify injection, cross-site scripting (XSS), prototype pollution, and authorization flaws.
- **Secret Scanning (Gitleaks)**: Scans every commit and PR to prevent credential leakage.
- **Dependabot & Dependency Review**: Automated weekly scans of all npm packages to eliminate known CVEs.
- **Safe Exam Verification**: Answer evaluation and scoring occur strictly on the backend to prevent client-side answer inspection.
