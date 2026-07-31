import { site } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner shell">
        <div>
          <p className="site-footer__brand">{site.name}</p>
          <p className="site-footer__tagline">{site.tagline}</p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          {site.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="site-footer__copy">
          © {year} {site.name}. Starter template — replace before launch.
        </p>
      </div>
    </footer>
  );
}
