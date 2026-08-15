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

---

## ADR-030 — Payment provider interface; WhatsApp and notifications generalised

**Date:** 2026-08-13 · **Status:** accepted

Phase 13 (payment architecture), pulled forward alongside a pass on the
communication layer the same brief asked for.

**`PaymentProvider` (`src/lib/payments/`) is an interface, never a hardcoded
integration** — exactly what `docs/architecture.md` already committed to
before Phase 08. `initiate()` can only ever return `PENDING` or
`PROCESSING`; nothing in this codebase can fabricate a `PAID` status, per
the brief's explicit "do not fake successful payment." `BANK_TRANSFER` and
`MANUAL` are real (no hosted flow — an admin confirms once funds are
actually seen, via `src/lib/admin/payment-actions.ts`). `CARD` and `LOCAL`
are documented adapters that throw `PaymentProviderUnavailableError` rather
than pretend a processor exists — no contract with one has been signed, same
posture as every other "not supplied yet" gap in this project (ADR-009,
ADR-023, ADR-025). `MOCK` is a sandbox provider, selectable only in
development, that stands in for a real hosted processor's webhook: its
callback is HMAC-signed and verified in `src/lib/services/payment-catalog.ts`
(`applyPaymentCallback`), which is also where idempotency lives — a payment
already in a terminal status (`PAID`/`FAILED`/`REFUNDED`) is left alone
rather than re-applied, so a provider retrying a webhook can never
double-fire a "payment received" notification. `POST /api/payments/callback`
is the one HTTP surface this reaches; `src/lib/services/payment-catalog.test.ts`
exercises all five scenarios the brief named (success, failure/cancelled —
there is no dedicated `CANCELLED` status, so a cancelled checkout reports as
`FAILED`, same terminal state as any other non-payment outcome — duplicate,
invalid token, unknown reference).

