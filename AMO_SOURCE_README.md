# AMO Source Code Build Instructions

These instructions are for Mozilla Add-ons reviewers.

## Add-on Package

Add-on package for review

```text
artifacts/youtube-mix-blocker-firefox-1.8.1.zip
```

Generated output directory

```text
dist/
```

## Build Environment

The Firefox package was built on Windows with the following versions.

```text
Node.js v26.15.0
npm 12.2.3
```

The project installs pinned dependencies from `package-lock.json`. [Node.js downloads](https://nodejs.org/)

## Build Steps

From the extracted source directory, run the following commands.

```powershell
npm ci
npm run build
```

The files in `dist/` are the contents of the add-on ZIP. Validate them with Mozilla's linter.

```powershell
npm run lint
```

## Build Script

The entry point is `scripts/build-content.mjs`.

`src/shared/youtubeSites.js` lists the desktop and mobile YouTube origins. Both content scripts run on these sites. The mobile renderer selectors are in `src/features/mix-blocking/content/renderers.js`. Run `npm test` to check song and Mix handling, permission recovery, URL cleanup and other regressions without a browser.

It bundles the Firefox entry points under `src/app/` and the document-start image script with esbuild. It generates `dist/manifest.json` and copies the HTML, CSS, icons, and message catalogs into `dist/`. The generated JavaScript is readable and unminified.

## Source Package Contents

The source package intentionally includes the files needed to rebuild the Firefox add-on:

- `src/`
- `scripts/`
- `package.json`
- `package-lock.json`
- project documentation and license files
- reviewer instructions in `docs/amo-submission.md`

Store artwork and listing drafts do not affect the extension build. The source archive excludes them along with generated files and installed dependencies.

- `node_modules/`
- `dist/`
- `release/`
- `artifacts/`
- `secret/`
- `store-listing/`
