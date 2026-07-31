import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { site } from "../data/site";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { FRAME_SEQUENCE_ENABLED } from "../lib/heroFrames";
import { HeroMedia } from "./HeroMedia";

/**
 * Default hero: gradient + copy.
 * Enable optional frame scrub by setting FRAME_SEQUENCE_ENABLED and adding frames
 * (see prompts/animation/frame-sequence-hero.md).
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-kicker]", { opacity: 0, y: 16, duration: 0.5 })
        .from("[data-hero-title]", { opacity: 0, y: 28, duration: 0.7 }, "-=0.25")
        .from("[data-hero-copy]", { opacity: 0, y: 18, duration: 0.55 }, "-=0.35")
        .from("[data-hero-actions]", { opacity: 0, y: 12, duration: 0.45 }, "-=0.25");
    },
    { scope: heroRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className={`hero ${FRAME_SEQUENCE_ENABLED ? "hero--sequence" : ""}`}
      aria-label="Hero"
    >
      {FRAME_SEQUENCE_ENABLED ? (
        <HeroMedia triggerRef={heroRef} />
      ) : (
        <div className="hero-media hero-media--placeholder" aria-hidden="true" />
      )}

      <div className="hero__content shell">
        <p className="section-kicker" data-hero-kicker>
          Web starter
        </p>
        <h1 className="hero__title" data-hero-title>
          {site.name}
        </h1>
        <p className="hero__copy" data-hero-copy>
          {site.tagline}. {site.description}
        </p>
        <div className="hero__actions" data-hero-actions>
          <a className="button button--primary" href="#contact">
            Get started
          </a>
          <a className="button button--ghost" href="#about">
            Learn more
          </a>
        </div>
        <a className="hero__scroll" href="#about">
          <span>Scroll</span>
          <ArrowDown size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