**`PaymentStatus` changed from the Phase 08 schema's `PENDING / CONFIRMED /
FAILED / REFUNDED` to `PENDING / PROCESSING / PAID / FAILED / REFUNDED`** to
match this phase's brief exactly. Under SQLite, Prisma enums compile to a
bare `TEXT` column with no DB-level constraint, so the rename produced zero
migration DDL — but it silently orphaned every already-seeded row still
holding the string `"CONFIRMED"`, which then failed at read time with a
Prisma enum-parse error the moment the admin order page tried to load one.
Fixed by updating `prisma/seed.ts` and hand-correcting the already-seeded dev
row; a production deploy on a schema that had really shipped `CONFIRMED`
would need a real data migration, not just a client regenerate — worth
remembering the next time a "just a rename" enum change looks free.

**WhatsApp is now one small system, not nine ad-hoc anchors.** Every
`<a target="_blank" rel="noopener noreferrer" href={whatsappLink(...)}>` that
had been hand-rolled per section (final CTA, product pricing/card/hero,
service hero/CTA/packages, web packages, portfolio case-study, request
success) now goes through `src/lib/whatsapp.ts`'s typed `WhatsAppContext`
union and one of three components in `src/components/whatsapp/`:
`WhatsAppButton` (generic, context-driven), `WhatsAppFloatingButton` (the
sitewide floating contact, moved out of `components/layout/`), and
`WhatsAppServiceCTA` (the recurring icon+label "talk to us about this
service" pattern). A new `orderSupport` message context was added for the
one case that had no prior call site. No behavior changed for a visitor —
every generated `wa.me` link is byte-identical to what it replaced — this
was purely collapsing nine copies of the same boilerplate into one.

**Notification architecture (`src/lib/notifications/`) is scaffolded, one
channel deep.** `IN_APP` is real — it writes `Notification` rows and is
wired into `ORDER_UPDATED` (admin status changes), `PAYMENT_RECEIVED` (the
callback route, on a settled `PAID`), and `PROJECT_REQUEST` (every admin
gets notified, not the requester — there is no requester account for a guest
submission). `EMAIL` and `WHATSAPP` (the outbound Business API kind, not the
`wa.me` deep links above) are documented no-op stubs, matching the
`CARD`/`LOCAL` payment posture: no provider is under contract, so nothing
pretends to send. `notify()` fires every channel in parallel and swallows a
single channel's failure rather than letting a notification's own
plumbing fail the mutation that triggered it.

**Cost / left undone:** no checkout UI exists to call `initiatePayment` from
— nothing in this codebase has a cart or a "pay now" button yet, so the
provider abstraction currently has exactly one caller (the admin manual
confirm/fail action) plus its test suite. That matches the brief's own scope
("implementations for bank transfer and manual confirmation; card and local
payment left as documented adapters") but is worth naming so a future phase
doesn't assume a payment flow exists where there is only the interface for
one.

---

## ADR-031 — SEO metadata centralised; performance and accessibility largely inherited, not rebuilt

**Date:** 2026-08-13 · **Status:** accepted

Phase 14/15/16 work (SEO, performance, accessibility), done together since the
brief bundled them and the audit for one kept surfacing evidence for the
others.

**SEO was the real gap; performance and accessibility were mostly already
there.** Auditing before writing anything found: `:focus-visible` styled
globally, a skip-to-content link, `Field` wiring `aria-describedby`/
`aria-invalid`/`role="alert"` since Phase 01, correct heading hierarchy
(`SectionHeader` always emits one `h2`, hero sections one `h1`, card titles
`h3` nested under it), meaningful vs. empty `alt` used correctly (`alt=""` on
a logo redundant with adjacent visible text, real `alt` on content images),
and 3D already lazy-loaded/`ssr:false`/tiered by device capability
(`useRenderTier`, Phase 02). None of that needed rebuilding — CLAUDE.md's
conventions had already forced it. What genuinely didn't exist: canonical
URLs, hreflang, OpenGraph, structured data, a sitemap, and a robots file —
`NEXT_PUBLIC_SITE_URL` was declared in `.env.example` since Phase 08 and
never once read.

**`src/lib/seo.ts`'s `pageMetadata()` is the one function every route's
`generateMetadata` now calls**, rather than 23 files each hand-rolling a
`title`/`description` pair (the pre-existing state — audited by grep, every
one of them did exactly that with zero canonical/hreflang/OG). It composes
canonical, all-three-locale hreflang (`alternates.languages`, keyed by the
same `localeTag` used for `<html lang>`), OpenGraph, and Twitter card from
one `{ locale, path, title, description }`. Title composition moved here too
— pages now pass their own short title, `pageMetadata` appends " — MAURIGRAMME"
once, instead of the prior inconsistent per-file string interpolation (and
instead of a Next.js `title.template`, which would have double-suffixed
every page that still built its own full title during the transition).

**The homepage had no locale-aware metadata at all** — a static `export const
metadata` with an Arabic title and `hero.subtitle` (Arabic-only content) as
the description, applied unchanged to `/fr` and `/en`. Fixed by converting to
`generateMetadata` and switching the description to `dict.meta.tagline` — the
one homepage string actually translated in all three locales; `hero.subtitle`
still is not (roadmap's "Open dependencies": FR/EN copy not supplied), so
using it would have reintroduced the same bug in a different field.

**`/admin/*` was indexable.** Fourteen admin pages had no `robots` directive,
so the root layout's default (indexable) applied — the auth gate blocks a
crawler from seeing content, but nothing stopped the URLs themselves from
being indexed. Fixed with one `robots: { index: false, follow: false }` on
`admin/layout.tsx`; Next's metadata resolution merges from layout down to
page, so all fourteen inherit it without editing each file. `/sign-in`
similarly is now `noindex` (but not `disallow`ed in `robots.ts` — a page
needs to stay crawlable for a search engine to actually see and honor a
`noindex`; `/admin` and `/api` have no such meta-tag recourse, so those are
`disallow`ed instead).

**Structured data is real facts only, same rule as visible copy (ADR-009).**
`Organization` (homepage), `Service` (service pages), `Product` with `Offer`
(software pages — priced in whole MRU, no fabricated currency conversion),
and `BreadcrumbList` (every detail page, paired with a new visible
`Breadcrumbs` component) — no invented rating, review count, or founding
date anywhere. `sitemap.ts` generates from the same `src/content/` modules
the pages render from, so a slug can never exist on one and not the other;
portfolio/software entries are currently empty because the underlying
catalogues are (ADR-024/025) and need no code change once real items land.

**Not done:** a custom OpenGraph image. `next/og`'s Satori renderer has known
Arabic-shaping limitations (connected letterforms can render disconnected),
and shipping a garbled share card for the default locale was a worse outcome
than a text-only OG tag set with no image — revisit once a real brand mark
exists to render instead of typeset Arabic.

---

## ADR-032 — Creative polish: missing states built, repeated absences differentiated, motion hierarchy restored

**Date:** 2026-08-14 · **Status:** accepted

A creative-direction pass over the finished product. No architecture changed
and no features were added; the brief was explicitly to polish. Four things
were wrong enough to matter, and the rest of the audit is recorded here as
*deliberately not changed* so the next pass does not relitigate it.

**The app had no loading, error, or 404 states at all.** Not a styling gap —
the files did not exist, so every one of those paths fell through to Next's
own unstyled output. Now: `[lang]/not-found.tsx`, `[lang]/error.tsx`,
`[lang]/loading.tsx`, `global-error.tsx`, and `global-not-found.tsx`. They
share a new `StatusScreen`, which reuses the hero's masked grid and pooled
key light so a dead end still reads as MAURIGRAMME rather than as the server
talking. The segment-level 404 is wrapped in the real navbar and footer — a
visitor who lands there by a stale link should be one click from anywhere,
not stranded.

**Two 404 files are needed, not one, and the reason is this app's shape.**
`[lang]/not-found.tsx` alone was verified insufficient: it catches
`notFound()` thrown inside a segment that *matched* (an unknown service slug
renders it correctly, in the visitor's locale), but a URL matching no route
at all never reaches a layout, and kept falling through to Next's default
404. Next's own docs name this case — "your root layout is defined using
top-level dynamic segments (e.g. `app/[country]/layout.tsx`), which makes
composing a consistent 404 page harder" — which is exactly
`app/[lang]/layout.tsx`. Hence `app/global-not-found.tsx` and
`experimental.globalNotFound: true` in `next.config.ts`. It bypasses the root
layout, so it supplies its own document, stylesheet and fonts, and renders in
Arabic because there is no locale segment to trust; `proxy.ts` redirects
unprefixed paths to a locale first, so most real 404s still land on the
localized one. Enabling an experimental flag is a real cost and is recorded
here deliberately — the alternative was shipping an unstyled framework page
as the site's 404.

`global-error.tsx` is the one place in the codebase that inlines its own
structure instead of composing. Because `[lang]/layout.tsx` *is* the root
layout, a failure there means no `<html>` was emitted, so this file supplies
its own document and imports `globals.css` directly — and every additional
import at that point is another thing that can fail on the way to showing a
readable message.

**Error-boundary strings live outside the i18n dictionaries, on purpose.**
`src/content/error-messages.ts`. The boundaries are Client Components:
`next/root-params` throws there and `getDictionary()` is server-only, and
importing the JSON statically would ship all three locales' full message
files to every page. The deeper reason is that an error boundary must not
depend on the layer it is reporting on — if a dictionary import is what
failed, a boundary that needs a dictionary renders nothing. These strings are
therefore *not* duplicated in the JSON files; this file is their only home.

**Three identical dashed boxes were stacking on one page.** `portfolioItems`,
`softwareProducts` and `testimonials` are all empty (ADR-009/024/025 — and
they should stay empty until real content exists). But rendering the same
`EmptyState` for all three meant the homepage showed the same dashed
rectangle three times in one scroll, which reads as an unfinished template
rather than as a deliberate position. The copy is unchanged and still plainly
honest; only the weight varies now:

- `statement` (testimonials) — no box at all. "We prefer silence to an untrue
  testimonial" *is* the argument, so it is set at display scale and allowed to
  be the loudest thing in its section.
- `quiet` (software) — a hairline-topped note. That section already carries
  the bordered legal notice; a second panel underneath was just another box.
- The portfolio absence is now drawn as the grid itself — ghost cells in the
  real asymmetric span map, with the copy over them. The frame is built and
  waiting, which is a truer and more confident statement than an apology in a
  rectangle.

**A real bug surfaced while doing it:** `/portfolio` showed "no results" copy
even when the catalogue was simply empty, so a visitor who had touched no
filter was told their filter matched nothing. Those are two different
absences and now render as such — and the placeholder badge is only applied
to the genuine placeholder case, never to a filter result (ADR-009).

**The word-by-word reveal had become wallpaper.** `AnimatedText` was firing on
every `h2` through `SectionHeader` — roughly ten times on the homepage. It is
the loudest text device the site has, and using it everywhere meant every
section announced itself as importantly as the hero. It is now an `h1`
device, plus the two closing CTAs as a deliberate bookend; section headings
use the existing `Reveal` instead. Reusing `Reveal` rather than adding a
variant to `AnimatedText` keeps one owner for that motion.

**`AnimatedText` defaults to `animate` rather than `whileInView` for `h1`.** A
page's top heading is above the fold by definition and is almost always the
LCP element; gating it on intersection left it at `y: 110%` — visually empty —
until hydration ran, so a slow bundle delayed the largest paint for no
benefit. The element was never off-screen.

**The hero now reaches the display size the scale was built for.**
`--text-7xl` is commented "120 — hero, xl screens" and was never referenced
anywhere, so the headline topped out at 88px; on a 1440+ canvas that left the
copy floating in a third of the frame with the 3D object carrying the
composition alone.

**Navigation gained the two things it was missing.** An eight-item nav with no
current-page indication is a real orientation cost — `NavLinks` is a client
leaf (the rest of the navbar stays on the server) that marks the active item
with both a rule and `aria-current="page"`, matching a section's whole subtree
but the home link only on its exact path. And `SiteHeader` starts transparent
on `overlay` pages: a translucent strip with a hairline under it, laid across
the hero from the first frame, cropped the composition before the visitor had
seen it. It resolves to the solid surface once there is content passing
underneath. Server children are passed through as a prop, so the nav itself
never enters the client bundle. The scrolled state is read with an
IntersectionObserver on a zero-layout sentinel rather than a `scroll`
listener: Lenis drives this page from a rAF loop, so scroll events arrive at
animation frequency and each one would force a `scrollY` layout read on the
main thread during the interaction that most needs to stay smooth. Without
JavaScript the observer never runs, so a `<noscript>` rule withdraws the
transparent state — it is the enhancement, and a permanently transparent bar
over scrolling content is worse than no effect at all.

**`GridField` extracted.** The masked grid was hand-copied in the hero
fallback and the closing CTA, and the status screens would have been a third.
Three tuned copies of the same six lines drift.

**Deliberately not changed.** The anti-slop brief was already satisfied by the
existing token layer and its rules — there are no generic gradients, no
blobs, no glass, radius is already restrained by design (`docs/design-system.md`),
and section backgrounds already alternate rather than repeating one card
grid. The RTL discipline (logical properties throughout, `--mg-dir` for
x-axis motion, mirrored directional icons), the reduced-motion tiers, and the
3D degradation ladder are all correct and were left alone. The one new
animation, `mg-sweep`, follows the same rule: transform-only, and its
direction multiplied by `--mg-dir` so the loading bar travels the way Arabic
reads.

**Still blocked on the client, not on code.** The single largest thing
standing between this and a showcase submission is not design: it is that
there is no real portfolio work, no real testimonials, no supplied brand
mark, and no French or English homepage copy (roadmap "Open dependencies").
The empty states are now good enough to be defensible, but a jury judges the
work shown, and there is none to show yet. That is a content dependency and
will not be solved by fabricating it (ADR-009).

---

## ADR-033 — GSAP added for the hero glass cascade; hero assets generated, not sourced

**Date:** 2026-08-14 · **Status:** accepted

A creative pass on the hero, briefed against reference sites (motionsites.ai)
and two Pinterest boards.

**GSAP is a third animation system, and that cost was accepted deliberately.**
`motion` (Framer) already drives every entrance in this codebase and Lenis
drives the scroll; GSAP + ScrollTrigger adds roughly 60KB gzipped on top. That
was raised before any code was written, against §9's requirement that no
animation library is added without a stated reason and a look at its cost, and
the call was to proceed. The reason it earns its place in the one component
that uses it: `HeroGlassPanels` needs an entrance, a scrubbed scroll exit, an
idle sheen loop and a cursor parallax *on the same elements*, switched off
together by one `matchMedia` gate, with `gsap.context` reverting all of it on
unmount. Motion can do each of those; doing all four as one coordinated unit
is what GSAP is actually better at. **It is imported by exactly one component**
— if a second use does not appear, the honest move is to reimplement this one
in Motion and drop the dependency.

**ScrollTrigger is bridged to Lenis rather than left to guess.** ScrollTrigger
samples on the native `scroll` event while Lenis advances the page from its own
rAF loop, so a scrub can trail the page by a frame. `src/lib/lenis-registry.ts`
publishes the live instance so `ScrollTrigger.update` can be called from
Lenis's own callback. A registry, not context or a prop: `SmoothScroll` sits at
the top of each page and the consumer is deep in the tree, and this keeps GSAP
out of `SmoothScroll`'s import graph so pages with smooth scroll but no GSAP
work do not pull ScrollTrigger into their bundle.

**Nothing was copied from the references.** The Pinterest images and the
"lets corn" services slide are another agency's copyrighted artwork, and this
is a real company's site — they were used as reference for *principles*
(§6: "references are for principles only"), specifically layered optical glass
receding into depth. The reference palette is violet; §6 bans generic
purple/blue gradients and §7 fixes the brand on champagne and emerald, so the
structure was taken and the colour rejected. That is the difference between an
original composition and a reproduction of someone else's deck.

**The two hero assets are generated originals, not stock.**
`public/hero/glass-cascade.webp` (28KB) and `public/hero/sheen.webp` (3KB),
generated to brand-palette prompts and compressed from 2.7MB of source PNG —
a 1.5MB PNG on the hero would have destroyed the LCP budget on its own. The
sheen is a reflection band that travels across each slab; the cascade still
covers below `xl`, where the DOM panels are not mounted. Three blurred,
`backdrop-filter` composited layers on a phone GPU is a worse trade than one
small image, and the copy column and the cascade both want the same 300px
below `xl` anyway.

**Two real bugs, both found by testing rather than by reading.**

*CSS and GSAP were fighting over one `transform`.* The resting cascade pose was
written as an inline `transform` and GSAP then animated the same element: GSAP
parsed the combined `rotateX`/`rotateY` matrix, decomposed it, and wrote it
back with a spurious ~1.4° Z-rotation — every slab silently skewed off-axis.
Fixed by splitting the concern in two: a wrapper carries the CSS rest pose,
GSAP animates the child from a clean identity transform.

*`rotateX`/`rotateY` are not GSAP's property names.* GSAP read them as the
standalone CSS `rotate` property and warned, repeatedly, that it could not
revert them on unmount — a real leak across the conditional mount. The
canonical names are `rotationX`/`rotationY`.

**Verification limit, stated plainly.** The preview browser in this session ran
with `visibilityState: "hidden"` and `requestAnimationFrame` never fired.
GSAP's ticker, R3F's render loop and Lenis are all rAF-driven, so **none of
this motion was watched running**. What was verified: `npm run check` green,
React hydrates, the panels and their CSS rest transforms are correct and
direction-flipped for RTL, no horizontal overflow at 390/768/1440, and the
assets are the sizes claimed. The choreography itself — entrance timing, scrub
feel, sheen speed, cursor depth — is unverified and needs a real browser. Those
are taste values and should be expected to want tuning.

---

## ADR-034 — The real brand mark lands; the 3D M becomes three responsive solids

**Date:** 2026-08-14 · **Status:** accepted · **Supersedes ADR-009's placeholder
mark and closes the roadmap's oldest open dependency**

The client supplied a brand sheet. The mark is a two-tone M — emerald left
stroke, gold right stroke, a rotated square resting in the valley — with a
palette, and it is now implemented rather than approximated.

**The palette was already half right.** The sheet's Emerald `#0F6B4F` is an
exact match for `--color-emerald-deep`, and its Green `#18AB79` is within one
hex digit of `--color-emerald-soft` (`#18A879`) — close enough that changing it
would be invisible and would disturb a contrast-verified token, so it was left
alone. Only the gold is genuinely new: `--color-gold: #D4AF6A` is richer than
`--color-champagne`, which stays as the *UI* accent tuned for text contrast.
The identity's colour and the interface's colour are now separate tokens
because they answer to different constraints.

**Three contours, not one, and the seam falls on existing geometry.** The old
`M_CONTOUR` was a single closed path — it could not express two colours. It is
split at the valley apex `(50, 54)` and the inner valley `(50, 70)`, the one
vertical where the halves already met, so the outline is byte-for-byte the
silhouette we already had. The chamfered top corners and the mid-height valley
survive intact; only the fill changed.

**`showHorizon` is gone rather than left dead.** The emerald rule under the
mark existed to give the identity its technical accent. The diamond does that
now, and doing both is noise, so the prop was removed and its seven call sites
updated — a vestigial prop nothing sets is the same defect as dead code.
`monochrome` replaces it and is genuinely used, on the brand page's one-ink
section, for embossing and single-colour print.

**Flat fills, no gradients.** The sheet's mark is flat, and flat fills need no
`<defs>` — which also removes a latent bug: the old mark hard-coded a gradient
id, and the brand page renders nine marks, so nine elements shared one id. It
rendered correctly only because every instance was identical.

**The 3D mark is now three solids with three materials and three response
rates.** One merged geometry can carry one material, and the identity needs
deep lacquered emerald, polished gold and a lit gem. Making them separate also
bought the thing the brief actually asked for: the gold blade tracks the cursor
fastest, the emerald stroke trails a beat behind it, and the diamond floats
furthest forward and moves most, turning slowly on its own axis. The mark reads
as assembled out of depth rather than as one plate being tipped, and the depth
is most visible exactly where the pointer is moving. The gem is emissive rather
than lit, because an accent that vanishes at unlucky angles is not an accent.
Static tier holds the pieces together — with no pointer there is nothing to
lead, and the parallax would only cost frames.

The `Environment` key light moved from champagne to `#D4AF6A` as well: a
polished gold surface mostly reflects its environment, so that light, not the
material colour, is what decides how the metal reads.

**Favicon.** `src/app/icon.svg` was still ADR-009's placeholder stroke-M. It
now carries the real geometry on an emerald tile — at 16px a deep emerald
stroke on near-black disappears, so the tile takes the emerald and the left
stroke takes cream. Verified by rasterising the real path data at favicon
scale, not by eye on a spec sheet.

**Verified by rasterisation, not by preview.** The browser pane in these
sessions runs hidden and does not composite, so the mark was checked by
rendering the actual path data with sharp at four treatments — on obsidian, on
cream, one-ink, and favicon-size — and looking at the output. The flat mark is
confirmed. **The 3D behaviour is not**: it is rAF-driven and rAF does not fire
in a hidden tab, so the three response rates, the gem pulse and the diamond
spin have never been watched running and should be expected to want tuning.

**Still outstanding from the sheet.** The specified typefaces — Satoshi for
Latin, Tajawal for Arabic — are *not* implemented; the site still runs Manrope
and IBM Plex Sans Arabic. Satoshi is not on Google Fonts and needs a licence
and self-hosting, and swapping the Arabic face changes every line-height
decision in `globals.css`'s per-script leading. That is a deliberate follow-up,
not an oversight.

**Correction (same day) — the gem orbited the letter instead of spinning.**
Shipped broken and caught from a screenshot. `M_DIAMOND` was extruded in the
mark's *shared* coordinate space like the two strokes, which is correct for
them — they only ever translate — but the diamond is the one piece that
rotates, and a mesh rotates about its own local origin. In shared space that
origin is the centre of the M, so `rotation.z` swung the gem around the whole
letter on a wide arc rather than turning it on the spot; it surfaced as the
square drifting up into the left stroke.

Fixed by centring the diamond's geometry on itself and placing it back at the
notch via `position`, with the pointer parallax rewritten as an offset *from*
that base rather than an absolute target — treating those as absolute was a
second latent version of the same bug.

That exposed a third problem underneath: at `z = 0.14` the gem sat inside the
strokes' own extrusion depth (0 → 0.34), so any upward nudge would have driven
two solids into each other and z-fought. It now floats at `z = 0.46`, fully
clear, which is also what "floats proud of both" was always supposed to mean.
The spin dropped from 0.55 to 0.22 rad/s — a square has four-fold symmetry, so
faster reads as a ticking pinwheel rather than a gem.

Verified arithmetically rather than visually, since rAF does not run in the
hidden preview: a script replicating the component's own coordinate mapping
checks the gem's circumradius against the valley, the baseline, the stem inner
edges and the stroke depth, at full pointer deflection and at every rotation.
The first version of that check also failed — it treated silhouette overlap as
a collision. Two solids intersect only if they overlap on all three axes, and
the gem now passes *in front of* the valley, which is parallax working, not a
defect.

---

## ADR-035 — Second creative pass: the site adopts its own identity

**Date:** 2026-08-14 · **Status:** accepted

A second creative-director pass, run after ADR-034 landed the real mark. The
first pass (ADR-032) fixed missing states and motion hierarchy; this one is
about a gap that only existed *because* the mark arrived.

**The site did not look like its own logo.** That was the finding, and
everything here follows from it.

**One gold, and it is the brand's.** ADR-034 kept `--color-gold` (`#D4AF6A`,
the mark) separate from `--color-accent-premium` (`sand`, `#C8A878`, every
button and link), reasoning that the UI accent was tuned for text contrast.
Measured, that reasoning was wrong: against the three shipping surfaces brand
gold clears **9.67 / 9.12 / 7.96**, ahead of sand's **8.90 / 8.39 / 7.32**. It
is the *better* accent as well as the correct one. The split was putting two
near-but-unequal golds on the same screen for no benefit, so
`--color-accent-premium` is now the brand gold and every control matches the
mark. Champagne stays as the bright/hover step and the focus ring, where it is
still distinct.

**Emerald was half the identity and almost none of the layout.** The mark is
50% emerald; the site used it for two badges and a status colour. Rather than
sprinkle it — which would be noise — it got one structural job: `DiamondRule`,
the mark's own diamond followed by a short rule, replacing the bare hairline in
front of every section eyebrow. A hairline-plus-small-caps label is the most
generic device on the web; the diamond belongs only to this brand. Nine of them
render on the homepage, and it is the only place emerald appears structurally.
Extracted to `components/brand/` the moment it existed in two places.

**The lockup carries the mark.** `Wordmark` still said "no brand mark has been
supplied yet" in its doc comment and rendered type alone. It is now mark +
name, sized in `em` so the mark tracks the name wherever the lockup is scaled.
The name lost its two-tone "Mauri/gramme" split: that was doing the mark's job
before there was a mark, and beside a two-tone M it gave the lockup four colour
changes in eleven letters.

**The footer closes the page instead of ending it.** It was a wordmark, a link
list and a copyright line. `footer.company` had been translated in all three
locales since Phase 03 and never rendered. It now leads a two-column nav under
the diamond rule, beside the identity at 2xl and the same WhatsApp channel the
floating button already uses — not a new channel, just placed where a visitor
who has read everything actually looks.

**Page transitions: `template.tsx`, opacity only, and the reason matters.**
React's `<ViewTransition>` is the better tool and Next's own guide documents
it, but it is **not exported by the React that Next 16.3.0 ships** — checked in
both the top-level `react` and Next's vendored copy before writing against it.
`template.tsx` remounts per navigation, which is the shipped App Router answer.

The animation is opacity and must stay opacity. A translate would have been the
instinctive choice — this codebase's own §9 says animate transform, and
transform costs no LCP — but the template wraps a subtree containing three
`position: fixed` elements: the skip-to-content link, the WhatsApp button and
the toast viewport. A non-`none` transform on an ancestor becomes their
containing block, so for the length of every route change the floating button
would jump to the foot of the document and **the skip link would anchor to
document top rather than viewport top, sending keyboard focus somewhere
invisible**. Opacity creates a stacking context but not a containing block. The
LCP cost is about one frame, not the full duration — an element is ineligible
for LCP only at opacity *exactly* zero.

**Verification, same limit as before.** `npm run check` green — 53 tests. The
token change, the lockup, nine diamond rules, the rebuilt footer and the
template wrapper are all confirmed in the rendered DOM, in both directions,
with no horizontal overflow at 390 / 768 / 1440. Motion is still unverified:
the preview runs hidden, where rAF *and* CSS animations are throttled, which is
why the template wrapper reads `opacity: 0` there.

**What still blocks "exceptional", honestly.** Not the design any more. There
is no real portfolio work, no real testimonials, and French and English pages
still render Arabic body copy because that copy has never been supplied — a
jury judges the work shown, and there is none. The brand sheet's typefaces
(Satoshi, Tajawal) are also still unimplemented. Those are content and asset
dependencies, and fabricating any of them is the one thing ADR-009 exists to
prevent.

---

## ADR-036 — Brand typefaces stood in; the content layer becomes trilingual

**Date:** 2026-08-14 · **Status:** accepted · **Closes the roadmap's
"French / English copy" open dependency**

**Typefaces: nearest free equivalents, not the sheet's originals.** The brand
sheet specifies Tajawal (Arabic) and Satoshi (Latin). Arabic moves from IBM
Plex Sans Arabic to **Cairo** — the closest freely-licensed match in register
(geometric, modern, low contrast) and variable, so 300–700 comes from one file
instead of five static cuts. Latin **stays on Manrope**: it is close enough to
Satoshi in proportion and aperture that swapping it would be motion without
improvement, and Satoshi is a Fontshare face needing manual download and
self-hosting rather than an npm install. Only `src/lib/fonts.ts` and the
`--font-*` tokens change when the licensed originals arrive.

The one thing this costs: Plex Arabic and Plex Mono shared a design system, so
the numeric layer sat coherently against Arabic copy. Cairo and Plex Mono do
not. Mono is a separate register and reads fine, but that pairing rationale no
longer holds and should not be cited as though it does.

**FR and EN pages rendered Arabic body copy. They no longer do.** This was the
last thing standing between the site and a showcase submission that was not a
content problem. Every visitor-facing content module is now
`Record<Locale, …>`: `homepage.ts`, `services.ts`, `showcase.ts`,
`software.ts`, `web-development.ts`, and `site.ts`. Section headings that had
been hardcoded in JSX moved into `homepage.ts`'s `sections` export — a
component with an Arabic string baked into it cannot render in French, and the
directory contract puts content in `src/content/` precisely so swapping it
never means editing a component.

This is translation of the client's own marketing copy, not invention. No
claim about clients, results or metrics was added (ADR-009 still holds, and
the portfolio and testimonials are still empty).

**Two things were deliberately *not* localised.**

*Slugs.* `serviceSlugs` and `portfolioCategories` are stable identifiers, not
display text — they travel in URLs and in the `?category=` filter. Translating
the value would fork the sitemap per locale and break any shared link the
moment the reader's language differed from the sender's. Categories gained
`portfolioCategoryLabels` instead, and `PortfolioCategory` is now a real union
rather than `string`, so a typo in a category is a compile error.

*Internal messages.* `src/lib/notifications/**` and the request recap in
`request-message.ts` stay Arabic: they are read by the company, whose working
language is Arabic, not by the visitor.

**A real bug this surfaced.** The WhatsApp deep links prefilled an Arabic
sentence with an English service name spliced into the middle — an English
visitor was being handed a message they could not read to send in their own
name. `whatsappMessages` is now per-locale and `whatsappContextUrl` takes the
locale; verified on `/en/services/web-development`, where all seven links now
prefill English and none contains Arabic.

**Verified.** `npm run check` green — 53 tests. `/fr` and `/en` contain exactly
14 Arabic characters each, and all fourteen are the language switcher's own
"العربية", which is correct: a language switcher names each language in its own
script. `/ar` is unchanged, still RTL, now set in Cairo, with no horizontal
overflow.

---

## ADR-037 — Video-backed closing CTA; the technique borrowed, the design not

**Date:** 2026-08-14 · **Status:** accepted

The closing CTA now sits over a full-bleed looping video, following a
motionsites.ai reference ("velorah-hero") supplied with a full spec.

**What was taken and what was not.** The *technique* — fullscreen looping
`<video>`, a liquid-glass control, cinematic centred type — is the borrowable
part, and it is borrowed. The *design* is not: the reference's navy palette
(`--background: 201 100% 13%`), its Instrument Serif display face, its
"Velorah®" lockup and its copy all stay where they are. This site is obsidian,
Cairo and Manrope, and MAURIGRAMME. §6 is explicit that references inform
principles only.

Two places the spec was deliberately not followed:

*"No overlays. The video provides all visual depth."* True of the reference's
own footage, false of ours. This clip is a night sky above a band of lit
flowers, and that bright band lands exactly where the buttons sit — bone-white
text straight onto it fails contrast on the bright frames. There is a scrim,
weighted to the bottom where the light actually is rather than flattening the
whole frame. Legibility outranks a styling note.

*Both CTAs as glass.* Only the secondary is. Two near-transparent controls
side by side over moving footage leave the section with no fixed point, and
the primary is the one action this section exists for — it should not depend on
which frame happens to be behind it. It keeps its solid brand gold.

**The grid field and the pooled radial light are gone from this section.** With
real footage behind the copy they were three depth cues competing for one job.

**The footage is graded at encode time.** The source is navy-and-gold; this
site is obsidian-and-gold. `eq` plus `colorbalance` deepens the shadows and
eases the blue, pulling the sky toward near-black while leaving the warm screen
glow — which is already close to the brand's own gold — untouched. Ungraded, the
section read as a different website.

**571KB, from 14.1MB.** 1280-wide, CRF 30, `+faststart`, audio explicitly
dropped (the source had no audio stream). VP9 was encoded too and came out
*larger* than H.264 on this footage, so there is no second source element: a
fallback format that is bigger than the thing it falls back from helps nobody.
The transcode used `ffmpeg-static` installed and then uninstalled, so nothing
was added to the system or left in `package.json`.

**The video is allowed to not load, and that is the default.** `useAmbientMedia`
withholds it from `prefers-reduced-motion`, `save-data`, and coarse pointers on
≤4 cores — the same line `useRenderTier` draws for WebGL, minus its WebGL check,
which has nothing to do with H.264. It is *not* `useRenderTier` for that reason.
Crucially the `src` is assigned after hydration, never in markup: the
server-rendered `<video>` carries a poster and no source, verified in the served
HTML, so excluded visitors never issue the request at all. `preload="none"` alone
would not achieve that. The 47KB poster is the real baseline, not a placeholder,
and playback pauses off-screen.

**A real bug, found only by reading the compiled CSS.** `backdrop-filter` written
as a plain declaration in `globals.css` is **silently dropped by Lightning CSS**.
The shipped `.mg-liquid-glass` rule contained background, border, position,
overflow and box-shadow and no filter — so the "glass" was a flat grey pill, and
the `@supports` fallback did not catch it because the browser *does* support the
property. Tailwind's own `backdrop-blur-md` utility resolves correctly on the
same page, so the blur is applied there instead. Anyone moving it back into the
stylesheet should check the built CSS, not the source.

**Verified.** `npm run check` green — 53 tests. Confirmed in the built page:
`backdrop-filter: blur(12px)`, the rim `::before` with `mask-composite: exclude`,
`rounded-pill`, the video element muted/loop/playsInline/`aria-hidden`, no
horizontal overflow at 390 or 1440 in either direction, and no grid field left
in the section. **Not verified:** playback itself. The preview runs hidden,
where autoplay is refused and IntersectionObserver never fires, so the loop, the
scrim's real contrast against moving frames, and the glass over live footage all
need a real browser.

---

## ADR-038 — PostgreSQL everywhere; ADR-008's dev/production split retired

**Date:** 2026-08-14 · **Status:** accepted · **Supersedes ADR-008's "one
schema, two providers" and the runtime branch ADR-027 left behind**

Triggered by the first real deployment attempt, which surfaced that the
production database story did not work.

**The split was never reachable.** ADR-008 planned SQLite in development and
PostgreSQL in production. `schema.prisma` declared `sqlite` while
`src/lib/prisma.ts` selected the Postgres adapter whenever `DATABASE_URL`
looked like a Postgres URL — and the schema's own comment, three lines above
the provider, already said why that is impossible: Prisma 7 resolves the
provider statically at `generate` time, and one generated client cannot serve
two dialects. The file and the comment contradicted each other, and the comment
was right. `VERCEL_DEPLOYMENT.md` compounded it by claiming the migration was
done when only the adapter package had been added.

Deploying forced a choice. Production picks Postgres, so everything does.

**What changed:** provider to `postgresql`; the four SQLite migrations replaced
by a single Postgres init, generated offline with `prisma migrate diff` (no
database required) since no Postgres instance existed and there was no history
worth preserving; `migration_lock.toml` updated; `better-sqlite3` and its
adapter removed — a native module a serverless runtime could never have used;
`prisma generate` added to `build` and `postinstall`, without which a fresh
Vercel install has no client to import and the build fails outright.

**The client is now lazy, and that matters more than it sounds.** `proxy.ts`
imports `@/auth`, which imports Prisma, so a client constructed at module load
was being constructed on **every request to every route** — including the 86
static marketing pages that never query anything. On a deployment without
`DATABASE_URL` that construction throws, and the entire site fails rather than
the four or five routes that actually need data. `prisma` is now a `Proxy` that
builds the real client on first property access, so both the cost and the
failure land only where a query is genuinely issued. Verified: the production
build completes and prerenders all 86 pages with no database reachable.

**Tests lost their free ride, and skip honestly rather than pass hollow.** The
suites replayed migration SQL into an in-memory SQLite database, which is not
available for Postgres — `@prisma/adapter-pglite` does not exist. They now take
`TEST_DATABASE_URL`, give each run its own randomly-named schema (pinned with
`options: -c search_path=…` so it binds every pooled connection, not just the
one that ran a `SET`), and drop it afterwards. Without that variable the three
suites skip: 31 passed, 22 skipped. Making them pass without a database would
be exactly the fabricated success CLAUDE.md §11 forbids.

**Two smaller deploy blockers cleared.** `vercel.json` mapped `DATABASE_URL` to
`@database_url`, the retired secret syntax, which fails a build when the secret
does not exist; environment variables belong in the dashboard. And `PrismaPg`
takes a node-postgres `PoolConfig`, so the key is `connectionString` — the
previous code passed `url`, which is silently ignored.

**Cost, stated plainly.** Local development now needs a PostgreSQL server;
there is no zero-setup SQLite path any more. That is the price of the schema
being able to exist in production at all, and it removes a whole class of
"works locally, breaks deployed" divergence.

**Not verified.** No PostgreSQL server was reachable from this environment, so
the init migration has never been applied, the seed has never run against
Postgres, and the reworked test harness has never executed. What *is* verified
is that the app builds and prerenders every page without a database.

---

## ADR-039 — Post-deployment corrections, and what the deployed build taught

**Date:** 2026-08-15 · **Status:** accepted

Four defects found by looking at the deployed preview rather than the source.
Recorded together because they share a lesson: each was invisible locally and
obvious on screen.

**Display type is fluid, not stepped.** The hero used `lg:text-6xl
xl:text-7xl`, and breakpoints respond only to viewport *width* — so a wide but
short laptop got the largest size in the scale with the least room for it. The
headline ran to three lines and pushed its own subtitle below the fold.
`--text-display` and `--text-display-sm` clamp on both axes with
`min(vw, vh)`, so the type backs off when either dimension is tight. Measured:
1920×940 → 72px, 1920×640 → 58px as the height constraint takes over,
390×844 → 36px. Hero padding is fluid for the same reason.

The first diagnosis was wrong. The reported symptom was "too bold", and weight
was reduced first; that was a real improvement — 700 at 120px is shouting, and
weight now steps *down* as size goes up — but it was not the fault. The fault
was scale.

**The hero's first glass panel never rendered.** The entrance tween and the
scrubbed scroll-exit tween both owned `z`/`y`/`x`/`rotationX`/`autoAlpha` on
the same elements. A scrubbed ScrollTrigger samples its start values when it
is *created* — mid-entrance — so it captured `autoAlpha: 0` and pinned it, and
its 0.06 stagger meant panel 01 alone stayed invisible. The exit now animates
the stage container, so the two tweens share no target, and carries
`immediateRender: false`. The general rule: never let two tweens own the same
property on the same element, and be wary of creating a scrubbed trigger while
anything else is in flight.

**The drawer opened ten thousand pixels below the viewport.** `inset-block-0`
and `inset-inline-0` are not Tailwind utilities. They read correctly as
logical properties and survive review, but compile to nothing — so the panel
had no `top` and fell back to its static position: `fixed` at `top: 10632px`.
The overlay is a separate element with valid classes, so it dimmed the page
and the drawer looked like it opened and did nothing. Now `inset-y-0` /
`inset-x-0`, which lose nothing: the block axis runs top-to-bottom in every
locale, and pinning both edges is symmetric. Pre-existing, but only reachable
below `xl`, so raising the bar's breakpoint to `2xl` is what exposed it.

**The navbar carried fourteen things.** Wordmark, eight nav links, a globe,
three language links, a CTA. In Arabic the labels are long enough that the row
wrapped and the header grew to ~110px. The language switcher collapses to one
native `<details>` in the navbar — still real links, still works without JS,
dismissing on Escape and outside click — while the footer keeps the inline
form, where there is room and three visible options are more discoverable. Nav
labels take `whitespace-nowrap`, and the desktop bar now needs `2xl` (1440)
rather than `xl` (1280); between those widths the drawer is the honest answer.
Result in Arabic at 1850px: header 73px, one row, 287px of headroom.

**Two rules clarified rather than changed.** §9's `100vw` ban is about
*lengths*; an `<img sizes>` attribute is a hint to the image picker and lays
nothing out, and `next/image` with `fill` has no other correct idiom. §6's
"never raw hex" cannot hold in `src/components/three/`, where materials and
lights cannot read CSS custom properties — those literals must be kept in step
with the tokens by hand. Both are now written down, so the next reader neither
"fixes" correct code nor believes the codebase violates itself.

**One genuine violation fixed:** `Modal` sized itself `w-[calc(100vw-2rem)]`.
Now `100%` — for a fixed element the containing block is the viewport, so the
width is identical without counting pre-existing overflow.

**Process note.** Several PowerShell passes in this session used
`Get-Content -Raw`, which reads as ANSI under Windows PowerShell 5.1 and
corrupted UTF-8 em-dashes into mojibake across seven files; repaired with
explicit `UTF8Encoding`. And an audit sweep using `src/**/*.tsx` silently
matched only one directory level, reporting "clean" for rules that did have
hits. Both are reasons to prefer the dedicated file tools, and to distrust a
"clean" result that was not shown the file count it scanned.
