// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

const deliveryHealth = {
  attempts: 0,
  failures: 0,
  lastAttemptAt: "",
  lastSuccessAt: "",
  lastErrorAt: "",
  lastError: ""
};

function createMessageId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function wait(delay) {
  return new Promise(resolve => window.setTimeout(resolve, delay));
}

export function getDeliveryHealth() {
  return { ...deliveryHealth };
}

export async function sendRuntimeMessage(message, retries = 1) {
  if (!globalThis.browser?.runtime?.id) {
    return { ok: false, error: "runtime-unavailable" };
  }

  const envelope = {
    ...message,
    messageId: message.messageId || createMessageId()
  };

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    deliveryHealth.attempts += 1;
    deliveryHealth.lastAttemptAt = new Date().toISOString();
    envelope.deliveryHealth = getDeliveryHealth();

    try {
      const response = await browser.runtime.sendMessage(envelope);
      deliveryHealth.lastSuccessAt = new Date().toISOString();
      deliveryHealth.lastError = "";
      return response || { ok: true };
    } catch (error) {
      deliveryHealth.failures += 1;
      deliveryHealth.lastErrorAt = new Date().toISOString();
      deliveryHealth.lastError = String(error?.message || error).slice(0, 300);

      if (attempt < retries) await wait(120 * (attempt + 1));
    }
  }

  console.warn("YouTube Mix Blocker message delivery failed", {
    type: message.type,
    error: deliveryHealth.lastError
  });
  return { ok: false, error: deliveryHealth.lastError };
}

export function getRuntimeBuild() {
  const manifest = browser.runtime.getManifest();

  return {
    version: manifest.version || "",
    versionName: typeof __YMB_FIREFOX_BUILD__ === "string" ? __YMB_FIREFOX_BUILD__ : manifest.version || "",
    distribution: "firefox"
  };
}

export function getUILanguage() {
  return String(
    browser.i18n?.getUILanguage
      ? browser.i18n.getUILanguage()
      : navigator.language || ""
  );
}
