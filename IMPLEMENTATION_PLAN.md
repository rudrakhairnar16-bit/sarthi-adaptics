# SAATHI ADAPTICS — IMPLEMENTATION PLAN

**Generated:** 2026-12-15
**Based on:** PROJECT_AUDIT.md
**Approach:** Incremental batches with verification after each

---

## PHASE 1: CRITICAL FIXES (P0/P1) — Week 1

### Batch 1.1: Fix Lint Errors (Blocking)
**Files:** `record-demo.js`, `scripts/create-schema.ts`, `scripts/seed.ts`, `src/app/elder/layout.tsx`, `src/lib/barrier/decide.ts`
**Risk:** Low — mechanical fixes
**Verification:** `npm run lint` → 0 errors

| Task | File | Change |
|------|------|--------|
| 1.1.1 | `record-demo.js` | Convert `require()` to `import` or delete if unused |
| 1.1.2 | `scripts/create-schema.ts` | Convert `require()` to `import` |
| 1.1.3 | `scripts/seed.ts` | Convert `require()` to `import` |
| 1.1.4 | `src/app/elder/layout.tsx` | Move `setMounted(true)` to separate effect or use `useLayoutEffect` |
| 1.1.5 | `src/lib/barrier/decide.ts` | Replace `any` with proper types |

### Batch 1.2: Error Pages (404, 403, 401, 500)
**Files:** New: `src/app/not-found.tsx`, `src/app/forbidden/page.tsx`, `src/app/unauthorized/page.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx`
**Risk:** Medium — new pages, must match design system
**Verification:** Direct URL access to each, check styling + a11y

| Task | File | Requirements |
|------|------|--------------|
| 1.2.1 | `not-found.tsx` | Clear message, Home button, Back button, search link |
| 1.2.2 | `forbidden/page.tsx` | Explain permissions, link to login/dashboard |
| 1.2.3 | `unauthorized/page.tsx` | Login prompt, return to previous |
| 1.2.4 | `error.tsx` | Friendly message, retry button, no stack traces |
| 1.2.5 | `global-error.tsx` | Full HTML fallback, report error button |

### Batch 1.3: Missing Routes
**Files:** `src/app/elder/help/page.tsx`, `src/app/api/health/route.ts`
**Risk:** Low — straightforward implementation
**Verification:** Navigate to `/elder/help`, hit `/api/health`

| Task | File | Requirements |
|------|------|--------------|
| 1.3.1 | `elder/help/page.tsx` | SOS button, emergency contacts, voice fallback |
| 1.3.2 | `api/health/route.ts` | Return `{ status: 'ok', timestamp }` |

---

## PHASE 2: AUTHENTICATION & AUTHORIZATION (P0) — Week 1-2

### Batch 2.1: Auth Foundation
**Files:** New: `src/lib/auth/*`, `src/middleware.ts` (update), `src/app/login/page.tsx`, `src/app/api/auth/*`
**Risk:** High — new system, affects all protected routes
**Approval Required:** Yes — choose provider (NextAuth, Clerk, custom)
**Verification:** Login/logout flow, session persistence, protected routes redirect

| Task | File | Requirements |
|------|------|--------------|
| 2.1.1 | `lib/auth/config.ts` | Auth config with provider, callbacks |
| 2.1.2 | `lib/auth/middleware.ts` | Protect `/caregiver`, `/elder`, `/api/elder/*` |
| 2.1.3 | `lib/auth/session.ts` | Server-side session helpers |
| 2.1.4 | `app/login/page.tsx` | Email/password + magic link, accessible |
| 2.1.5 | `app/api/auth/*` | NextAuth endpoints |

### Batch 2.2: Authorization & Data Isolation
**Files:** `src/lib/db/repo.ts` (add ownership checks), `src/app/api/elder/[id]/*`, `src/app/caregiver/page.tsx`
**Risk:** High — data leakage risk if wrong
**Verification:** Caregiver A cannot access Elder B's data

| Task | File | Requirements |
|------|------|--------------|
| 2.2.1 | `repo.ts` | Add `getElderByCaregiver(caregiverId)` |
| 2.2.2 | API routes | Verify `elderId` belongs to session user |
| 2.2.3 | Caregiver page | Fetch only authorized elder data |

---

## PHASE 3: SECURITY HARDENING (P0/P1) — Week 2

### Batch 3.1: Rate Limiter Production Ready
**Files:** `src/lib/security/rateLimit.ts`, `src/lib/security/index.ts`
**Risk:** Medium — swap storage backend
**Approval Required:** Yes — Redis/Upstash provider selection
**Verification:** Load test, verify headers, cleanup works

