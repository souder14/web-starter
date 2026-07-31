import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CodeXml,
  Lightbulb,
  MessageCircleMore,
  Rocket,
  Star,
  Target,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { Doodle } from "./components/Doodles";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AnimatedStat } from "./components/AnimatedStat";
import { SketchEdge, SketchFilters } from "./components/Sketch";
import { site } from "./data/site";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { useReducedMotion } from "./hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function ProjectPreview({ title }: { title: string }) {
  return (
    <div
      className="project-preview project-preview--placeholder"
      role="img"
      aria-label={`Placeholder image for ${title}`}
    >
      <div className="project-placeholder__frame" aria-hidden="true">
        <span className="project-placeholder__sun" />
        <span className="project-placeholder__landscape" />
      </div>
      <span className="project-placeholder__label">Project image</span>
      <small>Coming soon</small>
    </div>
  );
}

type PaperCardVariant = {
  rotation: number;
  mobileRotation: number;
  tapeRotation: number;
  tapeOffset: string;
  tapeWidth: string;
  underlineWidth: string;
};

const paperCardVariants: readonly PaperCardVariant[] = [
  { rotation: -1.35, mobileRotation: -0.55, tapeRotation: -7, tapeOffset: "-9%", tapeWidth: "39%", underlineWidth: "46%" },
  { rotation: 0.8, mobileRotation: 0.4, tapeRotation: 5, tapeOffset: "6%", tapeWidth: "34%", underlineWidth: "39%" },
  { rotation: -0.55, mobileRotation: -0.3, tapeRotation: -3, tapeOffset: "-3%", tapeWidth: "43%", underlineWidth: "52%" },
  { rotation: 1.2, mobileRotation: 0.55, tapeRotation: 8, tapeOffset: "10%", tapeWidth: "36%", underlineWidth: "42%" },
];

function TapeStrip({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`tape-strip ${className}`}
      viewBox="0 0 130 42"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="tape-strip__base"
        d="M4 8 126 4l-3 30-120 4Z"
      />
      <path
        className="tape-strip__grain"
        d="m13 13 17-2m10 1 25-3m11 2 29-3M9 26l21-2m13 2 35-3m9 0 25-2M31 33l18-2m35-3 23-2"
      />
      <path className="tape-strip__crease" d="m66 7-2 28" />
    </svg>
  );
}

function MarkerArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`marker-arrow ${className}`} viewBox="0 0 72 42" aria-hidden="true" focusable="false">
      <path d="M4 24c18-1 33-5 48-14" />
      <path d="m47 4 13 7-6 13" />
      <path className="marker-arrow__echo" d="M6 31c17-1 30-4 41-10" />
    </svg>
  );
}

function MarkerCarouselArrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      className={`marker-carousel-arrow marker-carousel-arrow--${direction}`}
      viewBox="0 0 72 72"
      aria-hidden="true"
    >
      <path
        className="marker-carousel-arrow__outline"
        d="M35 2C49 1 63 10 69 24c5 13 2 29-8 39-11 10-29 10-42 3C7 60 1 48 2 35 3 21 11 9 23 5c4-2 8-2 12-3Z"
      />
      <path
        className="marker-carousel-arrow__paint"
        d="M35 9c12-1 23 7 28 18 4 10 1 23-7 31-9 7-22 8-32 2-10-5-15-15-14-26 1-11 7-20 17-23 3-1 5-1 8-2Z"
      />
      <path
        className="marker-carousel-arrow__ink"
        d="M23 37c10-1 19-1 28-2M43 25l10 10-9 12"
      />
      <path
        className="marker-carousel-arrow__dry-stroke"
        d="M24 40c8 0 16-1 24-1"
      />
    </svg>
  );
}

type ProjectPaperCardProps = {
  project: (typeof site.projects)[number];
  projectIndex: number;
  isAccessible: boolean;
  isNarrow: boolean;
  isShuffling: boolean;
  shuffleDirection: -1 | 1 | null;
  reducedMotion: boolean;
};

