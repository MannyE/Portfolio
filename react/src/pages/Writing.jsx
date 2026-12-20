import { NOTES } from "../data/notes.js";
import { PageHeader } from "../components/Layout.jsx";
import { NoteRow } from "../components/Cards.jsx";

const tags = ["All", ...new Set(NOTES.map((item) => item.tag))];

export default function Writing({ filter, onFilter }) {
  return (
    <div data-view="diary">
      <PageHeader
        eyebrow="Writing"
        title="Engineering notes."
        description="A place for technical ideas, lessons from projects, architecture trade-offs and things I’m learning."
      />
      <section className="wrap section" style={{ paddingTop: 26 }}>
        <div className="filters" id="filters" aria-label="Filter writing">
          {tags.map((tag) => (
            <button
              className="filter"
              type="button"
              key={tag}
              aria-pressed={tag === filter}
              data-filter={tag}
              onClick={() => onFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="note-list" id="all-notes">
          {NOTES.filter((item) => filter === "All" || item.tag === filter).map(
            (item) => (
              <NoteRow key={item.slug} item={item} />
            ),
          )}
        </div>
      </section>
    </div>
  );
}
