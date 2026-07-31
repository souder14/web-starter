import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, CalendarDays, Shapes } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { HeroDoodles } from "./HeroDoodles";
import { SketchBubble, SketchPill } from "./Sketch";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from("[data-hero-line]", { opacity: 0, y: 46, duration: 0.6, stagger: 0.09 }, 0.1)
        .from("[data-hero-copy]", { opacity: 0, y: 18, duration: 0.5 }, "-=0.25")
        .from(
          "[data-hero-pill]",
          { opacity: 0, scaleX: 0.65, duration: 0.5, ease: "back.out(1.5)", transformOrigin: "left center" },
          "-=0.28",
        )
        .from("[data-hero-actions] > *", { opacity: 0, y: 18, duration: 0.42, stagger: 0.09 }, "-=0.22")
        .from(
          "[data-hero-stack]",
          { opacity: 0, x: 80, scale: 0.93, duration: 0.85 },
          "-=0.85",
        )
        .from(
          "[data-hero-bubble]",
          { opacity: 0, scale: 0.4, rotate: -10, duration: 0.55, ease: "back.out(1.7)" },
          "-=0.35",
        );

      gsap.utils.toArray<SVGSVGElement>("[data-hero-doodle]").forEach((doodle, index) => {
        const direction = index % 2 === 0 ? -1 : 1;

        gsap.to(doodle, {
          x: direction * (2 + (index % 3)),
          y: direction * (6 + (index % 4) * 1.5),
          rotation: direction * (1.4 + (index % 3) * 0.65),
          duration: 2 + (index % 5) * 0.28,
          delay: index * -0.12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
        });
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] },
  );

  return (
    <section ref={heroRef} id="home" className="hero paper" aria-label="Hero">
      <div className="hero__inner shell shell--wide">
        <div className="hero__content">
          <h1 className="hero__title" aria-label="I build stuff that builds your business.">
            <span className="hero__title-line" data-hero-line>I build stuff</span>
            <span className="hero__title-line" data-hero-line>that builds</span>
            <span className="hero__title-line hero__title-line--accent" data-hero-line>
              your business.
            </span>
          </h1>

          <p className="hero__copy" data-hero-copy>
            <span>Websites that convert. Designs that pop.</span>{" "}
            <span>Software that solves. AI agents that work 24/7.</span>{" "}
            <span>And Google reviews that boost trust.</span>
          </p>

          <p className="hero__pill" data-hero-pill>
            One creative partner. Endless possibilities.
          </p>

          <div className="hero__actions" data-hero-actions>
            <a className="hero-cta hero-cta--yellow" href="#work">
              <SketchPill className="hero-cta__pill" strokeWidth={4.5} />
              <Shapes size={19} strokeWidth={2.6} aria-hidden />
              <span>See my work</span>
              <ArrowRight size={17} strokeWidth={3} aria-hidden />
            </a>
            <a className="hero-cta hero-cta--paper" href="#contact">
              <SketchPill className="hero-cta__pill" strokeWidth={4.5} />
              <CalendarDays size={19} strokeWidth={2.6} aria-hidden />
              <span>Book a free call</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__stack" data-hero-stack>
            <img
              className="hero__paint"
              src="/images/hero/hero-yellow-paint.webp"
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
            <HeroDoodles />
          </div>

          <p className="hero__bubble" data-hero-bubble>
            <SketchBubble className="hero__bubble-shape" strokeWidth={4.5} />
            <span className="hero__bubble-text">
              Let&apos;s
              <br />
              build
              <br />
              something
              <br />
              awesome.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
