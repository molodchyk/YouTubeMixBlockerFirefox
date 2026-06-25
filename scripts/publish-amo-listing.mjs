// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { createHmac, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const generatedPayloadPath = path.join(root, "store-listing/firefox-add-ons/amo-listing.generated.json");
const args = process.argv.slice(2);
const defaultApiBase = "https://addons.mozilla.org/api/v5";
const expectedLocales = [
  "ar", "bg", "bn", "ca", "cs", "da", "de", "dsb", "el", "en-CA", "en-GB", "en-US", "es-419",
  "es-AR", "es-CL", "es-ES", "es-MX", "et", "fi", "fil", "fr", "fur", "fy-NL", "gu", "he", "hi",
  "hr", "hsb", "hu", "ia", "id", "it", "ja", "ka", "kab", "kn", "ko", "lt", "lv", "ml", "mr",
  "ms", "nb-NO", "nl", "nn-NO", "pl", "pt-BR", "pt-PT", "ro", "ru", "sk", "sl", "sq", "sr",
  "sv-SE", "sw", "ta", "te", "th", "tr", "uk", "vi", "zh-CN", "zh-TW"
];
const amoSupportedLocales = [
  "cs", "de", "el", "en-US", "es-ES", "fi", "fr", "he", "hr", "hu", "it", "ja", "ko", "nb-NO", "nl",
  "pl", "pt-BR", "pt-PT", "ro", "ru", "sk", "sl", "sr", "sv-SE", "tr", "uk", "vi", "zh-CN", "zh-TW",
  "dsb", "en-CA", "en-GB", "es-AR", "es-CL", "es-MX", "fur", "fy-NL", "hsb", "ia", "ka", "kab",
  "nn-NO", "sq"
];
const staticListingMetadata = {
  homepage: {
    "en-US": "https://github.com/molodchyk/YouTubeMixBlockerFirefox"
  },
  support_url: {
    "en-US": "https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues"
  },
  developer_comments: {
    "en-US": [
      "YouTube Mix Blocker is open source and intentionally minimal. It only runs on YouTube pages, does not use remote code, and does not collect or transmit browsing data.",
      "",
      "The Firefox build uses scripts/build-content.mjs to combine readable source files from src/content/ into dist/content.js, apply Firefox-specific compatibility adjustments, and copy Firefox runtime locales from src/_locales/. The generated JavaScript is not minified or obfuscated."
    ].join("\n")
  }
};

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

function assertSameSet(label, actual, expected) {
  const extra = actual.filter(item => !expected.includes(item));
  const missing = expected.filter(item => !actual.includes(item));

  if (missing.length > 0 || extra.length > 0) {
    fail(`${label} locale mismatch. Missing: ${missing.join(", ") || "none"}. Extra: ${extra.join(", ") || "none"}.`);
  }
}

function assertContainsSet(label, actual, expected) {
  const missing = expected.filter(item => !actual.includes(item));

  if (missing.length > 0) {
    fail(`${label} locale mismatch. Missing: ${missing.join(", ")}.`);
  }
}

function validatePayload(payload) {
  for (const field of ["name", "summary", "description"]) {
    const value = payload[field];

    if (!value || typeof value !== "object" || Array.isArray(value)) {
      fail(`${field} must be a translated-field object.`);
    }

    assertSameSet(`${field}`, Object.keys(value).sort(), expectedLocales);
  }
}

function pickLocales(value, locales) {
  return Object.fromEntries(locales.map(locale => [locale, value[locale]]));
}

function getPublishableLocales(payload) {
  return amoSupportedLocales.filter(locale =>
    typeof payload.name[locale] === "string" &&
    typeof payload.summary[locale] === "string" &&
    typeof payload.description[locale] === "string"
  );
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

const addonSlug = getArgValue("--slug") || process.env.AMO_ADDON_SLUG || "youtube-mix-blocker";
const apiBase = (process.env.AMO_API_BASE || defaultApiBase).replace(/\/$/, "");
const dryRun = args.includes("--dry-run");
const payload = JSON.parse(await readFile(generatedPayloadPath, "utf8"));

validatePayload(payload);

const publishableLocales = getPublishableLocales(payload);
if (publishableLocales.length === 0) {
  fail("No AMO-supported locales are present in the generated listing payload.");
}

const publishPayload = {
  name: pickLocales(payload.name, publishableLocales),
  summary: pickLocales(payload.summary, publishableLocales),
  description: pickLocales(payload.description, publishableLocales)
};

const endpoint = `${apiBase}/addons/addon/${encodeURIComponent(addonSlug)}/`;
console.log(`Prepared AMO listing source payload for ${addonSlug}: ${expectedLocales.length} locales.`);
console.log(`AMO supports ${amoSupportedLocales.length} listing locale codes; ${publishableLocales.length} are present in the generated source and will be published.`);

if (dryRun) {
  console.log("Dry run only; no AMO API changes were sent.");
  process.exit(0);
}

const updated = await requestJson(endpoint, {
  method: "PATCH",
  body: JSON.stringify({
    name: publishPayload.name,
    summary: publishPayload.summary,
    description: publishPayload.description,
    ...staticListingMetadata
  })
});

for (const field of ["name", "summary", "description"]) {
  assertContainsSet(`Updated ${field}`, Object.keys(updated[field] || {}).sort(), publishableLocales);
}

for (const [field, expectedValue] of Object.entries(staticListingMetadata)) {
  const actualValue = updated[field]?.url || updated[field];

  if (JSON.stringify(actualValue) !== JSON.stringify(expectedValue)) {
    fail(`Updated ${field} did not match the published value.`);
  }
}

console.log(`Published AMO listing metadata for ${addonSlug}: ${publishableLocales.length} name, summary, and description locales.`);
