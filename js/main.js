(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "portfolio-lang";

  function isLang(l) {
    return LANGS.indexOf(l) !== -1;
  }

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (isLang(fromUrl)) return fromUrl;
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) return saved;
    } catch (e) { /* localStorage unavailable */ }
    return "kk";
  }

  function t(dict, path) {
    var keys = path.split(".");
    var node = dict;
    for (var i = 0; i < keys.length; i++) {
      if (node == null || typeof node !== "object") return null;
      node = node[keys[i]];
    }
    return typeof node === "string" ? node : null;
  }

  var PAGE_ALIASES = { index: "home", education: "education", projects: "projects", about: "about", contact: "contact", "404": "notfound" };

  function getPageKey() {
    var key = document.body.getAttribute("data-page");
    if (!key) return null;
    return PAGE_ALIASES[key] || null;
  }

  function applyLang(lang) {
    var dict = window.I18N && window.I18N[lang];
    if (!dict) return;

    var pageKey = getPageKey() || "notfound";

    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = t(dict, el.getAttribute("data-i18n"));
      if (text !== null) el.textContent = text;
    }

    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < phNodes.length; j++) {
      var ph = t(dict, phNodes[j].getAttribute("data-i18n-placeholder"));
      if (ph !== null) phNodes[j].setAttribute("placeholder", ph);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var label = t(dict, ariaNodes[k].getAttribute("data-i18n-aria-label"));
      if (label !== null) ariaNodes[k].setAttribute("aria-label", label);
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var a = 0; a < altNodes.length; a++) {
      var alt = t(dict, altNodes[a].getAttribute("data-i18n-alt"));
      if (alt !== null) altNodes[a].setAttribute("alt", alt);
    }

    var meta = dict.meta[pageKey] || dict.meta.home;
    if (meta) {
      document.title = meta.title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta.desc);
    }

    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var m = 0; m < buttons.length; m++) {
      buttons[m].setAttribute("aria-pressed", buttons[m].getAttribute("data-lang") === lang ? "true" : "false");
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* private mode */ }
  }

  function setLang(lang) {
    if (!isLang(lang)) return;
    applyLang(lang);
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete("lang");
      window.history.replaceState({}, "", url);
    } catch (e) { /* older browsers */ }
  }

  function initLangSwitcher() {
    var switcher = document.querySelector(".lang-switch");
    if (!switcher) return;
    switcher.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (btn) setLang(btn.getAttribute("data-lang"));
    });
  }

  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      var dict = window.I18N[document.documentElement.lang] || window.I18N.kk;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", (open ? dict.common.menuClose : dict.common.menuOpen) || "");
    });
  }

  function initScrollAnimations() {
    var items = document.querySelectorAll(".fade-in");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("visible");
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  function initLightbox() {
    var dialog = document.getElementById("lightbox");
    var triggers = Array.prototype.slice.call(document.querySelectorAll(".gallery-trigger"));
    if (!dialog || !triggers.length) return;

    var lightboxImage = dialog.querySelector(".lightbox-image");
    var lightboxCaption = dialog.querySelector(".lightbox-caption");
    var closeButton = dialog.querySelector("[data-lightbox-close]");
    var previousButton = dialog.querySelector("[data-lightbox-previous]");
    var nextButton = dialog.querySelector("[data-lightbox-next]");
    var currentIndex = 0;
    var returnFocus = null;

    function showImage(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      var source = triggers[currentIndex].querySelector("img");
      var figure = triggers[currentIndex].closest("figure");
      var caption = figure ? figure.querySelector("figcaption") : null;
      lightboxImage.src = source.src;
      lightboxImage.alt = source.alt;
      lightboxCaption.textContent = caption ? caption.textContent : source.alt;
    }

    function open(index) {
      returnFocus = triggers[index];
      showImage(index);
      dialog.hidden = false;
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    }

    function close() {
      dialog.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (returnFocus) returnFocus.focus();
    }

    function move(step) {
      showImage(currentIndex + step);
    }

    for (var i = 0; i < triggers.length; i++) {
      (function (index) {
        triggers[index].addEventListener("click", function () { open(index); });
      })(i);
    }

    closeButton.addEventListener("click", close);
    previousButton.addEventListener("click", function () { move(-1); });
    nextButton.addEventListener("click", function () { move(1); });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) close();
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
        return;
      }
      if (event.key !== "Tab") return;

      var focusable = dialog.querySelectorAll("button:not([disabled])");
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  // Rules live in js/validate.js (pure and unit-tested); see tests/validate.test.js.
  // validate.js is loaded only on contact.html, so look it up lazily.
  function validateField(type, value) {
    return window.ContactValidation.validateField(type, value);
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var lang = function () { return window.I18N[document.documentElement.lang] || window.I18N.kk; };

    function showError(field, msg) {
      var errorEl = form.querySelector('[data-error-for="' + field.name + '"]');
      if (errorEl) errorEl.textContent = msg || "";
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) field.setAttribute("aria-describedby", errorEl ? errorEl.id : "");
      else field.removeAttribute("aria-describedby");
    }

    function check(field) {
      var ok = validateField(field.name, field.value);
      var key = field.name === "message" ? "errMsg" : "err" + field.name.charAt(0).toUpperCase() + field.name.slice(1);
      showError(field, ok ? "" : t(lang(), "contact." + key));
      return ok;
    }

    ["name", "email", "message"].forEach(function (fieldName) {
      var field = form.elements[fieldName];
      if (!field) return;
      field.addEventListener("blur", function () { check(field); });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") check(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) status.textContent = "";

      var ok = true;
      ["name", "email", "message"].forEach(function (fieldName) {
        var field = form.elements[fieldName];
        if (field && !check(field)) ok = false;
      });
      if (!ok) return;

      window.location.href = window.ContactValidation.buildMailto(
        form.getAttribute("data-email") || "",
        t(lang(), "contact.formSubject") || "Contact",
        form.elements.name.value,
        form.elements.email.value,
        form.elements.message.value
      );

      if (status) status.textContent = t(lang(), "contact.formSent") || "";
      form.reset();
    });
  }

  function init() {
    applyLang(detectLang());
    initLangSwitcher();
    initMobileMenu();
    initScrollAnimations();
    initLightbox();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
