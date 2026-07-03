// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { createHmac, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const captionsPath = path.join(root, "store-listing/firefox-add-ons/media/screenshots/captions.json");
const args = process.argv.slice(2);
const defaultApiBase = "https://addons.mozilla.org/api/v5";
const amoSupportedLocales = [
  "cs", "de", "dsb", "el", "en-CA", "en-GB", "en-US", "es-AR", "es-CL", "es-ES", "es-MX",
  "fi", "fr", "fur", "fy-NL", "he", "hr", "hsb", "hu", "ia", "it", "ja", "ka", "kab", "ko",
  "nb-NO", "nl", "nn-NO", "pl", "pt-BR", "pt-PT", "ro", "ru", "sk", "sl", "sq", "sr",
  "sv-SE", "tr", "uk", "vi", "zh-CN", "zh-TW"
];

function fail(message) {
  console.error(message);
  process.exit(1);
}

function getArgValue(name) {
  const prefix = `${name}=`;
  const inline = args.find(arg => arg.startsWith(prefix));
  if (inline) return inline.slice(prefix.length);

  const index = args.indexOf(name);
  if (index !== -1) return args[index + 1];

  return null;
}

function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value || value.trim() === "") {
    fail(`${name} must be set. Load secret/amo-env.ps1 before publishing.`);
  }

  return value.trim();
}

function base64url(value) {
  return Buffer.from(JSON.stringify(value))
    .toString("base64url");
}

function createJwt() {
  const issuedAt = Math.floor(Date.now() / 1000);
  const header = {
    alg: "HS256",
    typ: "JWT"
  };
  const payload = {
    iss: getRequiredEnv("AMO_JWT_ISSUER"),
    jti: randomUUID(),
    iat: issuedAt,
    exp: issuedAt + 60
  };
  const unsigned = `${base64url(header)}.${base64url(payload)}`;
  const signature = createHmac("sha256", getRequiredEnv("AMO_JWT_SECRET"))
    .update(unsigned)
    .digest("base64url");

  return `${unsigned}.${signature}`;
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `JWT ${createJwt()}`,
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });
  const text = await response.text();
  const body = text === "" ? null : JSON.parse(text);

  if (!response.ok) {
    const detail = body ? JSON.stringify(body, null, 2) : text;
    fail(`${options.method || "GET"} ${url} failed with HTTP ${response.status}:\n${detail}`);
  }

  return body;
}

function assertCaptionSet(label, actual, expected) {
  const missing = expected.filter(locale => actual[locale] !== undefined && actual[locale] !== null ? false : true);

  if (missing.length > 0) {
    fail(`${label} is missing caption locales: ${missing.join(", ")}.`);
  }
}

function findPreviewForScreenshot(previews, screenshot) {
  return previews.find(preview => preview.position === screenshot.position);
}

const addonSlug = getArgValue("--slug") || process.env.AMO_ADDON_SLUG || "youtube-mix-blocker";
const apiBase = (process.env.AMO_API_BASE || defaultApiBase).replace(/\/$/, "");
const dryRun = args.includes("--dry-run");
const captionSource = JSON.parse(await readFile(captionsPath, "utf8"));
const screenshots = [...captionSource.screenshots].sort((a, b) => a.position - b.position);

const locales = captionSource.locales || [];
const missingLocales = amoSupportedLocales.filter(locale => !locales.includes(locale));
if (missingLocales.length > 0) {
  fail(`captions.json is missing AMO-supported locales: ${missingLocales.join(", ")}.`);
}

const addonEndpoint = `${apiBase}/addons/addon/${encodeURIComponent(addonSlug)}/`;
const addon = await requestJson(addonEndpoint);
const previews = addon.previews || [];

if (previews.length < screenshots.length) {
  fail(`AMO has ${previews.length} preview image(s), but ${screenshots.length} screenshot captions are defined. Upload the screenshots first, then publish captions.`);
}

for (const screenshot of screenshots) {
  const preview = findPreviewForScreenshot(previews, screenshot);
  if (!preview) {
    fail(`No AMO preview found at position ${screenshot.position} for ${screenshot.fileName}.`);
  }

  assertCaptionSet(`${screenshot.fileName}`, screenshot.captions, amoSupportedLocales);
  const previewEndpoint = `${apiBase}/addons/addon/${encodeURIComponent(addonSlug)}/previews/${preview.id}/`;
  const body = {
    caption: screenshot.captions,
    position: screenshot.position
  };

  if (dryRun) {
    console.log(`Would publish ${Object.keys(screenshot.captions).length} caption locales for preview ${preview.id} at position ${screenshot.position}: ${screenshot.fileName}`);
    continue;
  }

  const updatedPreview = await requestJson(previewEndpoint, {
    method: "PATCH",
    body: JSON.stringify(body)
  });
  assertCaptionSet(`Updated ${screenshot.fileName}`, updatedPreview.caption || {}, amoSupportedLocales);
  console.log(`Published ${Object.keys(screenshot.captions).length} caption locales for preview ${preview.id} at position ${screenshot.position}: ${screenshot.fileName}`);
}

if (dryRun) {
  console.log("Dry run only; no AMO screenshot captions were changed.");
} else {
  const verifiedAddon = await requestJson(addonEndpoint);
  for (const screenshot of screenshots) {
    const preview = findPreviewForScreenshot(verifiedAddon.previews || [], screenshot);
    if (!preview) {
      fail(`Published preview at position ${screenshot.position} disappeared during verification.`);
    }

    for (const locale of amoSupportedLocales) {
      if (preview.caption?.[locale] !== screenshot.captions[locale]) {
        fail(`Published caption mismatch for ${screenshot.fileName} ${locale}.`);
      }
    }
  }

  console.log(`Published and verified AMO screenshot captions for ${screenshots.length} previews and ${amoSupportedLocales.length} locales.`);
}
