// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { execFileSync } from "node:child_process";

const publicFiles = new Set([
  "AMO_SOURCE_README.md", "CHANGELOG.md", "EXTENSION_SPEC.md", "LICENSE",
  "PRIVACY.md", "PROJECT_STATUS.md", "README.md", "YOUTUBE_ELEMENTS.md",
  "docs/amo-submission.md", "docs/release-checklist.md", "package.json", "package-lock.json"
]);

export function getSourceFiles(root) {
  const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
    cwd: root,
    encoding: "utf8"
  });
  return [...new Set(files.split("\0"))].filter(file =>
    !/(?:^|\/)(?:secret|\.env)(?:[./]|$)/i.test(file) &&
    !/(?:amo-env\.ps1|uninstall-feedback-[^/]+\.md)$/i.test(file) &&
    (publicFiles.has(file) || /^(src|scripts|store-listing\/firefox-add-ons)\//.test(file))
  ).sort();
}
