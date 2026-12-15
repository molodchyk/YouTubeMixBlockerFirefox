// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import test from "node:test";
import assert from "node:assert/strict";
import { connectPopupNavigation } from "./popupNavigation.js";

const watch = "https://m.youtube.com/watch?v=UOLEEkYO4MA&t=45s";

async function setup(os = "android") {
  const events = [];
  let click;
  const tabs = { async create(options) { events.push(options); } };
  const onSettingsOpened = await connectPopupNavigation({
    panel: { addEventListener(type, listener) { assert.equal(type, "click"); click = listener; } },
    showAddress: url => events.push(["copy", url]),
    api: { runtime: { getPlatformInfo: async () => ({ os }) }, tabs },
    close: () => events.push("close")
  });
  const tap = (href, options = {}) => click({
    button: 0, target: { closest(selector) {
      assert.match(selector, /a#quickVideo\[href\]/);
      assert.match(selector, /a\.page-item-open\[href\]/);
      return href ? { href } : null;
    } },
    preventDefault() { events.push("prevent"); },
    ...options
  });
  return { tap, events, click, onSettingsOpened, tabs };
}

test("Android opens the chosen standalone video in one active tab before closing the overlay", async () => {
  const { events, tap, tabs, onSettingsOpened } = await setup();
  let complete;
  tabs.create = opts => new Promise(resolve => { events.push(opts); complete = resolve; });
  const first = tap(watch);
  await tap(watch);
  assert.deepEqual(events, ["prevent", { active: true, url: watch }, "prevent"]);
  complete();
  await first;
  assert.equal(events.at(-1), "close");
  onSettingsOpened();
  assert.deepEqual(events.slice(-2), ["close", "close"]);
});

test("desktop and modified link clicks retain normal browser navigation", async () => {
  const desktop = await setup("win");
  assert.equal(desktop.onSettingsOpened, undefined);
  assert.equal(desktop.click, undefined);
  const { events, tap } = await setup();
  for (const opt of [{ button: 1 }, { ctrlKey: true }, { shiftKey: true }, { defaultPrevented: true }]) {
    await tap(watch, opt);
  }
  await tap(null);
  assert.deepEqual(events, []);
});

test("unrelated and malformed destinations cannot be promoted to active tabs", async () => {
  const { events, tap } = await setup();
  for (const link of [
    watch + "&list=RDabc", watch + "#other", watch.replace("?v=", "?x="),
    watch.replace("m.youtube.com", "m.youtube.com.invalid"), "https://www.youtube.com/results",
    "https://www.youtube.com:8443/watch?v=UOLEEkYO4MA", "about:blank"
  ]) {
    await tap(link);
  }
  assert.deepEqual(events, Array(7).fill("prevent"));
});

test("a failed Android tab creation leaves the clean link available to copy or retry", async () => {
  const { events, tap, tabs } = await setup();
  tabs.create = async () => { throw Error("The new tab could not be created"); };
  await tap(watch);
  assert.deepEqual(events, ["prevent", ["copy", watch]]);
  tabs.create = async () => events.push("tab");
  await tap(watch);
  assert.deepEqual(events.slice(-3), ["prevent", "tab", "close"]);
});
