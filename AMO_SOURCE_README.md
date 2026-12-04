# AMO Source Code Build Instructions

These instructions are for Mozilla Add-ons reviewers.

## Add-on Package

Add-on package for review

```text
artifacts/youtube-mix-blocker-firefox-1.6.1.zip
```

Generated output directory

```text
dist/
```

## Build Environment

The Firefox package was built on Windows with the following versions.

```text
Node.js v26.14.0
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

It bundles the Firefox entry points under `src/app/` and the document-start image script with esbuild. It generates `dist/manifest.json` and copies the HTML, CSS, icons, and message catalogs into `dist/`. The generated JavaScript is readable and unminified.

## Source Package Contents

The source package intentionally includes the files needed to rebuild the Firefox add-on:

- `src/`
- `scripts/`
- `package.json`
- `package-lock.json`
- project documentation and license files
- Firefox listing/reviewer notes under `store-listing/firefox-add-ons/`

It intentionally excludes generated build output and installed dependencies:

- `node_modules/`
- `dist/`
- `release/`
- `artifacts/`
- `secret/`
