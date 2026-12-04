// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { execFileSync } from "node:child_process";
import { lstat, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSZip from "jszip";
import { getSourceFiles } from "./release/source-files.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const artifacts = path.join(root, "artifacts");
const sourceArtifacts = path.join(artifacts, "source");

execFileSync(process.execPath, [path.join(root, "scripts", "build-content.mjs")], {
  cwd: root, stdio: "inherit"
});

const { version } = JSON.parse(await readFile(path.join(root, "dist", "manifest.json"), "utf8"));
const stem = `youtube-mix-blocker-firefox-${version}`;
await mkdir(sourceArtifacts, { recursive: true });

execFileSync(process.execPath, [
  path.join(root, "node_modules", "web-ext", "bin", "web-ext.js"), "build",
  "--source-dir", "dist", "--artifacts-dir", "artifacts", "--filename", `${stem}.zip`, "--overwrite-dest"
], { cwd: root, stdio: "inherit" });

const source = new JSZip();
const files = getSourceFiles(root);
for (const file of files) {
  const fullPath = path.join(root, file);
  if (!(await lstat(fullPath)).isFile()) throw new Error(`Not a regular source file: ${file}`);
  source.file(file, await readFile(fullPath), { createFolders: false });
}

const zip = await source.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
await writeFile(path.join(sourceArtifacts, `${stem}-source.zip`), zip);
console.log(`Created artifacts/source/${stem}-source.zip from ${files.length} source files.`);
