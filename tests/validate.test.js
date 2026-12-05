// Unit tests for the pure contact-form rules (FR-07, NFR-04).
const test = require("node:test");
const assert = require("node:assert/strict");
const { validateField, buildMailto, LIMITS } = require("../js/validate.js");

test("T16 name: required, at least 2 and at most 80 characters, trimmed", () => {
  assert.equal(validateField("name", ""), false);
  assert.equal(validateField("name", "   "), false);
  assert.equal(validateField("name", "A"), false);
  assert.equal(validateField("name", " Aru "), true);
  assert.equal(validateField("name", "Әсел"), true);
  assert.equal(validateField("name", "x".repeat(LIMITS.nameMax)), true);
  assert.equal(validateField("name", "x".repeat(LIMITS.nameMax + 1)), false);
});

test("T17 email: accepts normal addresses, rejects malformed ones", () => {
  for (const ok of ["name@example.com", "a.b+c@kbtu.kz", "  me@mail.ru  "]) {
    assert.equal(validateField("email", ok), true, ok);
  }
  for (const bad of ["", "name", "name@", "@example.com", "a@b", "a b@c.com", "a@b.c", "<a>@b.com", "a@b.com\nBcc:x@y.com"]) {
    assert.equal(validateField("email", bad), false, JSON.stringify(bad));
  }
});

test("T18 message: 10 to 2000 characters after trimming", () => {
  assert.equal(validateField("message", "short"), false);
  assert.equal(validateField("message", "         ten       "), false);
  assert.equal(validateField("message", "Hello there!"), true);
  assert.equal(validateField("message", "x".repeat(LIMITS.messageMax)), true);
  assert.equal(validateField("message", "x".repeat(LIMITS.messageMax + 1)), false);
  assert.equal(validateField("message", null), false);
});

test("T19 mailto link percent-encodes user input (no header injection)", () => {
  const url = buildMailto("owner@example.com", "Сайттан хабарлама", "Aru", "aru@example.com", "Hi!\r\nBcc: evil@x.com&cc=a@b.c");
  assert.ok(url.startsWith("mailto:owner@example.com?subject="));
  const query = url.split("?")[1];
  assert.equal(query.split("&").length, 2, "only subject and body parameters");
  assert.doesNotMatch(query, /[\r\n]/);
  const body = decodeURIComponent(query.split("&body=")[1]);
  assert.match(body, /Bcc: evil@x\.com&cc=a@b\.c/);
  assert.match(body, /--\nAru\naru@example\.com$/);
  assert.equal(decodeURIComponent(query.split("&")[0].slice("subject=".length)), "Сайттан хабарлама");
});
