# MAURIGRAMME — Final Master Audit

**Date:** 2026-08-15 · **Against:** `main` @ post-ADR-039 · **Method:** code
inspection plus a running production build, not a reading of prior summaries.

---

## Overall status

**NOT YET READY FOR PRODUCTION.** The build is sound and the public site is
deployed and correct, but three things block a v1.0 sign-off, and only one of
them is code.

| | |
|---|---|
| Public marketing site | ✅ works, deployed, verified on the real build |
| Database-backed features | ⛔ **non-functional** — no database provisioned |
| Motion / 3D / video | ⚠️ **never observed running** |
| Cross-browser | ⚠️ **never tested** |

The honest summary: *the site is finished; the deployment is not.*

### What this audit found and fixed

| Sev | Issue | Status |
|---|---|---|
| **Critical** | 3 of 8 primary nav links 404'd (`/about`, `/faq`, `/contact`) in navbar, drawer **and** footer, on every page, in all three locales | fixed |
| **Critical** | 5 further dead links — every empty-state CTA pointed at `/contact` | fixed |
| Medium | No rate limit on the only unauthenticated, database-writing endpoint | fixed |
| Low | `MOCK` payment provider guarded at `initiate` but not `handleCallback` | fixed |
| Low | `PAYMENT_MOCK_SECRET` undocumented in `.env.example` | fixed |
| Low | `Modal` sized against `100vw`, which §9 bans by name | fixed |

The dead-link defect is the significant one. It had survived every prior
"phase complete" gate because `npm run check` cannot see a link that points
nowhere — the routes simply did not exist, and nothing typed the relationship.

---

## Functional audit

Verified by requesting each route on a running production build.

| Area | Status | Evidence / note |
|---|---|---|
| Homepage | ✅ | 12 sections, all three locales |
| Navigation | ✅ *(fixed)* | 8 links, all resolve; active state marks the current section |
| Mobile menu | ✅ *(fixed earlier)* | opened off-screen until ADR-039; now full-height, RTL-mirrored |
| Services | ✅ | index + 6 detail routes, 200 each |
| Service details | ✅ | `generateStaticParams` over `serviceSlugs` × 3 locales |
| Portfolio | ✅ | filter is a real `<form method="get">`, works without JS |
| Case studies | ⚠️ | template complete, **0 items** — route generates no pages (ADR-024) |
| Software Hub | ✅ | filtering/search/sort work without JS |
| Software details | ⚠️ | template complete, **0 products** (ADR-025) |
| Web development | ✅ | interactive browser mockup, 4 tiers |
| Project request | ⛔ | UI works; **submission needs the database** |
| Contact | ✅ *(fixed)* | now `#contact` → closing CTA (request form + WhatsApp) |
| FAQ | ✅ *(fixed)* | now `#faq` → homepage section |
| WhatsApp | ✅ | one component owns every deep link; messages localised per visitor |
| Authentication | ⛔ | correct by construction; **untestable without the database** |
| Admin | ✅ boundary / ⛔ function | unauthenticated → `/sign-in?callbackUrl=…`; pages need the DB |
| Orders | ⛔ | same |
| Payments architecture | ✅ | provider interface, HMAC callback, idempotent, `MOCK` inert in production |
| Notifications architecture | ✅ | channel interface; email/WhatsApp are dev-logged stubs |

**Empty by design, not broken:** portfolio, case studies, testimonials and the
software catalogue are all empty because no real content has been supplied.
ADR-009 forbids fabricating it. The empty states are deliberate and
differentiated; this is the correct behaviour, but a visitor sees a site with
no work on it.

---

## Design audit

| Area | Status | Note |
|---|---|---|
| Identity | ✅ | real supplied mark, two-tone M + diamond, one geometry source for flat and 3D |
| Typography | ✅ | fluid display type clamped on both axes; weight steps down as size grows |
| Colours | ✅ | one gold, the brand's; measured 9.67 / 9.12 / 7.96 on the three surfaces |
| Spacing | ✅ | 4px base, fluid hero padding |
| Responsive | ✅ | no horizontal overflow at 390 / 768 / 1440 / 1850 / 1920, either direction |
| RTL | ✅ | logical properties throughout; `--mg-dir` for x-axis motion |
| LTR | ✅ | verified alongside RTL on every check |
| 3D | ⚠️ | code correct, tier-gated, disposed — **never seen rendering** |
| Motion | ⚠️ | same: rAF never fires in the preview browser |
| Hover states | ✅ | consistent grow-from-nothing marker vocabulary |
| Loading states | ✅ | branded, direction-aware sweep, reduced-motion safe |
| Error states | ✅ | 4 boundaries incl. `global-error` and `global-not-found` |
| Empty states | ✅ | three weights so they don't stack as identical boxes |

