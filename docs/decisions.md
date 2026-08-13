# Decision log

Architectural decisions, newest last. Each records what was decided, why, and
what it costs. Supersede an entry rather than editing history.

---

## ADR-001 — Separate repository from the UI/UX Pro Max toolkit

**Date:** 2026-08-12 · **Status:** accepted

The working directory contained only `ui-ux-pro-max-skill-main`, a third-party
open-source toolkit with its own CI, semantic-release pipeline and npm
package. The master specification says to build "inside the repository", but
that repository is not ours.

**Decision:** MAURIGRAMME is a sibling directory with its own git repository.
The toolkit stays untouched and is consumed as a skill source.

**Cost:** the UI/UX Pro Max skill is directory-scoped to the toolkit folder, so
it does not auto-apply to our files. Mitigated by invoking `search.py` by
absolute path — recorded in `CLAUDE.md` §6.

---

## ADR-002 — Next.js 16.3 with the App Router

**Date:** 2026-08-12 · **Status:** accepted

`create-next-app@latest` produced Next.js 16.3.0 / React 19.2.8 — a major
version past the assistant's training data, which the scaffold flags in
`AGENTS.md`.

**Decision:** stay on 16.3 rather than downgrading to a more familiar 15.x.
The bundled documentation in `node_modules/next/dist/docs/` is authoritative
and was read before any code was written.

**Consequences:** Turbopack is the bundler for dev *and* build, so no webpack
config may be introduced. Request APIs are async-only. `middleware` is
`proxy`. `next lint` is gone. `next/root-params` — introduced in exactly
16.3.0 — is available, and it materially improves the i18n design.

---

## ADR-003 — Native Next.js i18n instead of next-intl

**Date:** 2026-08-12 · **Status:** accepted · **Supersedes:** an earlier
intention to use `next-intl`

Next 16 ships a complete i18n story: `app/[lang]` root parameters, `proxy.ts`
for negotiation, and `next/root-params` for reading the locale anywhere on the
server without prop drilling.

**Decision:** use the framework's own primitives. No i18n dependency.

**Why:** one fewer dependency on the critical path; no compatibility risk
against a framework version released after most libraries were last updated;
dictionaries are plain JSON loaded on the server, so translations never reach
the client bundle.

**Cost:** we hand-roll `Accept-Language` parsing (~15 lines) and pluralisation
rules if they are ever needed. `next/root-params` does not work in Server
Actions or Route Handlers, which is why `getDictionaryFor(locale)` exists
alongside `getDictionary()`.

---

## ADR-004 — Arabic as the design baseline, not a translation

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** `ar` is the default locale; `ar.json` is the dictionary type
source of truth; the site is designed RTL-first and verified LTR second.
Logical CSS properties are used exclusively.

**Why:** retrofitting RTL onto an LTR design produces mirrored-but-wrong
layouts — the failure mode is subtle and expensive to correct late.

**Cost:** contributors must break the `ml/mr/pl/pr` habit. Every visual change
carries a two-direction check.

---

## ADR-005 — `ar-MR` / `fr-MR` as locale tags

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** URLs use short codes (`/ar`, `/fr`, `/en`); the `<html lang>`
attribute and `Intl.*` formatting use `ar-MR`, `fr-MR`, `en`.

**Why:** short URL segments stay clean, while the region tag keeps number,
date and currency formatting correct for Mauritania.

---

## ADR-006 — Unknown locales 404 rather than redirect

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** `/de/anything` resolves to a 404, not a silent redirect to
Arabic. The root layout also calls `notFound()` if an unvalidated locale ever
reaches it.

**Why:** silently serving different content at a requested URL is bad for SEO
and hides routing bugs. The defence in the layout is deliberate redundancy —
if the proxy matcher is ever misconfigured, the failure is loud.

---

## ADR-007 — React Three Fiber, not Spline

**Date:** 2026-08-12 · **Status:** accepted

The specification names Spline as a 3D reference and a possible tool.

**Decision:** use Spline for *design reference only*. Implement in
three.js + React Three Fiber.

