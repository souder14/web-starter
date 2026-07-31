import { useRef } from "react";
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
import { MotionConfig } from "motion/react";
import { Doodle } from "./components/Doodles";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SketchEdge, SketchFilters } from "./components/Sketch";
import { site } from "./data/site";
import { useReducedMotion } from "./hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function ProjectPreview({ theme }: { theme: (typeof site.projects)[number]["theme"] }) {
  if (theme === "fitness") {
    return (
      <div className="project-preview project-preview--fitness">
        <div className="mock-nav"><b>IRON PEAK</b><span>TRAIN HARDER</span></div>
        <div className="mock-fitness-copy"><small>NO EXCUSES.</small><b>BUILD YOUR<br />STRONGEST SELF.</b></div>
        <div className="mock-person" aria-hidden />
      </div>
    );
  }
  if (theme === "brand") {
    return (
      <div className="project-preview project-preview--brand">
        <div className="mock-bag"><span>LS</span></div>
        <div className="mock-bottle"><span>LS</span></div>
        <div className="mock-jar"><span>LS</span></div>
      </div>
    );
  }
  if (theme === "software") {
    return (
      <div className="project-preview project-preview--software">
        <div className="mock-sidebar" />
        <div className="mock-dashboard">
          <span />
          <div className="mock-chart">
            {[45, 78, 56, 88, 64, 92, 73].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-preview project-preview--contractor">
      <div className="mock-house">
        <i /><i /><i />
      </div>
      <div className="mock-contractor-copy"><b>BUILT RIGHT.</b><span>ON TIME.</span></div>
    </div>
  );
}

function RobotIllustration() {
  return (
    <svg
      className="robot-illustration"
      viewBox="0 0 340 350"
      role="img"
      aria-label="Friendly AI robot waving"
      data-doodle
    >
      <g fill="none" stroke="#080808" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path fill="#f6f0e5" d="M98 114c0-35 25-63 62-63h28c38 0 64 27 64 63v38c0 30-23 53-53 53h-49c-30 0-52-23-52-53Z" />
        <path fill="#151515" d="M120 105c0-20 15-36 35-36h42c20 0 36 16 36 36v31c0 20-16 36-36 36h-42c-20 0-35-16-35-36Z" />
        <ellipse cx="158" cy="121" rx="12" ry="18" fill="#ffdf00" stroke="none" />
        <ellipse cx="201" cy="121" rx="12" ry="18" fill="#ffdf00" stroke="none" />
        <path d="M156 153c15 10 32 10 46 0" stroke="#ffdf00" />
        <path fill="#f6f0e5" d="M118 196h115l13 102-134 2Z" />
        <path fill="#d8d6d0" d="m119 213-46 22-25-24-17 22 42 54 39-14" />
        <path fill="#d8d6d0" d="m233 214 47-46 27 20-46 75-20-3" />
        <path d="M142 231h66M137 251h76M148 272h56" strokeWidth="4" />
        <path d="M152 52V30h52v23" />
        <path fill="#ffdf00" d="m164 31 9-19 9 19" />
      </g>
    </svg>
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
                <h2 id="work-title">Recent projects</h2>
                <p className="work-heading__impact">
                  <ArrowRight size={23} strokeWidth={3} aria-hidden />
                  Real projects. Real impact.
                </p>
              </div>
              <div className="project-grid">
                {site.projects.map((project) => (
                  <article className="project-card" key={project.title} data-reveal>
                    <a
                      className="project-card__link"
                      href="#contact"
                      aria-label={`View the ${project.title} project`}
                    >
                      <ProjectPreview theme={project.theme} />
                      <div className="project-card__meta">
                        <h3>{project.title}</h3>
                        <p>{project.subtitle}</p>
                      </div>
                      <ArrowUpRight className="project-card__arrow" size={19} strokeWidth={2.8} aria-hidden />
                    </a>
                  </article>
                ))}
              </div>
            </div>
            <Doodle kind="burst" className="work-burst" color="#ed2b82" />
            <Doodle kind="scribble" className="work-scribble" color="#1167df" />
            <Doodle kind="zigzag" className="work-zigzag" color="#ffdf00" />
          </section>

          <section id="agents" className="split-feature section-edge">
            <article className="agent-panel blue-section">
              <div className="split-feature__inner" data-reveal>
                <h2>AI agents that work while you <em>sleep.</em></h2>
                <Doodle kind="crown" className="agent-crown" color="#ffdf00" />
                <Doodle kind="sprinkles" className="agent-sprinkles" color="#090909" />
                <RobotIllustration />
                <div className="agent-list">
                  {[
                    "Answer questions instantly",
                    "Qualify leads",
                    "Book appointments",
                    "Follow up automatically",
                    "Never miss a lead again",
                  ].map((item) => (
                    <span key={item}><Check size={16} aria-hidden />{item}</span>
                  ))}
                </div>
                <a className="button button--paper agent-cta" href="#contact">
                  Meet your AI agent <ArrowRight size={17} aria-hidden />
                </a>
              </div>
            </article>

            <article id="reviews" className="reviews-panel pink-section">
              <div className="split-feature__inner" data-reveal>
                <h2>More 5-star reviews.<br />More trust.<br /><em>More customers.</em></h2>
                <Doodle kind="bolt" className="reviews-bolt" color="#f7f0e4" />
                <div className="google-card paper-card">
                  <span className="google-g" aria-hidden>G</span>
                  <div>
                    <RatingStars />
                    <p>Erick helped us turn a quiet profile into a steady source of customer trust.</p>
                    <small>— A growing local business</small>
                  </div>
                </div>
                <div className="review-benefits">
                  <span><MessageCircleMore aria-hidden />Automatic requests</span>
                  <span><Star aria-hidden />Get more 5-star reviews</span>
                  <span><Target aria-hidden />Build trust & authority</span>
                  <span><BarChart3 aria-hidden />Dominate your market</span>
                </div>
                <a className="button button--ink reviews-cta" href="#contact">
                  Boost my reviews <ArrowRight size={17} aria-hidden />
                </a>
              </div>
              <aside className="reputation-note">Your <em>reputation</em> is your competitive advantage.</aside>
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
              {site.stats.map((stat) => (
                <div className="stat" key={stat.label} data-reveal>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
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
