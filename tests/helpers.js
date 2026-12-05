// Shared helpers for the test suite. Node only; never uploaded to the host.
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const PAGES = ["index", "education", "projects", "about", "contact", "404"];
const LANGS = ["kk", "ru", "en"];

function loadI18n() {
  const code = fs.readFileSync(path.join(ROOT, "js", "i18n.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", code)(sandbox.window);
  return sandbox.window.I18N;
}

function readPage(page) {
  return fs.readFileSync(path.join(ROOT, `${page}.html`), "utf8");
}

/** Flattens {a:{b:"x"}} to {"a.b":"x"}. */
function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object") flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

function attrValues(html, attr) {
  const re = new RegExp(`${attr}="([^"]*)"`, "g");
  return [...html.matchAll(re)].map((m) => m[1]);
}

module.exports = { ROOT, PAGES, LANGS, loadI18n, readPage, flatten, attrValues };