**Why:** Spline's viewer is an external hosted runtime — a third-party request
on the critical path, a paid tier for real use, and an opaque bundle. The
brief also demands graceful degradation on mobile and low-power devices, which
requires control over the scene graph we would not have with an embed.

**Cost:** more implementation work than dropping in an embed.

---

## ADR-008 — SQLite in development, PostgreSQL in production

**Date:** 2026-08-12 · **Status:** accepted · **Confirmed by client**

**Decision:** one Prisma schema, `provider = "sqlite"` for local development,
`postgresql` for production. No SQLite-only column types, no Postgres-only
features until the switch.

**Why:** no Postgres, Docker or hosted instance exists in this environment.
Blocking the build on database provisioning buys nothing when the schema is
identical either way.

**Cost:** a migration reset at the provider switch, and a small class of
behavioural differences (case sensitivity, JSON operators) that the schema
constraint above is designed to avoid.

---

## ADR-009 — Placeholder content is visibly placeholder

**Date:** 2026-08-12 · **Status:** accepted

No real logo, portfolio, testimonials or software catalogue exist yet.

**Decision:** build every component against placeholder data isolated in
`src/content/`. Placeholder content is never dressed up as real. **Client
names, testimonials, project outcomes and metrics are never fabricated** — not
even as filler — because a real company site presenting invented social proof
is a factual misrepresentation, not a design placeholder.

**Cost:** the site will look less finished in review than a version stuffed
with plausible fake clients. That is the correct trade.

---

## ADR-010 — UI/UX Pro Max colour and effects output overridden

**Date:** 2026-08-12 · **Status:** accepted

The skill was run with `--design-system --variance 7 --motion 6 --density 4`
against a "premium dark creative agency digital services marketplace arabic
rtl" query. Its palette came back **pink and cyan** (`#EC4899` primary,
`#FDF2F8` background, `#0891B2` accent) with heavy glassmorphism and "ambient
light blobs" in the effects list.

**Decision:** discard its colour system and effects direction; keep its
genuinely useful output.

**Kept:** the Expo-out easing curve `cubic-bezier(0.16, 1, 0.3, 1)`, now
`--ease-out-expo`; the `scale 0.97 → 1.0` press feedback; the "avoid pure
`#000000`" note, which independently confirms obsidian at `#080808`; and the
pre-delivery accessibility checklist.

**Why the override:** the brief specifies obsidian/sand/emerald and explicitly
rejects excessive glassmorphism and floating blobs. `CLAUDE.md` §6 states the
brand system wins on conflict, and requires the override be recorded here.

---

## ADR-011 — Radix for behaviour, our tokens for style

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** use Radix primitives for Dialog (Modal + Drawer), Tabs,
Accordion, Tooltip, Select, Slot and Direction. All visual styling is our own.
Toast is hand-rolled.

**Why:** focus trapping, focus restore, roving tabindex, typeahead and correct
`aria-*` wiring are easy to get subtly wrong and expensive to retrofit.
`DirectionProvider` in particular is what makes popover positioning RTL-aware —
without it, Select and Tooltip open off the wrong edge in Arabic.

Toast is excluded because Radix's is deprecated and the component is a live
region plus a stack — not worth a dependency.

**Cost:** ~49 packages. No runtime styling opinion is imported, so the
anti-slop rule is unaffected.

---

## ADR-012 — Three palette values changed to meet contrast

**Date:** 2026-08-12 · **Status:** accepted

Ratios were computed rather than eyeballed, against `surface-inset` `#1F1F1F`
(the darkest surface body text sits on).

| Token | Proposed | Measured | Now | Measured |
|---|---|---|---|---|
| `text-subtle` | `#7A7A7A` | 3.84:1 ✗ | `#8A8A8A` | 4.77:1 ✓ |
| `status-danger` | `#E5484D` | 4.21:1 ✗ | `#EC5F64` | 5.01:1 ✓ |
| `border-strong` | — | — | `#6E6E6E` | 3.23:1 ✓ |

**Decision:** `accent-technical-deep` `#0F6B4F` (2.54:1) is retained but
reclassified as **structural only** — borders, fills, 3D lighting, never text.
`accent-technical` `#18A879` carries every legible use.

