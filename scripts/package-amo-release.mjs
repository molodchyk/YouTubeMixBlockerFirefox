// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const artifactsDirectory = path.join(root, "artifacts");
const sourceArtifactsDirectory = path.join(artifactsDirectory, "source");
const sourceStagingDirectory = path.join(artifactsDirectory, "source-staging");

function toArchivePath(relativePath) {
  return relativePath.replace(/\\/g, "/");
}

function quotePowerShell(value) {
  return `'${value.replace(/'/g, "''")}'`;
}

function runBuild() {
  execFileSync(process.execPath, [path.join(root, "scripts", "build-content.mjs")], {
    cwd: root,
    stdio: "inherit"
  });
}

function readManifestVersion() {
  const manifest = JSON.parse(readFileSync(path.join(root, "dist", "manifest.json"), "utf8"));

  if (!manifest.version) {
    throw new Error("dist/manifest.json is missing a version.");
  }

  return manifest.version;
}

function removeMatchingFiles(directory, pattern) {
  if (!existsSync(directory)) return;

  for (const fileName of readdirSync(directory)) {
    const filePath = path.join(directory, fileName);

    if (statSync(filePath).isFile() && pattern.test(fileName)) {
      rmSync(filePath, { force: true });
    }
  }
}

function buildExtensionZip(version) {
  const fileName = `youtube-mix-blocker-firefox-${version}.zip`;

  mkdirSync(artifactsDirectory, { recursive: true });
  removeMatchingFiles(
    artifactsDirectory,
    /^youtube-mix-blocker-firefox-[0-9]+(\.[0-9]+)*\.zip$/
  );

  execFileSync(process.execPath, [
    path.join(root, "node_modules", "web-ext", "bin", "web-ext.js"),
    "build",
    "--source-dir",
    "dist",
    "--artifacts-dir",
    "artifacts",
    "--filename",
    fileName,
    "--overwrite-dest"
  ], {
    cwd: root,
    stdio: "inherit"
  });

  return path.join("artifacts", fileName);
}

function shouldExcludeSourceFile(relativePath) {
  const normalizedPath = toArchivePath(relativePath);
  const topLevelName = normalizedPath.split("/")[0];

  return [
    ".git",
    "artifacts",
    "dist",
    "node_modules",
    "release",
    "secret"
  ].includes(topLevelName) || normalizedPath.endsWith(".zip");
}

function getSourceFiles() {
  const output = execFileSync("git", [
    "ls-files",
    "-z",
    "--cached",
    "--others",
    "--exclude-standard"
  ], {
    cwd: root
  });

  return output
    .toString("utf8")
    .split("\0")
    .filter(Boolean)
    .map(toArchivePath)
    .filter(relativePath => !shouldExcludeSourceFile(relativePath))
    .sort();
}

function stageSourceFiles() {
  rmSync(sourceStagingDirectory, { recursive: true, force: true });
  mkdirSync(sourceStagingDirectory, { recursive: true });

  const sourceFiles = getSourceFiles();

  for (const relativePath of sourceFiles) {
    const sourcePath = path.join(root, relativePath);
    const targetPath = path.join(sourceStagingDirectory, relativePath);

    if (!statSync(sourcePath).isFile()) continue;

    mkdirSync(path.dirname(targetPath), { recursive: true });
    cpSync(sourcePath, targetPath);
  }

  return sourceFiles.length;
}

function compressSourceZip(version) {
  const fileName = `youtube-mix-blocker-firefox-${version}-source.zip`;
  const destinationPath = path.join(sourceArtifactsDirectory, fileName);

  mkdirSync(sourceArtifactsDirectory, { recursive: true });
  removeMatchingFiles(
    sourceArtifactsDirectory,
    /^youtube-mix-blocker-firefox-[0-9]+(\.[0-9]+)*-source\.zip$/
  );

  const sourceGlob = path.join(sourceStagingDirectory, "*");
  const command = [
    "$ErrorActionPreference = 'Stop';",
    `$source = ${quotePowerShell(sourceGlob)};`,
    `$destination = ${quotePowerShell(destinationPath)};`,
    "if (Test-Path -LiteralPath $destination) { Remove-Item -LiteralPath $destination -Force; }",
    "Compress-Archive -Path $source -DestinationPath $destination -Force;"
  ].join(" ");

  execFileSync("powershell", [
    "-NoProfile",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    command
  ], {
    cwd: root,
    stdio: "inherit"
  });

  return path.join("artifacts", "source", fileName);
}

runBuild();

const version = readManifestVersion();
const extensionZip = buildExtensionZip(version);
const sourceFileCount = stageSourceFiles();
const sourceZip = compressSourceZip(version);

rmSync(sourceStagingDirectory, { recursive: true, force: true });

console.log(`Created ${extensionZip}`);
console.log(`Created ${sourceZip} from ${sourceFileCount} source files.`);
