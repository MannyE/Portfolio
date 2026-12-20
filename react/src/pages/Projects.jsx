import { PROJECTS } from "../data/projects.js";
import { PageHeader } from "../components/Layout.jsx";
import { ProjectCard } from "../components/Cards.jsx";

export default function Projects() {
  return (
    <div data-view="projects">
      <PageHeader
        eyebrow="Personal & open-source work"
        title="Things I’m building."
        description="Products and experiments that connect technical ideas with real needs."
      />
      <section className="wrap section" style={{ paddingTop: 26 }}>
        <div className="grid" id="all-projects">
          {PROJECTS.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