---

## ADR-013 — Touch sizing keyed to pointer type, not viewport width

**Date:** 2026-08-12 · **Status:** accepted

The dense `sm` control size measured 36px, below the 44px touch minimum in
`CLAUDE.md` §9. A width breakpoint would be the obvious fix and the wrong one —
a 1024px touch tablet would still get 36px targets.

**Decision:** `sm` controls grow via the `pointer-coarse:` variant. Dense on a
mouse, 44px on touch, independent of screen size.

**Verified:** four undersized controls at 375px with touch emulation before;
zero after.

---

## ADR-014 — No `100vw`, and headings break long words

**Date:** 2026-08-12 · **Status:** accepted

Two horizontal-overflow defects found during RTL verification at 375px:

1. The toast stack sized itself with `calc(100vw - 2rem)`. `100vw` includes
   existing horizontal overflow, so the stack widened the page and then
   re-measured against its own damage. **Fixed:** span between `start-4` and
   `end-4` on small screens; no viewport units.
2. A long unbreakable token at 48px (`MAURIGRAMME`) exceeded a phone viewport.
   **Fixed:** `overflow-wrap: break-word` on headings, paragraphs and list
   content.

**Rule:** `100vw` is banned in this codebase. Use `100%`, or inset both edges.

**Also fixed:** the skip link used `sr-only`, whose 1px absolutely-positioned
box sits at the inline-start edge and overflows the document in RTL. It is now
parked above the viewport with `-top-16` / `focus:top-0`, which has no layout
footprint in either direction.

---

## ADR-015 — One contour, two renderers

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** the M silhouette is defined once as a vertex list in
`m-contour.ts`. The SVG `d` attribute is generated from it, and the 3D
`ExtrudeGeometry` is built from the same array.

**Why:** a logo that exists twice will diverge. The flat mark appears in the
navbar, favicon and fallback; the extruded one appears in the hero. If someone
adjusts the chamfer in one place only, the brand quietly becomes two brands.

**Cost:** the SVG path is computed at module load rather than being a literal.
Negligible, and it makes the geometry reviewable as numbers.

---

## ADR-016 — Coarse pointer forces the reduced 3D tier

**Date:** 2026-08-12 · **Status:** accepted

**Decision:** any touch-primary device gets `reduced`, regardless of reported
memory and core count.

**Why:** a current phone reports 8 cores and passes every numeric capability
check, but sustained GPU load there is a battery and thermal cost rather than
just a frame-rate cost. It also has no hover position, so the full scene would
be paying for an interaction the visitor physically cannot perform.

---

## ADR-017 — Environment map generated in-scene, never fetched

**Date:** 2026-08-12 · **Status:** accepted

drei's `<Environment preset="…">` downloads an HDRI from a CDN.

**Decision:** build the environment from three `Lightformer`s with
`frames={1}` so it bakes once, locally.

**Why:** a third-party request on the critical path is not acceptable here, and
an HDRI is a large asset for a scene whose lighting is three coloured cards.

---

## ADR-018 — Seeded PRNG for particle placement

**Date:** 2026-08-12 · **Status:** accepted

The React Compiler lint rules reject `Math.random()` during render as impure.

**Decision:** place particles with a seeded `mulberry32`.

**Why:** the rule is right — a re-render would reshuffle the whole field. A
fixed seed additionally makes the composition **reproducible**, so the particle
layout can be art-directed instead of re-rolled on every reload.

**Related:** `useRenderTier` moved from `useState` + `useEffect` to
`useSyncExternalStore` for the same reason — device capability is external
state, and writing it from an effect causes a cascading render.

---

## ADR-019 — `suppressHydrationWarning` on `<html>`, and nowhere else

**Date:** 2026-08-12 · **Status:** accepted

A browser extension injected `webcrx=""` onto `<html>` before React hydrated,
producing a hydration mismatch on every page.

