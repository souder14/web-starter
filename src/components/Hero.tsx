import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, CalendarDays, Shapes } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SketchRect } from "./Sketch";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from("[data-hero-line]", { opacity: 0, y: 46, duration: 0.6, stagger: 0.09 }, 0.1)
        // clearProps so CSS can drop the slant on smaller screens after intro
        .from(
          "[data-hero-copy]",
          { opacity: 0, y: 18, duration: 0.5, clearProps: "transform" },
          "-=0.25",
        )
        .from("[data-hero-actions] > *", { opacity: 0, y: 18, duration: 0.42, stagger: 0.09 }, "-=0.18")
        .from(
          "[data-hero-stack]",
          { opacity: 0, x: 80, scale: 0.93, duration: 0.85 },
          "-=0.85",
        );
    },
    { scope: heroRef, dependencies: [reducedMotion] },
  );

  return (
    <section ref={heroRef} id="home" className="hero paper" aria-label="Hero">
      <div className="hero__inner shell shell--wide">
        <div className="hero__content">
          <h1 className="hero__title" aria-label="I build the things that your business.">
            <span className="hero__title-line" data-hero-line>I build the stuff</span>
            <span className="hero__title-line hero__title-line--accent" data-hero-line>
              your business
            </span>
            <span className="hero__title-line" data-hero-line>depends on.</span>
          </h1>

          <p className="hero__copy" data-hero-copy>
            <span>Websites that convert. Designs that pop.</span>{" "}
            <span>Software that solves. AI agents that work 24/7.</span>{" "}
            <span>And Google reviews that boost trust.</span>
          </p>

          <div className="hero__actions" data-hero-actions>
            <a className="hero-cta hero-cta--yellow" href="#work">
              <SketchRect className="hero-cta__frame" strokeWidth={4.5} />
              <Shapes size={19} strokeWidth={2.6} aria-hidden />
              <span>See my work</span>
              <ArrowRight size={17} strokeWidth={3} aria-hidden />
            </a>
            <a className="hero-cta hero-cta--paper" href="#contact">
              <SketchRect className="hero-cta__frame" strokeWidth={4.5} />
              <CalendarDays size={19} strokeWidth={2.6} aria-hidden />
              <span>Book a free call</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__stack" data-hero-stack>
            <img
              className="hero__paint"
              src="/images/hero/hero-yellow-paint%20copy.svg"
              alt=""
              width="1200"
              height="896"
              decoding="async"
            />
            <img
              className="hero__founder"
              src="/images/hero/founder-comic.webp"
              alt="Erick, founder of Erick Built It, pointing at the viewer with both hands"
              width="1200"
              height="896"
              fetchPriority="high"
              decoding="async"
            />
            <img
              className="hero__doodles"
              src="/images/hero/doodles.svg"
              alt=""
              width="1200"
              height="896"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
