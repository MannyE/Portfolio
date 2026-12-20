import { Fragment } from "react";
import ghana from "../assets/ghana.svg";
import edgerag from "../assets/edgerag.svg";
import spill from "../assets/spill.svg";

const artwork = { ghana, edgerag, spill };

export function CaseCard({ item }) {
  return (
    <article className="case">
      <span className="category">{item.category}</span>
      <h3>{item.title}</h3>
      <div className="impact">{item.impact}</div>
      <p>{item.summary}</p>
      <span className="case-stack">{item.stack}</span>
      <a className="link internal" href={"#case-" + item.slug}>
        Read case study
      </a>
    </article>
  );
}

export function ProjectCard({ item }) {
  return (
    <article className="card">
      <span className={"cover " + item.visual}>
        <img src={artwork[item.visual]} alt="" aria-hidden="true" />
      </span>
      <div className="card-content">
        <span className="category">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="status">{item.status}</div>
        <a className="link internal" href={"#project-" + item.route}>
          Explore project
        </a>
      </div>
    </article>
  );
}

export function NoteRow({ item }) {
  return (
    <a className="note-row" href={"#post-" + item.slug}>
      <span className="category">{item.tag}</span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
      </div>
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}

export function CapabilityCard({ item }) {
  return (
    <div className="capability">
      <span className="cap-symbol" aria-hidden="true">
        {item.icon}
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <small>{item.stack}</small>
    </div>
  );
}

export function Flow({ items }) {
  return (
    <div className="flow" aria-label="High-level conceptual workflow">
      {items.map((text, i) => (
        <Fragment key={i}>
          {i > 0 && <b aria-hidden="true">→</b>}
          <span>{text}</span>
        </Fragment>
      ))}
    </div>
  );
}
