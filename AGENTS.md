# AGENTS.md — Instructions for AI agents

## Scope

This is a personal portfolio website for a university student (KBTU). It is a **pure static site**: HTML5 + CSS3 + vanilla JavaScript only. Never introduce React, Vite, npm packages, build steps, backends, databases, logins, cookies, analytics or external CDNs (except Google Fonts). Node.js is allowed **only** for the test suite in `tests/` (built-in `node:test`, no dependencies); it is never part of the deployed site. It must work when uploaded as-is to the `htdocs` folder of InfinityFree shared hosting. All files are UTF-8 and use relative paths only.

## File structure

```
/index.html          Home
/education.html      Education & completed subjects
/projects.html       Projects & skills
/about.html          Hobbies, achievements, extracurricular, future plans
/contact.html        Contact form + privacy statement
/404.html            Friendly error page
/css/style.css       All styles, CSS custom properties for colors/spacing
/js/i18n.js          ALL text content in kk / ru / en as one JS object
/js/main.js          Language switching, mobile menu, form UI, lightbox, animations
/js/validate.js      Pure form rules (validateField, buildMailto) — no DOM; loaded on contact.html
/assets/img/         Images (optional avatar, 3D renders, favicon)
/.htaccess           UTF-8, ErrorDocument 404, HTTPS redirect, headers
/tests/              npm test — must pass before every release
/docs/               Report, Mermaid diagrams, AI evidence (not deployed)
/README.md           Project description and deployment notes
/AGENTS.md           This file
```

## Conventions

### Content and i18n (most important)

- **All text must go in `js/i18n.js` in all 3 languages** (kk, ru, en). Never hardcode user-visible text in HTML.
- HTML elements reference strings with `data-i18n="section.key"`. Placeholders use `data-i18n-placeholder`, aria-labels use `data-i18n-aria-label`.
- Page `<title>` and `<meta name="description">` are translated via the `meta` section keyed by `data-page` on `<body>`.
- Default language is Kazakh (kk). Use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- When adding any new visible string, add it to **all three** language objects in `js/i18n.js` in the same change.
- Each page keeps a static Kazakh `<title>` and `<meta name="description">` equal to `I18N.kk.meta.<page>` (fallback without JS; checked by tests).
- `404.html` uses root-absolute paths (`/css/...`); other pages use relative paths.

### Privacy rules

- Do NOT invent facts about the site owner. Only use information the owner has provided.
- Never add grades, phone numbers, home addresses, ID numbers or document data.
- Keep the tone modest and truthful.
- The site collects no data, uses no cookies or analytics; only `localStorage` for the language choice.
- The contact form must remain client-side only (opens a `mailto:` link on valid submit).

### Code style

- Vanilla ES5-compatible JavaScript in IIFEs; no modules, no transpilation.
- CSS uses custom properties defined in `:root` in `css/style.css`; 8px spacing scale; one accent color; WCAG AA contrast.
- Mobile-first responsive: hamburger menu under 768px, usable from 360px to 1920px.
- Animations: fade-in-on-scroll only, disabled under `prefers-reduced-motion`.

### Accessibility (required on every page)

- Semantic landmarks (`header`, `nav`, `main`, `footer`), exactly one `h1`.
- Skip-to-content link, visible focus styles, full keyboard navigation.
- `aria-current="page"` on the active nav link; `aria-label` on the language switcher and hamburger button.
- Alt/aria text for every image, translated in `js/i18n.js`.

## Acceptance criteria

1. All six pages load and work when opened directly or from any static host, with only relative paths.
2. Every visible string (nav, headings, body, buttons, form labels, validation messages, footer, titles, meta descriptions, alt/aria text) exists in kk, ru and en in `js/i18n.js`.
3. Switching language updates all text, `<html lang>`, title and meta description, highlights the active language, saves to `localStorage`, and keeps the user on the same page. `?lang=kk|ru|en` overrides on load. Default is kk.
4. Language switcher is visible in the header on every page, desktop and mobile.
5. Layout is responsive 360–1920px; hamburger menu works under 768px.
6. No hardcoded personal data beyond what the owner supplied; all unfilled details remain as clearly marked `[placeholders]`.
7. Contact form validates name/email/message client-side with translated errors and opens `mailto:` on valid submit.
8. No build step, no npm dependencies, no frameworks, no CDNs other than Google Fonts, no cookies or analytics.
9. `npm test` passes (19 tests). Add a focused test for every fixed defect.

## Commands

- Preview: `python -m http.server 8000` (or `npm run dev`)
- Test: `npm test`
