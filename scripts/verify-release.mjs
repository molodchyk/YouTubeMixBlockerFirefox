// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSZip from "jszip";
import { getSourceFiles } from "./release/source-files.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(path.join(root, file));
const { name, version, license } = JSON.parse(read("package.json"));
const stem = `youtube-mix-blocker-firefox-${version}`;

for (const script of ["verify-locales", "verify-manifest", "verify-amo-listing", "verify-amo-screenshot-captions"]) {
  execFileSync(process.execPath, [path.join(root, "scripts", script + ".mjs")], {
    cwd: root, stdio: "inherit"
  });
}

assert.equal(name, "youtube-mix-blocker-firefox");
assert.equal(license, "GPL-3.0-only");
assert.match(version, /^\d+\.\d+\.\d+(?:\.\d+)?$/);
assert.equal(JSON.parse(read("dist/manifest.json")).version, version);

function assertIncludes(file, ...expected) {
  const content = read(file).toString("utf8");
  for (const value of expected) assert.ok(content.includes(value), `${file} must include ${value}`);
}

assertIncludes("README.md", "Firefox", "src/_locales", "GPL-3.0-only");
assertIncludes("PRIVACY.md", "activeTab", "storage", "https://www.youtube.com/*", "https://m.youtube.com/*", "During normal use", "source (`firefox`)");
assertIncludes("src/features/uninstall-feedback/background/runtime.js", "browser.runtime.setUninstallURL", 'url.searchParams.set("source", "firefox")');
assertIncludes("AMO_SOURCE_README.md", "dist/", `artifacts/${stem}.zip`);
assertIncludes("docs/amo-submission.md", `artifacts/${stem}.zip`, `artifacts/source/${stem}-source.zip`);

async function verifyZip(file, base, expected) {
  const zip = await JSZip.loadAsync(read(file), { checkCRC32: true });
  const entries = Object.values(zip.files).filter(entry => !entry.dir);
  assert.deepEqual(entries.map(entry => entry.name).sort(), expected, `${file} contains unexpected or missing files`);
  for (const entry of entries) {
    assert.equal(entry.unsafeOriginalName.replaceAll("\\", "/"), entry.name, `${file} contains an unsafe path`);
    const data = await entry.async("nodebuffer");
    assert.ok(data.equals(read(path.join(base, entry.name))), `${file} is stale at ${entry.name}`);
  }
}

const runtimeZip = `artifacts/${stem}.zip`;
const sourceZip = `artifacts/source/${stem}-source.zip`;
if (existsSync(path.join(root, runtimeZip)) || existsSync(path.join(root, sourceZip))) {
  const builtFiles = readdirSync(path.join(root, "dist"), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => path.relative(path.join(root, "dist"), path.join(entry.parentPath, entry.name)).replaceAll("\\", "/"))
    .sort();
  await verifyZip(runtimeZip, "dist", builtFiles);
  const sourceFiles = getSourceFiles(root);
  for (const required of ["package-lock.json", "scripts/build-content.mjs", "scripts/release/build-id.mjs", "src/platform/firefox/managedSettings.js", "src/shared/youtubeSites.js"]) {
    assert.ok(sourceFiles.includes(required), `Reviewer source must include ${required}`);
  }
  await verifyZip(sourceZip, ".", sourceFiles);
  console.log("The current AMO upload and reviewer source ZIPs match the project files.");
}

console.log("Release verification passed.");
