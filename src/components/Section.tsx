import type { ReactNode } from "react";
import { useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useSectionIntroMotion } from "../hooks/useSectionIntroMotion";

type SectionProps = {
  id: string;
  kicker?: string;
  title: string;
  copy?: string;
  children?: ReactNode;
  className?: string;
};

/**
 * Reusable section chrome with optional scroll intro motion.
 * Heading hooks: data-motion-heading, data-motion-rule, data-motion-kicker,
 * data-motion-title, data-motion-copy.
 */
export function Section({
  id,
  kicker,
  title,
  copy,
  children,
  className = "",
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useSectionIntroMotion(sectionRef, reducedMotion);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell">
        <header className="section-heading" data-motion-heading>
          <span className="section-heading__rule" data-motion-rule />
          {kicker ? (
            <p className="section-kicker" data-motion-kicker>
              {kicker}
            </p>
          ) : null}
          <h2 id={`${id}-title`} className="section-title" data-motion-title>
            {title}
          </h2>
          {copy ? <p data-motion-copy>{copy}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