| Task | File | Requirements |
|------|------|--------------|
| 3.1.1 | `rateLimit.ts` | Add Redis adapter interface |
| 3.1.2 | `rateLimit.ts` | Implement Upstash Redis client |
| 3.1.3 | `index.ts` | Export `createRateLimiter(config, store?)` |

### Batch 3.2: Security Headers & CSP
**Files:** `src/middleware.ts` (or proxy), `src/lib/security/index.ts`
**Risk:** Low — additive headers
**Verification:** Security headers present in response, CSP nonces work

| Task | File | Requirements |
|------|------|--------------|
| 3.2.1 | `middleware.ts` | Add CSP header with nonces for inline scripts |
| 3.2.2 | `index.ts` | Add `generateNonce()` helper |
| 3.2.3 | Layout | Apply nonce to inline scripts |

### Batch 3.3: CSRF Protection
**Files:** `src/lib/security/csrf.ts` (new), API routes
**Risk:** Medium — must not break forms
**Verification:** Form submissions work, forged requests rejected

| Task | File | Requirements |
|------|------|--------------|
| 3.3.1 | `csrf.ts` | Double-submit cookie pattern |
| 3.3.2 | API routes | Validate CSRF on mutating endpoints |
| 3.3.3 | Forms | Include CSRF token |

---

## PHASE 4: ERROR HANDLING & RECOVERY (P1) — Week 2-3

### Batch 4.1: Global Error Boundary & Toast System
**Files:** New: `src/components/ui/ErrorBoundary.tsx`, `src/components/ui/Toast.tsx`, `src/components/ui/ToastProvider.tsx`
**Risk:** Medium — new components, integration
**Verification:** Throw errors in components, verify boundary catches; trigger toasts

| Task | File | Requirements |
|------|------|--------------|
| 4.1.1 | `ErrorBoundary.tsx` | Class component, fallback UI, error logging |
| 4.1.2 | `ToastProvider.tsx` | Context + reducer, portal to body |
| 4.1.3 | `Toast.tsx` | Success/error/info variants, auto-dismiss, action button |
| 4.1.4 | `layout.tsx` | Wrap children in ErrorBoundary + ToastProvider |

### Batch 4.2: Loading & Empty States
**Files:** New: `src/components/ui/Skeleton.tsx`, `src/components/ui/EmptyState.tsx`
**Risk:** Low — pure UI components
**Verification:** All lists/tables have skeletons, empty states render

| Task | File | Requirements |
|------|------|--------------|
| 4.2.1 | `Skeleton.tsx` | Card, table row, chart, text variants |
| 4.2.2 | `EmptyState.tsx` | Icon, title, description, action button |
| 4.2.3 | Pages | Replace ad-hoc loading with Skeleton |

---

## PHASE 5: NAVIGATION & ROUTING (P1) — Week 3

### Batch 5.1: Navigation Consistency
**Files:** `src/app/layout.tsx`, `src/app/(elder)/layout.tsx`, `src/app/(caregiver)/layout.tsx`
**Risk:** Low — layout updates
**Verification:** Back/forward works, active states, breadcrumbs

| Task | File | Requirements |
|------|------|--------------|
| 5.1.1 | Root layout | Persistent header with logo (links to /) |
| 5.1.2 | Elder layout | Back to home, text size, contrast, language |
| 5.1.3 | Caregiver layout | Navigation tabs, elder switcher |
| 5.1.4 | All pages | Breadcrumbs where depth > 1 |

### Batch 5.2: Route Protection & Direct Access
**Files:** `middleware.ts`, `src/lib/auth/middleware.ts`
**Risk:** Medium — auth integration
**Verification:** Refresh on protected route, direct URL access, unknown routes → 404

| Task | File | Requirements |
|------|------|--------------|
| 5.2.1 | Middleware | Redirect unauthenticated to `/login?redirect=...` |
| 5.2.2 | Middleware | Preserve intended destination |
| 5.2.3 | 404 page | Friendly, search, home link |

---

## PHASE 6: FORMS & VALIDATION (P1) — Week 3

### Batch 6.1: Form Infrastructure
**Files:** New: `src/lib/forms/*`, update existing forms
**Risk:** Low — refactor to shared patterns
**Verification:** All forms validate client + server, preserve input on error

| Task | File | Requirements |
|------|------|--------------|
| 6.1.1 | `lib/forms/validation.ts` | Shared Zod schemas, error formatting |
| 6.1.2 | `lib/forms/hooks.ts` | `useForm` hook with validation |
| 6.1.3 | Forms | Migrate to shared patterns |

---

## PHASE 7: TESTING & QA (P2) — Week 3-4

### Batch 7.1: E2E Tests (Playwright)
**Files:** New: `e2e/*.spec.ts`, `playwright.config.ts`
**Risk:** Medium — new test suite
**Verification:** `npx playwright test` passes

