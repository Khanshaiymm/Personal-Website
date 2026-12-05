// Three-language completeness (FR-02, FR-03, NFR-05).
const test = require("node:test");
const assert = require("node:assert/strict");
const { PAGES, LANGS, loadI18n, readPage, flatten, attrValues } = require("./helpers");

const I18N = loadI18n();
const flat = Object.fromEntries(LANGS.map((l) => [l, flatten(I18N[l])]));
const KAZAKH_ONLY = /[әғқңөұүһіӘҒҚҢӨҰҮҺІ]/;

test("T01 every language has exactly the same keys", () => {
  const kk = Object.keys(flat.kk).sort();
  for (const lang of ["ru", "en"]) {
    assert.deepEqual(Object.keys(flat[lang]).sort(), kk, `${lang} keys differ from kk`);
  }
});

test("T02 no translation is empty or a leftover placeholder", () => {
  for (const lang of LANGS) {
    for (const [key, value] of Object.entries(flat[lang])) {
      assert.equal(typeof value, "string", `${lang}.${key}`);
      assert.ok(value.trim().length > 0, `${lang}.${key} is empty`);
      assert.doesNotMatch(value, /\[(FILL|TODO|placeholder)/i, `${lang}.${key} still has a placeholder`);
    }
  }
});

test("T03 every data-i18n key used in HTML exists in all languages", () => {
  for (const page of PAGES) {
    const html = readPage(page);
    const keys = ["data-i18n", "data-i18n-alt", "data-i18n-aria-label", "data-i18n-placeholder"]
      .flatMap((a) => attrValues(html, a));
    assert.ok(keys.length > 0, `${page}.html uses no i18n keys`);
    for (const key of keys) {
      for (const lang of LANGS) {
        assert.ok(key in flat[lang], `${page}.html uses ${key}, missing in ${lang}`);
      }
    }
  }
});

test("T04 Kazakh text uses Kazakh letters; Russian text contains no untranslated Kazakh", () => {
  const kkText = Object.values(flat.kk).join(" ");
  assert.match(kkText, KAZAKH_ONLY);
  // Award titles are proper names and stay in Kazakh (with a Russian gloss in brackets).
  const PROPER_NAMES = new Set(["about.achievement2", "about.achievement5", "about.photoMedalsAlt"]);
  for (const [key, value] of Object.entries(flat.ru)) {
    if (PROPER_NAMES.has(key)) continue;
    assert.doesNotMatch(value, KAZAKH_ONLY, `ru.${key} looks Kazakh: "${value}"`);
  }
  // English must not fall back to Cyrillic, except proper names that are written in Cyrillic.
  for (const [key, value] of Object.entries(flat.en)) {
    assert.doesNotMatch(value, /[А-Яа-яЁё]/, `en.${key} contains Cyrillic: "${value}"`);
  }
});

test("T05 every page has translated title and meta description in all languages", () => {
  const metaKeys = ["home", "education", "projects", "about", "contact", "notfound"];
  for (const lang of LANGS) {
    for (const k of metaKeys) {
      assert.ok(I18N[lang].meta[k].title, `${lang}.meta.${k}.title`);
      assert.ok(I18N[lang].meta[k].desc, `${lang}.meta.${k}.desc`);
    }
  }
});

test("T06 form validation messages exist in all languages", () => {
  for (const lang of LANGS) {
    for (const k of ["errName", "errEmail", "errMsg", "formSent", "formSubject"]) {
      assert.ok(I18N[lang].contact[k], `${lang}.contact.${k}`);
    }
  }
});
