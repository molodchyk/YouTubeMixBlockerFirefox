// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { createBuildId } from "./release/build-id.mjs";
import { FIREFOX_ADDON_ID } from "../src/platform/firefox/managedSettings.js";
import { YOUTUBE_HOSTS, YOUTUBE_MATCHES } from "../src/shared/youtubeSites.js";

const scriptPath = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(scriptPath), "..");
const sourceDirectory = path.join(root, "src");
const packagePath = path.join(root, "package.json");
const header = "// SPDX-License-Identifier: GPL-3.0-only\n// Copyright (C) 2023-2026 Oleksandr Molodchyk";

function manifestFor(version) {
  return {
    manifest_version: 3,
    name: "__MSG_appName__",
    version,
    default_locale: "en",
    permissions: ["activeTab", "storage"],
    host_permissions: YOUTUBE_HOSTS,
    background: { scripts: ["background.js"] },
    action: { default_title: "__MSG_appName__", default_popup: "popup/popup.html" },
    options_ui: { page: "options/options.html", open_in_tab: true },
    content_scripts: [
      {
        matches: YOUTUBE_MATCHES,
        css: ["browsing-images.css"],
        js: ["browsing-images.js"],
        run_at: "document_start"
      },
      { matches: YOUTUBE_MATCHES, js: ["content.js"] }
    ],
    description: "__MSG_appDescription__",
    icons: { 16: "icon-16.png", 48: "icon-48.png", 128: "icon-128.png" },
    browser_specific_settings: {
      gecko: {
        id: FIREFOX_ADDON_ID,
        data_collection_permissions: { required: ["none"] },
        strict_min_version: "140.0"
      },
      gecko_android: { strict_min_version: "142.0" }
    }
  };
}

export async function buildFirefoxExtension(outputDirectory) {
  const { version } = JSON.parse(await readFile(packagePath, "utf8"));
  const buildId = createBuildId({
    buildScriptPath: scriptPath,
    root,
    sourceDirectory,
    additionalFiles: [packagePath, path.join(root, "package-lock.json")]
  });
  const label = version + "+" + buildId;
  const pages = ["popup", "options"];
  await Promise.all(pages.map(page => mkdir(path.join(outputDirectory, page), { recursive: true })));

  const bundle = (source, output, format) => build({
    entryPoints: [path.join(sourceDirectory, source)],
    outfile: path.join(outputDirectory, output),
    bundle: true,
    format,
    target: "firefox140",
    platform: "browser",
    legalComments: "none",
    minify: false,
    sourcemap: false,
    define: { "process.env.NODE_ENV": '"production"', __YMB_FIREFOX_BUILD__: JSON.stringify(label) },
    banner: { js: header }
  });
  const copy = (source, output) => cp(path.join(sourceDirectory, source), path.join(outputDirectory, output), { recursive: true });

  await Promise.all([
    bundle("features/browsing-images/content/index.js", "browsing-images.js", "iife"),
    bundle("app/content/index.js", "content.js", "iife"),
    bundle("app/background/index.js", "background.js", "iife"),
    ...pages.flatMap(page => [
      bundle("app/" + page + "/index.js", page + "/" + page + ".js", "esm"),
      build({
        entryPoints: [path.join(sourceDirectory, "app", page, page + ".css")],
        outfile: path.join(outputDirectory, page, page + ".css"),
        bundle: true,
        minify: false,
        legalComments: "none"
      }),
      copy("app/" + page + "/" + page + ".html", page + "/" + page + ".html")
    ]),
    copy("features/browsing-images/content/browsing-images.css", "browsing-images.css"),
    copy("_locales", "_locales"),
    ...[16, 48, 64, 128].map(size => copy("icons/icon-" + size + ".png", "icon-" + size + ".png")),
    writeFile(path.join(outputDirectory, "manifest.json"), JSON.stringify(manifestFor(version), null, 2) + "\n")
  ]);
  return label;
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  const outputDirectory = path.join(root, "dist");
  await rm(outputDirectory, { recursive: true, force: true });
  console.log("Built dist/ for Firefox (" + await buildFirefoxExtension(outputDirectory) + ").");
}
