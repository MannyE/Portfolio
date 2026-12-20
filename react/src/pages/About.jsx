import { PageHeader } from "../components/Layout.jsx";

export default function About() {
  return (
    <div data-view="about">
      <PageHeader
        eyebrow="About me"
        title="A generalist by experience, a builder by nature."
        description="I’m drawn to problems that sit between disciplines — where understanding the whole system matters as much as implementing any one component."
      />
      <section className="wrap section about-columns">
        <div>
          <h2 className="title" style={{ fontSize: 38, marginBottom: 20 }}>
            My path into engineering
          </h2>
          <p>
            I started with network automation at UT Dallas, writing software to
            make infrastructure faster and easier to operate. At Verkada, that
            expanded into cloud engineering, distributed telemetry, reliability,
            and automated compliance. Today, as a founding solutions engineer in
            Atlanta, I bring that hands-on background into customer discovery,
            architecture, demos, and custom integrations.
          </p>
          <p style={{ marginTop: 16 }}>
            Outside of work, I build products across mobile communications,
            developer infrastructure and civic technology. I’m interested in how
            technology can make difficult problems simpler, more accessible and
            more reliable.
          </p>
          <h2 className="title" style={{ fontSize: 36, margin: "32px 0 12px" }}>
            What I bring to a team
          </h2>
          <p>
            I enjoy making complex systems understandable, working closely with
            customers and engineers, and turning one-off solutions into
            repeatable tools and technical guidance.
          </p>
          <div className="actions">
            <a
              className="button"
              href="https://linkedin.com/in/mannyasante"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="button"
              href="https://github.com/MannyE"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        <aside className="credentials">
          <h2>Background</h2>
          <h3>Education</h3>
          <p>
            B.S. Computer Science, cum laude
            <br />
            University of Texas at Dallas
          </p>
          <h3>Certifications</h3>
          <ul>
            <li>AWS Certified Cloud Practitioner</li>
            <li>Cisco CCNA</li>
            <li>Juniper JNCIA</li>
            <li>CompTIA Network+</li>
          </ul>
          <h3>Technical toolkit</h3>
          <p>
            Python, TypeScript, React, SQL, AWS, Cloudflare, Linux, Ansible,
            network fundamentals, REST APIs and webhooks.
          </p>
          <h3>Location</h3>
          <p>Atlanta, GA · Open to San Francisco Bay Area and travel</p>
        </aside>
      </section>
    </div>
  );
}
