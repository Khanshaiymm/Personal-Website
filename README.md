# Personal Portfolio (static, trilingual)

A personal portfolio website for a KBTU student, built as a pure static site: HTML5 + CSS3 + vanilla JavaScript. No frameworks, no build step, no backend. Content is available in Kazakh (default), Russian and English.

## Structure

```
/index.html          Home
/education.html      Education & completed subjects
/projects.html       Projects & skills
/about.html          Hobbies, achievements, work/extracurricular, future plans
/contact.html        Contact form + privacy statement
/404.html            Friendly error page
/css/style.css       All styles (CSS custom properties)
/js/i18n.js          All text content in kk / ru / en as one JS object
/js/main.js          Language switching, mobile menu, form UI, lightbox, animations
/js/validate.js      Pure contact-form rules (shared by browser and tests)
/assets/img/         Images (portrait, 3D renders, personal photos, favicon)
/.htaccess           InfinityFree: UTF-8, 404 page, HTTPS redirect, security headers
/README.md           This file
/AGENTS.md           Conventions for AI agents
/LICENSE             MIT for code; renders and personal text all rights reserved
/package.json        Dev tooling ONLY (preview + tests) — not part of the site
/tests/              Automated checks (Node built-in test runner) — not uploaded
/docs/               Report, Mermaid diagrams, screenshots, AI evidence, demo file — not uploaded
/release/            htdocs-v1.0.zip — the exact files to upload (git-ignored, built locally)
```

## Features

- Three languages (kk / ru / en) with a switcher in the header on every page.
- Language choice saved in `localStorage`; `?lang=kk|ru|en` URL parameter also supported.
- Page `<title>` and `<meta name="description">` are translated too.
- Mobile-first responsive layout, hamburger menu under 768px.
- Accessible: skip link, semantic landmarks, one `h1` per page, `aria-current` on the active nav link, visible focus styles, `prefers-reduced-motion` support.
- Contact form validates client-side (name, email, message) with translated error messages and opens a `mailto:` link with the message prefilled. The site sends nothing itself and collects no data.
- No cookies, no analytics, no tracking.

## Run locally

**package.json is only for preview; upload only `*.html`, `css/`, `js/`, `assets/` to InfinityFree htdocs.**

With npm installed, run the preview server:

- `npm run dev` (serves the folder at http://localhost:5173)

Without npm, any tiny static server works from the project folder:

- Python: `python3 -m http.server 8000`
- PHP (as on InfinityFree): `php -S localhost:8000`

Then open the shown localhost address. (Opening `index.html` directly in a browser also works.)

## Test

Requires Node.js 18+ (no packages to install):

```
npm test
```

19 tests check: identical keys in kk/ru/en, no empty strings, every `data-i18n` key exists,
no Kazakh left in Russian text, page structure and accessibility basics, links and images
resolve, only Google Fonts is external, `.htaccess`/404 setup, and the form validation rules.

## Deploy to InfinityFree

1. Log in to the InfinityFree control panel and open your account's file manager (or connect via FTP).
2. Issue the free SSL certificate in the control panel **first** — `.htaccess` redirects HTTP to HTTPS.
3. Upload into `htdocs/` only: the six `*.html` files, `.htaccess`, `css/`, `js/`, `assets/` (= the contents of `release/htdocs-v1.0.zip`). Do not upload `docs/`, `tests/`, `package.json`, `.bolt/`.
4. No PHP, database or configuration is required — it is a fully static site.

`404.html` uses root-absolute paths (`/css/style.css`), so it works for nested missing URLs too
(it does not render correctly when opened from the local file system — that is expected).

## Editing content

All text lives in `js/i18n.js` in three language sections (kk / ru / en). Edit it there to update any wording in all languages at once. The contact email is set in `contact.html` (the link and the form's `data-email` attribute).
Run `npm test` after every content change.

## Documentation (TSIS #01)

- `docs/01_Report.md` — report (requirements, backlog, ethics, design, UML, traceability, tests, launch, reflection)
- `docs/03_AI_Evidence.md` — AI exchanges with exact prompts and complete responses
- `docs/04_Demo.txt` — public URL, final commit, limitations
- `docs/diagrams/*.mmd` — editable Mermaid sources: use-case, two sequence diagrams, component, class
- `docs/screenshots/` — local screenshots used in the report

Build the PDFs (needs Python package `markdown` and Edge or Chrome):

```
python docs/build_pdf.py
```
