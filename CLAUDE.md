@AGENTS.md

# MAURIGRAMME — Working Rules

Read this before changing anything. `docs/architecture.md` explains *how* the
system is put together; this file is the set of rules you must not violate.

## 1. Project purpose

MAURIGRAMME is a Mauritanian digital company platform — not a landing page.
It combines a creative agency (branding, graphic design, video editing), a web
development studio, an AI/digital-solutions practice, a hub for legitimate
software licences and subscriptions, and the architecture for a future
services marketplace.

Primary audience is Arabic-speaking. French and English are secondary.

## 2. Commands

```bash
npm run dev        # Turbopack dev server, outputs to .next/dev
npm run typecheck  # next typegen && tsc --noEmit
npm run lint       # eslint (flat config)
npm run test       # vitest run
npm run build      # production build (Turbopack)
npm run check      # typecheck + lint + test + build, in that order
npm run db:seed    # tsx prisma/seed.ts — realistic dev fixtures, see prisma/seed.ts
npm run db:migrate # prisma migrate dev
```

Run `npm run check` before declaring any phase complete. Do not leave known
errors "for later" — a red build blocks the next phase.

## 3. This is Next.js 16, not 15

The scaffold's `AGENTS.md` says it plainly: consult
`node_modules/next/dist/docs/` before writing code that touches framework
APIs. The traps that will actually bite:

| Thing | Rule |
|---|---|
| `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` | Always `await`. Synchronous access was removed. |
| Route props | Use the generated `PageProps<'/route'>`, `LayoutProps<'/route'>`, `RouteContext<'/route'>` helpers. Do not hand-roll prop types. |
| Middleware | Does not exist here. The file is `src/proxy.ts`, the export is `proxy`, the runtime is always `nodejs` and cannot be changed. |
| Bundler | Turbopack, for both dev and build. Do not add a `webpack` config — its presence fails the build. Turbopack options go at the **top level** of `next.config.ts`, not under `experimental`. |
| Parallel routes | Every slot needs an explicit `default.tsx` or the build fails. |
| `next lint` | Removed. The lint script calls `eslint` directly. |
| Scroll | `data-scroll-behavior="smooth"` on `<html>` restores Next's scroll override. It is already set, and it matters once Lenis lands — see §8. |
| `next/root-params` | Server Components only. Throws in Client Components, Server Actions, Route Handlers, and `unstable_cache`. |

## 4. Architecture rules

- **App Router only.** No `pages/` directory.
- **Server Components by default.** Add `"use client"` only when the component
  needs state, effects, refs, browser APIs, or event handlers. A `"use client"`
  at the top of a section file drags its whole subtree into the bundle — push
  the boundary down to the smallest interactive leaf.
- **Every route lives under `src/app/[lang]/`.** There is no non-localized
  route. `[lang]` is a root parameter, so any Server Component can read the
  locale via `next/root-params` instead of prop drilling.
- **Import alias is `@/`** → `src/`. No deep relative chains (`../../../`).
- **Directory contract:**
  - `src/app/[lang]/` — routes, layouts, metadata
  - `src/components/ui/` — primitives (Button, Input, Badge…)
  - `src/components/layout/` — Navbar, Footer, shells
  - `src/components/sections/` — page sections, composed from `ui/`
  - `src/components/three/` — R3F scenes, always dynamically imported
  - `src/lib/` — server/shared utilities, no JSX
  - `src/content/` — placeholder + real content data, isolated so swapping
    real content never touches a component
  - `src/i18n/` — locale config and dictionaries
  - `src/types/` — shared types
- **Do not create a component until a route needs it.** No speculative
  component library. No barrel `index.ts` files that hide dependency weight.

## 5. Coding standards

- TypeScript `strict`. **No `any`.** If a type is genuinely unknown use
  `unknown` and narrow. No `@ts-ignore` — use `@ts-expect-error` with a
  one-line reason if truly unavoidable.
- Named exports for components; default export only where a framework file
  convention demands it (`page.tsx`, `layout.tsx`, `proxy.ts`…).
- Comments explain **why**, not what. Do not narrate the code.
- No dead code, no commented-out blocks, no `console.log` in committed work.
- Files stay focused. A section component that passes ~200 lines is telling
  you it contains a sub-component.
- Prefer composition over configuration: many small props beat one `variant`
  enum with fifteen branches.

## 6. Design rules

- **The design system is the source of truth.** Read `docs/design-system.md`
  before writing styles. Colors, spacing, radii, type scale and motion timings
  come from tokens — **never** raw hex, raw px, or ad-hoc durations in a
  component. The sole exception is `src/components/three/`: three.js materials
  and lights cannot read CSS custom properties, so they carry literal hex that
  must be kept in step with the tokens by hand.
- **Display type is fluid, and gets lighter as it grows.** Headings use
  `--text-display` / `--text-display-sm`, which clamp on *both* axes via
  `min(vw, vh)` — stepped breakpoints respond only to width, so a wide but
  short window gets the largest size with the least room for it. Weight steps
  down as size goes up: `font-semibold` through `4xl`, `font-medium` at `5xl`
  and above. Nothing public-facing uses `font-bold`; if a heading looks weak,
  change size or spacing, not weight. Admin chrome is exempt.
- **Anti-AI-slop, enforced.** Do not produce: generic purple/blue SaaS
  gradients, glassmorphism everywhere, random glowing borders, floating blobs,
  uniformly rounded cards, repetitive three-column grids, or a hero that could
  belong to any company. Every visual decision needs a reason you could defend
  out loud.
- References (Spline, 21st.dev, Framer, Awwwards, Motion Sites) are for
  **principles only**. Never reproduce their layouts, artwork, or branding.
