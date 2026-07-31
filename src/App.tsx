import { MotionConfig } from "motion/react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SampleSection } from "./components/SampleSection";
import { Section } from "./components/Section";
import { site } from "./data/site";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <div className="post-hero">
          <SampleSection />
          <Section
            id="work"
            kicker="Work"
            title="Showcase section"
            copy="Replace with portfolio, services, features, or product modules. Use Section for consistent spacing and intro motion."
          >
            <div className="placeholder-grid">
              {[1, 2, 3].map((n) => (
                <article key={n} className="placeholder-card">
                  <h3>Card {n}</h3>
                  <p>Placeholder content — swap for real modules.</p>
                </article>
              ))}
            </div>
          </Section>
          <Section
            id="contact"
            kicker="Contact"
            title="Start a project"
            copy={`${site.contact.email} · ${site.contact.phone} · ${site.contact.location}`}
          >
            <a className="button button--primary" href={`mailto:${site.contact.email}`}>
              Email us
            </a>
          </Section>
        </div>
      </main>
      <Footer />
    </MotionConfig>
  );
}
