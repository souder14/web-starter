import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { MarkerUnderline, SketchCross, SketchEdge } from "./Sketch";

function MenuLines() {
  return (
    <svg className="menu-toggle__lines" viewBox="0 0 44 26" aria-hidden="true" focusable="false">
      <path
        d="M7 7.4 L37 8.6"
        fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
        filter="url(#sketch-stroke)"
      />
      <path
        d="M7 18.5 L37 17.4"
        fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
        filter="url(#sketch-stroke)"
      />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sectionIds = useMemo(() => site.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocused = document.activeElement as HTMLElement | null;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      (previousFocused ?? menuButton)?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="site-header__inner shell shell--wide">
          <a className="brand-mark" href="#home" aria-label={`${site.name} home`}>
            <img
              className="brand-mark__logo"
              src="/images/logo-lockup.svg"
              alt=""
              width="967"
              height="309"
            />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {site.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <MarkerUnderline className="desktop-nav__mark" color="#ffdf00" strokeWidth={5} />
                  )}
                </a>
              );
            })}
          </nav>

          <a className="header-cta" href="#contact">
            <span>Let&apos;s build something</span>
            <ArrowRight size={18} strokeWidth={3} aria-hidden />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <SketchCross className="menu-toggle__icon" strokeWidth={4.5} />
            ) : (
              <MenuLines />
            )}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
        <SketchEdge className="site-header__edge" />
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="site-menu"
            ref={menuRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <nav aria-label="Primary">
              {site.nav.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "is-active" : undefined}
                  aria-current={activeSection === item.id ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              className="sticker-button mobile-menu__cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let&apos;s build something <ArrowRight aria-hidden />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
