import { CASES } from "../data/cases.js";
import { JOBS } from "../data/profile.js";
import { PageHeader, SectionHeading } from "../components/Layout.jsx";
import { CaseCard } from "../components/Cards.jsx";

export default function Experience() {
  return (
    <div data-view="work">
      <PageHeader
        eyebrow="Professional experience"
        title="Engineering in practice."
        description="From automating networks to operating distributed systems to partnering directly with enterprise customers."
      />
      <section className="wrap section">
        <SectionHeading title="Career journey" />
        <div className="timeline">
          {JOBS.map((job) => (
            <article className="job" key={job.title}>
              <p className="eyebrow">{job.dates}</p>
              <h3>{job.title}</h3>
              <p className="org">{job.organization}</p>
              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading title="Selected case studies" />
        <div className="case-grid" id="all-cases">
          {CASES.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
