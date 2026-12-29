# Portfolio site: Christian Perez

Source for [perezfamily.dev](https://perezfamily.dev), hosted on GitHub Pages.

## Updating the site

1. Edit `portfolio-christian.json`.
2. Run `uv run generate_portfolio.py`.
3. Commit the changes, including the generated `index.html` and `resume.html`.

Don't edit `index.html` or `resume.html` by hand, because the generator overwrites them.
Page structure lives in `index_template.html`, `resume_template.html` and `_head.html`; styles live in `css/`.
`portfolio.json` is a blank sample of the data format.