**Evidence it was not our code:** our `<html>` renders exactly four attributes
(`lang`, `dir`, `data-scroll-behavior`, `class`), all derived from static
lookups off a validated root param — nothing time-, locale- or random-dependent.
The same `webcrx=""` mismatch also appeared on **Next.js's own built-in
`DefaultLayout`** for a non-existent route, which our code never touches.

**Decision:** `suppressHydrationWarning` on the root `<html>` element only.

**Why this is safe:** the flag suppresses attribute diffs **one level deep** —
on that element alone, not its subtree. A genuine mismatch anywhere inside the
app still throws. Extensions overwhelmingly target `<html>` and `<body>`
(Grammarly, dark-mode and chat extensions all do), so this covers the real
failure mode without blinding us to our own bugs.

**Explicitly not done:** adding it to `<body>` or to any component. If a
mismatch ever appears deeper, it is ours and should fail loudly.

---

## ADR-020 — Word-level text reveal, never character-level

**Date:** 2026-08-12 · **Status:** accepted

The fashionable version of a text reveal wraps each character in its own
element and staggers them.

**Decision:** `AnimatedText` splits on **words only**.

**Why:** Arabic is cursive. Every glyph joins its neighbours, and giving each
letter its own element breaks those joins — connected script becomes a row of
disconnected shapes. A per-character reveal is not a stylistic choice in this
codebase, it is a rendering bug.

---

## ADR-021 — Scroll-revealed content is force-shown without JavaScript

**Date:** 2026-08-12 · **Status:** accepted

Motion server-renders `whileInView` elements at `opacity:0` — 49 of them on
the homepage. The content is in the HTML (so crawlers and readers see it), but
a visitor whose JavaScript fails or is blocked would get a **blank page**.

**Decision:** a `<noscript>` style block in the root layout forces
`[style*="opacity:0"]` visible.

**Why targeted rather than blanket:** matching Motion's exact inline
declaration leaves intentional decorative opacity — grid overlays at 0.16,
dimmed brand marks — untouched. `main * { opacity: 1 }` would flatten those
into an ugly page.

---

## ADR-022 — Empty states instead of invented content

**Date:** 2026-08-12 · **Status:** accepted · **Extends:** ADR-009

Three homepage sections have no real content: portfolio, software catalogue,
testimonials.

**Decision:** each renders an honest, designed empty state explaining what is
coming and offering the next best action. The arrays in `content/showcase.ts`
are empty; the moment they are filled the empty states disappear on their own
with no component change.

**Testimonials in particular:** a carousel of invented client praise is the
single most damaging thing that could go on this page, and it is the section
most often faked. The copy says plainly that nothing is published until it is
real and consented to — which is more persuasive than manufactured enthusiasm.

**Cost:** the page reads less "complete" in a screenshot than a competitor's
would. That is the correct trade for a real company's real site.

---

## ADR-023 — Service packages are scope tiers, never invented prices

**Date:** 2026-08-13 · **Status:** accepted · **Extends:** ADR-009 · **Confirmed by client**

Phase 04 asked for a "Packages" section on every service page. No price has
been supplied by the client, and ADR-009 already establishes that a real
company's site never presents fabricated facts — a price figure is exactly
that kind of fact, not a design placeholder.

**Decision:** every service shows three tiers (`essential` / `professional` /
`custom`, `src/content/services.ts`). All three list the *same* real
deliverables already in `Service["deliverables"]` — no invented per-tier
feature-gating — and differ only in framing: scope of engagement, not
capability. Each tier's call to action opens WhatsApp with a contextual quote
request instead of showing a number.

**Why:** this is truthful on day one and needs no rewrite once real pricing
exists — a `price` field can be added to the tier data and rendered
conditionally, without touching the page structure.

**Cost:** the packages section reads as "contact for pricing" rather than a
comparable price table, which is a weaker conversion pattern than showing
numbers. Correct trade until real rates are supplied.

---

## ADR-024 — Portfolio case studies are structured for zero real items

**Date:** 2026-08-13 · **Status:** accepted · **Extends:** ADR-009, ADR-022

Phase 05 (portfolio) requires category filtering and `/portfolio/[slug]` case
studies (Challenge / Solution / Process / Result / Gallery). `portfolioItems`
is still empty (ADR-009) — no real project exists to populate any of it.

