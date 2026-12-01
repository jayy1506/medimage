# GyaanLab — Security Audit & Remediation Report

**Branch:** `security-remediation`
**Target Stack:** Next.js `16.4.6`, `@opennextjs/cloudflare` `1.20.19`, `wrangler` `4.170.0`, Cloudflare Workers (`gyaanlab`), Render Backend (`https://medimage-v4of.onrender.com`)

---

## 1. Vulnerability Summary (Before vs. After)

| Severity | Before (`npm audit`) | After (`npm audit`) | Before (`--omit=dev`) | After (`--omit=dev`) |
| :--- | :---: | :---: | :---: | :---: |
| **Critical** | 7 | **0** | 3 | **0** |
| **High** | 13 | **0** | 10 | **0** |
| **Moderate** | 16 | **0** | 14 | **0** |
| **Low** | 7 | **0** | 7 | **0** |
| **Total** | **43** | **0** | **34** | **0** |

---

## 2. Resolved Advisories & CVEs / GHSAs

| Package | Advisory / GHSA | Severity | Resolution |
| :--- | :--- | :--- | :--- |
| `next` | `GHSA-h25m-26qc-wcjf`, `GHSA-9g9p-9gw9-jx7f` | Critical / High | Upgraded `next` `14.2.35` → `16.4.6` |
| `@opennextjs/cloudflare` / `@opennextjs/aws` | `GHSA-c7mq-gh6q-6q7c` (SSRF via `/cdn-cgi/image`) | High / Moderate | Upgraded `1.14.0` → `1.20.19` (`@opennextjs/aws` `4.2.1`) |
| `fast-xml-parser` (via `@opennextjs/aws`) | `GHSA-m7jm-9gc2-mpf2`, `GHSA-jmr7-xgp7-cmfj` | Critical / High | Resolved by `@opennextjs/cloudflare@1.20.19` |
| `@aws-sdk/client-cloudfront`, `@aws-sdk/client-sts` | Transitive AWS SDK / Smithy advisories | Critical / Low | Resolved by `@opennextjs/cloudflare@1.20.19` |
| `vitest` / `tinypool` / `vite` / `cross-spawn` | `GHSA-5xrq-8626-4rwp`, `GHSA-5gmw-xhrv-c9v3`, `GHSA-85c8-ppgw-ccpr`, `GHSA-ghv9-86vm-4v8m` | Critical / High | Upgraded `vitest` `1.6.1` → `5.1.2` (dev-only) |
| `wrangler` / `miniflare` / `sharp` / `ws` | `GHSA-36p8-mvp6-cv38`, `GHSA-f88m-g3jw-g9cj`, `GHSA-96hv-2xvq-fx4p` | High | Upgraded `wrangler` `4.49.1` → `4.170.0` |
| `firebase` / `@firebase/*` / `@grpc/grpc-js` / `undici` | `GHSA-m9gg-hp2v-232j`, `GHSA-c76h-2ccp-4975`, `GHSA-g9mf-h72j-4rw9` | High / Moderate | Upgraded `firebase` `10.9.0` → `13.4.0` + `overrides` `@grpc/grpc-js@^1.14.7` |
| `postcss` | `GHSA-6g55-p6wh-862q`, `GHSA-qx2v-qp2m-jg93` | High / Moderate | Resolved via `next@16.4.6` |
| `zod` | `GHSA-mrhx-c7xc-m3w5` | High | Regenerated lockfile with `zod@^4.6.7` |
| `glob` / `minimatch` / `uuid` | `GHSA-3g3m-2fjr-6pw4`, `GHSA-g3hv-75wg-m249`, `GHSA-w5hq-g745-h8pq` | Moderate | Resolved via `@opennextjs/cloudflare@1.20.19` & `wrangler@4.170.0` |
| `katex` / `mermaid` | `GHSA-238p-pmpm-9mq7` | Low | Upgraded `katex` `0.16.9` → `0.19.1`, `mermaid` `10.9.0` → `12.4.0` |

---

## 3. Updated Dependencies

