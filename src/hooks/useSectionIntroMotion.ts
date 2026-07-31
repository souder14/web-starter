import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSectionIntroMotion(
  scopeRef: RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  useGSAP(
    () => {
      if (reducedMotion) return;

      const heading = scopeRef.current?.querySelector<HTMLElement>(
        "[data-motion-heading]",
      );
      if (!heading) return;

      const rule = heading.querySelector<HTMLElement>("[data-motion-rule]");
      const kicker = heading.querySelector<HTMLElement>("[data-motion-kicker]");
      const title = heading.querySelector<HTMLElement>("[data-motion-title]");
      const copy = heading.querySelector<HTMLElement>("[data-motion-copy]");
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: "top 84%",
          once: true,
        },
      });

      if (rule) {
        timeline.from(rule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.62,
          ease: "power3.inOut",
        });
      }

      if (kicker) {
        timeline.from(
          kicker,
          {
            autoAlpha: 0,
            x: -20,
            duration: 0.42,
            ease: "power2.out",
          },
          rule ? "-=0.38" : 0,
        );
      }

      if (title) {
        timeline.from(
          title,
          {
            autoAlpha: 0,
            y: 44,
            rotateX: -6,
            transformOrigin: "50% 100%",
            duration: 0.74,
            ease: "expo.out",
          },
          "-=0.2",
        );
      }

      if (copy) {
        timeline.from(
          copy,
          {
            autoAlpha: 0,
            y: 16,
            duration: 0.46,
            ease: "power2.out",
          },
          "-=0.48",
        );
      }
    },
    { scope: scopeRef, dependencies: [reducedMotion] },
  );
}
