# Project memory

## Product intent & audience

- Personal portfolio website for a university student at KBTU.
- Audience: peers, faculty, potential employers/contacts.
- Content tone: modest and truthful. No invented facts; personal details currently placeholder text in brackets to be filled in later.

## Brand personality & voice

- Professional, restrained, sincere, student-appropriate.
- Neutral, factual phrasing across three languages; avoid hype and superlatives.

## Visual design & UX direction

- Minimal aesthetic inspired by karpathy.ai and mihaileric.com: generous whitespace, restrained palette, one accent color (green), readable typography.
- Single Google Font supporting Kazakh Cyrillic (e.g. Inter or Montserrat).
- Initials avatar / simple placeholder shapes only; no stock photos of people.
- Mobile-first responsive layout, 360px–1920px; hamburger menu below 768px.
- Subtle fade-in-on-scroll animations; disabled under `prefers-reduced-motion`.
- Shared header (name + nav + language switcher) and footer across all pages.
- Accessible: semantic landmarks, one `h1` per page, skip link, visible focus, keyboard nav, `aria-current="page"`, `aria-label` on switcher/menu controls, translated `alt` text, WCAG AA contrast.

## Decisions, constraints & rationale

- Pure static site: HTML5 + CSS3 + vanilla JS only. No React, Vite, Node, npm, build step. Files must work as-is in InfinityFree `htdocs`.
- No backend, database, login, or analytics. Only Google Fonts as external CDN.
- All files UTF-8; relative paths only.
- i18n architecture: all strings live in one object in `js/i18n.js` for kk, ru, en; HTML uses `data-i18n="key"`. Switching updates text, `<html lang>`, `<title>`, meta description, active highlight, `localStorage`, and supports `?lang=` query param. Default language: Kazakh with correct Kazakh letters.
- Contact form uses client-side validation with translated messages; on valid submit opens `mailto:` with prefilled content (no backend).
- Privacy stance: no data collection, no cookies/analytics; localStorage only for language choice; stated on Contact page.
- 404 page provided; requires one-line `.htaccess` rule for InfinityFree deployment.
- File structure: `index.html`, `education.html`, `projects.html`, `about.html`, `contact.html`, `404.html`, `css/style.css`, `js/i18n.js`, `js/main.js`, `assets/img/`, `README.md`, `AGENTS.md`.

## Open questions & assumptions

- All personal details (name, faculty, major, years, school, subjects, projects, skills, hobbies, achievements, extracurricular, future plans, email, GitHub, LinkedIn, Telegram) are still placeholders pending user input — to be filled in `js/i18n.js` across all three language sections plus contact links on contact page.
- Assumption: a single Google Font variant covers all three scripts acceptably; verify Kazakh Cyrillic rendering once real text is added.
- InfinityFree `.htaccess` 404 behavior to be confirmed during deployment.