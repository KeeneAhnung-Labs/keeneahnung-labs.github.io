# KeeneAhnung Labs website

Static organization site for GitHub Pages. The Pages repository must be named `keeneahnung-labs.github.io` (lowercase), owned by `KeeneAhnung-Labs`.

## Local preview

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish

Create the public `keeneahnung-labs.github.io` repository under the `KeeneAhnung-Labs` organization. Push this directory to its `main` branch, then select **Settings → Pages → Deploy from a branch → main → /(root)**. The site is plain HTML and CSS; `.nojekyll` disables Jekyll processing.

GitHub Pages serves the organization site at <https://keeneahnung-labs.github.io> after the repository and Pages source are configured.

## Content notes

- `index.html` is the page entry point; no build step. Motion loads GSAP from jsdelivr and Lenis from unpkg; `assets/motion.js` holds the animation choreography.
- `DESIGN.md` records the visual direction and content guardrails.
- OpenSchild is included from the local project README. Its public GitHub URL was unavailable during drafting, so no broken source link is published.

## License

EUPL-1.2 (European Union Public Licence v. 1.2), the house licence for all KeeneAhnung-Labs repos. See [LICENSE](LICENSE). The licence gives no right to the KeeneAhnung Labs name or logo (`assets/keeneahnung-labs.png`). GSAP and Lenis are loaded from CDNs under their own licences and are not covered by this one.
