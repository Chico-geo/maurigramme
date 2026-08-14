"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/i18n/config";
import { heroPanels } from "@/content/homepage";
import { subscribeLenis } from "@/lib/lenis-registry";

gsap.registerPlugin(ScrollTrigger);

/**
 * The hero's glass cascade — three optical slabs receding into depth, lit by
 * the same champagne key and emerald rim as the 3D mark behind them.
 *
 * **Why GSAP and not Motion.** Motion drives this codebase's entrances, and
 * it would handle any one of these. What it does not do as well is the thing
 * this component actually needs: one timeline that owns an entrance, a
 * scrubbed scroll exit, an idle sheen, and a cursor parallax *on the same
 * elements*, with a single `matchMedia` gate switching all four off together
 * under `prefers-reduced-motion`. `gsap.context` also scopes and reverts
 * every tween on unmount, which matters here because the panels are
 * conditionally mounted. Recorded in ADR-033.
 *
 * **Direction.** Every x-axis offset is multiplied by `dir` (CLAUDE.md §8).
 * The cascade recedes toward the inline-end edge, so in Arabic it recedes
 * left and in French it recedes right — the panels move *away* from the
 * reading direction in both.
 */
export function HeroGlassPanels({
  locale,
  dir,
}: {
  locale: Locale;
  dir: "rtl" | "ltr";
}) {
  const panels = heroPanels[locale];
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sign = dir === "rtl" ? -1 : 1;

  useEffect(() => {
    const rootEl = root.current;
    const stageEl = stage.current;
    if (!rootEl || !stageEl) return;

    // ScrollTrigger samples on the native scroll event; Lenis advances the
    // page from its own rAF loop. Updating from Lenis's callback keeps the
    // scrub in the same frame as the transform it is reacting to.
    const unsubscribe = subscribeLenis((lenis) => {
      if (!lenis) return;
      lenis.on("scroll", ScrollTrigger.update);
    });

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const sheens = gsap.utils.toArray<HTMLElement>("[data-sheen]");

      const mm = gsap.matchMedia();

      // Reduced motion gets the composition, not the choreography: the panels
      // are already in their resting transform in the markup, so there is
      // nothing to do but leave them alone (CLAUDE.md §9).
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1 — Entrance. The cascade assembles from depth.
        gsap.from(panels, {
          z: -420,
          y: 90,
          x: 70 * sign,
          // GSAP's own name for the transform component. `rotateX` is read as
          // the standalone CSS `rotate` property instead, which it then warns
          // it cannot revert cleanly on unmount.
          rotationX: -24,
          autoAlpha: 0,
          duration: 1.5,
          ease: "expo.out",
          stagger: 0.12,
          delay: 0.35,
        });

        // 2 — Idle sheen. A specular band drifting across each slab, offset
        // per panel so they never pulse in unison. Translated rather than
        // animated as `background-position`, which is not a compositable
        // property (CLAUDE.md §9).
        sheens.forEach((sheen, i) => {
          gsap.fromTo(
            sheen,
            { xPercent: -130 * sign },
            {
              xPercent: 130 * sign,
              duration: 5.5,
              ease: "sine.inOut",
              repeat: -1,
              repeatDelay: 2.4,
              delay: i * 1.3 + 1.2,
            },
          );
        });

        // 3 — Scroll exit. The whole cascade recedes as the hero leaves, so
        // the section hands off rather than simply scrolling away.
        //
        // **Applied to the stage, not the panels.** It used to animate the
        // panels directly, which put it in a fight with the entrance above:
        // both tweens owned `z`/`y`/`x`/`rotationX`/`autoAlpha` on the same
        // elements, and a scrubbed ScrollTrigger samples its start values when
        // it is created — mid-entrance — so it captured `autoAlpha: 0` and
        // pinned the first panel there. Its 0.06 stagger meant panel 01 alone
        // stayed invisible while 02 and 03 came in. Moving it up one level
        // gives each tween its own target and removes the whole class of bug.
        // `rotationX`/`rotationY` on the stage belong to the cursor parallax
        // below, so this deliberately does not touch them.
        gsap.to(stageEl, {
          z: -180,
          y: -60,
          autoAlpha: 0.2,
          ease: "none",
          // Nothing is applied until the visitor actually scrolls, so this
          // cannot pre-empt the entrance.
          immediateRender: false,
          scrollTrigger: {
            trigger: rootEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        // 4 — Cursor parallax. `quickTo` writes to an existing tween instead
        // of allocating one per pointer event.
        const rotY = gsap.quickTo(stageEl, "rotationY", {
          duration: 0.8,
          ease: "power3.out",
        });
        const rotX = gsap.quickTo(stageEl, "rotationX", {
          duration: 0.8,
          ease: "power3.out",
        });

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const nx = (event.clientX / window.innerWidth) * 2 - 1;
          const ny = (event.clientY / window.innerHeight) * 2 - 1;
          // Shallow on purpose. A large swing turns readable panels into
          // slivers and reads as a gimmick.
          rotY(nx * 9 * sign);
          rotX(-ny * 6);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => mm.revert();
    }, rootEl);

    return () => {
      unsubscribe();
      ctx.revert();
    };
    // `sign` is derived from `dir`, so this re-runs only on a locale change.
  }, [dir, sign]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      // `xl` and up only. Below that the copy column and the cascade both want
      // the same 300px and the panels end up behind the headline.
      className="pointer-events-none absolute inset-0 hidden [perspective:1500px] xl:block"
    >
      <div
        ref={stage}
        className="absolute top-1/2 end-[4%] -translate-y-1/2 [transform-style:preserve-3d] xl:end-[7%]"
      >
        {panels.map(({ index, label }, i) => (
          // Two elements per panel, deliberately. CSS owns the resting pose on
          // this wrapper; GSAP owns motion on the child. Sharing one element
          // means GSAP reads the CSS `transform`, decomposes the combined
          // rotateX/rotateY matrix, and writes it back with a spurious ~1.4°
          // Z-rotation — every slab silently skewed off-axis. Separating them
          // lets GSAP animate from a clean identity transform.
          <div
            key={index}
            className="mb-5 [transform-style:preserve-3d]"
            style={{
              // Each slab sits further back and further toward the inline-end
              // edge than the one above it.
              transform: `translate3d(${i * 26 * sign}px, 0, ${-i * 58}px) rotateX(8deg) rotateY(${-10 * sign}deg)`,
            }}
          >
            <div
              data-panel=""
              className="relative h-28 w-72 overflow-hidden rounded-lg xl:h-32 xl:w-80"
            >
              {/* Body. Kept genuinely transparent so the 3D mark reads through
                it — this is optical glass, not a frosted card. */}
              <div className="absolute inset-0 rounded-lg border border-white/12 bg-white/5 md:backdrop-blur-md" />

              {/* Champagne edge catch along the top bevel, emerald along the
                bottom — the same two lights as the scene behind. */}
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-premium-bright/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-accent-technical/40 to-transparent" />

              {/* The travelling specular band. */}
              <div
                data-sheen=""
                className="absolute inset-y-0 -inset-x-1/3 opacity-40 mix-blend-screen"
                style={{
                  backgroundImage: "url(/hero/sheen.webp)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div className="absolute inset-0 flex items-center justify-between gap-4 px-6">
                <span className="text-lg font-medium text-text-primary xl:text-xl">
                  {label}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-2xs tracking-[0.2em] text-accent-premium/70"
                >
                  {index}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
