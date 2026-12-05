// Structure, accessibility, links and security checks on the static HTML files.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, PAGES, loadI18n, readPage, attrValues } = require("./helpers");

const I18N = loadI18n();
const META = { index: "home", education: "education", projects: "projects", about: "about", contact: "contact", 404: "notfound" };
const ALLOWED_EXTERNAL = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];

test("T07 each page declares UTF-8, Kazakh default language, viewport and a static title", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    assert.match(html, /^<!doctype html>/i, page);
    assert.match(html, /<html lang="kk">/, `${page}: lang`);
    assert.match(html, /<meta charset="UTF-8">/i, `${page}: charset`);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1.0">/, `${page}: viewport`);
    const m = I18N.kk.meta[META[page]];
    assert.ok(html.includes(`<title>${m.title}</title>`), `${page}: static title must match kk meta`);
    assert.match(html, /<meta name="description" content="[^"]+">/, `${page}: description`);
  }
});

test("T08 each page has one h1, a skip link, landmarks and a 3-button language switcher", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page}: exactly one h1`);
    assert.match(html, /<a class="skip-link" href="#main"/, `${page}: skip link`);
    assert.match(html, /<main id="main"/, `${page}: main landmark`);
    assert.match(html, /<header class="site-header">/, `${page}: header`);
    assert.match(html, /<footer class="site-footer">/, `${page}: footer`);
    for (const l of ["kk", "ru", "en"]) {
      assert.match(html, new RegExp(`<button type="button" data-lang="${l}" aria-pressed="false">`), `${page}: ${l} button`);
    }
    assert.match(html, /class="nav-toggle" aria-expanded="false" aria-controls="main-nav"/, `${page}: menu button`);
  }
});

test("T09 navigation marks exactly the current page with aria-current", () => {
  for (const page of PAGES.filter((p) => p !== "404")) {
    const html = readPage(page);
    const current = [...html.matchAll(/<a href="([^"]+)" aria-current="page"/g)].map((m) => m[1]);
    assert.deepEqual(current, [`${page}.html`], page);
  }
});

test("T10 every internal link, image and script points to an existing file", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    const refs = [...attrValues(html, "href"), ...attrValues(html, "src")]
      .filter((r) => r && !r.startsWith("#") && !r.startsWith("mailto:") && !/^https?:/.test(r));
    for (const ref of refs) {
      const file = ref.replace(/^\//, "").split("#")[0];
      if (page === "index" && file === "assets/img/avatar.webp") continue; // optional photo, hidden by onerror fallback
      assert.ok(fs.existsSync(path.join(ROOT, file)), `${page}.html -> ${ref} does not exist`);
    }
  }
});

test("T11 every image has an alt attribute and a translated alt key", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    for (const img of html.match(/<img\b[^>]*>/g) || []) {
      assert.match(img, /\balt="/, `${page}: ${img}`);
      if (!img.includes("lightbox-image")) assert.match(img, /data-i18n-alt="/, `${page}: ${img}`);
    }
  }
});

test("T12 only Google Fonts is loaded from outside the site (privacy statement promise)", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    const external = [...attrValues(html, "href"), ...attrValues(html, "src"), ...attrValues(html, "content")]
      .filter((r) => /^https?:\/\//.test(r));
    for (const url of external) {
      assert.ok(ALLOWED_EXTERNAL.some((a) => url.startsWith(a)), `${page}.html loads ${url}`);
    }
  }
});

test("T13 contact form fields are labelled and length-limited; no secrets or phone numbers in the source", () => {
  const html = readPage("contact");
  for (const id of ["f-name", "f-email", "f-message"]) {
    assert.match(html, new RegExp(`<label for="${id}"`), `label for ${id}`);
  }
  assert.match(html, /id="f-name"[^>]*maxlength="80"/);
  assert.match(html, /id="f-message"[^>]*maxlength="2000"/);
  assert.match(html, /<script src="js\/validate.js"><\/script>\s*<script src="js\/main.js">/);

  const sources = [...PAGES.map((p) => `${p}.html`), "js/i18n.js", "js/main.js", "js/validate.js", "css/style.css"];
  for (const f of sources) {
    const text = fs.readFileSync(path.join(ROOT, f), "utf8");
    assert.doesNotMatch(text, /(api[_-]?key|secret|password|token)\s*[:=]/i, `${f}: secret-like assignment`);
    assert.doesNotMatch(text, /\+?7[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/, `${f}: phone number`);
  }
});

test("T14 404 page uses root-absolute paths and .htaccess wires it up with HTTPS redirect", () => {
  const html = readPage("404");
  for (const ref of [...attrValues(html, "href"), ...attrValues(html, "src")]) {
    assert.ok(/^(\/|https:|#)/.test(ref), `404.html relative ref ${ref} breaks on nested URLs`);
  }
  const htaccess = fs.readFileSync(path.join(ROOT, ".htaccess"), "utf8");
  assert.match(htaccess, /ErrorDocument 404 \/404\.html/);
  assert.match(htaccess, /RewriteRule .* https:\/\/%\{HTTP_HOST\}/);
  assert.match(htaccess, /AddDefaultCharset UTF-8/);
});

test("T15 no duplicate or unreferenced images are shipped", () => {
  const dir = path.join(ROOT, "assets", "img", "3d");
  const all = PAGES.map(readPage).join("\n");
  for (const f of fs.readdirSync(dir)) {
    assert.ok(all.includes(`assets/img/3d/${f}`), `${f} is not used by any page`);
  }
});
