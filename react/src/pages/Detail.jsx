import { NOTES } from "../data/notes.js";
import { Flow, NoteRow } from "../components/Cards.jsx";

// Article strings are authored locally. Render headings and paragraphs as React
// nodes rather than injecting HTML into the document.
function NoteBody({ body }) {
  const doc = new DOMParser().parseFromString(
    "<p>" + body.replace("<h2>", "</p><h2>"),
    "text/html",
  );
  return (
    <div>
      {[...doc.body.children].map((node, index) =>
        node.tagName === "H2" ? (
          <h2 key={index}>{node.textContent}</h2>
        ) : (
          <p key={index}>{node.textContent}</p>
        ),
      )}
    </div>
  );
}

export default function Detail({ item, kind }) {
  const back =
    kind === "case" ? "work" : kind === "project" ? "projects" : "diary";
  const label =
    kind === "case"
      ? "experience"
      : kind === "project"
        ? "projects"
        : "writing";
  return (
    <div data-view="detail">
      <article className="wrap detail" id="detail">
        <a className="back" href={"#" + back}>
          ← Back to {label}
        </a>
        <p className="eyebrow">{item.category || item.tag}</p>
        <h1 className="title">{item.title}</h1>
        <p className="intro">{item.summary || item.excerpt}</p>
        {kind === "note" ? (
          <>
            <div className="meta">
              <strong>Technical note</strong>
            </div>
            <NoteBody body={item.body} />
          </>
        ) : (
          <>
            <div className="meta">
              <span>
                <strong>Stack:</strong> {item.stack}
              </span>
              <span>
                <strong>{kind === "case" ? "Impact:" : "Status:"}</strong>{" "}
                {item.impact || item.status}
              </span>
            </div>
            <h2>{kind === "case" ? "Problem" : "Why I’m building it"}</h2>
            <p>{item.problem}</p>
            <h2>Approach</h2>
            <p>{item.approach}</p>
            <h2>High-level workflow</h2>
            <Flow items={item.flow} />
            {kind === "case" && (
              <>
                <h2>Outcome</h2>
                <p>{item.result}</p>
              </>
            )}
            {item.links && (
              <div className="actions">
                {item.links.map(([label, href]) => (
                  <a
                    key={href}
                    className="button"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            )}
            {item.route === "edgerag" && (
              <>
                <h2>Related writing</h2>
                <div className="note-list">
                  {NOTES.filter((note) =>
                    [
                      "edge-rag",
                      "grounded-abstention",
                      "rate-limiting-ai-endpoints",
                      "hand-built-versus-managed-ai-search",
                    ].includes(note.slug),
                  ).map((note) => (
                    <NoteRow key={note.slug} item={note} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </article>
    </div>
  );
}
