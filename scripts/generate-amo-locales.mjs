// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const listingRoot = path.join(root, "store-listing/firefox-add-ons/amo-listing");
const sourceLocale = "en-US";
const githubUrl = "https://github.com/molodchyk/YouTubeMixBlockerFirefox";
const appToken = "{{0}}";
const gplToken = "{{1}}";
const linkToken = "{{2}}";
const args = process.argv.slice(2);

const localeMap = [
  ["ar", "ar"], ["bg", "bg"], ["bn", "bn"], ["ca", "ca"], ["cs", "cs"], ["da", "da"], ["de", "de"], ["el", "el"],
  ["en-US", "en"], ["es-ES", "es"], ["es-419", "es"], ["et", "et"], ["fi", "fi"], ["fil", "fil"], ["fr", "fr"],
  ["gu", "gu"], ["he", "he"], ["hi", "hi"], ["hr", "hr"], ["hu", "hu"], ["id", "id"], ["it", "it"], ["ja", "ja"],
  ["kn", "kn"], ["ko", "ko"], ["lt", "lt"], ["lv", "lv"], ["ml", "ml"], ["mr", "mr"], ["ms", "ms"], ["nb-NO", "no"],
  ["nl", "nl"], ["pl", "pl"], ["pt-BR", "pt"], ["pt-PT", "pt-PT"], ["ro", "ro"], ["ru", "ru"], ["sk", "sk"],
  ["sl", "sl"], ["sr", "sr"], ["sv-SE", "sv"], ["sw", "sw"], ["ta", "ta"], ["te", "te"], ["th", "th"], ["tr", "tr"],
  ["uk", "uk"], ["vi", "vi"], ["zh-CN", "zh-CN"], ["zh-TW", "zh-TW"]
];

function getArgValue(name) {
  const prefix = `${name}=`;
  const inline = args.find(arg => arg.startsWith(prefix));
  if (inline) return inline.slice(prefix.length);

  const index = args.indexOf(name);
  if (index !== -1) return args[index + 1];

  return null;
}

const overwrite = args.includes("--overwrite");
const requestedLocale = getArgValue("--locale");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function protectTokens(value) {
  return value
    .replaceAll("YouTube Mix Blocker", appToken)
    .replaceAll("GPL-3.0", gplToken)
    .replaceAll(`[GitHub](${githubUrl})`, linkToken);
}

function restoreTokens(value) {
  return value
    .replaceAll(appToken, "YouTube Mix Blocker")
    .replaceAll(gplToken, "GPL-3.0")
    .replaceAll(linkToken, `[GitHub](${githubUrl})`)
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

async function readJSON(relativePath) {
  const filePath = path.join(root, relativePath);

  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    fail(`${relativePath}: ${error.message}`);
  }
}

function parseDescription(source) {
  const lines = source.trim().split(/\r?\n/);
  const headingIndexes = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => /^\*\*.+\*\*$/.test(line));

  if (headingIndexes.length !== 3) {
    fail(`${sourceLocale}/description.md must keep exactly three bold Markdown section headings.`);
  }

  const [featuresHeading, privacyHeading, sourceHeading] = headingIndexes;
  const intro = lines.slice(0, featuresHeading.index).join("\n").trim().split(/\n\n/);
  const bullets = lines
    .slice(featuresHeading.index + 1, privacyHeading.index)
    .filter(line => line.startsWith("- "))
    .map(line => line.slice(2).trim());
  const privacyBody = lines.slice(privacyHeading.index + 1, sourceHeading.index).join("\n").trim();
  const sourceBody = lines.slice(sourceHeading.index + 1).join("\n").trim();

  if (intro.length !== 2 || bullets.length !== 6 || privacyBody === "" || sourceBody === "") {
    fail(`${sourceLocale}/description.md does not match the approved AMO description shape.`);
  }

  return {
    intro: intro[0],
    quiet: intro[1],
    features: featuresHeading.line.slice(2, -2),
    bullets,
    privacy: privacyHeading.line.slice(2, -2),
    privacyBody,
    openSource: sourceHeading.line.slice(2, -2),
    source: sourceBody
  };
}

async function translateText(text, targetLanguage) {
  if (targetLanguage === "en") return text.trim();

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const url = new URL("https://translate.googleapis.com/translate_a/single");
      url.searchParams.set("client", "gtx");
      url.searchParams.set("sl", "en");
      url.searchParams.set("tl", targetLanguage);
      url.searchParams.set("dt", "t");
      url.searchParams.set("q", protectTokens(text));

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const payload = await response.json();
      return restoreTokens(payload[0].map(part => part[0]).join(""));
    } catch (error) {
      if (attempt === 4) {
        fail(`${targetLanguage}: translation request failed: ${error.message}`);
      }

      await new Promise(resolve => setTimeout(resolve, attempt * 1500));
    }
  }
}

async function hasLocaleSource(amoLocale) {
  try {
    await access(path.join(listingRoot, amoLocale, "metadata.json"));
    await access(path.join(listingRoot, amoLocale, "description.md"));
    return true;
  } catch {
    return false;
  }
}

function renderDescription(data) {
  return [
    data.intro,
    "",
    data.quiet,
    "",
    `**${data.features}**`,
    "",
    ...data.bullets.map(item => `- ${item}`),
    "",
    `**${data.privacy}**`,
    "",
    data.privacyBody,
    "",
    `**${data.openSource}**`,
    "",
    data.source
  ].join("\n") + "\n";
}

const knownLocales = new Set(localeMap.map(([amoLocale]) => amoLocale));
if (requestedLocale && !knownLocales.has(requestedLocale)) {
  fail(`Unknown AMO locale ${requestedLocale}. Known locales: ${[...knownLocales].join(", ")}`);
}

const sourceMetadata = await readJSON(`store-listing/firefox-add-ons/amo-listing/${sourceLocale}/metadata.json`);
const sourceDescription = parseDescription(
  await readFile(path.join(listingRoot, sourceLocale, "description.md"), "utf8")
);

for (const [amoLocale, targetLanguage] of localeMap) {
  if (requestedLocale && amoLocale !== requestedLocale) continue;

  if (amoLocale !== sourceLocale && !overwrite && await hasLocaleSource(amoLocale)) {
    console.log(`Skipped ${amoLocale}; existing source is preserved. Use --overwrite to regenerate it.`);
    continue;
  }

  const data = amoLocale === sourceLocale
    ? { summary: sourceMetadata.summary, ...sourceDescription }
    : {
      summary: await translateText(sourceMetadata.summary, targetLanguage),
      intro: await translateText(sourceDescription.intro, targetLanguage),
      quiet: await translateText(sourceDescription.quiet, targetLanguage),
      features: await translateText(sourceDescription.features, targetLanguage),
      bullets: await Promise.all(sourceDescription.bullets.map(item => translateText(item, targetLanguage))),
      privacy: await translateText(sourceDescription.privacy, targetLanguage),
      privacyBody: await translateText(sourceDescription.privacyBody, targetLanguage),
      openSource: await translateText(sourceDescription.openSource, targetLanguage),
      source: await translateText(sourceDescription.source, targetLanguage)
    };

  const localeDirectory = path.join(listingRoot, amoLocale);
  await mkdir(localeDirectory, { recursive: true });
  await writeFile(
    path.join(localeDirectory, "metadata.json"),
    `${JSON.stringify({ name: "YouTube Mix Blocker", summary: data.summary }, null, 2)}\n`
  );
  await writeFile(path.join(localeDirectory, "description.md"), renderDescription(data));
  console.log(`Wrote ${amoLocale}`);
}
