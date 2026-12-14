# OpenSpec Docs

[![last commit](https://img.shields.io/github/last-commit/HagiCode-org/openspec-docs)](https://github.com/HagiCode-org/openspec-docs/commits/main)
[![website](https://img.shields.io/website?url=https%3A%2F%2Fopenspec.hagicode.com&label=website)](https://openspec.hagicode.com)

OpenSpec Docs is the documentation site for OpenSpec, the spec-driven workflow. Read it at **[openspec.hagicode.com](https://openspec.hagicode.com)**.

## What you can read

- Getting started and installation
- Concepts, workflows and writing specs
- Commands and the CLI
- Customization, supported tools and team workflow
- FAQ, troubleshooting and migration guide

The English documentation tracks a pinned revision of the upstream [`Fission-AI/openspec`](https://github.com/Fission-AI/openspec) repository, so what you read matches a reviewed upstream state. Simplified Chinese topics are reviewed against their English sources.

## Languages

The site is available in ten languages: Simplified Chinese, English, Traditional Chinese, Japanese, Korean, German, French, Spanish, Brazilian Portuguese and Russian. Use the language selector to switch. Where a topic has no translation yet, the site shows the English page with a clearly marked English fallback notice. Translated pages that were produced with AI assistance carry a visible AI-translation notice, so check important details against the English source.

## RSS feeds

Subscribe to be notified of new documentation:

- English: `https://openspec.hagicode.com/rss.xml`
- Other languages: `https://openspec.hagicode.com/rss.<locale>.xml` (for example, `https://openspec.hagicode.com/rss.zh-CN.xml`)

Localized feeds do not include English fallback pages.

## Development

The English docs are imported from the `upstream/openspec` git submodule, so run `git submodule update --init --recursive` before the first build. pnpm is pinned in `package.json`; run `corepack enable` once. CI uses Node.js 24.

```bash
pnpm install
pnpm run dev        # import the English docs, then start the Astro dev server
pnpm run build      # import the English docs, then build the site
pnpm run preview    # serve the production build
pnpm run check      # translation baselines and astro check
pnpm test           # run after a build: the suites assert on the built output
```

See `AGENTS.md` for the translation workflow and the deployment notes.

## Repository layout

- `upstream/openspec/`: git submodule with the pinned English OpenSpec docs, the only source of English topics
- `scripts/`: the import step and the translation-baseline checks
- `src/`: site-owned Starlight config, components, locale homes and reviewed translations
- `translations/`: translation pipeline workspace (`profile.yaml` is the human-owned configuration)
- `test/`: `node --test` suites, which assert on the built output
- `.github/`: docs CI and the GitHub Pages publish workflow

## License

This repository does not declare a license for the site code: the package is private and has no `LICENSE` file. The OpenSpec documentation it imports from the `upstream/openspec` submodule is MIT licensed by the OpenSpec Contributors; see that submodule's `LICENSE` file.
