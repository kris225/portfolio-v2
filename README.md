# Krishna Gundimeda

[Live portfolio](https://kris225.github.io/portfolio-v2/)

The portfolio uses static HTML, CSS, and JavaScript. It needs Node.js 22 to assemble the published directory. There are no third-party build dependencies.

## Local preview

Run `node build.mjs`, then `python3 -m http.server 8000 --directory public`. Open http://localhost:8000/ and rebuild after editing.

- Edit the page, styles and interactions in `site/`.
- Replace the downloadable résumé in `static/resume.pdf`. The demo recordings and workshop slides are also in `static/`. The headshot is in `src/images/me.jpeg`.
- Keep site links relative for the GitHub Pages project path. Changes on `main` publish the contents of `public/` through GitHub Actions.

The original Gatsby version was based on [Brittany Chiang’s v4](https://brittanychiang.com/). Its source and Markdown files are retained for reference and are not used by the current site. Inter is bundled under the [SIL Open Font License](site/fonts/LICENSE.txt).
