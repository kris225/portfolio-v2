# Krishna Gundimeda

[Interactive résumé](https://kris225.github.io/portfolio-v2/) · [Visual portfolio](https://kris225.github.io/portfolio-v2/portfolio.html)

The portfolio uses static HTML, CSS, and JavaScript. It needs Node.js 22 to assemble the published directory. There are no third-party build dependencies.

## Local preview

Run `node build.mjs`, then `python3 -m http.server 8000 --directory public`. Open http://localhost:8000/ and rebuild after editing.

- The CLI is the homepage. Edit the introduction in `site/index.html`, the commands and résumé entries in `site/resume/terminal.js`, and the name animation in `site/resume/art.js`. Try `/help`, `/search python`, or `/download`. Old `/resume/` links redirect to the homepage with the command preserved.
- The visual portfolio is available from `/contact` at `portfolio.html`. Both Resume buttons download the PDF directly.
- Replace the downloadable résumé in `static/resume.pdf`. The demo recordings and workshop slides are also in `static/`. The headshot is in `src/images/me.jpeg`.
- Keep site links relative for the GitHub Pages project path. Changes on `main` publish the contents of `public/` through GitHub Actions.

The original Gatsby version was based on [Brittany Chiang’s v4](https://brittanychiang.com/). Its source and Markdown files are retained for reference and are not used by the current site. [Inter](site/fonts/LICENSE.txt) and [JetBrains Mono](site/resume/fonts/LICENSE) are bundled under the SIL Open Font License.
