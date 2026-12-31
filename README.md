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
| `docs/` | The pages, one Markdown file each |
| `docs/assets/` | Logo and images |
| `docs/stylesheets/goals.css` | Goals colors and small theme adjustments |
| `requirements.txt` | Pinned MkDocs and plugin versions, used locally and in CI |
| `.github/workflows/gh-pages.yml` | Builds and publishes the site on every push to `main` |

### Colors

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
