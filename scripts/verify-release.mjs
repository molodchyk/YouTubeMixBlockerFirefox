// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const failures = [];
const latestFirefoxZip = "youtube-mix-blocker-firefox-1.5.2.1.zip";
const latestFirefoxSourceZip = "youtube-mix-blocker-firefox-1.5.2.1-source.zip";
const artifactsDirectory = path.join(root, "artifacts");
const sourceArtifactsDirectory = path.join(artifactsDirectory, "source");

function fail(message) {
  failures.push(message);
}

function runNodeScript(scriptName) {
  execFileSync(process.execPath, [path.join(root, "scripts", scriptName)], {
    cwd: root,
    stdio: "inherit"
  });
}

function readText(relativePath) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function assertIncludes(relativePath, expected) {
  const content = readText(relativePath);

  if (!content.includes(expected)) {
    fail(`${relativePath} must include: ${expected}`);
  }
}

function assertExists(relativePath) {
  if (!existsSync(path.join(root, relativePath))) {
    fail(`${relativePath} is required`);
  }
}

function listFiles(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory)
    .filter(name => statSync(path.join(directory, name)).isFile())
    .sort();
}

function walkFiles(directory) {
  if (!existsSync(directory)) return [];

  const results = [];

  for (const name of readdirSync(directory)) {
    const filePath = path.join(directory, name);
    const stats = statSync(filePath);

    if (stats.isDirectory()) {
      results.push(...walkFiles(filePath));
    } else if (stats.isFile()) {
      results.push(filePath);
    }
  }

  return results.sort();
}

function listZipEntryNames(zipPath) {
  const buffer = readFileSync(zipPath);
  const entries = [];

  for (let offset = 0; offset <= buffer.length - 46; offset += 1) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) continue;

    const fileNameLength = buffer.readUInt16LE(offset + 28);
    const extraFieldLength = buffer.readUInt16LE(offset + 30);
    const fileCommentLength = buffer.readUInt16LE(offset + 32);
    const fileNameStart = offset + 46;
    const fileNameEnd = fileNameStart + fileNameLength;

    if (fileNameEnd > buffer.length) break;

    entries.push(buffer.toString("utf8", fileNameStart, fileNameEnd));
    offset = fileNameEnd + extraFieldLength + fileCommentLength - 1;
  }

  return entries;
}

function isSecretPath(relativePath) {
  const normalizedPath = relativePath.replace(/\\/g, "/");

  return normalizedPath === "secret" ||
    normalizedPath.startsWith("secret/") ||
    normalizedPath.endsWith("/secret") ||
    normalizedPath.includes("/secret/") ||
    normalizedPath.endsWith("/amo-env.ps1") ||
    normalizedPath === "amo-env.ps1";
}

function verifyReleaseZips() {
  if (!existsSync(artifactsDirectory)) return;

  for (const fileName of listFiles(artifactsDirectory)) {
    if (/^youtube-mix-blocker-firefox-[0-9]+(\.[0-9]+)*\.zip$/.test(fileName) && fileName !== latestFirefoxZip) {
      fail(`artifacts/${fileName} is stale; latest AMO package is ${latestFirefoxZip}`);
    }
  }

  for (const fileName of listFiles(sourceArtifactsDirectory)) {
    if (/^youtube-mix-blocker-firefox-[0-9]+(\.[0-9]+)*-source\.zip$/.test(fileName) && fileName !== latestFirefoxSourceZip) {
      fail(`artifacts/source/${fileName} is stale; latest AMO source package is ${latestFirefoxSourceZip}`);
    }
  }
}

function verifyNoSecretArtifacts() {
  for (const filePath of walkFiles(path.join(root, "dist"))) {
    const relativePath = path.relative(path.join(root, "dist"), filePath);

    if (isSecretPath(relativePath)) {
      fail(`dist/${relativePath} must not be included in build output`);
    }
  }

  for (const filePath of walkFiles(artifactsDirectory).filter(name => name.endsWith(".zip"))) {
    const relativeZipPath = path.relative(root, filePath).replace(/\\/g, "/");

    for (const entryName of listZipEntryNames(filePath)) {
      if (isSecretPath(entryName)) {
        fail(`${relativeZipPath} must not include secret file: ${entryName}`);
      }
    }
  }
}

