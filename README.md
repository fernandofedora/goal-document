# goal-document

User guide for **Goals**, the personal finance app. Built with [MkDocs](https://www.mkdocs.org/) and [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), published to GitHub Pages:

https://fernandofedora.github.io/goal-document/

Technical documentation for developers lives in the app repositories:
[goals-client](https://github.com/fernandofedora/goals-client) (web app) and
[goals-server](https://github.com/fernandofedora/goals-server) (API).

## Preview locally

Requires Python 3.9 or later.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

Open http://127.0.0.1:8000/goal-document/. The page reloads when you save a file.

Before opening a pull request, run the same check as CI:

```bash
mkdocs build --strict
```

`--strict` fails on broken links and missing pages.

## Where things are

| Path | What it holds |
|---|---|
| `mkdocs.yml` | Site settings, theme and navigation menu |
| `docs/` | The pages: each one is a pair, `name.en.md` + `name.es.md` |
| `docs/assets/` | Logo and images (screenshots go in `assets/screenshots/<en\|es>/`) |
| `templates/` | The page template, in both languages (not published) |
| `scripts/demo-data.mjs` | Creates the demo users for the screenshots, on a local server only |
| `docs/stylesheets/goals.css` | Goals colors and small theme adjustments |
| `requirements.txt` | Pinned MkDocs and plugin versions, used locally and in CI |
| `.github/workflows/gh-pages.yml` | Builds and publishes the site on every push to `main` |

## Languages

The site is in **English** (at the root, `/`) and **Spanish** (under `/es/`), built with
[mkdocs-static-i18n](https://ultrabug.github.io/mkdocs-static-i18n/). English is the main
language: write a page in English first, then its Spanish pair.

- Every page is two files in the same folder: `budgets.en.md` and `budgets.es.md`.
  The file names are English, so the URLs match: `/plans/budgets/` and `/es/plans/budgets/`.
- In `mkdocs.yml`, the nav lists the page without its suffix (`plans/budgets.md`), with an
  English title. Add the Spanish title to `nav_translations`.
- Don't publish a page until both files exist. If the Spanish file is missing, the
  Spanish site shows the English page.
- Name buttons and menus exactly as the app does, from `goals-client/src/locales/en.json`
  and `es.json`.

## Writing a page

Copy `templates/guide.en.md` and `templates/guide.es.md`, fill them in, and delete the
comments and any section you don't need. Each guide follows the same shape: what it is
for, where to find it in the app, numbered steps, a screenshot, tips, and related pages.

## Screenshots

Screenshots live in `docs/assets/screenshots/<en|es>/<section>/<name>.png`, one copy per
language. They show only made-up data from two demo users, never a real account.

To take them again:

1. Start the local `goals-server` against your **local** database. Point its mail at an
   address that doesn't exist, so nothing can be sent:
   `EMAIL_HOST=127.0.0.1 EMAIL_PORT=9 npm run dev`
2. Start `goals-client` with `npm run dev`.
3. Create the demo users: `node scripts/demo-data.mjs ../goals-server`.
   It refuses to run if the database or the API is not local. Each run deletes and recreates
   `demo-en@example.com` (Alex Demo) and `demo-es@example.com` (Ana Demo), with three months
   of transactions that end today, budgets, debts, savings plans, scheduled payments (all
   starting next month), category rules, a split purchase and three expenses without a
   category. Their password is `DemoGoals2026!`, or the value of `DEMO_PASSWORD`.
   The import screenshots use a small made-up CSV uploaded by hand; undo the import afterwards.
4. Sign in as each user at `http://localhost:5173`, in the light theme, and capture the page
   at 1280 × 800 (390 × 844 for phone shots). Before signing in as the Spanish user, set the
   sign-in page to Spanish.
5. Keep each image under 200 KB, and check that no real name, email or amount shows up.

## Colors

The palette in `docs/stylesheets/goals.css` is copied from the app's theme in
`goals-client/src/index.css`: neutral surfaces, brand green `#047857` (light) and
`#10b981` (dark) for links and the current page. If the app's palette changes,
update this file to match. Keep text pairs at WCAG AA contrast (4.5:1 or more).

## Workflow

1. Pick a card on the [goal-document Trello board](https://trello.com/b/17Y703Fd/goal-document) and move it to **in-progress**.
2. Create a branch from `dev` for that card, named after it: `d0-arreglos-rapidos`, `d2-core-guides`…
3. Commit, push and open a pull request into `dev`.
4. Once merged, open a pull request from `dev` into `main`. Merging into `main` publishes the site.

One branch per card. Never commit straight to `dev` or `main`.

## License

[MIT](LICENSE)
