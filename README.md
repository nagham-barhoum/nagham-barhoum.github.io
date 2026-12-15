# Nagham Barhoum — Portfolio

A responsive, bilingual portfolio built with plain HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the project folder with VS Code Live Server.

## Deploy with GitLab Pages

The `.gitlab-ci.yml` pipeline publishes `index.html`, `style.css`, `script.js`, and `assets/` from the default branch. After the first successful pipeline, find the public site URL under **Deploy → Pages** in the GitLab project.

CV PDFs in `assets/pdfs/` are included in the site output and download directly from their buttons.

## Project structure

- `index.html` — bilingual page content and sections
- `style.css` — responsive visual design
- `script.js` — mobile navigation and EN/AR language switch
- `assets/images/` — portrait and project visuals
- `assets/pdfs/` — downloadable CV versions