function ProjectPaperCard({
  project,
  projectIndex,
  isAccessible,
  isNarrow,
  isShuffling,
  shuffleDirection,
  reducedMotion,
}: ProjectPaperCardProps) {
  const variant = paperCardVariants[projectIndex % paperCardVariants.length];
  const rotation = isNarrow ? variant.mobileRotation : variant.rotation;
  const shuffleRotation = rotation - (shuffleDirection ?? 0) * 0.65;
  const customStyle = {
    "--card-rotation": `${rotation}deg`,
    "--tape-rotation": `${variant.tapeRotation}deg`,
    "--tape-offset-x": variant.tapeOffset,
    "--tape-width": variant.tapeWidth,
    "--marker-underline-width": variant.underlineWidth,
  } as CSSProperties;

  const transition = reducedMotion
    ? { duration: 0.18, ease: "easeOut" as const }
    : { type: "spring" as const, stiffness: 260, damping: 26, mass: 0.8 };

  const animate = reducedMotion
    ? {
        x: isShuffling ? (shuffleDirection ?? 0) * -8 : 0,
        opacity: isShuffling ? 0.86 : 1,
        rotate: rotation,
        y: 0,
      }
    : {
        x: 0,
        y: isShuffling ? 7 : 0,
        rotate: isShuffling ? shuffleRotation : rotation,
        opacity: isShuffling ? 0.93 : 1,
      };

  return (
    <motion.article
      className="project-card"
      style={customStyle}
      initial={false}
      animate={animate}
      transition={transition}
      whileHover={reducedMotion ? undefined : { y: -46, rotate: 0, transition: { type: "spring", stiffness: 320, damping: 24, mass: 0.7 } }}
      aria-hidden={!isAccessible || undefined}
    >
      <TapeStrip className="project-card__tape" />
      <a
        className="project-card__link"
        href="#contact"
        tabIndex={isAccessible ? undefined : -1}
        aria-label={`View the ${project.title} project`}
      >
        <ProjectPreview title={project.title} />
        <div className="project-card__meta">
          <h3>{project.title}</h3>
          <p>{project.subtitle}</p>
        </div>
        <ArrowUpRight className="project-card__arrow" size={19} strokeWidth={3.2} aria-hidden />
      </a>
    </motion.article>
  );
}

function ProjectCarousel({ reducedMotion }: { reducedMotion: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollEndRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [activeProject, setActiveProject] = useState(0);
  const activeProjectRef = useRef(activeProject);
  const isShufflingRef = useRef(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [shuffleDirection, setShuffleDirection] = useState<-1 | 1 | null>(null);
  const isNarrow = useMediaQuery("(max-width: 560px)");
  const copies = [0, 1, 2] as const;

  const getStep = () => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".project-card");
    if (!track || !firstCard) return 0;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
    return firstCard.getBoundingClientRect().width + gap;
  };

  useEffect(() => {
    activeProjectRef.current = activeProject;
  }, [activeProject]);

  useEffect(() => {
    const centerCarousel = () => {
      const track = trackRef.current;
      const firstCard = track?.querySelector<HTMLElement>(".project-card");
      if (!track || !firstCard) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
      const step = firstCard.getBoundingClientRect().width + gap;
      track.scrollLeft = step * (site.projects.length + activeProjectRef.current);
    };
    const frame = requestAnimationFrame(centerCarousel);
    const handleResize = () => centerCarousel();
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      if (scrollEndRef.current) clearTimeout(scrollEndRef.current);
      tweenRef.current?.kill();
    };
  }, []);

  const settleCarousel = () => {
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;

    const setWidth = step * site.projects.length;
    let settledLeft = track.scrollLeft;
    if (settledLeft < setWidth) settledLeft += setWidth;
    if (settledLeft >= setWidth * 2) settledLeft -= setWidth;
    if (settledLeft !== track.scrollLeft) track.scrollLeft = settledLeft;

    const nextProject = Math.round(settledLeft / step) % site.projects.length;
    activeProjectRef.current = nextProject;
    setActiveProject(nextProject);
  };

  const handleScroll = () => {
    if (isShuffling) return;
    if (scrollEndRef.current) clearTimeout(scrollEndRef.current);
    scrollEndRef.current = setTimeout(settleCarousel, reducedMotion ? 0 : 140);
  };

  const moveCarousel = (direction: -1 | 1) => {
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step || isShuffling || isShufflingRef.current) return;

    const setWidth = step * site.projects.length;
    let startingLeft = track.scrollLeft;
    if (startingLeft < setWidth) startingLeft += setWidth;
    if (startingLeft >= setWidth * 2) startingLeft -= setWidth;
    if (startingLeft !== track.scrollLeft) track.scrollLeft = startingLeft;

    isShufflingRef.current = true;
    setIsShuffling(true);
    setShuffleDirection(direction);

    tweenRef.current = gsap.to(track, {
      scrollLeft: startingLeft + direction * step,
      duration: reducedMotion ? 0.18 : 0.62,
      ease: reducedMotion ? "power2.out" : "back.out(1.12)",
      overwrite: "auto",
      onComplete: () => {
        const nextProject = (activeProjectRef.current + direction + site.projects.length) % site.projects.length;
        const targetLeft = startingLeft + direction * step;
        const normalizedLeft = targetLeft < setWidth
          ? targetLeft + setWidth
          : targetLeft >= setWidth * 2
            ? targetLeft - setWidth
            : targetLeft;

        track.scrollLeft = normalizedLeft;
        activeProjectRef.current = nextProject;
        setActiveProject(nextProject);
        setShuffleDirection(null);
        isShufflingRef.current = false;
        setIsShuffling(false);
      },
    });
  };

  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCarousel(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCarousel(1);
    }
  };

  return (
    <div className={`project-carousel${isShuffling ? " project-carousel--shuffling" : ""}`}>
      <div
        id="projects-carousel"
        className="project-grid"
        ref={trackRef}
        onScroll={handleScroll}
        onKeyDown={handleCarouselKeyDown}
        aria-label="Recent projects carousel"
        aria-roledescription="carousel"
        tabIndex={0}
      >
        {copies.flatMap((copyIndex) =>
          site.projects.map((project, projectIndex) => {
            const isAccessibleCopy = copyIndex === 1;
            return (
              <ProjectPaperCard
                key={`${copyIndex}-${project.title}`}
                project={project}
                projectIndex={projectIndex}
                isAccessible={isAccessibleCopy}
                isNarrow={isNarrow}
                isShuffling={isShuffling}
                shuffleDirection={shuffleDirection}
                reducedMotion={reducedMotion}
              />
            );
          }),
        )}
      </div>
      <div className="project-carousel__controls">
        <button
          className="project-carousel__button"
          type="button"
          onClick={() => moveCarousel(-1)}
          aria-label="Previous projects"
          aria-controls="projects-carousel"
          disabled={isShuffling}
        >
          <MarkerCarouselArrow direction="previous" />
        </button>
        <span className="project-carousel__status" aria-live="polite" aria-atomic="true">
          <span>{activeProject + 1}</span> of {site.projects.length}
        </span>
        <button
          className="project-carousel__button"
          type="button"
          onClick={() => moveCarousel(1)}
          aria-label="Next projects"
          aria-controls="projects-carousel"
          disabled={isShuffling}
        >
          <MarkerCarouselArrow direction="next" />
        </button>
      </div>
    </div>
  );
}

