# OpenSpec Docs — Agent Guide

Independently buildable Astro/Starlight site for OpenSpec documentation. English docs are imported at build time from a pinned upstream submodule; the locale homes and reviewed translations (nine non-English locales under `src/content/docs/<locale>/`) are site-owned. Read this before editing or building.

## Scope and ownership

- Package `@hagicode/openspec-docs` (private). Built with Astro + Starlight; shared shell from `@hagicode/hagilight` / `@hagicode/hagilight-starlight` pinned to an exact published version in `package.json` (the current compatibility boundary).

## Commands

```sh
git submodule update --init --recursive   # required before first build (upstream/openspec)
pnpm install
pnpm run dev                  # import:english + astro dev
pnpm run build                # import:english + astro build
pnpm run preview              # serve the production build
pnpm run check                # import:english + check:translation-baselines + astro check
pnpm run test:fast             # no-build first pass; delegates to pnpm run check
pnpm run check:translation-baselines     # audit reviewed translations
pnpm test                    # node --test test/*.test.mjs
pnpm run check:registry      # registry-neutrality guard (lockfile tarballs, mirror hosts in tracked files)
pnpm run test:registry       # node --test for the registry-neutrality guard
```

Before a pull request: `pnpm run check`, `pnpm run build`, `pnpm test`.

## Architecture

- `upstream/openspec/` — git submodule (Fission-AI/openspec) pinned to an exact source revision; builds never fetch the latest branch.
- `scripts/import-upstream-docs.mjs` → `upstream-docs.mjs` (import `docs/**/*.md`, map `docs/README.md` to English home, preserve tree, resolve links/assets, fail on missing/unsupported input), `english-fallbacks.mjs` (tracks generated fallbacks in `src/content/docs/.generated-english-fallbacks.json`), `check-translation-baselines.mjs`, `check-registry-neutrality.mjs` (see Package management).
- `translations/` — translation pipeline workspace maintained by the `doc-translation` runs; see `translations/README.md`. `profile.yaml` is the human-owned configuration (locales, sources, budgets, write scope). Run output under `translations/locales/<locale>/` is not published by itself; the site reads only `src/content/docs/`.
- `src/` — site-owned Starlight config (`content.config.ts`), `components/`, `content/` (generated `docs/en-US/` + `translation-baselines.json`), `i18n/`, `lib/`, `pages/`, `styles/`. Generated content under `src/content/docs/en-US/` is Git-ignored and replaced every run.
- `test/` — `built-pages.test.mjs`, `upstream-docs.test.mjs`, `hagilight-discovery.test.mjs` (robots, sitemap and RSS in `dist/`), `locale-navigation.test.mjs`, `theme-adoption.test.mjs` (`@hagicode/ui` theme adoption), `workflows.test.mjs`.

## Conventions

- Do **not** edit generated `src/content/docs/en-US/` pages; change upstream and review a new pinned revision. Generated pages are never used as a fallback when the submodule is unavailable.
- Reviewed translation topics use the same paths as their English sources; keep them under the site-owned locale path.
- `src/content/translation-baselines.json` records each reviewed translation: source path, SHA-256, and reviewed upstream revision. Compute the source hash with `sha256sum upstream/openspec/docs/<source-file>`. `pnpm run check:translation-baselines` reports changed/removed sources and authored translations without a baseline (generated fallbacks are excluded). Locale homes are shell content, not topic translations, and need no baseline.
- AI-disclosure frontmatter: omit `isAITranslation` to keep the notice enabled; set `isAITranslation: false` for human-authored pages. English pages are not labeled as translations.
- To convert a generated English fallback into an authored translation: remove its `isEnglishFallback` flag, edit, add a reviewed baseline, then re-run `pnpm run import:english`.
- Canonical URL `https://openspec.hagicode.com` (publishing the branch does not configure a host or DNS). Hagilight Starlight provides `/rss.xml` and per-language feeds at `/rss.<locale>.xml` using package defaults; there is no site-owned all-language feed.
- Hagilight owns header, locale chooser, footer, content-width control, site links, article-end promotion, analytics (Google Analytics `G-EN03FMT2Q4`, asserted in `test/built-pages.test.mjs`, and 51LA `L6b88a5yK4h2Xnci`, both behind a consent gate; these are Hagilight's default IDs), and the campaign banner. Review privacy/consent before publishing.
- `upstream/openspec/` is the pinned upstream submodule (see `.gitmodules`). Do not edit files there from this repository; changes to OpenSpec docs go to the upstream project, then arrive as a new pinned revision.
- Formatting and lint settings live in `vite.config.ts` (Vite+ `fmt`/`lint`): no semicolons, printWidth 200, and `upstream/`, `dist/`, `.astro/` and the generated `en-US` pages are ignored. No `package.json` script runs them.

## Testing

- `pnpm run test:fast` does not validate built pages or production output; run `pnpm test` after a build (`pnpm run build` first) since suites assert on built output.

## Deployment / Publishing

- CI (`.github/workflows/docs-ci.yml`) runs for PRs targeting `main`, pushes to `main`, and a weekly schedule, using `pnpm install` + check/build/test on Node.js 24 (the deploy workflow also uses 24).
- `docs-deploy-gh-pages.yml` runs on pushes to `main` (and manually for `main` only) and publishes the verified build: `esa.jsonc`, `wrangler.jsonc`, and `dist/` at the `gh-pages` branch root. The build job is read-only; only the publisher needs `contents: write`. Deploy configs live in `.github/gh-pages/`. Enable Actions `GITHUB_TOKEN` write in repo settings.
- Commit a new submodule pointer only after reviewing source changes and the generated site; publication remains gated on successful verification.
- `.gitea/workflows/sync-main.yml` runs on the NAS Gitea (not GitHub). It pushes the NAS `main` to GitHub `main` every 30 minutes and on push, fast-forward only: it never force-pushes or mirrors, so a diverged GitHub `main` fails the run. It needs the `GH_SYNC_TOKEN` secret and leaves GitHub-only branches and tags (such as `gh-pages`) alone.
- Git: workflow form `local-hub-source`. Commit on `main` and `git push origin main` to the NAS hub. Never push to the GitHub remote directly, and never force-push; the sync job above relays `main` to GitHub.

## Package management

- The repository uses pnpm, pinned in `package.json` `packageManager`. Run `corepack enable` once, then `pnpm install`. `pnpm-lock.yaml` is the only lockfile; do not commit `package-lock.json`.
- Settings live in `pnpm-workspace.yaml`. `allowBuilds` lists the dependencies whose install scripts may run (reviewed individually, `false` means reviewed and denied); review any new dependency that has an install script and add it there.
- A local registry mirror belongs in `~/.npmrc` only. Never commit a `registry=` line or a mirror URL; `pnpm run check:registry` fails on any non-`registry.npmjs.org` `tarball` in the lockfile and on mirror hosts in tracked files.
- Undeclared imports fail under pnpm's strict layout: declare the package instead of hoisting it.
