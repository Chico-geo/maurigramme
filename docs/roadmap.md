# Roadmap

Phases run in order. A phase is done when `npm run check` is green **and** the
visual gate in `CLAUDE.md` §11 passes. Do not start a phase before its
predecessor is verified.

Effort is relative, not calendar time: **S** = a session or less, **M** = a
focused session, **L** = multiple sessions.

---

## ✅ Phase 00 — Initialization & audit *(complete)*

Repository audit, Next.js 16 scaffold, locale architecture, documentation set,
quality gate verified end to end.

**Delivered:** `src/app/[lang]` route tree · `src/proxy.ts` locale routing ·
`src/i18n` dictionaries for ar/fr/en · `CLAUDE.md` · `docs/` · typecheck, lint
and build passing · dev server verified in both directions.

---

## ✅ Phase 01 — Design system *(complete)*

Design intelligence run and adjudicated (ADR-010), tokens, trilingual
typography, motion system, RTL foundations, and 15 UI primitives plus the
layout shell.

**Delivered:** three-layer tokens in `globals.css` · IBM Plex Sans Arabic /
Manrope / IBM Plex Mono via `next/font` with per-script leading · four motion
tiers + six keyframes + reduced-motion · `--mg-dir` logical-direction system ·
Button, IconButton, Card, GlassCard, Badge, Field, Input, Textarea, Select,
Modal, Drawer, Tabs, Accordion, Tooltip, Toast · Navbar, Footer, Container,
Wordmark, LanguageSwitcher, MobileNav · placeholder icon + favicon ·
`/{locale}/design` verification route.

**Verified:** contrast computed for every pairing (three values changed to meet
AA), RTL/LTR at 1280 and 375, zero horizontal scroll, zero undersized touch
targets, zero console errors, `npm run check` green.

**Deferred to Phase 03:** Motion (the library), Lenis, Reveal, AnimatedText,
Cursor, Parallax — all scroll- and choreography-dependent, so they belong with
the first real page rather than ahead of it.

## ✅ Phase 02 — Brand identity & 3D *(complete)*

The M contour, the flat mark, and the full 3D layer with its degradation
contract. Documented in [3d.md](./3d.md).

**Delivered:** `m-contour.ts` (one definition, two renderers) · `BrandMark` ·
`Hero3D` · `Scene` · `BrandMark3D` · `InteractiveLight` · `ParticleBackground`
· `SceneFallback` · `useRenderTier` · `/{locale}/brand` verification route.

**Verified:** geometry extrudes cleanly headlessly (13 triangles, no NaN, real
LOD), chunk splitting holds (0 three-chunks on `/design`, 6 on `/brand`), WebGL
2.0 context live, SSR emits the fallback and no canvas, `npm run check` green.

**Not verified:** anything visual. The Browser pane does not composite in this
environment (`requestAnimationFrame` fires 0×), so appearance and frame rate
need a human with a real browser. See 3d.md § Verification.

## ✅ Phase 03 — Homepage *(complete)*

All twelve sections, the motion system, the eight-item navbar with an animated
mobile drawer, and the floating WhatsApp button.

**Delivered:** `SmoothScroll` (Lenis) · `Reveal` / `RevealGroup` / `RevealItem`
· `AnimatedText` · `Parallax` · `MagneticButton` · twelve section components ·
Arabic content modules in `src/content/` · `EmptyState`.

**Verified:** 12 sections render, RTL and LTR, no horizontal scroll at 375 /
768 / desktop, zero undersized touch targets on coarse pointer, zero console
errors, every internal link locale-prefixed, WhatsApp deep links carry
contextual Arabic messages, `npm run check` green.

**Not verified:** the motion itself. The Browser pane does not composite
(`requestAnimationFrame` fires 0×), so scroll reveals, parallax, the magnetic
buttons and the process-line draw are unproven. See 3d.md § Verification.

## ✅ Phase 03b — Homepage visual polish *(gate closed 2026-08-13)*

All twelve sections: hero with the 3D M, trust indicators, services, editorial
portfolio showcase, web development browser mockup, Software Hub preview,
horizontal process, three pillars, testimonials, about, FAQ, final CTA.
Navbar, footer, floating WhatsApp button. Lenis smooth scroll coordinated with
Motion and R3F. Custom cursor, desktop only.

