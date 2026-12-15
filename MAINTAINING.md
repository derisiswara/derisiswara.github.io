# Maintaining `derisiswara.github.io` (`deri.econ`)

Everything on your website is intentionally built so you **never have to touch complex build tools or HTML layouts** for routine updates.

## 1. Where to Edit Content
Open **one file**: `docs/js/data.js`
- **`profile`** — Name, role, current affiliations, bio, toolkit pills, stats, email, WhatsApp, CV PDF link, social links
- **`projects`** — Featured cards under *Selected Research & Work* (supports LaTeX equations via KaTeX — use `\\` for backslashes inside JS strings)
- **`morePublications`** — Archive list of additional journal articles, conference proceedings & policy reports
- **`methods`** — Tabs in the interactive *Econometric Playbook* card (assumptions, estimators, LaTeX formula, checklist)
- **`experience`** — Work & education timeline
- **`teachingResources`** — Course, workshop, textbook & tutorial cards
- **`services`** — 3 collaboration cards

## 2. How to Preview Locally
```powershell
.\preview.cmd
```
Opens `http://127.0.0.1:8123` immediately in your browser (or double-click `preview.cmd` in File Explorer).

## 3. How to Publish Live (1 Command)
```powershell
.\publish.cmd "Add new paper or project"
```
This script automatically:
1. Validates JS syntax (`node --check`) so you never push a broken script
2. Increments the `?v=N` cache-buster in `docs/index.html` so visitors immediately see your update
3. Commits and pushes to `main` (live on `https://derisiswara.github.io/` in ~60 seconds)

## 4. Safety Rules
- Never delete `/docs/static/`, `/docs/projects/`, `/docs/tulisan/`, `/docs/tutorial/`, or `/docs/blog/` — those preserve your legacy URLs.
- Keep `CNAME` untracked unless you actively point a custom domain to GitHub Pages.
- The previous Quarto site is safely archived on the `backup-quarto-old` branch.