- **Production (`frontend/package.json`):**
  - `next`: `^14.1.4` (`14.2.35`) → `^16.4.6`
  - `@opennextjs/cloudflare`: `^1.14.0` → `^1.20.19`
  - `firebase`: `^10.9.0` → `^13.4.0`
  - `katex`: `^0.16.9` → `^0.19.1`
  - `mermaid`: `^10.9.0` → `^12.4.0`
- **Development (`frontend/package.json`):**
  - `wrangler`: `^4.49.1` → `^4.170.0`
  - `vitest`: `^1.4.0` → `^5.1.2`
  - `@types/node`: `^20.11.30` → `^22.0.0`
- **Overrides (`frontend/package.json`):**
  - `"@grpc/grpc-js": "^1.14.7"` (resolves transitive `@firebase/firestore` advisory `<=1.13.5`)
- **Removed Dependencies:** None (all dependencies are actively used).

---

## 4. Application Security Hardening

1. **HTTP Security Headers & CSP (`frontend/next.config.js`, `frontend/public/_headers`):**
   - Added `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`, and a scoped `Content-Security-Policy` preserving Firebase Auth, Supabase Storage, Pyodide, KaTeX, Mermaid, and Render API connectivity.
2. **Backend Security Hardening (`backend/app/main.py`):**
   - Added FastAPI HTTP security headers middleware (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
   - Disabled `/api/docs` and `/api/redoc` when `ENVIRONMENT=production`.
   - Scoped CORS `allow_origin_regex` to `localhost`/`127.0.0.1` and `*.workers.dev` / `*.onrender.com`, with explicit allowed HTTP methods and headers instead of `["*"]`.
3. **Next.js 16 Compatibility & Safe Dynamic Routes:**
   - Updated `frontend/src/app/course/[moduleId]/quiz/page.tsx` to use `useParams()` and `frontend/src/app/course/[moduleId]/[topicSlug]/page.tsx` to `await params` with a client-side `DualPanelViewerLoader.tsx` wrapper (`ssr: false`).
   - Added `turbopack: {}` in `frontend/next.config.js` and `/*turbopackIgnore: true*/` in `frontend/src/lib/lexi/gemini-pool.ts`.
4. **Secrets Hygiene:**
   - Verified zero API keys or secrets are committed in `wrangler.jsonc`, `next.config.js`, or git history. `.dev.vars`, `.env*`, `.open-next/`, and `.wrangler/` remain gitignored.

---

## 5. Remaining Vulnerabilities & Breaking Changes

- **Remaining Vulnerabilities:** **0** (`found 0 vulnerabilities` on both `npm audit` and `npm audit --omit=dev`).
- **Breaking Changes:** None in application behavior or UI. Note that `firebase@13.4.0` logs `EBADENGINE` warnings on Node 22 (expects Node `>=24.12.0` in its engine metadata), and Next.js 16 prints a deprecation notice for React 18 (supported through Next.js 16).

---

## 6. Verification & Cloudflare Deployment Readiness

| Check | Result |
| :--- | :--- |
| `npm audit` (all deps) | **0 vulnerabilities** |
| `npm audit --omit=dev` (prod deps) | **0 vulnerabilities** |
| `npx tsc --noEmit` | **Passed (0 errors)** |
| `npm test` (`vitest run`) | **Passed (4/4 tests)** |
| `python -m py_compile backend/app/main.py` | **Passed** |
| `npm run build:worker` (`opennextjs-cloudflare build`) | **Passed** (Next.js `16.4.6`, 26 routes, `.open-next/worker.js` generated) |
| `npx wrangler deploy --dry-run` | **Passed** (`wrangler 4.170.0`, `gyaanlab`, `1836.79 KiB` gzip, `nodejs_compat`, `ASSETS`, `WORKER_SELF_REFERENCE`) |

---

## 7. Rollback Instructions

If any issue arises after merging `security-remediation`:
```bash
git checkout main
git revert <merge-commit-sha>
git push origin main
```
Or redeploy the previous commit (`5caacb6`) via Cloudflare Workers & Pages Dashboard → Deployments → Rollback.
