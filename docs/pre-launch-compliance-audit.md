# Pre-launch compliance audit

**Jurisdiction focus:** Minnesota / United States  
**Date:** December 7, 2026  
**Site:** Shared Creatives Collective marketing site (this repository)  
**Status:** Engineering audit and narrowly scoped fixes. **Not** a legal certification. Do not publish as counsel-approved without owner approval and legal review.

---

## 1. Inventory and evidence

### Routes observed

| Route | Purpose | Notes |
| --- | --- | --- |
| `/` | Marketing homepage | Hero, Why, Work, Catchphrase, Pricing, FAQ, Contact, Footer |
| `/privacy` | Privacy Notice (draft) | Added in this audit |
| `/terms` | Terms of Use (draft) | Added in this audit |
| `/api/health` (+ `/health`, `/healthz`, `/ping` rewrites) | Health probe | JSON `{ status: "ok" }` |
| `/notes` | Starter demo CRUD | **Redirected to `/`** for public surface; code remains in repo |

### Dependencies with runtime privacy / ops relevance

- **Next.js 16 / React 19** — app hosting, possible server logs
- **`@vercel/otel` via `instrumentation.ts`** — OpenTelemetry registration when deployed on a compatible host; may emit operational telemetry
- **`next/font` (Manrope, Inter, JetBrains Mono)** — fonts loaded through Next font pipeline (typically self-hosted at build)
- **animejs, Prism WebGL, Radix UI** — UI only; no third-party data processors by themselves
- **No analytics, ad, chat, or CRM SDKs** found in application code

### Environment variables

`env.mjs` currently declares **empty** `server` / `client` schemas. No secret env var *names* are required by the app today. Hosting platforms may still inject their own runtime vars outside this file.

### Forms

| Surface | Fields | Actual behavior (post-fix) |
| --- | --- | --- |
| Quote / conversation modal | Name, work email, project description (quote) | Builds a `mailto:hello@sharedcreatives.com` message; **does not POST to our servers** |

Previously the form called `preventDefault` and showed a fake “received” state without transmission. That was corrected.

### Storage

| Technology | Key / name | Purpose | Lifetime |
| --- | --- | --- | --- |
| `localStorage` | `scc-theme` | Light/dark theme | Until cleared |
| Cookies (first-party app-set) | — | **None found** in product code | — |

### Network / third parties (code-level)

- No GTM, GA, Plausible, PostHog, Segment, Meta Pixel, or similar in source
- Contact path uses user email client → `hello@sharedcreatives.com`
- Production host (TBD) and email provider will process technical/message data

### Data map (observed)

| Category | Purpose | Recipients | Retention | Geography |
| --- | --- | --- | --- | --- |
| Inquiry name, email, project text | Respond to leads | SCC inbox handlers; user’s email provider; SCC email provider | Business correspondence practice (owner to confirm) | Likely US; confirm with providers |
| Theme preference | UX | Device only | Until cleared | Local browser |
| Server/request logs & OTel (if hosted) | Operate/secure Site | Host / observability vendor | Per host policy | Per host region |

### Clean-browser verification checklist (manual)

- [ ] Fresh profile: no unexpected cookies before interaction
- [ ] Toggle theme → only `scc-theme` in local storage
- [ ] Submit inquiry → mail client opens; no XHR/fetch of PII to first-party API
- [ ] `/privacy` and `/terms` reachable from footer
- [ ] `/notes` redirects to `/`

---

## 2. Privacy and cookies

### Deliverables

- Draft Privacy Notice at `/privacy` (counsel review required)
- Cookie / similar-tech inventory: **functional localStorage only** in app code
- **Consent banner:** not implemented — optional trackers were **not** found; adding one without trackers would be misleading
- **GPC / sale opt-out:** Site does not sell or share for cross-context ads; notice states this. Revisit if ads/analytics are added
- **Do not invent practices:** Notice describes mailto-based inquiries and theme storage only

### If you add tracking later

Block optional tags until consent where required; update Privacy Notice, inventory, and withdrawal UX before ship.

---

## 3. Website terms and marketing

### Deliverables

- Draft Terms of Use at `/terms` (Minnesota governing-law placeholder for counsel)
- Clarifies: informational pricing ranges, no auto client relationship, IP, acceptable use, limitations

### Claim / marketing risks (owner verification required)

| Claim / pattern | Risk | Action taken / remaining |
| --- | --- | --- |
| “Collective” / “cooperative” language | May imply legal cooperative or membership status | Softened FAQ/Why copy; Terms disclaimer added. Brand name retained — counsel to confirm entity wording |
| “Shared ownership” / equity implications | May overstate legal ownership model | Work & Why copy softened; Terms caveat |
| “Dedicated roster” | May imply W-2 employees on staff | Changed to “Dedicated capacity” |
| Portfolio names (Skater Stats, Verfico, We Bug Out, 2 UR Table) | Publicity / client permission | Copy now notes permissions; **owner must confirm rights** before launch |
| “15+ years” experience | Substantiation | Left in place; **owner should be able to substantiate** |
| Pricing timelines/budgets | Treated as offers | Terms + pricing copy frame as typical ranges / month-to-month |
| Fake form success | Misrepresentation | Fixed to mailto + honest messaging |

---

## 4. Accessibility (WCAG 2.2 AA engineering target)

### Automated (Lighthouse desktop, local `pnpm dev`, 2026-12-07)

- Accessibility score: **100**
- Failures outside a11y category addressed: missing meta description (fixed); missing favicon (app icon added)

### Engineering controls already present

- `lang="en"` on `<html>`
- Landmark labels on navs; section `aria-labelledby` patterns
- Theme toggle named; mobile menu `aria-expanded`
- Anime.js / Prism respect `prefers-reduced-motion`
- Dialog close control and focus styles on form fields (post-fix)

### Remaining manual tests (owner / QA)

- [ ] Full keyboard pass: header, modal trap/restore, accordion, pricing toggle, footer
- [ ] 200% zoom and mobile layouts
- [ ] Contrast sampling on CTA lime vs dark backgrounds in light and dark themes
- [ ] Screen reader spot-check (VoiceOver) of modal and FAQ

This is **not** an accessibility conformance claim or VPAT.

---

## 5. Fixes implemented in this pass

1. `/privacy` and `/terms` draft pages + footer links  
2. Inquiry modal: honest mailto flow, privacy link, close button, focus-visible fields  
3. Softened ownership / roster / cooperative-adjacent marketing copy  
4. `/notes` redirected away from public marketing surface  
5. Homepage meta description + generated favicon icon  
6. Removed duplicate `id="top"` on header (kept on hero)  
7. This audit document  

---

## 6. Owner / counsel open items before production

1. Legal review of Privacy Notice and Terms; confirm entity name, address, and Minnesota venue language  
2. Confirm portfolio publication permissions  
3. Confirm production host, email provider, log retention, and whether OTel remains enabled  
4. Decide real form backend (e.g. ticketed inbox integration) if mailto is insufficient — then update Privacy Notice  
5. Do **not** add analytics until privacy/consent design is updated  
6. Complete manual a11y checklist above  

---

*Prepared as an engineering compliance-support artifact. Not attorney-client advice.*
