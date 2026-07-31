import { Mail, MapPin } from "lucide-react";
import { site } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer ink-section">
      <div className="site-footer__grid shell shell--wide">
        <div className="footer-brand">
          <img
            className="footer-brand__logo"
            src="/images/logo-lockup.svg"
            alt={site.name}
            width="967"
            height="309"
            loading="lazy"
          />
          <p>Websites, AI agents, reviews, results.</p>
        </div>
        <div>
          <p className="footer-label">Services</p>
          <a href="#services">Web Design</a>
          <a href="#services">Graphic Design</a>
          <a href="#services">Software Development</a>
          <a href="#agents">AI Agent Building</a>
          <a href="#reviews">Review Management</a>
        </div>
        <div>
          <p className="footer-label">Company</p>
          <a href="#about">About</a>
          <a href="#faq">Our Process</a>
          <a href="#work">Case Studies</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <a href={`mailto:${site.contact.email}`}>
            <Mail size={15} aria-hidden />
            {site.contact.email}
          </a>
          <span>
            <MapPin size={15} aria-hidden />
            {site.contact.location}
          </span>
        </div>
      </div>
      <div className="site-footer__bottom shell shell--wide">
        <p>© {year} {site.name} All rights reserved.</p>
        <div>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