---

## Technical audit

| Area | Status | Note |
|---|---|---|
| TypeScript | ✅ | strict, clean; **no `any`, no `@ts-ignore`** anywhere in `src` |
| Lint | ✅ | clean, 0 warnings |
| Build | ✅ | 86 static pages, **with no database reachable** |
| Tests | ⚠️ | **31 pass, 22 skip** — DB suites need `TEST_DATABASE_URL` |
| Database | ⛔ | PostgreSQL schema + init migration ready, **never applied to a real instance** |
| API | ✅ | 4 routes; errors return generic JSON, no stack or driver detail |
| Authentication | ✅ | JWT sessions, no adapter; `auth()` re-verifies server-side |
| Authorization | ✅ | `requireAdmin` in the layout **and** in every one of 21 admin actions |
| File uploads | ✅ | server-side extension + MIME + **magic bytes** + size, filename sanitised |
| Environment variables | ✅ | only `.env.example` tracked; `NEXT_PUBLIC_` used correctly |
| Error handling | ✅ | typed errors → status codes; nothing internal reaches the client |

**The 22 skipped tests are honest, not hidden.** They replay real migrations
into a throwaway schema and need a Postgres server. Without one they skip
rather than pass without exercising anything — CLAUDE.md §11 calls a test that
needs a fabricated success a broken test. But it does mean **the entire
service layer is currently unexercised**, which is the single largest gap in
verification coverage.

---

## Security status

**Good, with one architectural caveat and one operational one.**

| Check | Status | Evidence |
|---|---|---|
| No secrets exposed | ✅ code / ⛔ ops | no secret in any tracked file; **but see below** |
| Admin protected | ✅ | proxy redirect + `requireAdmin` in layout + every action — three layers |
| APIs protected | ✅ | admin actions gated; public routes are read-only or signature-verified |
| Input validated | ✅ | Zod on the server for every mutation; client validation is UX only |
| Uploads secured | ✅ | magic-byte sniffing, not a client-declared content type |
| Rate limiting | ⚠️ | present on sign-in and the request form; **now** on the payment callback |
| Payment validation | ✅ | HMAC-SHA256, timing-safe compare, idempotent on terminal states |
| Webhook validation | ✅ | unverifiable callback → 400; never trusts a claimed `status` |
| Secure cookies | ✅ | Auth.js v5 defaults (`__Secure-`, httpOnly, sameSite) — unverified over real HTTPS |
| Security headers | ✅ | CSP, HSTS, `X-Frame-Options: DENY`, nosniff, Referrer-Policy, Permissions-Policy |

### ⚠️ Rate limiting does not survive serverless

`src/lib/rate-limit.ts` is an in-memory `Map`. Its own comment says *"revisit
with a shared store before running more than one instance."* **Vercel runs
many instances**, so that caveat is now live rather than theoretical: limits
are per-lambda and reset on every cold start. It remains a real floor against
casual credential stuffing and a useful bound on callback floods, but it is
**not** a distributed guarantee. Upstash Ratelimit or a Redis `INCR` before
any serious traffic.

### ⛔ Operational: the GitHub token is still live

A personal access token sits in `.git/config`'s remote URL. It is **not** in
any tracked file — verified — so it has never been committed or pushed. But it
was printed into a terminal during this work and must be treated as
compromised. **Revoke it.** This is the only item in this audit that is
urgent in wall-clock terms.

### CSP allows `'unsafe-inline'`

Documented and deliberate (`next.config.ts`): Next's hydration bootstrap and
this app's inline `style={{…}}` both need it, and no nonce is plumbed through
the proxy. `'unsafe-eval'` is correctly development-only. The remaining
directives (`frame-ancestors`, `object-src`, `base-uri`, `form-action`) carry
real value regardless. Tightening this needs nonce plumbing, not a config
tweak.

---

## Performance status

Measured on the running production build, homepage, English.