runNodeScript("verify-locales.mjs");
runNodeScript("verify-manifest.mjs");
runNodeScript("verify-amo-listing.mjs");
runNodeScript("verify-amo-screenshot-captions.mjs");
verifyReleaseZips();
verifyNoSecretArtifacts();

const packageJSON = JSON.parse(readText("package.json"));
if (packageJSON.name !== "youtube-mix-blocker-firefox") {
  fail("package.json name must be youtube-mix-blocker-firefox");
}

if (packageJSON.license !== "GPL-3.0-only") {
  fail("package.json license must be GPL-3.0-only");
}

for (const relativePath of [
  "LICENSE",
  "README.md",
  "PRIVACY.md",
  "AMO_SOURCE_README.md",
  "docs/amo-submission.md",
  "docs/release-checklist.md",
  "store-listing/firefox-add-ons/media/screenshots/01-hide-youtube-mix-cards-1280x800.png",
  "store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png",
  "store-listing/firefox-add-ons/media/screenshots/03-mix-badge-example-1280x800.png",
  "store-listing/firefox-add-ons/media/screenshots/README.md",
  "store-listing/firefox-add-ons/media/screenshots/captions.en-US.json",
  "store-listing/firefox-add-ons/media/screenshots/captions.json",
  "store-listing/firefox-add-ons/amo-listing/en-US/description.md",
  "store-listing/firefox-add-ons/amo-listing/en-US/metadata.json",
  "store-listing/firefox-add-ons/localization-status.md"
]) {
  assertExists(relativePath);
}

assertIncludes("README.md", "Firefox");
assertIncludes("README.md", "src/_locales");
assertIncludes("README.md", "GPL-3.0-only");
assertIncludes("PRIVACY.md", "activeTab");
assertIncludes("PRIVACY.md", "storage");
assertIncludes("PRIVACY.md", "https://www.youtube.com/*");
assertIncludes("PRIVACY.md", "During normal use");
assertIncludes("PRIVACY.md", "source (`firefox`)");
assertIncludes("src/background.js", "chrome.runtime.setUninstallURL");
assertIncludes("src/background.js", "url.searchParams.set(\"source\", \"firefox\")");
assertIncludes("AMO_SOURCE_README.md", "dist/");
assertIncludes("AMO_SOURCE_README.md", "artifacts/");
assertIncludes("docs/amo-submission.md", "artifacts/youtube-mix-blocker-firefox-1.5.2.1.zip");
assertIncludes("docs/amo-submission.md", "artifacts/source/youtube-mix-blocker-firefox-1.5.2.1-source.zip");
assertIncludes("docs/amo-submission.md", "store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png");
assertIncludes("store-listing/firefox-add-ons/media/screenshots/README.md", "AMO supports one shared screenshot image set");
assertIncludes("store-listing/firefox-add-ons/media/screenshots/README.md", "captions.json");
assertIncludes("store-listing/firefox-add-ons/amo-listing/en-US/description.md", "GPL-3.0");
assertIncludes("store-listing/firefox-add-ons/amo-listing/en-US/description.md", "https://github.com/molodchyk/YouTubeMixBlockerFirefox");
assertIncludes("store-listing/firefox-add-ons/submission-checklist.md", "https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues");

for (const filePath of walkFiles(path.join(root, "store-listing"))) {
  const relativePath = path.relative(root, filePath);
  const content = readFileSync(filePath, "utf8");

  if (content.includes("YouTubeMixBlockerFirefoxFirefox")) {
    fail(`${relativePath} must not include duplicated Firefox repository names`);
  }
}

if (failures.length > 0) {
  console.error(failures.map(message => `- ${message}`).join("\n"));
  process.exit(1);
}

console.log("Release verification passed.");
