// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outputDirectory = path.join(root, "store-listing", "firefox-add-ons", "media", "screenshots");
const popupScreenshotPath = path.join(outputDirectory, "02-popup-current-page-counters-1280x800.png");
const popupCSSPath = path.join(root, "src", "popup", "popup.css");
const iconPath = path.join(root, "src", "icons", "icon-128.png");
const parentScreenshotsDirectory = path.resolve(root, "..", "YoutubeMixBlocker", "store-listing", "chrome-web-store", "media", "screenshots");

const defaultBrowserPaths = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "google-chrome",
  "chrome",
  "chromium",
  "msedge"
].filter(Boolean);

function parseArgs(argv) {
  const args = {
    browserPath: null,
    skipSharedCopies: false
  };

  for (const arg of argv) {
    if (arg === "--skip-shared-copies") {
      args.skipSharedCopies = true;
    } else if (arg.startsWith("--chrome=")) {
      args.browserPath = arg.slice("--chrome=".length);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return args;
}

function findBrowser(explicitPath) {
  const candidates = explicitPath ? [explicitPath] : defaultBrowserPaths;

  for (const candidate of candidates) {
    if (path.isAbsolute(candidate) && existsSync(candidate)) return candidate;

    try {
      execFileSync(candidate, ["--version"], { stdio: "ignore" });
      return candidate;
    } catch {
      // Keep checking candidates.
    }
  }

  throw new Error("Chrome or Edge was not found. Pass --chrome=<path> or set CHROME_PATH.");
}

function fileURL(filePath) {
  return pathToFileURL(filePath).href;
}

function copySharedScreenshot(fileName) {
  const sourcePath = path.join(parentScreenshotsDirectory, fileName);
  const destinationPath = path.join(outputDirectory, fileName);

  if (!existsSync(sourcePath)) {
    console.warn(`Skipped ${fileName}; parent screenshot not found at ${sourcePath}`);
    return;
  }

  copyFileSync(sourcePath, destinationPath);
}

function createPopupScreenshotHTML() {
  const popupCSS = readFileSync(popupCSSPath, "utf8");

  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <title>YouTube Mix Blocker popup screenshot</title>
  <style>
${popupCSS}

    html,
    body {
      width: 1280px;
      height: 800px;
      margin: 0;
      overflow: hidden;
      background: #101114;
      color: #f4f7fa;
      font-family: "Segoe UI", system-ui, sans-serif;
    }

    .stage {
      width: 1280px;
      height: 800px;
      padding: 50px 46px;
      display: grid;
      grid-template-columns: 473px 668px;
      gap: 47px;
      background: #101114;
      direction: ltr;
    }

    .copy-panel,
    .popup-panel {
      height: 700px;
      border: 2px solid #2e3440;
      border-radius: 24px;
    }

    .copy-panel {
      padding: 48px 40px;
      background: #171a20;
      display: flex;
      flex-direction: column;
    }

    .copy-panel img {
      width: 58px;
      height: 58px;
      margin-bottom: 62px;
    }

    .copy-panel h1 {
      margin: 0 0 42px;
      max-width: 385px;
      color: #f8fafc;
      font-size: 45px;
      line-height: 1.34;
      letter-spacing: 0;
      font-weight: 700;
    }

    .copy-panel p {
      max-width: 360px;
      margin: 0;
      color: #f8fafc;
      font-size: 24px;
      line-height: 1.28;
    }

    .copy-panel ul {
      margin: auto 0 14px;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 18px;
      color: #f8fafc;
      font-size: 21px;
      font-weight: 700;
    }

    .copy-panel li {
      display: flex;
      align-items: center;
      gap: 22px;
    }

    .dot {
      width: 19px;
      height: 19px;
      border-radius: 999px;
      background: #22c55e;
      flex: 0 0 auto;
    }

    .popup-panel {
      background: #0b0d10;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .popup-canvas {
      width: 400px;
      overflow: visible;
      border: 1px solid #303946;
      border-radius: 9px;
      background: var(--background);
      box-shadow: 0 18px 54px rgba(0, 0, 0, 0.45);
      transform: scale(0.88);
      transform-origin: center;
    }

    .popup-canvas main {
      width: 400px;
    }
  </style>
</head>
<body>
  <div class="stage">
    <section class="copy-panel">
      <img src="${fileURL(iconPath)}" alt="">
      <h1>See what was blocked</h1>
      <p>The popup separates current-page activity from all-time totals and shows where Mix cards were hidden.</p>
      <ul>
        <li><span class="dot"></span><span>Current page counts</span></li>
        <li><span class="dot"></span><span>Watch sidebar and end screen</span></li>
        <li><span class="dot"></span><span>Local counters only</span></li>
      </ul>
    </section>

    <section class="popup-panel">
      <div class="popup-canvas">
        <main>
          <header>
            <h1>YouTube Mix Blocker</h1>
            <p id="status">Quietly active</p>
          </header>

          <section class="page-panel" aria-labelledby="currentPageHeading">
            <div class="section-label" id="currentPageHeading">Current page</div>
            <div class="page-primary"><span>Mix lists hidden</span><strong id="currentPageBlocked">5</strong></div>
            <div class="page-secondary"><span>Mix cards hidden</span><strong id="pageBlockedPlacements">7</strong></div>
            <div id="pageSurfaceBreakdown" class="surface-chips">
              <span class="surface-chip"><span>Watch sidebar</span><strong>4</strong></span>
              <span class="surface-chip"><span>End screen</span><strong>3</strong></span>
            </div>
            <details id="currentPageDetails" class="page-debug"><summary>Hidden on this page</summary></details>
          </section>

          <section class="summary" aria-label="Summary">
            <div class="section-label">All time</div>
            <div><span class="label">Mix cards blocked total</span><strong id="totalBlocked">111</strong></div>
            <div><span class="label">Mix URLs cleaned</span><strong id="urlsCleaned">2</strong></div>
          </section>

          <section id="details" class="details" aria-label="Breakdown">
            <div class="section-label">All time by area</div>
            <div><span>Recommendations</span><strong>62</strong></div>
            <div><span>Watch sidebar</span><strong>38</strong></div>
            <div><span>End screen</span><strong>3</strong></div>
            <div><span>Search results</span><strong>8</strong></div>
          </section>

          <section class="settings" aria-label="Settings">
            <label class="select-row"><span>Theme</span><select id="theme"><option selected>System</option></select></label>
            <label><input id="showBadge" type="checkbox"><span>Show badge count for this page</span></label>
            <label><input id="showDetailedCounters" type="checkbox" checked><span>Show area breakdown</span></label>
          </section>

          <button id="resetCounters" type="button">Reset counters</button>
        </main>
      </div>
    </section>
  </div>
</body>
</html>`;
}

function renderPopupScreenshot(browserPath) {
  const temporaryDirectory = mkdtempSync(path.join(tmpdir(), "ymb-amo-screenshots-"));
  const htmlPath = path.join(temporaryDirectory, "popup-screenshot.html");

  try {
    writeFileSync(htmlPath, createPopupScreenshotHTML(), "utf8");
    execFileSync(browserPath, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1280,800",
      `--screenshot=${popupScreenshotPath}`,
      fileURL(htmlPath)
    ], {
      stdio: "inherit"
    });
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
}

const args = parseArgs(process.argv.slice(2));
const browserPath = findBrowser(args.browserPath);

mkdirSync(outputDirectory, { recursive: true });

if (!args.skipSharedCopies) {
  copySharedScreenshot("01-hide-youtube-mix-cards-1280x800.png");
  copySharedScreenshot("03-mix-badge-example-1280x800.png");
}

renderPopupScreenshot(browserPath);

console.log(`Rendered ${path.relative(root, popupScreenshotPath)}`);