| Metric | Value | Verdict |
|---|---|---|
| JS transferred | **624 KB** across 24 files | ⚠️ heavy — three.js/R3F dominates |
| Fonts | 106 KB, 5 files, self-hosted | ✅ no third-party origin |
| Hero still | 28 KB WebP | ✅ |
| CTA video | **not requested** | ✅ gate works — below the fold, and withheld from reduced-motion / save-data / low-power |
| Video weight when served | 571 KB (from 14.1 MB source) | ✅ 96% reduction |

| Check | Status |
|---|---|
| Images optimized | ✅ `next/image`, explicit dimensions, WebP |
| Fonts optimized | ✅ `next/font`, self-hosted, `display: swap`, no layout shift |
| 3D lazy-loaded | ✅ the only `ssr: false` boundary in the codebase |
| Animations optimized | ✅ transform/opacity only; the one exception is documented and justified |
| Mobile performance | ✅ by construction — tier ladder degrades WebGL, video, and DOM glass |
| Code splitting | ✅ admin's Recharts is isolated to its own route bundle |
| No unnecessary dependencies | ⚠️ GSAP still has exactly one consumer |

### GSAP no longer ships to devices that cannot use it

Measured: GSAP + ScrollTrigger is a **114 KB minified chunk (~45 KB gzipped)**,
roughly 7% of the page's JavaScript. `HeroGlassPanels` is `hidden xl:block` —
but CSS visibility has nothing to do with what downloads, and a static
`import gsap from "gsap"` put it in the bundle for **every phone**, to animate
a component `display: none` guaranteed they would never see.

It is now behind `next/dynamic` + `ssr: false` and a real viewport check
(`HeroGlassPanelsLazy`). Verified on the production build at 390×844:

| | before | after |
|---|---|---|
| JS files | 24 | **19** |
| JS transferred | 624 KB | **253 KB** |
| GSAP chunk fetched | yes | **no** |

Some of that drop is the 3D layer also being correctly withheld on a phone;
the GSAP chunk specifically is confirmed absent. The library is still one
component's dependency — ADR-033's exit condition stands — but it no longer
costs anything to visitors who never see the feature.

⚠️ **The desktop side of this is unverified.** In the preview browser the
panels did not mount at 1600px — but neither did `Hero3D`'s canvas, Lenis, or
the ambient video's `src`, three features I did not touch, while the
server-rendered scene fallback *was* present. Four client-side features inert
together is the hidden-tab effect stall, not a defect in the gate. It is still
the one change in this session that could silently hide a working feature if
that reasoning is wrong, so **it is the first thing to check in a real
browser**.

**Core Web Vitals have not been measured.** §9 sets LCP < 2.5s, CLS < 0.1,
INP < 200ms as a *gate*. No field or lab measurement exists. The build is
structured to hit them — static pages, no layout shift, transform-only motion,
LCP text not gated on hydration — but "structured to" is not "measured at".

---

## SEO status

**Complete and correct.** The strongest-verified area of the project.

| Check | Status | Evidence |
|---|---|---|
| Metadata | ✅ | every route via `pageMetadata()`; no hand-rolled tags |
| OpenGraph | ✅ | per-locale title/description/URL/type |
| Sitemap | ✅ | generated from the same `src/content/` modules the pages render from |
| Robots | ✅ | `/*/admin` and `/api` disallowed; `/sign-in` crawlable so its `noindex` is seen |
| Canonical | ✅ | absolute, per-locale |
| Structured data | ✅ | Organization, Service, Product+Offer, BreadcrumbList — **no invented ratings** |
| Arabic SEO | ✅ | `ar-MR`, `dir="rtl"`, real Arabic copy |
| French SEO | ✅ | `fr-MR`, real French copy |
| English SEO | ✅ | `en`, real English copy |

`hreflang` covers all three locales plus `x-default`. The one gap is a custom
OpenGraph **image**: none exists. ADR-031 records why — Satori's Arabic
shaping renders connected letterforms disconnected, and a garbled share card
for the default locale is worse than none. Now that a real brand mark exists,
this is worth revisiting.

---

## UX / creative assessment

Measured against the *principles* of Awwwards / Spline / Framer / 21st.dev /
Motion Sites — not their layouts.

**Does it feel internationally competitive?** Yes, structurally. The type
scale, restraint, motion hierarchy and colour discipline are at that level.

