import { CASES } from "../data/cases.js";
import { PROJECTS } from "../data/projects.js";
import { NOTES } from "../data/notes.js";
import { HERO_DESCRIPTION, SKILLS } from "../data/profile.js";
import { ImpactPanel } from "../components/ImpactPanel.jsx";
import { SectionHeading } from "../components/Layout.jsx";
import {
  CaseCard,
  ProjectCard,
  NoteRow,
  CapabilityCard,
} from "../components/Cards.jsx";

export default function Home() {
  return (
    <div data-view="home">
      <section className="hero">
        <div className="hero-inner wrap">
          <div>
            <p className="eyebrow">Solutions engineer · Technical generalist</p>
            <h1 className="title">
              I build across systems, <em>software &amp; people.</em>
            </h1>
            <p className="lede">{HERO_DESCRIPTION}</p>
            <div className="actions">
              <a className="button" href="#work">
                Explore my experience →
              </a>
              <a className="button secondary" href="#projects">
                View projects
              </a>
            </div>
            <p className="location">
              Based in Atlanta, GA · Open to Bay Area relocation and travel
            </p>
          </div>
          <ImpactPanel />
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading
          title="What I work on"
          description="4+ years of engineering experience across the stack, with a focus on solving practical problems."
        />
        <div className="capabilities">
          {SKILLS.map((item) => (
            <CapabilityCard key={item.title} item={item} />
          ))}
        </div>
      </section>
      <section className="band">
        <div className="wrap section">
          <SectionHeading
            title="Selected engineering work"
            description="Examples of applying engineering to customer and operational problems."
            href="#work"
            linkLabel="All experience"
          />
          <div className="case-grid" id="featured-cases">
            {CASES.slice(0, 4).map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading
          title="Projects I’m building"
          description="Personal products and open-source experiments spanning communications, developer tools and civic technology."
          href="#projects"
          linkLabel="All projects"
        />
        <div className="grid" id="home-projects">
          {PROJECTS.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading
          title="Engineering notes"
          description="Build logs and technical notes across infrastructure, design, software and AI."
          href="#diary"
          linkLabel="All writing"
        />
        <div className="note-list" id="home-notes">
          {NOTES.slice(0, 3).map((item) => (
            <NoteRow key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