**Decision:** `PortfolioItem` gained optional `service` (cross-links to the
service that produced the work) and `caseStudy` fields. `/portfolio` filters
by category through a real, shareable `?category=` URL — a Server Component
built from plain `<Link>`s, not client-side state — and falls back to "all"
on an unrecognised value rather than showing a false empty result.
`/portfolio/[slug]`'s `generateStaticParams` iterates the (currently empty)
array, so it generates zero pages today and 404s honestly on any slug.

**Why:** the moment real work is added to `showcase.ts`, the grid, filter and
case-study template all activate with no component change — same pattern as
the homepage portfolio preview.

---

## ADR-025 — Software Hub: typed catalogue, empty by design, admin-ready

**Date:** 2026-08-13 · **Status:** accepted · **Extends:** ADR-009

Phase 06 (Software Hub) requires `/software` and `/software/[slug]` with
category/price/licence/duration filtering, search and sort. No authorised
distributor agreement exists yet — the brief itself forbids cracks, key
generators, licence bypass or pirated software — so there is no legitimate
product to list.

**Decision:** `src/content/software.ts` defines a complete typed
`SoftwareProduct` model (logo, category, version, licence type, duration,
price, availability, overview, features, requirements, screenshots, FAQ) and
a small set of enums (`softwareCategories`, `licenseTypes`, `durations`,
`sortOptions`) that both the content model and the dictionary key off of, so
category/licence/duration labels stay localized rather than hardcoded per
product. `softwareProducts` is empty; `/software` renders the same honest
empty state used for the portfolio and testimonials.

Filtering, search and sort are implemented as a plain `<form method="get">`
— a Server Component, not client state — so every result is a shareable URL
and the page works without JavaScript, matching the portfolio filter
precedent. An unrecognised filter value is dropped rather than producing a
false "no results".

**"Buy now" is conditional on `availability`:** an `in-stock` product shows
"شراء الآن" (opens WhatsApp with a purchase-intent message); a
`made-to-order` or `unavailable` one shows "استفسر عبر واتساب" instead. There
is no cart or checkout yet (Phases 10/13), so every purchase path is a
WhatsApp lead today — but offering "buy now" on stock that is not available
would be exactly the dead-end button the brief prohibits.

**Why:** every field a future admin (Phase 09) will need already exists on
the type, so the marketplace activates the moment real, licensed products are
entered — no component or route change required.

---

## ADR-026 — `/request` validates for real; WhatsApp is the only delivery channel today

**Date:** 2026-08-13 · **Status:** accepted · **Confirmed by client** · **Extends:** ADR-023

Phase 07/12 (web development + the project request form) needs client **and**
server validation, real file-type/size/magic-byte checks, and a success state
— but Phase 08 (database) and no email provider exist yet, so there is
nowhere durable to send a validated submission.

**Decision:** the request form runs full validation both places — Zod on the
client for instant per-step feedback, the same schema again in a Server
Action as the actual security boundary (CLAUDE.md §10: client validation is a
UX affordance, never the control). A client-declared file MIME type is never
trusted; the server sniffs the first bytes against a known signature table.
On success, the validated data (never the raw, unvalidated input) is folded
into one prefilled WhatsApp message — the only real "submit" mechanism that
exists today. The uploaded file cannot travel through a `wa.me` link, so the
success screen tells the requester to attach it there themselves.

**Also decided:** web development package pricing follows ADR-023's pattern
exactly — `startingPrice` is optional per tier; unset today, it shows a quote
CTA instead of "يبدأ من" against an invented number. Budget/deadline bands on
the request form are the *requester's own self-reported range*, not a claim
about MAURIGRAMME's rates, so concrete figures there are not a ADR-009/023
violation.

**Cost:** no admin (Phase 09) has a record of requests until this Server
Action is extended to also persist to the database — until then, a request
that never reaches WhatsApp (network failure, user closes the tab) leaves no
trace. Acceptable for now; revisit when Phase 08 lands.

