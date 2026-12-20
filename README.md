# Emmanuel Asante — Engineering portfolio

This package contains **two independent editions of the same approved portfolio**. Both preserve the cream/forest-green visual design, career metrics, skills, case studies, project pages, writing filters, hash links, theme preference, and reduced-motion-aware animations.

## Option A — React (recommended for continued development)

The React edition uses Vite, standard React components, and plain CSS. It includes editable source, a package lock, and a prebuilt `dist/` folder.

With Node.js 20+ installed, open Terminal:

```bash
cd react
npm ci
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

Deploy the contents of `react/dist/` to a static web host (GitHub Pages, Cloudflare Pages, Netlify, etc.). The relative Vite base and hash routing support hosting beneath a subdirectory without server rewrite rules.

### React source structure

```
react/
├── index.html                     # HTML application shell
├── package.json                   # Dependencies and commands
├── package-lock.json              # Reproducible dependency resolution
├── vite.config.js                 # Build configuration
├── public/                        # Public font license notice
├── src/
│   ├── main.jsx                   # React entry point
│   ├── App.jsx                    # Application composition
│   ├── components/
│   │   ├── Layout.jsx             # Header, footer and section headings
│   │   ├── Cards.jsx              # Reusable case, project, writing and skill cards
│   │   └── ImpactPanel.jsx        # Animated career statistics
│   ├── pages/                     # Home, experience, projects, writing, about, details
│   ├── data/
│   │   ├── profile.js             # Hero description, metrics, capabilities, jobs
│   │   ├── cases.js               # Professional engineering case studies
│   │   ├── projects.js            # Personal projects
│   │   └── notes.js               # Technical articles
│   ├── hooks/                     # Routing, theme, motion, preference handling
│   ├── styles/
│   │   ├── fonts.css              # Local font declarations
│   │   ├── styles.css             # Layout, colors and responsive design
│   │   ├── motion.css             # Animations and motion accessibility
│   │   └── hero.css               # Hero metrics layout and typography
│   └── assets/                    # Local project illustrations and fonts
└── dist/                          # Production output (generated)
```

## Option B — Static HTML, CSS and JavaScript

If you want a minimal website that doesn't require React or npm, open
`static/index.html` in your browser. Keep its folders together:

```
static/
├── index.html
├── styles/
│   ├── fonts.css
│   ├── styles.css
│   ├── motion.css
│   └── hero.css
├── js/
│   ├── data.js                    # Editable project, case and note collections
│   ├── app.js                     # Rendering, filters and routes
│   ├── motion.js                  # Scroll reveal and metric animation
│   └── main.js                    # Startup, navigation and theme events
└── assets/fonts/                 # Offline font files and license notices
```

For deployment, upload the entire `static/` folder to your web host. The
classic deferred JavaScript files also support opening the HTML directly
from your computer. No external fonts, libraries, or CDN are required.

## Editing your portfolio

Use **one edition as your source of truth**. Changes in one edition do not automatically synchronize to the other.

To change the homepage description, stats, capabilities or experience in
React, edit `src/data/profile.js`. To change projects, case studies or
notes, edit the corresponding files in `src/data/`. To change the
layout, edit the relevant components/pages; to change the visual design,
edit the CSS files.

For the static edition, the hero and résumé sections are in
`index.html`, while writing, projects and case studies are in
`js/data.js`.

Before publishing, review the draft technical articles, public-facing
career statistics, and project links. Do not commit confidential customer
information. Font licenses are included alongside the assets.
