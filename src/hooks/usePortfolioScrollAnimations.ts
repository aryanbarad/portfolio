import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// onEnter | onLeave | onEnterBack | onLeaveBack
const replay = {
  toggleActions: "restart none restart reset",
};

export function usePortfolioScrollAnimations(
  containerRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Scroll progress bar
      const progressBar = root.querySelector<HTMLElement>(
        '[data-gsap="scroll-progress"]',
      );
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          },
        );
      }

      // 2. Hero entrance (replays when you scroll back to it)
      const heroItems = root.querySelectorAll<HTMLElement>(
        '[data-gsap="hero-item"]',
      );
      const heroStage = root.querySelector<HTMLElement>(
        '[data-gsap="hero-stage"]',
      );
      const heroTrigger =
        heroItems[0]?.closest("section") ??
        heroStage?.closest("section") ??
        root;

      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroTrigger,
          start: "top 80%",
          end: "bottom 20%",
          ...replay,
        },
      });

      if (heroItems.length > 0) {
        heroTl.from(
          heroItems,
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0,
        );
      }

      if (heroStage) {
        heroTl.from(
          heroStage,
          {
            y: 42,
            opacity: 0,
            scale: 0.96,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.22,
        );
      }

      // 3. Parallax orbs
      const orbs = root.querySelectorAll<HTMLElement>(
        '[data-gsap="parallax-orb"]',
      );
      orbs.forEach((orb, idx) => {
        const triggerEl = orb.parentElement;
        if (!triggerEl) return;
        gsap.to(orb, {
          yPercent: idx % 2 === 0 ? -16 : 16,
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      // 4. Section headers
      root
        .querySelectorAll<HTMLElement>('[data-gsap="section-header"]')
        .forEach((header) => {
          gsap.from(header, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: header, start: "top 86%", ...replay },
          });
        });

      // 5. Staggered card grids
      root
        .querySelectorAll<HTMLElement>('[data-gsap="stagger-group"]')
        .forEach((group) => {
          const cards = group.querySelectorAll<HTMLElement>(
            '[data-gsap="stagger-card"]',
          );
          if (cards.length === 0) return;

          gsap.from(cards, {
            y: 34,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 84%", ...replay },
          });
        });

      // 6. Reveal up
      root
        .querySelectorAll<HTMLElement>('[data-gsap="reveal-up"]')
        .forEach((el) => {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 85%", ...replay },
          });
        });

      // 7. Reveal left / right
      root
        .querySelectorAll<HTMLElement>('[data-gsap="reveal-left"]')
        .forEach((el) => {
          gsap.from(el, {
            x: -28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 84%", ...replay },
          });
        });

      root
        .querySelectorAll<HTMLElement>('[data-gsap="reveal-right"]')
        .forEach((el) => {
          gsap.from(el, {
            x: 28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 84%", ...replay },
          });
        });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [containerRef]);
}