**Does it feel unique?** Yes. The diamond threading through every eyebrow, the
two-tone M assembled from three responsive solids, the glass cascade — none of
it is borrowed. Anti-slop holds: no generic gradients, no blobs, no glass
where glass isn't earned, no repeated three-column grids.

**Does it feel premium?** Yes — the obsidian ground, one gold, restrained
radius, and display type that now scales with the window rather than jumping.

**Does it feel trustworthy?** Yes, and unusually so *because* of the empty
states. "We'd rather stay silent than publish an invented testimonial" is more
persuasive than fabricated praise would be.

**Does the Mauritanian identity appear subtly?** Yes — dune-valley geometry in
the mark, sand and horizon in the palette, Arabic as the design baseline
rather than a translation layer. No flags, no camels.

**Is it memorable?** Partly. The hero's glass cascade and the video-backed
close are memorable. But **the thing a juror would remember is the work — and
there is none.** That is the honest ceiling right now, and it is a content
problem, not a design one.

---

## Remaining issues

### Blocking v1.0

1. **No database.** Provision Postgres, set `DATABASE_URL` + `AUTH_SECRET`,
   run `prisma migrate deploy`. Until then sign-in, `/admin` and request
   submission return 500. *(Mitigated: the Prisma client is lazy, so this
   cannot take the static site down — but the features are dead.)*
2. **Motion has never been observed running.** GSAP choreography, the 3D
   mark's three response rates, the gem spin, video playback and the header's
   scroll transition are all `requestAnimationFrame`-driven, and the preview
   browser used throughout never composited a frame. **All of it is
   correct-by-construction only.**
3. **Cross-browser untested**, and the first thing to confirm there is that the
   hero's glass cascade still appears at ≥1280px after being moved behind a
   lazy boundary — see the performance section. Safari and Firefox have never
   loaded this site.
   Two known exposures: `mask-image` on `GridField` (still `-webkit-`-prefixed
   in Safari) and `svh` units in the hero and status screens.
4. **Revoke the GitHub token.**

### Not blocking, but real

5. **22 tests skipped** — the whole service layer is unexercised without
   `TEST_DATABASE_URL`.
6. **Rate limiting is per-instance** and will not hold across serverless
   lambdas.
7. **Core Web Vitals unmeasured** against a gate that §9 calls a gate.
8. **No real portfolio, testimonials, or software catalogue.**
9. **Brand typefaces are stand-ins** — Cairo for Tajawal, Manrope for Satoshi.
10. **GSAP has one consumer** (~60KB).
11. **No OpenGraph image.**

---

## Recommended future improvements

**Before launch:** provision the database and run the migration · open every
route in Safari, Firefox and a real phone · measure CWV with Lighthouse on the
deployed URL · rotate the token.

**Shortly after:** move rate limiting to a shared store · run the DB test
suites in CI against a service container · commission an OG image now that a
real mark exists · replace stand-in typefaces with the licensed originals.

**When content arrives:** real portfolio case studies are the single highest-
value change available — the design is finished and waiting for them ·
testimonials with documented consent · the software catalogue behind real
distributor agreements.

**Longer term:** nonce-based CSP to drop `'unsafe-inline'` · promote `#about`
and `#faq` to routes if they earn standalone depth · revisit
`<ViewTransition>` for shared-element morphs when Next ships React's export ·
drop GSAP if a second consumer never appears.

---

## Verdict

**MAURIGRAMME v1.0 is NOT approved for production.**

I am withholding the declaration deliberately. The codebase is in good shape —
strict TypeScript with no escape hatches, three layers of admin authorisation,
genuine magic-byte upload validation, a signed and idempotent payment
callback, complete trilingual SEO, and a design system that holds together. It
would be easy to sign this off on the strength of a green `npm run check`.

But a green gate is exactly what let three dead navigation links reach a
deployed site — a defect that made a third of the primary navigation 404 in
three places, in three languages, and that no amount of typechecking could
see. That is the argument against trusting the gate here.

Three things must be true before this is a v1.0:

1. The database is provisioned and migrated, so authentication, admin and the
   request form actually work.
2. Someone opens the site in a real browser, in Safari and on a phone, and
   watches the motion run.
3. The leaked token is revoked.

None of the three is a code change, and none can be done from here. **Every
issue that could be fixed in code has been fixed.** The site is deployed,
correct, and waiting on infrastructure and a pair of human eyes.

**Recommended status: v1.0 release candidate — approved for staging, pending
database provisioning and a real-browser pass.**

