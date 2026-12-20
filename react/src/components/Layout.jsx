const navigation = [
  ["work", "Experience"],
  ["projects", "Projects"],
  ["diary", "Writing"],
  ["about", "About"],
];

export function Header({ section, onToggleTheme }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <div className="nav wrap">
          <a className="brand" href="#home">
            <span className="monogram" aria-hidden="true">
              EA
            </span>
            Manny Asante
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map(([route, label]) => (
              <a
                key={route}
                href={"#" + route}
                data-nav={route}
                aria-current={section === route ? "page" : undefined}
              >
                {label}
              </a>
            ))}
            <a className="contact-nav" href="mailto:asante392@gmail.com">
              Get in touch
            </a>
            <button
              className="theme"
              id="theme"
              type="button"
              aria-label="Toggle color theme"
              title="Toggle color theme"
              onClick={onToggleTheme}
            >
              ◐
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="eyebrow">Get in touch</p>
        <h2 className="title">Let’s talk about what you’re building.</h2>
        <p>
          Open to conversations about engineering, interesting projects and
          opportunities.
        </p>
        <div className="footer-links">
          <a href="mailto:asante392@gmail.com">Email</a>
          <a
            href="https://linkedin.com/in/mannyasante"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/MannyE"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <div className="footer-bottom">
          Emmanuel “Manny” Asante · Atlanta, Georgia
        </div>
      </div>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="wrap page-top">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="title">{title}</h1>
      <p className="intro">{description}</p>
    </section>
  );
}

export function SectionHeading({ title, description, href, linkLabel }) {
  return (
    <div className="head">
      <div>
        <h2 className="title">{title}</h2>
        {description && <p className="intro">{description}</p>}
      </div>
      {href && (
        <a className="link internal" href={href}>
          {linkLabel}
        </a>
      )}
    </div>
  );
}