function AgentIllustration() {
  return (
    <img
      className="robot-illustration"
      src="/images/ai-agent.svg"
      alt="AI agent coordinating automated conversations and business tasks"
      width="1200"
      height="896"
      loading="lazy"
      decoding="async"
    />
  );
}

function RatingStars() {
  return (
    <span className="rating-stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} size={16} fill="currentColor" aria-hidden />
      ))}
    </span>
  );
}

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 40,
          rotate: element.dataset.reveal === "tilt" ? -1.5 : 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-doodle]").forEach((doodle, index) => {
        gsap.to(doodle, {
          rotation: index % 2 ? 5 : -5,
          x: index % 3 ? 2 : -3,
          duration: 1.2 + (index % 4) * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((layer) => {
        const speed = Number(layer.dataset.parallax ?? 0.08);
        gsap.to(layer, {
          yPercent: speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      });

      const statsBubble = appRef.current?.querySelector<HTMLElement>(".stats-bubble");
      if (statsBubble) {
        gsap.fromTo(
          statsBubble,
          { rotation: -5 },
          {
            rotation: 355,
            ease: "none",
            scrollTrigger: {
              trigger: ".stats-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    },
    { scope: appRef, dependencies: [reducedMotion] },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={appRef}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SketchFilters />
        <Header />
        <main id="main-content">
          <Hero />

          <section
            id="services"
            className="services-section yellow-section"
            aria-labelledby="services-title"
          >
            <SketchEdge className="services-section__edge" color="#ffdf00" />
            <div className="services-shell shell shell--wide">
              <div className="services-heading" data-reveal="tilt">
                <h2 id="services-title">Creative services that get results.</h2>
              </div>
              <div className="services-grid">
                {site.services.map((service) => (
                  <article className="service-card paper-card" key={service.title} data-reveal>
                    <a
                      className="service-card__link"
                      href="#contact"
                      aria-label={`Learn more about ${service.title}`}
                    >
                      <img
                        className="service-card__image"
                        src={service.image}
                        alt=""
                        width="1536"
                        height="1024"
                        loading="lazy"
                        decoding="async"
                      />
                      <h3>{service.title}</h3>
                      <p>{service.copy}</p>
                      <span className="service-card__cta">
                        Learn more <ArrowRight size={17} strokeWidth={3} aria-hidden />
                      </span>
                    </a>
                  </article>
                ))}
              </div>
            </div>
            <Doodle kind="scribble" className="services-scribble" color="#090909" />
            <Doodle kind="star" className="services-star" color="#090909" />
            <Doodle kind="burst" className="services-burst" color="#ef2b86" />
            <Doodle kind="loop" className="services-loop" color="#1167df" />
          </section>

          <section
            id="work"
            className="work-section ink-section section-edge"
            aria-labelledby="work-title"
          >
            <div className="work-shell shell shell--wide">
              <div className="work-heading" data-reveal="tilt">
                <h2 id="work-title" className="project-label">
                  <span>Recent projects</span>
                  <TapeStrip className="project-label__tape project-label__tape--left" />
                  <TapeStrip className="project-label__tape project-label__tape--right" />
                </h2>
                <p className="work-heading__impact">
                  <MarkerArrow className="work-heading__impact-arrow" />
                  Real projects. Real impact.
                </p>
              </div>
              <ProjectCarousel reducedMotion={reducedMotion} />
            </div>
            <Doodle kind="crown" className="work-crown" color="#ed2b82" animated={false} />
            <Doodle kind="star" className="work-star" color="#ed2b82" animated={false} />
            <Doodle kind="scribble" className="work-scribble" color="#1167df" animated={false} />
            <Doodle kind="cross" className="work-cross" color="#ffdf00" animated={false} />
          </section>

          <section id="agents" className="split-feature section-edge">
            <article className="agent-panel blue-section">
              <div className="split-feature__inner" data-reveal>
                <header className="feature-heading">
                  <span className="feature-kicker">AI automation / always on</span>
                  <h2>AI agents that work while you <em>sleep.</em></h2>
                  <p className="feature-lead">
                    Give every lead a fast, helpful response—then keep the conversation moving without adding more busywork.
                  </p>
                </header>
                <Doodle kind="crown" className="agent-crown" color="#ffdf00" />
                <Doodle kind="sprinkles" className="agent-sprinkles" color="#090909" />
                <div className="agent-showcase">
                  <figure className="agent-visual">
                    <AgentIllustration />
                    <figcaption><span aria-hidden />Active 24/7</figcaption>
                  </figure>
                  <ul className="agent-list">
                  {[
                    "Answer questions instantly",
                    "Qualify leads",
                    "Book appointments",
                    "Follow up automatically",
                    "Never miss a lead again",
                  ].map((item) => (
                    <li key={item}><Check size={17} strokeWidth={3} aria-hidden />{item}</li>
                  ))}
                  </ul>
                </div>
                <footer className="feature-footer">
                  <a className="button button--paper agent-cta" href="#contact">
                    Meet your AI agent <ArrowRight size={17} aria-hidden />
                  </a>
                  <span className="feature-note">Built around your workflow.</span>
                </footer>
              </div>
            </article>

            <article id="reviews" className="reviews-panel pink-section">
              <div className="split-feature__inner" data-reveal>
                <header className="feature-heading">
                  <span className="feature-kicker">Google reputation / made simple</span>
                  <h2>More 5-star reviews.<br />More trust.<br /><em>More customers.</em></h2>
                  <p className="feature-lead">
                    Turn happy customer moments into a steady review engine that builds credibility before prospects ever call.
                  </p>
                </header>
                <Doodle kind="bolt" className="reviews-bolt" color="#f7f0e4" />
                <div className="reviews-showcase">
                  <figure className="google-card paper-card">
                    <div className="google-card__top">
                      <span className="google-g" aria-hidden>G</span>
                      <div>
                        <strong>Google reviews</strong>
                        <RatingStars />
                      </div>
                      <span className="google-card__score" aria-label="5 point 0 out of 5">5.0</span>
                    </div>
                    <blockquote>“Erick helped us turn a quiet profile into a steady source of customer trust.”</blockquote>
                    <figcaption>— A growing local business</figcaption>
                  </figure>
                  <ul className="review-benefits">
                    <li>
                      <MessageCircleMore aria-hidden />
                      <span><strong>Automatic requests</strong><small>Reach customers at the right moment.</small></span>
                    </li>
                    <li>
                      <Star aria-hidden />
                      <span><strong>More 5-star reviews</strong><small>Make sharing great feedback effortless.</small></span>
                    </li>
                    <li>
                      <Target aria-hidden />
                      <span><strong>Trust that converts</strong><small>Build authority where buyers look first.</small></span>
                    </li>
                  </ul>
                </div>
                <footer className="feature-footer reviews-footer">
                  <a className="button button--ink reviews-cta" href="#contact">
                    Boost my reviews <ArrowRight size={17} aria-hidden />
                  </a>
                  <aside className="reputation-note">Your <em>reputation</em> is your competitive advantage.</aside>
                </footer>
              </div>
              <Doodle kind="scribble" className="reviews-scribble" color="#f7f0e4" />
              <Doodle kind="cross" className="reviews-cross" color="#090909" />
            </article>
          </section>

          <section className="stats-section paper section-edge" aria-label="Business results">
            <div className="stats-grid shell shell--wide">
              <div className="stats-heading" data-reveal>
                <span>Real results.</span>
                <strong>Real numbers.</strong>
              </div>
              {site.stats.map((stat, index) => (
                <AnimatedStat
                  index={index}
                  key={stat.label}
                  label={stat.label}
                  reducedMotion={reducedMotion}
                  value={stat.value}
                />
              ))}
              <div className="stats-bubble hand-note">Your business<br />could be next.</div>
            </div>
            <Doodle kind="spiral" className="stats-spiral" color="#ed2b82" />
            <Doodle kind="swipe" className="stats-swipe" color="#1167df" />
          </section>

          <section id="faq" className="faq-process ink-section section-edge">
            <div className="faq-process__grid shell shell--wide">
              <div className="faq-box" data-reveal>
                <span className="tab-label tab-label--pink">FAQ</span>
                {site.faq.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}<span aria-hidden>+</span></summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
                <a className="faq-cta" href="#contact">Still have questions? <strong>Let&apos;s talk →</strong></a>
              </div>
              <div className="process" data-reveal>
                {site.process.map((step, index) => {
                  const icons = [Lightbulb, Target, CodeXml, Rocket, BarChart3];
                  const Icon = icons[index];
                  return (
                    <article className="process-step" key={step.number}>
                      <span className="process-number">{step.number}</span>
                      <Icon size={40} aria-hidden />
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                      {index < site.process.length - 1 && <span className="process-arrow" aria-hidden>→</span>}
                    </article>
                  );
                })}
              </div>
            </div>
            <Doodle kind="scribble" className="process-scribble" color="#f7f0e4" />
            <Doodle kind="markerStar" className="process-marker-star" color="#ffdf00" />
          </section>

          <section id="about" className="about-reviews paper section-edge">
            <div className="about-reviews__grid shell shell--wide">
              <article className="founder-card" data-reveal>
                <div className="founder-image-wrap">
                  <span className="founder-paint" aria-hidden />
                  <img
                    src="/images/founder-comic.webp"
                    alt="Comic illustration of Erick"
                    width="1024"
                    height="1536"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2>Built by experience.<br />Focused on <em>your success.</em></h2>
                  <p>
                    I&apos;m Erick — designer, developer, and problem solver. I help businesses
                    sharpen their brand, automate their systems, and grow with confidence.
                  </p>
                </div>
              </article>
              <article className="testimonials-block" data-reveal>
                <span className="reviews-banner">What clients say</span>
                <span className="big-quote" aria-hidden>“</span>
                <div className="testimonials-grid">
                  {site.testimonials.map((testimonial) => (
                    <figure key={testimonial.name}>
                      <RatingStars />
                      <blockquote>“{testimonial.quote}”</blockquote>
                      <figcaption>— {testimonial.name}<br /><span>{testimonial.company}</span></figcaption>
                    </figure>
                  ))}
                </div>
                <a className="button button--ink testimonial-cta" href="#reviews">
                  Read more reviews <ArrowRight size={17} aria-hidden />
                </a>
              </article>
            </div>
            <Doodle kind="flower" className="about-flower" color="#ed2b82" />
            <Doodle kind="zigzag" className="about-zigzag" color="#090909" />
          </section>

          <section id="contact" className="final-cta yellow-section section-edge">
            <div className="final-cta__inner shell shell--wide" data-reveal>
              <h2>Ready to build <em>what&apos;s next?</em></h2>
              <p>Let&apos;s turn your vision into a digital machine that gets results.</p>
              <a className="button button--ink" href={`mailto:${site.contact.email}`}>
                Let&apos;s build it <ArrowRight size={18} aria-hidden />
              </a>
              <span className="final-note hand-note">No pressure.<br />Just possibilities.</span>
              <Doodle kind="arrow" className="final-arrow" />
              <Doodle kind="markerStar" className="final-marker-star" color="#ed2b82" />
              <aside>Built different.<br />Focused on getting you real results.</aside>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
