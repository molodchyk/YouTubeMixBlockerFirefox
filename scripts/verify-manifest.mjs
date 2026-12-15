// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { existsSync, readFileSync, statSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FIREFOX_ADDON_ID } from "../src/platform/firefox/managedSettings.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outputDirectory = "dist";
const failures = [];

function fail(message) {
  failures.push(message);
}

function readManifest() {
  const manifestPath = path.join(root, outputDirectory, "manifest.json");

  try {
    return JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (error) {
    fail(`${manifestPath}: ${error.message}`);
    return null;
  }
}

function assertFile(relativePath, label) {
  const filePath = path.join(root, outputDirectory, relativePath);

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    fail(`${label} missing: ${outputDirectory}/${relativePath}`);
  }
}

function assertDirectory(relativePath, label) {
  const directoryPath = path.join(root, outputDirectory, relativePath);

  if (!existsSync(directoryPath) || !statSync(directoryPath).isDirectory()) {
    fail(`${label} missing: ${outputDirectory}/${relativePath}`);
  }
}

const manifest = readManifest();

if (manifest) {
  assertDirectory(`_locales/${manifest.default_locale}`, "Firefox default locale");

  for (const [size, iconPath] of Object.entries(manifest.icons || {})) {
    assertFile(iconPath, `Firefox ${size}px icon`);
  }

  if (manifest.action && manifest.action.default_popup) {
    assertFile(manifest.action.default_popup, "Firefox popup");
  } else {
    fail("Firefox manifest is missing action.default_popup");
  }

  for (const [index, contentScript] of (manifest.content_scripts || []).entries()) {
    for (const asset of [...(contentScript.js || []), ...(contentScript.css || [])]) {
      assertFile(asset, `Firefox content asset ${index}`);
    }
  }

  const imageProtection = manifest.content_scripts?.find(script => script.js?.includes("browsing-images.js"));
  if (imageProtection?.run_at !== "document_start" || !imageProtection.css?.includes("browsing-images.css")) {
    fail("Browsing image protection must load its script and styles at document_start");
  }
  if (manifest.options_ui?.page) {
    assertFile(manifest.options_ui.page, "Firefox blocking settings");
  } else {
    fail("Firefox manifest is missing options_ui.page");
  }
  assertFile("icon-64.png", "Popup and settings brand icon");

  if (!manifest.background || !Array.isArray(manifest.background.scripts)) {
    fail("Firefox manifest must use background.scripts");
  } else {
    for (const scriptPath of manifest.background.scripts) {
      assertFile(scriptPath, "Firefox background script");
    }
  }

  const { gecko } = manifest.browser_specific_settings || {};
  if (gecko?.id !== FIREFOX_ADDON_ID) {
    fail("Firefox manifest must preserve the published add-on ID");
  }
  if (!isDeepStrictEqual(gecko?.data_collection_permissions?.required, ["none"])) {
    fail("Firefox manifest must declare no required data collection");
  }
  const expectedHosts = ["https://www.youtube.com/*", "https://m.youtube.com/*"];
  const expectedMatches = ["*://www.youtube.com/*", "https://m.youtube.com/*"];
  if (!isDeepStrictEqual(manifest.permissions, ["activeTab", "storage"]) ||
      !isDeepStrictEqual(manifest.host_permissions, expectedHosts) ||
      manifest.optional_host_permissions || manifest.optional_permissions) {
    fail("Firefox manifest contains unexpected permissions");
  }
  if (manifest.content_scripts?.length !== 2 ||
      !manifest.content_scripts.some(script => script.js?.includes("content.js")) ||
      manifest.content_scripts.some(script =>
        !isDeepStrictEqual(script.matches, expectedMatches) || script.all_frames)) {
    fail("Both content scripts must target only desktop and HTTPS mobile YouTube");
  }
}

if (failures.length > 0) {
  console.error(failures.map(message => `- ${message}`).join("\n"));
  process.exit(1);
}

console.log("Manifest verification passed for Firefox build output.");
