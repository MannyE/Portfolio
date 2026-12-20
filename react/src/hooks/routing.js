import { CASES } from "../data/cases.js";
import { PROJECTS } from "../data/projects.js";
import { NOTES } from "../data/notes.js";

const pageTitles = {
  home: "Engineering portfolio",
  work: "Experience",
  projects: "Projects",
  diary: "Writing",
  about: "About",
};

/** Hash routing keeps all legacy links working on static hosting. */
export function resolveRoute(hash = "") {
  const key = hash.replace(/^#/, "") || "home";
  if (Object.hasOwn(pageTitles, key))
    return { key, view: key, section: key, title: pageTitles[key] };

  const collections = [
    {
      prefix: "case-",
      items: CASES,
      keyField: "slug",
      kind: "case",
      section: "work",
    },
    {
      prefix: "project-",
      items: PROJECTS,
      keyField: "route",
      kind: "project",
      section: "projects",
    },
    {
      prefix: "post-",
      items: NOTES,
      keyField: "slug",
      kind: "note",
      section: "diary",
    },
  ];
  for (const group of collections) {
    if (!key.startsWith(group.prefix)) continue;
    const item = group.items.find(
      (entry) => entry[group.keyField] === key.slice(group.prefix.length),
    );
    if (item)
      return {
        key,
        view: "detail",
        section: group.section,
        title: item.title,
        item,
        kind: group.kind,
      };
  }
  return { key: "home", view: "home", section: "home", title: pageTitles.home };
}
