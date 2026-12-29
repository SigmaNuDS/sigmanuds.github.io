# Sigma Nu Delta Sigma at Carnegie Mellon

Public website: https://sigmanuds.github.io/

GitHub Pages publishes this repository's `main` branch from `/`. Merging the
website refresh publishes it at the existing address. All asset and page links
are relative, so no custom domain or hosting change is required.

## Editing

The site is static HTML, CSS and JavaScript. Node regenerates the thirteen
inner pages; `index.html` is authored directly. No frontend bundle is needed.

    node build-pages.mjs
    python -m http.server 8765

Edit placement data and categories in `careers.mjs`, page templates in
`build-pages.mjs`, and manual news in `news.mjs`. Use real organization logos;
sources are recorded in `images/companies/SOURCES.json`. Research holds and
unconfirmed placement entries are recorded in `Resources/chapter/CAREERS.md`.

See `AGENTS.md`, `DESIGN.md` and `REVIEW.md` for behavior, accessibility and
maintenance notes. Full original design archives and duplicate source photos
remain in https://github.com/sumtingbigwang/dssnweb rather than this release.
