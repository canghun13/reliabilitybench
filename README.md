# ReliabilityBench

Static site for https://reliabilitybench.com — reliability, maintenance, downtime-economics and MRO calculators, workflow tools, guides, and formula references. Hosted on GitHub Pages from the repository root.

## Layout

- `tools/`, `guides/`, `reference/` — public pages (plain HTML)
- `partials/header.html`, `partials/footer.html` — source of the shared header and footer
- `assets/` — CSS, JavaScript (calculator engine and workflow tools), icons
- `handover.md` — operating notes and change log (start with section 0)
- `research/` — past growth reviews

`_config.yml` keeps `handover.md`, `README.md`, `research/`, and the `tools/*.mjs` scripts off the published site.

## After editing pages

```sh
node tools/build-shell.mjs        # copy header/footer partials into every page
node tools/build-tool-index.mjs   # rebuild the /tools/ index and homepage counts
node tools/build-seo.mjs          # social tags, sitemap.xml with lastmod, llms.txt
```

## Checks before pushing

```sh
node tools/calculator-qa.mjs
node tools/final-site-qa.mjs
node tools/qa-check.mjs
node tools/intermittent-demand-qa.mjs
node tools/j1939-qa.mjs
node tools/operating-profile-qa.mjs
node tools/reliability-data-qa.mjs
```

All must pass. Do not change the directory-badge block below the homepage footer; it is managed by the site owner.
