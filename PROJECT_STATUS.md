# Project Status: Dr. Bemnet Wondimagegnehu Mersha Academic Portfolio

**Date of Confirmation**: November 30, 2026  
**Latest Release**: `0.2.1`  
**Repository**: [https://github.com/itslordknows/bemnet-portfolio](https://github.com/itslordknows/bemnet-portfolio)  
**Production Branch**: `main`

---

## 1. Completed Milestones

- [x] **Production Release `0.2.1` — Profile Refinements & Professional Identity**:
  - Updated professional title to **"Control Engineer & AI Researcher"** and subtitle to **"Multisensory Fusion · Trustworthy AI · Aerospace Systems"** across Hero, Footer, `portfolioData.ts`, and SEO/JSON-LD metadata.
  - Corrected Quantic location to **New York, United States**.
  - Updated AoA sensor fusion project Challenge paragraph.
  - Implemented **`Selected | All`** publication filter (6 provisionally featured papers).
  - Updated public contact email to `bemgett@gmail.com` and location to `Beijing, China`.
  - Prepared typed `personal.cv` slot for future bilingual CV PDFs (no broken links rendered).

- [x] **Production Release — Academic Content Revisions (`227b634`)**:
  - Successfully merged `feature/academic-content-revisions` into `main` with preserved history and zero merge conflicts.
  - Implemented all 14 revisions from Dr. Bemnet's authoritative review document `Comment--portfolio.docx`.
  - **Designation Standardized**: Changed professional designation to **"Multisensory Fusion Researcher"** and subtitle to **"Control Engineer and AI Researcher"** across Hero, metadata, structured data, and footer.
  - **First-Person Bio Updated**: Incorporated Dr. Bemnet's refined two-paragraph research statement.
  - **Appointments & Education Split**: Separated appointments (Postdoc at BIT, Lecturer at AASTU, Lecturer at DBU) from education (EMBA, PhD, MSc, BSc).
  - **Research Projects Updated**: The 6 research initiatives strictly reflect Comment 12 (Challenge, Methodology & Approach, Contribution & Impact).
  - **Publications Isolated**: Dedicated `Publications.tsx` section with 12 verified peer-reviewed articles; removed redundant 4-theme grid.
  - **Teaching Portfolio Streamlined**: 7 unique courses with exact descriptions from Comment 14.
  - **Quality Gates Passed**: Zero TypeScript errors (`npx tsc --noEmit`), zero ESLint errors (`npm run lint`), static production build succeeded (`npm run build`), and zero vulnerabilities on `npm audit`.

- [x] **GitHub Authentication Resolution**:
  - Diagnosed Windows Credential Manager conflict where global credentials defaulted to `Getayawkal-w`.
  - Added dedicated credential entry for `git:https://itslordknows@github.com` with fine-grained PAT configured with `Contents` and `Workflows` write permissions.
  - Successfully pushed code to `origin/main` without leaking secrets in repository files.
- [x] **Autoprefixer Build Fix**:
  - Added missing `autoprefixer: ^10.7.0` to `devDependencies` to resolve previous Vercel CSS post-processing build failures (commit `3b714de`).
- [x] **Security Hardening & Dependency Audit**:
  - Upgraded Next.js to **`15.5.29`** (official security backport addressing critical React Flight protocol RCE, cache poisoning, and DoS advisories).
  - Configured npm `overrides` for `postcss` (`^8.5.33`) and `postcss-selector-parser` (`^6.1.6`).
  - Achieved **`found 0 vulnerabilities`** on `npm audit`.
- [x] **ESLint & CI Non-Interactive Pipeline**:
  - Created `.eslintrc.json` extending `next/core-web-vitals` to eliminate interactive configuration prompts in non-interactive environments.
  - Added `outputFileTracingRoot` in `next.config.mjs` to eliminate multi-lockfile root resolution warnings.
  - Local validation passed: `tsc --noEmit`, `npm run lint`, and `npm run build` all exit code 0.
- [x] **GitHub Actions CI**:
  - Workflow at `.github/workflows/ci.yml` executed on commit `02daa4a` and finished with status **Success** (`conclusion: success`).
- [x] **Vercel Production Deployment**:
  - Automatic deployment completed with status **Success** (`Deployment has completed`).

---

## 2. Production Deployments & URLs

| Project Name | Deployment URL | Status | Notes |
| :--- | :--- | :--- | :--- |
| **`bemnet-portfolio-website`** | [https://bemnet-portfolio-website.vercel.app](https://bemnet-portfolio-website.vercel.app) | 🟢 **Active / Primary** | Verified edge-prerendered live site with full academic content and correct branding. |
| **`bemnet-portfolio`** | [https://bemnet-portfolio.vercel.app](https://bemnet-portfolio.vercel.app) | 🟡 **Active / Alternate** | Builds successfully from current repo. |

> [!WARNING]
> **Vercel Project Disambiguation Note**:
> The alternate project (`bemnet-portfolio`) historically pointed to a different/unrelated deployment. Ensure that future DNS records and custom domain configurations target the primary verified project **`bemnet-portfolio-website`**.

---

## 3. Deferred Follow-Up Items (Post-0.2.1)

1. **Selected Publications Confirmation:** Confirm with Dr. Bemnet whether `Selected` should keep all 6 provisionally featured papers or narrow to 4.
2. **Permanent Name-Based Email:** Confirm if/when to transition `bemgett@gmail.com` to a permanent name-based professional email.
3. **English & Chinese CV PDFs:** Add approved English and Chinese CV PDFs to `public/cv/` and wire `personal.cv`.
4. **Vercel Project Clean-up:** Consolidate or archive the duplicate `bemnet-portfolio` Vercel project.
