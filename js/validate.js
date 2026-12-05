/*
 * Pure contact-form rules (no DOM access). Used by js/main.js in the browser
 * and by tests/validate.test.js in Node, so the same rules are tested and shipped.
 */
(function (root) {
  "use strict";

  var LIMITS = { nameMin: 2, nameMax: 80, emailMax: 254, messageMin: 10, messageMax: 2000 };
  var EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

  function validateField(type, value) {
    var v = String(value == null ? "" : value).trim();
    if (type === "name") return v.length >= LIMITS.nameMin && v.length <= LIMITS.nameMax;
    if (type === "email") return v.length <= LIMITS.emailMax && EMAIL_RE.test(v);
    if (type === "message") return v.length >= LIMITS.messageMin && v.length <= LIMITS.messageMax;
    return true;
  }

  // Every user value is percent-encoded, so a visitor cannot inject extra mail headers.
  function buildMailto(to, subject, name, email, message) {
    var body = String(message).trim() + "\n\n--\n" + String(name).trim() + "\n" + String(email).trim();
    return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  var api = { LIMITS: LIMITS, validateField: validateField, buildMailto: buildMailto };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ContactValidation = api;
})(typeof window !== "undefined" ? window : this);