- **UI/UX Pro Max** informs; the MAURIGRAMME brand system decides. Where they
  conflict, the brand wins — and the override gets recorded in
  `docs/decisions.md`.

  The skill is directory-scoped to the toolkit repo, so invoke it by absolute
  path:

  ```bash
  python "../ui-ux-pro-max-skill-main/.claude/skills/ui-ux-pro-max/scripts/search.py" "<query>" --domain <domain>
  ```

## 7. Brand rules

- Wordmark is **MAURIGRAMME**, always uppercase, never translated or
  transliterated in body copy.
- Positioning: premium, creative, technological, international, elegant, with
  a *subtle* Mauritanian DNA.
- Visual references may draw on Sahara geometry, dune forms, Mauritanian and
  Islamic geometric pattern, sand, light, and digital grids.
- **Do not** lean on national flags, camels, or literal desert photography.
  The site should read as internationally competitive first and Mauritanian on
  a second look.
- Never invent client names, testimonials, project results, or metrics.
  Placeholder content must be visibly placeholder. Fabricated social proof on
  a real company's site is a factual misrepresentation, not a design shortcut.

## 8. RTL requirements

- Arabic is the **default locale and the design baseline**. Design RTL first,
  then verify LTR — not the reverse.
- **Use logical CSS properties exclusively.** `ms-*`/`me-*`, `ps-*`/`pe-*`,
  `start-*`/`end-*`, `text-start`/`text-end`, `border-s`/`border-e`.
  Physical `ml/mr/pl/pr/left/right/text-left/text-right` are bugs.
- Icons that encode direction (arrows, chevrons, "next"/"back") must mirror.
  Icons that do not (logos, play buttons, external-link) must not.
- Numbers, dates and currency go through `Intl.*` with the locale tag from
  `@/i18n/config` — never hand-formatted.
- Any scroll-driven or x-axis animation must have its direction derived from
  the active locale, not hardcoded. Multiply x-axis transforms by `--mg-dir`
  (`1` in LTR, `−1` in RTL). A carousel that advances left in Arabic is broken.
- **Never use `sr-only` on a positioned element near a layout edge.** Its 1px
  absolutely-positioned box sits at the inline-start edge and overflows the
  document in RTL. Park such elements off-viewport with an inset instead.
- Every visual change is checked in **both** directions before it is done.

## 9. Performance rules

- Core Web Vitals are a gate, not an aspiration. Budget: **LCP < 2.5s, CLS <
  0.1, INP < 200ms** on a mid-range mobile device.
- **3D is always dynamically imported** with `ssr: false` and a real fallback.
  A WebGL scene must never block first paint or ship in the initial bundle.
- Provide a static, non-WebGL visual for: mobile, `prefers-reduced-motion`,
  low `hardwareConcurrency`/`deviceMemory`, and WebGL-unavailable contexts.
  The site must be fully usable and still look intentional with zero 3D.
- Images through `next/image` with explicit dimensions. Reserve space for
  everything that loads late — no layout shift.
- Animate `transform` and `opacity` only. Animating `width`, `height`, `top`
  or `left` is a defect.
- **`100vw` is banned *as a length*.** It includes any existing horizontal
  overflow, so an element sized against it can widen the page and then
  re-measure against its own damage. Use `100%`, or inset both edges. The one
  exception is an `<img sizes>` attribute, where `100vw` is a hint to the
  browser's image picker and never lays anything out — `next/image` with
  `fill` has no other correct idiom.
- Touch sizing keys off `pointer-coarse:`, never a width breakpoint — a 1024px
  touch tablet needs 44px targets just as much as a phone.
- No animation library, font, or 3D asset gets added without a stated reason
  and a look at what it costs.

## 10. Security rules

- **Never commit secrets.** All credentials come from environment variables;
  `.env*` stays git-ignored. Commit `.env.example` with keys and empty values.
- Only `NEXT_PUBLIC_*` variables reach the browser. Confirm before prefixing.
- Validate every input on the **server**, with a schema. Client validation is
  a UX affordance, never a control.
- Admin routes are deny-by-default: unauthenticated requests are rejected at
  the server boundary, not hidden in the UI.
- File uploads: validate MIME type, extension, magic bytes and size limit
  server-side. Never trust a client-declared content type. Never serve
  uploads from the application origin without sanitising the filename.
- Parameterised queries only (Prisma handles this — do not bypass it with raw
  SQL string interpolation).
- The Software Hub sells only legitimate licences and subscriptions. No
  cracks, no key generators, no licence bypassing — in code, copy, or data.

## 11. Testing rules

- Every phase ends with `npm run check` green.
- Manual gate for anything visual, at 1440 / 768 / 390:
  RTL correct · LTR correct · keyboard reachable · visible focus ring ·
  `prefers-reduced-motion` honoured · no console errors · no horizontal scroll.
- Automated tests arrive in Phase 17 and cover, at minimum: dictionary
  structural parity across locales, locale routing and redirects, form
  validation, and admin route protection.
- A test that needs a fabricated success to pass is a broken test.

## 12. Do not break existing functionality

- Read a file before you edit it. Never overwrite work you have not looked at.
- Never "fix" a failure by deleting the assertion, loosening a type, or
  disabling a lint rule. Fix the cause.
- Do not restructure a directory, rename an export, or change a dependency
  version as a side effect of unrelated work.
- Do not duplicate a component because the existing one is slightly wrong —
  extend it, or replace it and remove the original.
- If a change breaks something outside its scope, stop and report it rather
  than papering over it.
- Record every significant architectural decision in `docs/decisions.md`, and
  update this file when a rule genuinely changes.

## 13. Phase discipline

The build runs in phases (`docs/roadmap.md`). Do not jump ahead: no database
before Phase 08, no admin before Phase 09, no payment integration before
Phase 13. Finish and verify a phase before starting the next one.