**Resolved in Phase 08:** `submitProjectRequest` now also persists a
`ProjectRequest` row (and a `File` row via the storage abstraction, if an
attachment was validated) on success. The WhatsApp handoff is unchanged and
still runs regardless — persistence is additive, wrapped in its own
`try/catch`, and a database failure never blocks a validated submission from
reaching WhatsApp.

---

## ADR-027 — Prisma 7 driver adapters; ADR-008's "one schema, two providers" corrected

**Date:** 2026-08-13 · **Status:** accepted · **Supersedes:** part of ADR-008

`npm install prisma` pulled **7.9.1** — released after training data, same
situation `AGENTS.md` already flags for Next.js. Two things ADR-008 assumed
turned out to be wrong once the tool was actually installed:

1. **The connection URL no longer lives in `schema.prisma`.** Prisma 7
   rejects `datasource.url` there outright. The CLI (`migrate`, `generate`,
   `studio`) reads it from a new root `prisma.config.ts` instead; the
   *runtime* client no longer accepts a bare `DATABASE_URL` at all — it
   requires an explicit **driver adapter** instance (`@prisma/adapter-*`)
   passed to `new PrismaClient({ adapter })`. Confirmed by scaffolding a
   throwaway `prisma init` and a real query round-trip before touching the
   project schema, per `AGENTS.md`'s "read the docs before writing code"
   rule — there is no bundled doc for this, so the scaffold *was* the
   documentation.
2. **`datasource.provider` cannot be env-switched.** It must be a literal
   string, resolved when the client is generated — a generated client's
   query engine is compiled for exactly one dialect. ADR-008's "one schema,
   `provider = env(...)`" premise was never actually achievable in Prisma;
   what *is* achievable, and what this project now does, is one schema whose
   *models* stay dialect-neutral (ADR-008's real content: no `String[]`,
   `Json` for list-shaped data, `cuid()` ids), with the provider literal and
   driver adapter changed together at the point of an actual production
   deploy.

**Decision:** `datasource.provider = "sqlite"` today (the only database this
environment can actually run — confirmed via ADR-008's original check,
re-verified: no Docker, no `psql`). `src/lib/prisma.ts` wires
`@prisma/adapter-better-sqlite3`. Moving to PostgreSQL means: change the
provider literal to `"postgresql"`, swap the adapter import to
`@prisma/adapter-pg`, `prisma generate`, and run a fresh `migrate dev`
against the real database — a one-time, documented step, not a runtime
toggle.

**Auth session strategy, decided alongside this:** Auth.js v5 with JWT
sessions, not database-persisted `Session`/`Account`/`VerificationToken`
tables — there are no OAuth providers to support (credentials only), and a
JWT verified server-side on every request already satisfies "never trust
client-side role checks alone." Cost: revoking a single session early
(before its JWT expires) isn't possible without added infrastructure; a
password reset still invalidates future logins immediately since the hash
changes.

---

## ADR-028 — Service layer: dependency-injected Prisma client, tested against real SQLite

**Date:** 2026-08-13 · **Status:** accepted

The brief asks for a "clean API/service architecture" and tests covering
CRUD, authorization, validation, relations and error handling. Two
structural choices make both possible without duplicating logic:

1. **HTTP is a thin wrapper.** `src/app/api/*/route.ts` handlers do exactly
   three things: call `requireAdmin()`/`requireRole()` where a mutation
   needs it, call a function in `src/lib/services/*.ts`, and hand the
   result to `withErrorHandling` (`src/lib/api-response.ts`), which maps
   `ZodError` → 400, `UnauthorizedError` → 401, `ForbiddenError` → 403,
   `NotFoundError` → 404, anything else → 500 without leaking its message.
   All the actual logic — validation, the not-found check, the Prisma
   call — lives in the service function, callable directly from a Server
   Component or a future admin action with no request/response round-trip.
