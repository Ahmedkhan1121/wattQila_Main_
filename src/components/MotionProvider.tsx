"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, MOTION } from "@/lib/motion";

/**
 * Global motion layer. It lives in the root layout so every route gets the
 * same entrance, scroll-reveal and hover behaviour. Pages opt in through
 * `data-motion-*` attributes; the wrapper uses `display: contents` so it never
 * changes the existing flex layout.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const firstRun = useRef(true);

  useEffect(() => {
    let frame = 0;
    let context: ReturnType<typeof gsap.context> | undefined;

    // GSAP writes inline styles to `data-motion-*` elements. Waiting one frame
    // lets streamed/Suspense page content hydrate first; doing this in a layout
    // effect made React see styles it never rendered and caused hydration
    // mismatches on every route.
    frame = requestAnimationFrame(() => {
      context = gsap.context(() => {
        const root = scope.current;
        if (!root) return;

        const q = gsap.utils.selector(root);
        const cleanups: Array<() => void> = [];
        const isFirstRun = firstRun.current;
        firstRun.current = false;

        const mm = gsap.matchMedia();

        mm.add(
          {
            desktop:
              "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            compact:
              "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
            reduced: "(prefers-reduced-motion: reduce)",
          },
          (ctx) => {
            const conditions = ctx.conditions as Record<string, boolean>;

            // Reduced motion: no inline opacity/transform is ever written, so
            // all content stays fully visible and no GSAP tween runs.
            if (conditions.reduced) return;

            const isDesktop = Boolean(conditions.desktop);
            const travel = isDesktop ? 26 : 14;
            const stagger = isDesktop ? MOTION.stagger : 0.05;

            // 1. Page-load timeline: nav, hero copy, CTAs and hero image.
            const intro = gsap.timeline({
              defaults: { duration: MOTION.duration, ease: MOTION.ease },
            });

            if (isFirstRun) {
              const nav = q("[data-motion-nav]");
              if (nav.length) intro.from(nav, { opacity: 0, y: -12 }, 0);
            }
            const heroHeading = q("[data-motion-hero-heading]");
            const heroText = q("[data-motion-hero-text]");
            const heroCta = q("[data-motion-hero-cta]");
            const heroImage = q("[data-motion-hero-image]");
            if (heroHeading.length) {
              intro.from(heroHeading, { opacity: 0, y: travel }, 0.05);
            }
            if (heroText.length) {
              intro.from(heroText, { opacity: 0, y: travel }, 0.12);
            }
            if (heroCta.length) {
              intro.from(heroCta, { opacity: 0, y: travel * 0.6, stagger }, 0.2);
            }
            if (heroImage.length) {
              intro.from(heroImage, { opacity: 0, x: isDesktop ? 32 : 12 }, 0.15);
            }

            // 2. Scroll reveals for sections and standalone blocks.
            q("[data-motion-reveal]").forEach((element) => {
              gsap.from(element, {
                opacity: 0,
                y: travel,
                duration: MOTION.duration,
                ease: MOTION.ease,
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              });
            });

            // 3. Staggered cards / list items inside grids and rows.
            q("[data-motion-stagger]").forEach((group) => {
              const items = Array.from(group.children);
              if (!items.length) return;

              gsap.from(items, {
                opacity: 0,
                y: travel * 0.7,
                duration: MOTION.duration,
                ease: MOTION.ease,
                stagger,
                scrollTrigger: {
                  trigger: group,
                  start: "top 85%",
                  once: true,
                },
              });
            });

            // 4. Hover micro-interactions. `quickTo` keeps these on the GPU by
            //    animating only transform properties.
            q("[data-motion-hover]").forEach((element) => {
              const moveY = gsap.quickTo(element, "y", {
                duration: 0.35,
                ease: MOTION.ease,
              });
              const scaleTo = gsap.quickTo(element, "scale", {
                duration: 0.35,
                ease: MOTION.ease,
              });

              const enter = () => {
                moveY(isDesktop ? -4 : -2);
                scaleTo(isDesktop ? 1.02 : 1.01);
              };
              const leave = () => {
                moveY(0);
                scaleTo(1);
              };

              element.addEventListener("mouseenter", enter);
              element.addEventListener("mouseleave", leave);
              cleanups.push(() => {
                element.removeEventListener("mouseenter", enter);
                element.removeEventListener("mouseleave", leave);
              });
            });

            // 5. Desktop-only ambient parallax, scrubbed to scroll position.
            if (isDesktop) {
              q("[data-motion-parallax]").forEach((element) => {
                gsap.fromTo(
                  element,
                  { yPercent: 0 },
                  {
                    yPercent: -8,
                    ease: "none",
                    scrollTrigger: {
                      trigger: element.parentElement || element,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  }
                );
              });
            }
          }
        );

        ScrollTrigger.refresh();

        return () => {
          cleanups.forEach((cleanup) => cleanup());
          mm.revert();
        };
      }, scope);
    });

    return () => {
      cancelAnimationFrame(frame);
      context?.revert();
    };
  }, [pathname]);

  // `display: contents` keeps the provider transparent to the body flex shell.
  return <div ref={scope} className="contents">{children}</div>;
}