**Verified programmatically:** zero console errors, zero horizontal overflow
at 1440/768/390 in both directions, `dir`/`lang`/`--mg-dir` switch correctly
per locale, 3D hero dynamically imported with `ssr: false`. One real defect
found and fixed: footer sitemap links measured ~21px tall on a coarse
pointer, below the 44px minimum — now `pointer-coarse:py-3`, matching the
`ADR-013` pattern used everywhere else.
**Not independently verified:** the motion itself and 3D visual appearance —
this environment's Browser pane does not composite (confirmed: even the
plain `/design` route, with no 3D, renders corrupted after any interaction),
so `requestAnimationFrame`-driven output cannot be screenshotted here. Needs
a human with a real browser, same limitation already noted for Phases 02–03.

## ✅ Phase 04 — Services *(complete)* — **M**

`/services` index and `/services/[slug]` detail for the six service lines:
hero, features, process (reuses the homepage's five stages), packages,
related work, FAQ, final CTA. Contextual WhatsApp CTA throughout — hero,
every package tier, and the closing CTA all carry a message naming the
specific service. Package pricing is deliberately number-free — see
ADR-023.

## ✅ Phase 05 — Portfolio *(complete)* — **M**

`/portfolio` editorial grid with asymmetric layout, real shareable
`?category=` filtering (Server Component, works without JavaScript),
`/portfolio/[slug]` case-study template (Challenge / Solution / Process /
Result / Gallery). `portfolioItems` is still empty (ADR-009), so the grid and
filter currently render the honest empty state and the case-study route
generates zero static pages — see ADR-024 for how it activates once real
work is supplied.

**Verified:** `npm run check` green (37 static pages, including all 6
services × 3 locales), zero console errors, zero horizontal overflow at
1440/768/390, unknown `?category=` value falls back to "all" instead of a
false empty state, a nonexistent `/portfolio/[slug]` 404s correctly, every
WhatsApp link carries the correct contextual message to `+222 32402012`.

## ✅ Phase 06 — Software Hub *(complete)* — **L**

`/software` marketplace and `/software/[slug]` product detail. Typed
`SoftwareProduct` model (`src/content/software.ts`) with 8 categories,
licence type, duration, price and availability — every field an admin will
need (Phase 09), none of it hardcoded in a component. Filtering by category,
licence, duration and price range, plus search and sort, all through a
`<form method="get">` that works without JavaScript and produces shareable
URLs. Product page: overview, features, requirements, licence information,
screenshots, pricing, FAQ, purchase CTA. "Buy now" only appears on in-stock
items; everything else routes to a contextual WhatsApp inquiry instead of a
dead button. Catalogue is empty until an authorised distributor agreement
exists — see ADR-025 — so both routes currently render the honest empty
state and `/software/[slug]` generates zero static pages.

**Verified:** `npm run check` green, zero console errors, zero horizontal
overflow at 1440/390 in both directions, a nonexistent product 404s
correctly, `dir`/`lang` switch correctly per locale.

## ✅ Phase 07 — Web development *(complete)* — **M**

`/web-development`: hero, a genuinely interactive browser mockup (5 real
example types — corporate, e-commerce, portfolio, dashboard, SaaS — switch
on click, not just a static label list), 4 package tiers (Starter /
Professional / Business / Custom). No final price exists; each tier's
`startingPrice` is optional and shows "يبدأ من" once set, a quote CTA until
then — see ADR-026 (extends ADR-023).

Also delivered early, bundled into this phase per the client's own spec:
**`/request`** (Phase 12's form) — full client + server Zod validation, real
file validation (extension, size, and a magic-byte sniff of the header, never
trusting the client-declared MIME type), a 3-step progressive-disclosure flow
(contact → project details → attachment & review), and a designed success
state. With no database or email service yet, the validated submission is
handed off as one prefilled WhatsApp message — see ADR-026 for the full
reasoning and its cost (no admin-visible record until Phase 08/09 land).

**Verified:** `npm run check` green (46 static pages), zero console errors,
zero horizontal overflow at 1440/390 in both directions, the step-gate
correctly blocks advancement on empty/invalid fields and shows localized
errors, the review step accurately recaps every prior answer, and the
generated WhatsApp message was confirmed end-to-end to contain every
submitted field with resolved (not raw-key) labels.

## ✅ Phase 08 — Backend & data *(complete)* — **L**

Prisma schema for all 18 models (`prisma/schema.prisma`), SQLite in dev —
`provider = "postgresql"` for production is a one-line change plus a driver
adapter swap, not a runtime toggle; see ADR-027 for why. Migrations
(`prisma/migrations/`) and a seed script (`prisma/seed.ts`) that reuses real
content from `src/content/` for services/categories/FAQ, with clearly-fake
transactional fixtures (a test order, request, message) for exercising CRUD
— content migration from `src/content/` to the database as the site's
actual read path is **not** done; the public site still reads static
content modules, only the new `/api/services` surface reads the database.

A full CRUD + service-layer pattern is built and tested for one resource
(`Service`) — `src/lib/services/service-catalog.ts` behind
`src/app/api/services/`, see ADR-028. The other 17 models have schema and
migrations but not yet a service layer; the pattern is proven and repeats
directly.

Secure file storage abstraction (`src/lib/storage/`, ADR from this phase):
local disk today, outside `public/`, swappable for a cloud provider later
without touching callers. Wired into `/request`'s file upload, which now
also persists a `ProjectRequest` row on success — closing ADR-026's noted
gap.

**Verified:** `npm run check` green (typecheck + lint + **30 tests** + build,
53 static pages). Tests cover CRUD, validation, database relations,
authorization (including that a non-admin role is rejected, not just an
unauthenticated request), and error-to-HTTP-status mapping — against a real
`:memory:` SQLite database built by replaying the actual migration SQL, not
a mock. Live-verified in the browser: seeded admin sign-in → `/admin`
access → sign-out → gate re-closes; unauthenticated `POST /api/services`
returns 401.

## ✅ Phase 09 — Admin dashboard *(complete)* — **L**

`/admin` is a real dashboard now: 6 stat cards (revenue, orders, customers,
published projects, new requests, software sales) pulled from live Prisma
aggregates, plus a revenue-over-time line chart and an orders-by-status bar
chart (Recharts, themed off the design tokens, real "not enough data yet"
states rather than an empty chart when the tables are sparse).

Full CRUD (list with search + pagination, create/edit via `Modal`, delete
via a confirmation dialog) for Services (+ inline per-package starting-price
editing), Portfolio, Software, Testimonials, and FAQ — every field in this
tier's brief ("service descriptions, portfolio, FAQ, testimonials, software
products, pricing") is admin-editable with no code change. Customers and
Messages get list + detail (no create/delete — customers register
themselves once auth is customer-facing; messages arrive from `/contact`,
not yet built). Settings is a key-value form (`maintenance_mode` today,
`SiteSetting` ready for more keys later).

The gate: `src/proxy.ts` denies `/admin/*` to non-admins at the server
boundary, `AdminLayout` re-checks with `requireAdmin()` regardless (ADR-006's
redundancy pattern), and every mutating Server Action calls `requireAdmin()`
again independently — a Server Action is its own callable endpoint, not
covered by the page-level gate that happened to render its trigger.

**Two content-editing gaps, not silently dropped — see ADR-029:**
`SoftwareProduct.faq` (array of Q&A objects) isn't editable through this
pass's form; order "Files" aren't supported because `Order` has no `File`
relation in the Phase 08 schema.

**Verified:** `npm run check` green (83 static pages plus 14 new dynamic
`/admin/*` routes, all auth-gated so none prerender). Live in the browser:
full create→list→edit round-trip on Services
(package price, title, deliverables) and Portfolio (category relation,
span, gallery); a real bug caught and fixed along the way — `ModalContent`
had no `max-height`, so 6+ field forms put the Save button below the fold
with no scroll (now `max-h-[85vh] overflow-y-auto`, applies to every modal
sitewide).

## ✅ Phase 10 — Orders *(complete)* — **M**

Order lifecycle `PENDING → CONFIRMED → IN_PROGRESS → REVIEW → COMPLETED`,
plus `CANCELLED`, unchanged from the Phase 08 schema. `/admin/orders` lists
with search + status filter; `/admin/orders/[id]` shows customer, line
items, total, payments, and a status-update form — validated server-side via
the same `requireAdmin()` + Zod pattern as every other mutation, confirmed
live (changed a seeded order's status, watched it persist and the list
re-reflect it via `revalidatePath`). "Files" per order is the one listed
field not yet supported — see ADR-029.

## ⏳ Phase 11 — Authentication — **M**, mostly delivered in Phase 08

Auth.js v5, credentials provider, bcrypt-hashed passwords, JWT sessions
(ADR-027 — no OAuth to support, so no `Session`/`Account` tables). `ADMIN`,
`CUSTOMER`, `PROVIDER` roles on `User.role`; `requireUser()`/`requireRole()`/
`requireAdmin()` (`src/lib/authz.ts`) are the one place anything asks "who is
this" — always by re-verifying server-side, never by trusting a client claim.
Route protection at the server boundary is live (`src/proxy.ts` + the
admin page's own redundant check). **Not built:** password reset — no email
provider exists to deliver a reset link, so this is blocked on the same gap
ADR-026 already named for request notifications, not forgotten.

## ✅ Phase 12 — WhatsApp & request flow *(complete)* — **M**

`/request` shipped early in Phase 07 (ADR-026); Phase 08 closed the gap it
left open — every validated submission also persists as a `ProjectRequest`
row (plus a `File` row if an attachment was included). Phase 09 added the
other half: `/admin/requests` lists every submission with status filtering,
`/admin/requests/[id]` shows the full submission and lets an admin accept,
reject, set any status, or leave an internal note (never shown to the
requester). The WhatsApp handoff is unchanged and still the way a request
actually reaches the team on submission — the admin view is the record of
it, not a replacement for it.

## ✅ Phase 13 — Payment & communication architecture *(complete)* — **M**

Provider-agnostic `PaymentProvider` interface (`src/lib/payments/`, ADR-030):
real `BANK_TRANSFER`/`MANUAL` implementations (admin confirms by hand once
funds are seen), `CARD`/`LOCAL` as documented adapters that throw rather than
fake a redirect, and a `MOCK` sandbox provider (dev/test only) with an
HMAC-verified callback. `PaymentStatus` now matches this phase's brief
exactly — `PENDING / PROCESSING / PAID / FAILED / REFUNDED`. Idempotent
settlement lives in `src/lib/services/payment-catalog.ts`
(`applyPaymentCallback`): a payment already in a terminal state is never
re-applied. `POST /api/payments/callback` is the one HTTP surface a
provider's webhook reaches; covered end to end (success, failure/cancelled,
duplicate, invalid token, unknown reference) in
`src/lib/services/payment-catalog.test.ts` and live-verified against the
running dev server. `/admin/orders/[id]` gained confirm/fail actions for any
non-terminal payment.

WhatsApp's nine hand-rolled `wa.me` anchors across sections/pages collapsed
into `src/lib/whatsapp.ts` (typed `WhatsAppContext`) plus three components in
`src/components/whatsapp/`: `WhatsAppButton`, `WhatsAppFloatingButton`
(formerly `components/layout/whatsapp-button.tsx`), and `WhatsAppServiceCTA`.
A new `orderSupport` message context was added. Every generated link is
unchanged for visitors — this was a consolidation, not a behavior change.

Notification architecture (`src/lib/notifications/`) scaffolded per the
brief: `IN_APP` is real (writes `Notification` rows), wired into
`ORDER_UPDATED`, `PAYMENT_RECEIVED`, and `PROJECT_REQUEST`; `EMAIL` and
outbound `WHATSAPP` (the Business API kind) are documented no-op stubs, same
posture as the `CARD`/`LOCAL` payment adapters — no provider under contract
yet.

**Verified:** `npm run check` green (43 tests, 84 static pages, new
`/api/payments/callback` route). Live in the browser: admin sign-in →
order detail → confirm a pending manual payment → status flips to "مدفوع"
and the action disappears; the callback route exercised directly against the
running dev server for all five required scenarios.

**Cost / left undone:** no checkout UI exists yet to call `initiatePayment`
from — there is no cart or "pay now" button anywhere in the app, so the
provider abstraction's only caller today is the admin manual-settlement
action and its test suite, matching the brief's own scope.

## ✅ Phase 14 — SEO *(complete)* — **M**

`src/lib/seo.ts`'s `pageMetadata()` is now the one function every route's
`generateMetadata` composes through (ADR-031): canonical URL, all-three-locale
`hreflang` alternates, OpenGraph, and a Twitter card, from one
`{ locale, path, title, description }` call — replacing 23 files that
previously hand-rolled a bare `title`/`description` with no canonical or
hreflang at all. The homepage's metadata was static and Arabic-only
regardless of locale (`/fr` and `/en` inherited the Arabic title/description
unchanged) — now locale-aware via `generateMetadata`, sourced from
`dict.meta.tagline`, the one homepage string actually translated in all
three locales. `/admin/*` had no `robots` directive and was indexable
despite the auth gate — fixed with one `robots: { index: false }` on
`admin/layout.tsx`, inherited by all fourteen admin pages through Next's
layout-to-page metadata merge. `/sign-in` is `noindex` but stays crawlable
(not `disallow`ed) so a crawler can actually see and honor that tag.

JSON-LD structured data (`src/lib/structured-data.ts`, `src/components/seo/json-ld.tsx`):
`Organization` on the homepage, `Service` on every service page, `Product`
(with `Offer`, priced in whole MRU) on every software page, `BreadcrumbList`
on every detail page — paired with a new visible `Breadcrumbs` component
(`src/components/sections/breadcrumbs.tsx`), a real `<nav aria-label>`/`<ol>`
trail, not decorative text. Every field is a real, already-known fact — no
fabricated rating or review count (ADR-009's rule extended to structured
data). `src/app/sitemap.ts` and `src/app/robots.ts` generate from the same
`src/content/` modules the pages themselves render from, so a slug can never
exist on one and be missing from the other; portfolio/software sitemap
entries are empty today only because those catalogues are (ADR-024/025).

**Not done:** a custom OpenGraph image — `next/og`'s Satori renderer has
known Arabic letterform-shaping limitations, and a garbled share card for
the default locale was judged worse than a text-only OG tag set. Revisit
once a real brand mark exists.

**Verified:** `npm run check` green. Live in the browser: `/sitemap.xml` and
`/robots.txt` render correctly; a service page's canonical, hreflang,
OpenGraph, `robots` meta, and both JSON-LD blocks confirmed via
`document.querySelector`; `/admin` confirmed `noindex, nofollow`; `/en`
homepage confirmed a fully English/translated title where it previously
leaked Arabic.

## ✅ Phase 15 — Accessibility *(complete, largely inherited)* — **M**

Audited before writing anything, per ADR-031: `:focus-visible` styled
globally (`globals.css`, "never remove it — see CLAUDE.md §6"), a
skip-to-content link in the navbar, `Field` wiring `aria-describedby`/
`aria-invalid`/`role="alert"` since Phase 01, correct heading hierarchy
(`SectionHeader` always emits exactly one `h2` per section, hero sections one
`h1`, card titles nest as `h3`), and `alt` text used correctly throughout
(empty `alt=""` only where an image is redundant with adjacent visible text,
real `alt` everywhere content-bearing). None of it needed rebuilding —
CLAUDE.md's conventions had already forced it in earlier phases. The new
`Breadcrumbs` component follows the same bar: a real `<ol>` of links with
`aria-current="page"` on the active item, no chevron-mirroring logic needed
since a `/` separator reads correctly in both directions under normal bidi
text flow.

## ✅ Phase 16 — Performance *(complete, largely inherited)* — **M**

3D was already fully compliant with CLAUDE.md §9 from Phase 02: the only
`next/dynamic`+`ssr:false` boundary in the codebase (`Hero3D`) is the sole
entry point to the R3F layer, `useRenderTier` resolves once on mount and
degrades to `static`/`reduced` for `prefers-reduced-motion`, `save-data`, low
`deviceMemory`/`hardwareConcurrency`, WebGL failure, and coarse pointers
(touch devices get the reduced tier regardless of reported specs — a battery/
thermal call, not just a frame-rate one). `next/image` usage across the four
files that use it was audited and is correct (explicit `fill` + real `alt`
on content images, `alt=""` on redundant logos). Admin's Recharts usage was
considered for a `next/dynamic` split but skipped — App Router already
isolates it to the `/admin` route's own bundle, so it has zero cost on the
public site's Core Web Vitals regardless. No caching gaps found: public
routes are SSG by default, the two mutating API routes are correctly
uncached. Net effect: no performance code changes were needed beyond what
SEO/accessibility work already touched.

## Phase 17 — Testing — **M**

Dictionary parity across locales, locale routing and redirects, form
validation, admin protection, order state transitions. E2E on the critical
paths.

## ⏳ Phase 19 — Deployment — **M**, preview live

Vercel, PostgreSQL, ADR-038 and ADR-039. The public site is deployed and
serving: 86 static pages across three locales, verified on the deployed build
(locale routing, RTL, fonts, assets, 404). **Not yet done:** provision the
database, set `DATABASE_URL` / `AUTH_SECRET`, run `prisma migrate deploy`, and
promote to production. Until then sign-in, `/admin` and the request form error
while everything else works — the Prisma client is constructed lazily so a
missing database cannot take the whole site down.

Four defects were found only by looking at the deployed build (fluid type,
the hero's first glass panel, the drawer opening off-screen, the crowded
navbar); all fixed, all recorded in ADR-039.

## ⏳ Phase 18 — Final polish — **M**, mostly delivered

Creative-direction pass, ADR-032. **Done:** 404 and error states (all five
files — none existed before), loading state, empty states differentiated so
three identical dashed boxes no longer stack on the homepage, and a
micro-interaction/motion-hierarchy pass (the word-by-word reveal is now an
`h1` device rather than firing on every `h2`; the hero reaches the display
size the type scale was built for; navigation gained active-page marking and
an overlay header). `npm run check` green — 53 tests, clean build.

**Hero creative pass, ADR-033.** GSAP + ScrollTrigger added (cost raised
against §9, accepted) for `HeroGlassPanels` — three optical glass slabs
receding into depth on the inline-end side, with a scrubbed scroll exit, an
idle sheen and cursor parallax, direction-flipped for RTL. Two generated
originals in `public/hero/` (28KB + 3KB) carry the same idea below `xl`.
Nothing was copied from the reference boards; the structure was taken and the
violet palette rejected per §6/§7. **GSAP has exactly one consumer** — if a
second never appears, reimplement in Motion and drop the dependency.

**Not done, and why.** *The hero motion has never been watched running.* The
preview browser ran with `visibilityState: "hidden"`, where
`requestAnimationFrame` does not fire — and GSAP's ticker, R3F's render loop
and Lenis are all rAF-driven. Structure, RTL sign-flipping and the CSS rest
pose are verified; entrance timing, scrub feel, sheen speed and cursor depth
are taste values that have not been seen and should be expected to want
tuning. *Cross-browser check* — not run. The verification here
was a production build driven through one Chromium-based automation surface;
Safari and Firefox have not been touched, and the two things most likely to
differ are untested in both: `mask-image` on `GridField` (still
`-webkit-`-prefixed in Safari) and `svh` units in the hero and status
screens. *Scroll-driven behaviour was not visually verified* — the preview
pane in that session did not composite frames, so IntersectionObserver
callbacks and scroll events were never delivered; `SiteHeader`'s transparent-
to-solid transition is verified only as correct-by-construction, and needs a
real browser pass. The static quality gate at 390 / 768 / 1440 did run
clean in RTL: no horizontal overflow, correct 120px hero at `xl` with
Arabic's 1.3 leading, one `h1` per page, zero dashed empty-state boxes.

---

## Open dependencies on the client

These block completeness, not progress — the build proceeds with placeholders.

| Needed | Blocks | Status |
|---|---|---|
| Logo / brand mark (SVG) | 3D hero, navbar identity | ✅ **supplied and implemented** — ADR-034 |
| Satoshi + Tajawal webfonts | Brand-sheet typography | ⚠️ **stood in** — Cairo for Arabic, Manrope for Latin (ADR-036). Swap in the licensed originals via `src/lib/fonts.ts` alone |
| French / English copy | Phases 03–07 | ✅ **done** — every content module is trilingual (ADR-036) |
| Real portfolio work | Phase 05 credibility | ❌ not supplied |
| Real testimonials | Phase 03 §09 | ❌ not supplied — will not be fabricated |
| Authorised software catalogue | Phase 06 | ❌ not supplied |
| Production database | Phase 08 deploy | ⚠️ **schema ready, not provisioned** — PostgreSQL everywhere (ADR-038), one init migration generated. Needs a real instance + `DATABASE_URL` / `AUTH_SECRET` set in Vercel, then `prisma migrate deploy` |
| Deployment target | Phases 13–16 | ✅ **Vercel** — `chico-s-projects13/maurigramme`, deploying to preview. Production promote is `vercel --prod` once the database is wired |
