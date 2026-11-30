# Maintenance and deployment

The site is deployed to https://zhijianluan-77.github.io/ using GitHub Actions.

Edit Chinese content in `content/` and English content in `content_en/`. Publications are shared through `content/publications.bib`; leave it empty until real publications are available. Publications appear in one list; `ABS4` or `ABS3` in a paper's `keywords` field only supplies the rating shown in its citation. Keep empty project lists as `items = []`.

Use Node.js 22 or later. Run `npm ci` to install locked dependencies, `npm run dev` for development, and `npm run build` for a static export to `out/`.

GitHub Pages must use **GitHub Actions** as its source. The **Deploy personal homepage** workflow builds and deploys every update to `main`; it can also be started manually from the Actions tab.

Commit source files and the lockfile. Do not commit `node_modules/`, `.next/`, `out/`, environment files, or credentials. No backend or third-party account is required.

The CV page at `/cv/` provides browser printing and PDF saving. Likes and appearance/language preferences are local to the visitor's browser. The MIT license is retained in `LICENSE`.
