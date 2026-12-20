const $ = (s) => document.querySelector(s);
const escapeHTML = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const caseCard = (c) =>
  '<article class="case"><span class="category">' +
  c.category +
  "</span><h3>" +
  c.title +
  '</h3><div class="impact">' +
  c.impact +
  "</div><p>" +
  c.summary +
  '</p><span class="case-stack">' +
  c.stack +
  '</span><a class="link internal" href="#case-' +
  c.slug +
  '">Read case study</a></article>';
const projectCard = (p) =>
  '<article class="card"><span class="cover ' +
  p.visual +
  '"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><use href="#cover-' +
  p.visual +
  '"/></svg></span><div class="card-content"><span class="category">' +
  p.category +
  "</span><h3>" +
  p.title +
  "</h3><p>" +
  p.summary +
  '</p><div class="status">' +
  p.status +
  '</div><a class="link internal" href="#project-' +
  p.route +
  '">Explore project</a></div></article>';
const noteRow = (n) =>
  '<a class="note-row" href="#post-' +
  n.slug +
  '"><span class="category">' +
  n.tag +
  "</span><div><h3>" +
  n.title +
  "</h3><p>" +
  n.excerpt +
  '</p></div><span class="arrow" aria-hidden="true">→</span></a>';
$("#featured-cases").innerHTML = CASES.slice(0, 4).map(caseCard).join("");
$("#all-cases").innerHTML = CASES.map(caseCard).join("");
$("#home-projects").innerHTML = PROJECTS.map(projectCard).join("");
$("#all-projects").innerHTML = PROJECTS.map(projectCard).join("");
$("#home-notes").innerHTML = NOTES.slice(0, 3).map(noteRow).join("");
const tags = ["All", ...new Set(NOTES.map((n) => n.tag))];
function renderNotes(tag = "All") {
  $("#filters").innerHTML = tags
    .map(
      (t) =>
        '<button type="button" class="filter" aria-pressed="' +
        (t === tag) +
        '" data-filter="' +
        escapeHTML(t) +
        '">' +
        escapeHTML(t) +
        "</button>",
    )
    .join("");
  $("#all-notes").innerHTML = NOTES.filter(
    (n) => tag === "All" || n.tag === tag,
  )
    .map(noteRow)
    .join("");
}
$("#filters").addEventListener("click", (e) => {
  let b = e.target.closest("button[data-filter]");
  if (b) {
    let tag = b.dataset.filter;
    if (revealObserver)
      $("#all-notes")
        .querySelectorAll(".note-row")
        .forEach((el) => revealObserver.unobserve(el));
    renderNotes(tag);
    observeMotion($("#all-notes"));
    [...$("#filters").children].find((x) => x.dataset.filter === tag)?.focus();
  }
});
renderNotes();
const flow = (items) =>
  '<div class="flow" aria-label="High-level conceptual workflow">' +
  items
    .map(
      (s, i) =>
        (i ? '<b aria-hidden="true">→</b>' : "") + "<span>" + s + "</span>",
    )
    .join("") +
  "</div>";
function showDetail(item, kind) {
  let html = "",
    back = kind === "case" ? "work" : kind === "project" ? "projects" : "diary",
    label =
      kind === "case"
        ? "experience"
        : kind === "project"
          ? "projects"
          : "writing";
  html +=
    '<a class="back" href="#' +
    back +
    '">← Back to ' +
    label +
    '</a><p class="eyebrow">' +
    (item.category || item.tag) +
    '</p><h1 class="title">' +
    item.title +
    '</h1><p class="intro">' +
    (item.summary || item.excerpt) +
    "</p>";
  if (kind === "note") {
    html +=
      '<div class="meta"><strong>Technical note</strong></div><div><p>' +
      item.body.replace("<h2>", "</p><h2>") +
      "</div>";
  } else {
    html +=
      '<div class="meta"><span><strong>Stack:</strong> ' +
      item.stack +
      "</span><span><strong>" +
      (kind === "case" ? "Impact" : "Status") +
      ":</strong> " +
      (item.impact || item.status) +
      "</span></div><h2>" +
      (kind === "case" ? "Problem" : "Why I’m building it") +
      "</h2><p>" +
      item.problem +
      "</p><h2>Approach</h2><p>" +
      item.approach +
      "</p><h2>High-level workflow</h2>" +
      flow(item.flow);
    if (kind === "case") html += "<h2>Outcome</h2><p>" + item.result + "</p>";
    if (item.links)
      html +=
        '<div class="actions">' +
        item.links
          .map(
            (l) =>
              '<a class="button" href="' +
              l[1] +
              '" target="_blank" rel="noopener">' +
              l[0] +
              " ↗</a>",
          )
          .join("") +
        "</div>";
    if (item.route === "edgerag")
      html +=
        '<h2>Related writing</h2><div class="note-list">' +
        NOTES.filter((n) =>
          [
            "edge-rag",
            "grounded-abstention",
            "rate-limiting-ai-endpoints",
            "hand-built-versus-managed-ai-search",
          ].includes(n.slug),
        )
          .map(noteRow)
          .join("") +
        "</div>";
  }
  $("#detail").innerHTML = html;
}
function route() {
  let hash = location.hash.slice(1) || "home";
  if (hash === "main") {
    return;
  }
  let view = hash,
    section = hash,
    title = {
      home: "Engineering portfolio",
      work: "Experience",
      projects: "Projects",
      diary: "Writing",
      about: "About",
    }[hash];
  if (hash.startsWith("case-")) {
    const item = CASES.find((i) => i.slug === hash.slice(5));
    if (item) {
      showDetail(item, "case");
      view = "detail";
      section = "work";
      title = item.title;
    }
  }
  if (hash.startsWith("project-")) {
    const item = PROJECTS.find((i) => i.route === hash.slice(8));
    if (item) {
      showDetail(item, "project");
      view = "detail";
      section = "projects";
      title = item.title;
    }
  }
  if (hash.startsWith("post-")) {
    const item = NOTES.find((i) => i.slug === hash.slice(5));
    if (item) {
      showDetail(item, "note");
      view = "detail";
      section = "diary";
      title = item.title;
    }
  }
  const views = [...document.querySelectorAll("[data-view]")];
  if (!title || !views.some((v) => v.dataset.view === view)) {
    view = "home";
    section = "home";
    title = "Engineering portfolio";
  }
  views.forEach((v) => (v.hidden = v.dataset.view !== view));
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === section) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = title + " | Emmanuel Asante";
}
