# Jacky Tam — Personal Portfolio

A tactile, light-blue and white LEGO Studio-inspired portfolio for **Jacky Tam** (HKBU Business Computing & Data Analytics student, AI & UX builder, LEGO lover, and gamer).

Built with semantic HTML5, modular CSS, and vanilla classic JavaScript (no build step required — works over HTTP or directly via `file://`).

## Folder Structure

```text
jacky-portfolio/
├── index.html
├── README.md
├── assets/
│   ├── favicon.svg
│   └── images/
│       ├── jacky-portrait.png
│       ├── jackyt-youtube.png
│       ├── moodi-app.png
│       ├── wisespend-game.png
│       └── wisespend-home.png
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── lego-components.css
│   └── sections.css
├── data/
│   └── portfolio.js
└── js/
    ├── render.js
    ├── sidebar.js
    └── interactions.js
```

## Local Preview

Because the site uses plain HTML, CSS, and classic `<script defer>` tags, you can preview it in two ways:

1. **Direct open:** Double-click `index.html` to open it in your browser.
2. **Local static server (recommended):** Run any static server from inside `jacky-portfolio/`:

   ```bash
   # Using Python
   python -m http.server 4173

   # Or using Node
   npx serve . -l 4173
   ```

   Then visit `http://127.0.0.1:4173`.

## Updating Portfolio Content

All personal info, projects, skill trays, journey milestones, certifications, and social links live in [`data/portfolio.js`](data/portfolio.js) under `window.PORTFOLIO_DATA`:

- **Add a project:** Append a new object to `window.PORTFOLIO_DATA.projects` and place any screenshots inside `assets/images/`. Set `featured: true` for a full-width spotlight card or `false` for the secondary grid.
- **Edit skills or journey:** Update `skillGroups`, `journey`, or `certifications` in `data/portfolio.js`.
- **Update meta tags:** If you change `meta.title`, `meta.description`, or `meta.ogImage` in `data/portfolio.js`, also update the matching `<meta>` tags in `index.html` so Discord and LinkedIn link previews stay in sync.

## Deploying

### Vercel

1. Push the `jacky-portfolio/` directory (or repository) to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Set the **Root Directory** to `jacky-portfolio` (if nested in a parent repo), leave **Build Command** empty, and set **Output Directory** to `.` (or leave default for static files).
4. Click **Deploy**.

### GitHub Pages

1. Push the contents of `jacky-portfolio/` to your GitHub repository (for a user site, `<username>.github.io`).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)` (or `/docs` if placed there).
4. Save and wait a minute for GitHub Pages to publish your URL.
