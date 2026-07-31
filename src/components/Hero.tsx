import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Doodle } from "./Doodles";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const timeline = gsap.timeline({ defaults: { ease: "back.out(1.35)" } });
      timeline
        .from("[data-hero-kicker]", { opacity: 0, x: -28, rotate: -4, duration: 0.5 })
        .from(
          "[data-hero-line]",
          { opacity: 0, yPercent: 115, rotate: 1.5, duration: 0.72, stagger: 0.11 },
          "-=0.2",
        )
        .from("[data-hero-note]", { opacity: 0, scaleX: 0.6, duration: 0.5 }, "-=0.3")
        .from("[data-hero-actions] > *", { opacity: 0, y: 16, duration: 0.4, stagger: 0.08 })
        .from(
          "[data-hero-person]",
          { opacity: 0, x: 80, scale: 0.88, rotate: 3, duration: 0.85 },
          "-=0.8",
        )
        .from("[data-hero-bubble]", { opacity: 0, scale: 0.35, rotate: -8, duration: 0.55 }, "-=0.45");
    },
    { scope: heroRef, dependencies: [reducedMotion] },
  );

  return (
    <section ref={heroRef} id="home" className="hero paper" aria-label="Hero">
      <div className="hero__paint hero__paint--blue" data-parallax="0.12" aria-hidden />
      <div className="hero__paint hero__paint--black" data-parallax="-0.08" aria-hidden />
      <Doodle kind="bolt" className="hero__bolt-one" color="#ffdf00" />
      <Doodle kind="bolt" className="hero__bolt-two" color="#ffdf00" />
      <Doodle kind="star" className="hero__star" color="#0a0a0a" />

      <div className="hero__grid shell shell--wide">
        <div className="hero__content">
          <p className="eyebrow hand-note" data-hero-kicker>
            <Sparkles size={18} aria-hidden />
            Websites. AI Agents. Reviews. Results.
          </p>
          <h1 className="hero__title" aria-label="Built to stand out. Built to get results.">
            <span className="clip-line">
              <span data-hero-line>Built to stand out.</span>
            </span>
            <span className="clip-line hero__title-accent">
              <span data-hero-line>Built to get results.</span>
            </span>
          </h1>

          <div className="hero__promise" data-hero-note>
            We build digital systems that help businesses
            <br />
            get found, look legit, and <em>win more clients.</em>
          </div>

          <div className="hero__actions" data-hero-actions>
            <a className="button button--ink" href="#work">
              View our work <ArrowRight size={18} aria-hidden />
            </a>
            <a className="button button--paper" href="#contact">
              Let&apos;s talk <ArrowRight size={18} aria-hidden />
            </a>
          </div>
          <p className="hero__aside hand-note" data-hero-actions>
            No fluff. <u>Just strategy, design &amp; systems that work.</u>
          </p>
        </div>

        <div className="hero__visual" data-parallax="-0.06">
          <div className="speech-bubble" data-hero-bubble>
            <span>Let&apos;s build</span>
            <span>something</span>
            <strong>awesome.</strong>
          </div>
          <img
            src="/images/founder-comic.webp"
            className="hero__person"
            alt="Comic illustration of Erick giving two thumbs up"
            width="1024"
            height="1536"
            fetchPriority="high"
            data-hero-person
          />
          <div className="hero__checklist" data-hero-person>
            {["Strategy", "Design", "Automation", "Growth"].map((item) => (
              <span key={item}>
                <Check size={16} aria-hidden />
                {item}
              </span>
            ))}
            <Doodle kind="bolt" className="hero__check-bolt" color="#ffdf00" />
          </div>
        </div>
      </div>
    </section>
  );
}