2. **Every service function's last parameter is the Prisma client, defaulting
   to the real singleton** (`db: PrismaClient = prisma`). Production call
   sites never pass it. Tests do: `src/lib/test/db.ts` spins up a
   `:memory:` SQLite database via the *same* driver adapter as production,
   then replays the actual files in `prisma/migrations/` — not a
   hand-maintained copy of the schema — so a test runs against the exact
   DDL production would run. This was chosen over mocking Prisma
   (`vi.mock`) after the mock approach proved fragile to set up correctly
   (hoisting order issues); the DI version is a two-line change per
   function and the tests exercise real SQL, real constraints, and real
   relations instead of a stubbed return value.

**Why not test through the HTTP layer instead:** Next's Route Handlers have
no first-party in-process test harness; standing up a real server per test
run is slower and heavier than calling the service function directly, for
no added coverage — the route handler itself is thin enough that its only
untested surface is the `requireAdmin()`/`withErrorHandling` wiring, which
`src/lib/authz.test.ts` and `src/lib/api-response.test.ts` cover directly.

**Cost:** every new service-layer function must remember the `db` parameter
convention, and only one resource (`Service`) has the full pattern built out
today — the other 17 models have schema and migrations but not yet a
service layer or route handlers. That's deliberate scope for this phase, not
an oversight: the pattern is proven and repeatable, not exhaustively
applied.

---

## ADR-029 — Admin dashboard: shared triggers, one Modal fix, two known content gaps

**Date:** 2026-08-13 · **Status:** accepted

Building CRUD screens for ten resources (services, portfolio, software,
orders, customers, requests, testimonials, FAQ, messages, settings) on top of
Phase 08's service-layer pattern surfaced a few things worth recording.

**Shared, prop-forwarding triggers, not one component per resource.** The
first version had a `CreateServiceTrigger` that only destructured `label` and
dropped every other prop. Radix's `asChild`/`Slot` composition clones its
`onClick`/`ref` onto the *immediate* child's props — a wrapper that doesn't
forward `...props` silently eats them, and the button does nothing (caught
live: the "Add new" button opened no dialog, no console error). Fixed once in
`src/components/admin/triggers.tsx` (`CreateTrigger`/`EditTrigger`, both
spread `...props`) and reused across every resource, so the bug class cannot
recur per-resource.

**`ModalContent` had no `max-height`/scroll.** Forms with 6+ fields (Portfolio,
Software) overflowed the viewport with the Save button below the fold and no
way to scroll to it — a real usability bug on any screen shorter than the
form, not a browser-automation artifact (confirmed: the dialog's own
`scrollHeight` exceeded its `clientHeight` while `overflow` was unset). Fixed
in the shared component (`max-h-[85vh] overflow-y-auto`), so every current
and future modal-based form inherits it.

**`Textarea`/`Input`/`NativeSelect` require a `<Field>` ancestor** — each
calls `useField()` internally and throws `"Form controls must be rendered
inside <Field>"` otherwise. Two standalone `Textarea`s (order notes, request
notes) were written directly in a page without one and 500'd. Fixed, and
verified every other `Input`/`Textarea`/`NativeSelect` call site is wrapped
by grepping the codebase rather than trusting a page-by-page glance.

**Two scope gaps, recorded rather than silently dropped:**

1. **Orders have no `File` relation.** The brief's order-detail spec lists
   "Files" alongside customer/items/price/status/payment/notes/dates, but the
   Phase 08 schema only relates `File` to `ProjectRequest` and `User`. Adding
   it is a real (if small) schema change and was left out of this pass rather
   than rushed in; the order detail page shows every other listed field.
2. **`SoftwareProduct.faq`** (an array of `{question, answer}` objects) is not
   editable through the admin form — every other list-shaped field
   (deliverables, gallery, features, requirements, screenshots) is a
   newline-separated textarea, but a list of *objects* doesn't fit that
   pattern without a repeating sub-form this pass didn't build. It defaults
   to empty on create and is left untouched on update.

**Order status → request status mapping:** the brief asks for "Accept" and
"Reject" actions on a project request, but `RequestStatus` has no dedicated
rejected state. Accept moves a request to `CONTACTED` (the team has picked it
up); Reject moves it to `CLOSED` (not being pursued) — both are also
reachable directly through the same status dropdown every other resource
uses, so nothing is locked behind the shortcut buttons.