| Task | File | Critical Flows |
|------|------|----------------|
| 7.1.1 | `e2e/auth.spec.ts` | Login, logout, session expiry |
| 7.1.2 | `e2e/elder.spec.ts` | Take medicine, skip, why-skipped |
| 7.1.3 | `e2e/caregiver.spec.ts` | View dashboard, resolve alert |
| 7.1.4 | `e2e/a11y.spec.ts` | Keyboard nav, screen reader, contrast |

### Batch 7.2: Complete QA Pass
**Verification:** Manual test every page, every interaction, every error state

| Checklist | Status |
|-----------|--------|
| All routes accessible | ☐ |
| Auth protects data | ☐ |
| Error pages render | ☐ |
| Forms validate | ☐ |
| Toasts appear | ☐ |
| Mobile layout works | ☐ |
| A11y manual check | ☐ |
| Medical safety review | ☐ |

---

## PHASE 8: PERFORMANCE & PRODUCTION READINESS (P2/P3) — Week 4

### Batch 8.1: Deprecation Fixes
**Files:** `next.config.ts`, `src/middleware.ts` → proxy
**Risk:** Low — config changes
**Verification:** Build succeeds, no deprecation warnings

| Task | File | Requirements |
|------|------|--------------|
| 8.1.1 | `next.config.ts` | Add `turbopack.root`, migrate middleware → proxy |
| 8.1.2 | API routes | Change `runtime = 'edge'` → `'nodejs'` |

### Batch 8.2: SEO & Web Standards
**Files:** `src/app/sitemap.ts`, `src/app/robots.ts`, `public/favicon.ico`
**Risk:** Low — static generation
**Verification:** `/sitemap.xml`, `/robots.txt` accessible

| Task | File | Requirements |
|------|------|--------------|
| 8.2.1 | `sitemap.ts` | Generate from routes |
| 8.2.2 | `robots.ts` | Disallow private routes |
| 8.2.3 | `public/favicon.ico` | Multi-size favicon |

### Batch 8.3: Demo Video (Remotion)
**Files:** `src/remotion/DemoVideo.tsx`, `scripts/render-demo.ts`
**Risk:** Low — creative task
**Approval Required:** Yes — choose lemo-opuscar style
**Verification:** `.mp4` generated

---

## DEPENDENCY GRAPH

```
1.1 (Lint) → 1.2 (Error Pages) → 1.3 (Missing Routes)
                                    ↓
2.1 (Auth) ←─────────────────────────┘
    ↓
2.2 (AuthZ) → 3.1 (Rate Limit) → 3.2 (CSP) → 3.3 (CSRF)
    ↓
4.1 (Error Boundary) → 4.2 (Skeletons)
    ↓
5.1 (Nav) → 5.2 (Route Protection)
    ↓
6.1 (Forms)
    ↓
7.1 (E2E) → 7.2 (QA)
    ↓
8.1 (Deprecation) → 8.2 (SEO) → 8.3 (Video)
```

---

## APPROVALS REQUIRED

| # | Decision | Options | Recommended |
|---|----------|---------|-------------|
| 1 | Auth Provider | NextAuth v5, Clerk, Custom JWT | NextAuth v5 (built-in, free) |
| 2 | Rate Limit Store | Upstash Redis, Vercel KV, In-memory (dev only) | Upstash Redis (serverless, free tier) |
| 3 | CSP Strategy | Strict + nonces, Report-only first | Report-only → Strict |
| 4 | Lemo-Opuscar Style | 88 styles (see audit) | `watercolor`, `ink-wash`, `sketchnote`, `briefing-board` |
| 5 | Deployment Target | Vercel (recommended), Other | Vercel |

---

## RISK REGISTER

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Auth breaks existing flows | Medium | High | Feature flag, gradual rollout |
| Rate limiter Redis fails | Low | High | Fallback to in-memory with warning |
| CSP breaks inline scripts | Medium | Medium | Report-only phase, nonce all scripts |
| E2E tests flaky | Medium | Medium | Retry logic, quarantine flaky tests |
| Medical safety regression | Low | Critical | Dedicated review per batch |

---

## SUCCESS CRITERIA PER BATCH

After **every batch**:
1. `npm run typecheck` ✅
2. `npm test` ✅ (130+ tests)
3. `npm run lint` ✅ (0 errors)
4. `npm run build` ✅
5. Manual verification of affected pages
6. Update PROJECT_AUDIT.md with status

---

## DOCUMENTATION UPDATES

| Doc | When | Owner |
|-----|------|-------|
| PROJECT_AUDIT.md | After each batch | Implementation |
| SECURITY_AUDIT.md | After Phase 3 | Security |
| QA_CHECKLIST.md | After Phase 7 | QA |
| README.md | After Phase 8 | Implementation |
| FINAL_AUDIT_REPORT.md | End | All |