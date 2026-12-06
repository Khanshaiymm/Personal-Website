# Software Engineering — TSIS #01: Vibe-Coded Personal Website

**Student:** Kaldybay Khanshaiym · **University:** KBTU, School of Information Technology and Engineering · **Major:** Information Systems
**Vibe-coding platform:** Bolt.new (free tokens, no subscription) · **Coding / review agent:** Claude Code desktop app, model Claude Opus 5.5
**Repository:** https://github.com/Khanshaiymm/Personal-Website · **Public URL:** https://khanshaiymm.great-site.net · **Final commit (deployed site files):** `b17e758` (release tag `v1.1`) · **Launch date:** 06.12.2026


---

## T1. Requirements baseline and Agile plan

### 1.1 Audience, goals, scope

| Item | Description |
|---|---|
| Target audience | KBTU teachers and classmates, internship recruiters, students I tutor at JUZ40 |
| User goals | Learn who I am and what I study in ≤ 1 minute; see evidence of skills (AI labs, projects, 3D work, certificates); contact me without searching for my details; read everything in Kazakh, Russian or English |
| In scope | 5 content pages + 404, three languages, responsive layout, AI-labs section, 3D gallery and personal photo gallery with an accessible lightbox, client-side contact form (mailto), privacy statement, deployment on InfinityFree with HTTPS |
| Constraints | Free InfinityFree hosting and subdomain, no purchases; static files only (no PHP mail — InfinityFree disables `mail()`); Bolt.new free token limit; deadline 06.12.2026 23:59:59 |
| Exclusions | No login/authentication (no private content to protect), no database, no analytics, no cookies, no blog/CMS, no grades, no ID documents |
| Risks | R1 machine-translation errors; R2 AI inventing facts about me; R3 oversharing personal data (photos, documents, other people's names); R4 broken links after upload (paths, case-sensitive filenames on Linux host); R5 site blank if JavaScript fails; R6 token limit in Bolt.new; R7 accidental similarity to a classmate's site |

### 1.2 Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Home page shows a short introduction (name, university, major, role) with a portrait, key numbers and links to all sections. |
| FR-02 | A language selector (KZ / RU / EN) is present in the header of every page. |
| FR-03 | Switching language translates all visible text, `alt`/`aria-label`/placeholder text, `<html lang>`, `<title>` and meta description, and keeps the visitor on the same page. |
| FR-04 | The chosen language is remembered across pages (`localStorage`) and can be forced with `?lang=kk|ru|en`. Default is Kazakh. |
| FR-05 | Education page lists KBTU (school, major, years), previous high school and completed subjects with a short accurate description each. |
| FR-06 | Projects page shows projects, AI course labs, a 3D-modelling gallery with an accessible lightbox, certificates and skills grouped by category. |
| FR-07 | Contact page provides an email link and a form that validates name, email and message with translated errors and opens the visitor's email app on success. |
| FR-08 | About page lists hobbies, a photo gallery, achievements, work/extracurricular activities, future plans and personality type. |
| FR-09 | Contact page contains a privacy statement describing exactly what the site stores and loads. |
| FR-10 | Unknown URLs show a translated 404 page with a way back home. |

### 1.3 Non-functional requirements

| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Usable from 360 px to 1920 px wide with no horizontal scrolling; hamburger menu below 768 px. |
| NFR-02 | Usability | Every section reachable in ≤ 2 clicks from any page; current page is highlighted in the menu. |
| NFR-03 | Accessibility | One `h1` per page, skip link, landmarks, visible focus, `aria-current`, alt text on all images, keyboard-operable menu and lightbox, `prefers-reduced-motion` respected. |
| NFR-04 | Security | HTTPS only (HTTP → HTTPS redirect); no secrets in source; user input never executed or sent to a server; mail parameters percent-encoded. |
| NFR-05 | Privacy | No cookies, no analytics; only the language choice is stored locally; no phone, address, ID numbers or grades published; images re-encoded without EXIF/GPS; other people's names and signatures blurred. |
| NFR-06 | Performance | No framework; images in WebP with explicit width/height and `loading="lazy"`; HTML+CSS+JS of a page < 200 KB (largest: projects page ≈ 130 KB incl. shared `i18n.js`). |
| NFR-07 | Maintainability | All text in one file (`js/i18n.js`); validation logic in a pure, unit-tested module; `npm test` must pass before every release. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Edge and Safari (desktop and mobile); ES5-compatible JavaScript. |

### 1.4 User stories and acceptance criteria

| Story | Acceptance criteria (Given / When / Then) |
|---|---|
| **US-01** As a teacher I want a short introduction so that I quickly know who the author is. | **AC-01** Given I open the home page, when it loads, then I see the name, KBTU, the major, a portrait and links to every section above the footer. |
| **US-02** As a Russian-speaking visitor I want to switch language so that I can read everything in my language. | **AC-02** Given any page in Kazakh, when I press RU, then all visible text, title and `<html lang>` change to Russian and I stay on the same page. **AC-03** Given I chose RU, when I open another page, then it is shown in Russian. |
| **US-03** As a recruiter I want to see completed subjects and the school so that I understand the education background. | **AC-04** Given the Education page, when it loads, then KBTU, faculty, major, years, high school and at least 6 subjects with descriptions are shown in the chosen language. |
| **US-04** As a classmate I want to see projects, AI labs and 3D work so that I can judge practical skills. | **AC-05** Given the Projects page, when I click a 3D image, then a lightbox opens with caption, can be navigated with ← / → and closed with Esc, and focus returns to the image. |
| **US-05** As a visitor I want to send a message so that I can contact the author without searching for an address. | **AC-06** Given the contact form, when I submit invalid data, then each invalid field shows a translated error and is marked `aria-invalid`. **AC-07** Given valid data, when I submit, then my email app opens with subject and body prefilled and no data is sent by the site. |
| **US-06** As a privacy-conscious visitor I want to know what data is collected so that I can trust the site. | **AC-08** Given the Contact page, when I read the privacy statement, then it states that no cookies/analytics are used, only the language is stored locally, and fonts come from Google Fonts. |
| **US-07** As a mobile user I want a readable layout so that I can browse on my phone. | **AC-09** Given a 360–390 px screen, when I open any page, then there is no horizontal scroll, no clipped heading and the menu opens with the hamburger button. |
| **US-08** As a keyboard / screen-reader user I want accessible navigation so that I can use the site without a mouse. | **AC-10** Given any page, when I press Tab first, then a "skip to content" link appears; all images have alt text in the current language. |
| **US-09** As a visitor who followed a broken link I want a helpful error page. | **AC-11** Given a non-existent URL on the host, when it loads, then a translated 404 page with a link home is shown, also for nested paths. |

### 1.5 Prioritised backlog and iterations

| # | Backlog item | Priority | Iteration |
|---|---|---|---|
| 1 | Page skeleton, shared header/footer, navigation | Must | 1 |
| 2 | i18n dictionary + language switcher (FR-02..04) | Must | 1 |
| 3 | Real content: education, subjects, projects, about | Must | 1 |
| 4 | Contact form with validation + privacy statement | Must | 1 |
| 5 | Responsive layout + hamburger menu | Must | 1 |
| 6 | 3D gallery with lightbox (Metro Station, Medieval Village) | Should | 1 |
| 7 | Translation review (RU leftovers, Kazakh grammar) | Must | 2 |
| 8 | Static fallback title/description, `<noscript>`, 404 fix, `.htaccess` | Must | 2 |
| 9 | Automated tests (`npm test`) + validation module | Must | 2 |
| 10 | More 3D work: House Interior (6 renders), Mini House (3 renders) | Should | 3 |
| 11 | Hobbies, personal photos, Elbasy medals, JUZ40 awards, ENTJ, portrait on home page | Should | 3 |
| 12 | AI course labs (CSCI1210, 7 works) + Cisco/KBTU certificates + Figma, Git, Blender skills | Should | 3 |
| 13 | Visual redesign: editorial wine/cream theme → mixed theme with dark "portfolio" bands | Could | 4 |
| 14 | Responsive polish after redesign (hero on mobile, clipped labels, long words) | Must | 4 |
| 15 | Report, UML, AI evidence, screenshots, deployment | Must | 5 |
| 16 | Self-hosted fonts and Content-Security-Policy | Could | backlog |

**Iteration 1 (Bolt.new):** generated the site from requirements and design (Bolt project memory: static HTML/CSS/vanilla JS, no build step, kk/ru/en, Inter font, minimal style inspired by karpathy.ai and mihaileric.com), filled real content, added the 3D gallery.

**Bolt.new evidence (my Bolt project "Student Portfolio Website", free plan, 01.12.2026):**

![Bolt.new: building the 3D gallery and lightbox; Bolt reported that the render files were missing instead of inventing them](screenshots/bolt/bolt-1.png)

![Bolt.new: my prompt to fix the lightbox (close with ×, Esc and background click, focus return, 16:9 thumbnails); Bolt found the root cause `.lightbox { display: grid; }` overriding `hidden`](screenshots/bolt/bolt-2.png)

![Bolt.new: version 7 saved (01.12, 22:38); then I attached village-closeup.webp because the image was broken on projects.html](screenshots/bolt/bolt-3.png)

![Bolt.new: the exact file was saved and checked (1280×720, HTTP 200) — version 8 (01.12, 22:48)](screenshots/bolt/bolt-4.png)

![Bolt.new: my prompt for the achievement cards, the portrait with "KK" fallback and the motto in three languages](screenshots/bolt/bolt-5.png)

![Bolt.new: Bolt fixed a syntax error in the Kazakh block and added JUZ40 and the cards — version 9 (01.12, 22:56); after that the free plan's monthly token limit stopped the work](screenshots/bolt/bolt-6.png)

In Bolt I worked in small prompts, one problem per prompt, and asked it to verify each change (file exists, HTTP 200, keys match in all three languages). When the free monthly token limit was reached on 1 December, I did not buy a subscription and continued the next iterations with Claude Code.
**Iteration 2 (Claude Code, review + fixes):** agentic review against these requirements; fixes listed in T6/T7; 19 automated tests added.
**Iteration 3 (Claude Code, content):** new 3D projects, hobbies and photos, awards, AI labs, certificates, skills; every addition in three languages, images converted to WebP, third-party names/signatures blurred.
**Iteration 4 (Claude Code, design):** redesign in two steps based on two visual references I chose; then defects found in the browser were fixed (see 6.5).
**Iteration 5:** documentation, UML, screenshots, release package, deployment.

There were no separate meetings with the supervisor, so I used the five checkpoints of the brief as self-review points.

| Checkpoint | Date | What changed after the self-review |
|---|---|---|
| #01 Requirements | 01.12.2026 / 05.12.2026 | Self-review: Bolt project memory held the first requirements; on 05.12 I checked them against the brief and wrote FR/NFR, user stories, acceptance criteria and the backlog. I decided what stays private (phone, address, grades, documents). |
| #02 Design | 05.12.2026 | Self-review: sitemap, wireframes, 5 UML diagrams, architecture. I replaced Playfair Display (no Kazakh letters ә, қ, ң, ө) with Prata, Cormorant Garamond and IBM Plex Mono, and fixed the mobile order of the hero. |
| #03 Prototype | 01.12.2026 / 05.12.2026 | Self-review of Bolt version 9 and the local version: fixed Russian/English leftovers, the misspelt name, empty titles without JavaScript, 404 paths and 7 duplicate images; listed the risks. |
| #04 Quality | 05.12.2026 | Self-review: 19 automated tests, browser check of 6 pages × 3 languages × 3 widths, agentic review A1–A10. The browser check found 15 clipped headings and a hidden hero; all were fixed and re-checked. |
| #05 Launch | 06.12.2026 | Self-review on the public URL: M01–M11. Found the upload in htdocs/htdocs (moved), a clipped 404 heading (fixed) and made the hero word smaller; final commit b17e758, tag v1.1. |

---

## T2. Content, privacy and ethical review

### 2.1 Content inventory (all three languages)

| Content | kk / ru / en | Source / owner |
|---|---|---|
| Name, introduction, motto, role notes on home page | ✔ ✔ ✔ | Written by me |
| KBTU (SITE), major Information Systems, 2024–2028; Specialized School-Gymnasium No. 90 | ✔ ✔ ✔ | My own education facts |
| 8 completed subjects + descriptions (ADS, PP1, PP2, OOP, 3D Modelling, Linear Algebra, IT Infrastructure and Networks, CSCI1210 AI) | ✔ ✔ ✔ | My courses; descriptions written by me |
| 7 AI labs (CSCI1210): Dry Bean MLP, Fashion-MNIST, fuzzy tip advisor, spoken digits (MFCC), genetic algorithm route, ACO, SICK → Kazakh NLP | ✔ ✔ ✔ | My own course notebooks; only results recorded in my notebooks are quoted |
| Certificates "Introduction to Modern AI" and "Prompt Like an Engineer" (Cisco Networking Academy, KBTU) | ✔ ✔ ✔ (text only) | My certificates; PDFs not published |
| Smart Campus Room Checker, this website | ✔ ✔ ✔ | My course projects (Bolt.new) |
| 15 renders: Metro Station (3), Medieval Village (3), House Interior (6), Mini House (3) | captions + alt in all 3 | **Created by me in 3ds Max** for the KBTU 3D Modelling course; © me |
| Skills (programming, AI, web, 3D incl. Blender, Figma, Git, networking) | ✔ ✔ ✔ | Self-assessment |
| 9 hobbies, 6 achievements, work at JUZ40, plans, ENTJ type | ✔ ✔ ✔ | My own experience |
| Portrait (home page) | alt in all 3 | Photo of me, published by my choice |
| 6 personal photos: mountains ×2, Japanese café, conical hat, Harry Potter box set, bowling alley | captions + alt in all 3 | **Taken by me / of me**; bowling photo: names of other players on the score screens **blurred**; the person in the bowling photo is seen from behind and not identifiable |
| 4 award images: Elbasy medals (objects), JUZ40 gratitude letter, "Апта үздігі" card, "Үздік куратор" card | captions + alt in all 3 | My awards; **signatures and names of other people blurred**; no ID numbers, no grades |
| Two cinema photos (film frames on screen) | — | **Not published** (copyrighted film frames); cinema mentioned in text only |
| Icons (hobby/award SVGs, favicon) | — | Inline SVG written for this site; no third-party icon set |
| Fonts Prata, Unbounded, Cormorant Garamond, IBM Plex Mono, Inter | — | Google Fonts, SIL Open Font License 1.1 |

All photos were re-encoded to WebP with Pillow, which removes camera metadata (EXIF/GPS). JUZ40 is named only as my employer/award issuer, without logos. No other person's face or name is published, so no third-party permission is needed.

### 2.2 Personal data classification

| Detail | Class | Reason |
|---|---|---|
| Full name, university, major, years, school | Public | Needed for the assignment |
| Subjects, skills, projects, AI labs, 3D work, certificate titles | Public | Evidence of skills |
| Hobbies, achievements, employer (JUZ40), personality type | Public | Chosen by me |
| Email address | Public (deliberate) | Single contact method; no phone needed |
| Portrait and personal photos | Public (deliberate) | Chosen by me; places not named; EXIF/GPS removed |
| Award letters/cards from JUZ40 | Public (deliberate, reviewed) | They are recognition letters, not identity documents or grades; third-party signatures and names blurred. If the teacher counts them as "documents", they can be removed by deleting 3 `<figure>` blocks (text descriptions stay) |
| Phone, home address, student ID, IIN, certificate IDs | Omitted | Private identifiers (forbidden by brief) |
| Grades, GPA, transcripts | Omitted | Forbidden by brief |
| Names/photos of students I teach, other players' names | Omitted / blurred | Other people's data |

### 2.3 Privacy and ethical risk assessment

| Risk | Assessment | Mitigation |
|---|---|---|
| Oversharing | Medium — a portfolio pushes towards "more is better" | Classification table above; blurred names/signatures; test T13 fails if a phone number pattern appears in the source |
| Copyright | Low | All renders and photos are mine; film frames excluded; fonts OFL; no stock images; Bolt.new default `og:image` removed |
| False claims | Medium — AI tends to embellish | Every fact came from me or my files (certificates, notebooks); modest wording; numbers on the home page (6 achievements, 7 AI works) are counted from the site content |
| Plagiarism / similarity | Medium — a classmate's site was suggested as a source | The agent refused to copy code, design or structure from another student's site (AI Evidence, Exchange 4); my design comes from my own visual references |
| Bias in generated text | Low–medium | I read every string in all three languages; T04 detects untranslated Kazakh in Russian and Cyrillic in English |
| Account security | Medium | Strong unique passwords + 2FA on GitHub, Bolt.new, InfinityFree and email; no credentials in the repo; `.htaccess` blocks repo files on the host |
| Spam to published email | Medium | Accepted; Gmail spam filtering; form sends nothing itself |

**Contact method:** one email link and a mailto form. No phone, no address, no messenger IDs.

---

## T3. Software design and UML

### 3.1 Sitemap

```
/ (index.html) ─ Home: hero (portrait, key numbers) · intro · 3D preview · sections · "Let's work together"
├── education.html ─ University · School · Completed subjects
├── projects.html  ─ 01 Projects · 02 AI labs (#ai) · 03 3D modelling (#modeling, lightbox) · 04 Skills & certificates
├── about.html     ─ 01 Hobbies + photos · 02 Achievements + award images · 03 Work · 04 Plans · 05 Personality (lightbox)
├── contact.html   ─ 01 Email · 02 Message form · 03 Privacy statement
└── 404.html       ─ Not found (served by .htaccess for any missing URL)
Every page: dark header [name | nav | KZ RU EN] · main · dark footer
```

### 3.2 Low-fidelity wireframes

I drew the home page as grey boxes before styling it. Inner pages follow the same frame: heavy page title, outlined section number with a small label, script section title, then cards or galleries.

![Wireframe, desktop (768 px and wider)](wireframes/desktop.png)

![Wireframe, mobile (below 768 px)](wireframes/mobile.png)

### 3.3 UML (editable Mermaid source in `docs/diagrams/`)

| File | Diagram |
|---|---|
| `use-case.mmd` | Use-case diagram, UC-01…UC-12 (visitor and owner) |
| `sequence-language-switch.mmd` | Sequence: page load and language switch (US-02) |
| `sequence-contact-form.mmd` | Sequence: contact form validation and mailto (US-05) |
| `components.mmd` | Component diagram: pages, scripts, styles, images, tests, external services |
| `class-modules.mmd` | Class diagram: `I18N`, `Main`, `ContactValidation`, `Lightbox` |

**Figure 1. Use-case diagram**

{{mermaid:use-case.mmd}}

**Figure 2. Sequence diagram — loading a page and switching language**

{{mermaid:sequence-language-switch.mmd}}

**Figure 3. Sequence diagram — sending a message**

{{mermaid:sequence-contact-form.mmd}}

**Figure 4. Component diagram**

{{mermaid:components.mmd}}

**Figure 5. Class diagram of the JavaScript modules**

{{mermaid:class-modules.mmd}}

### 3.4 Architecture

- **Structure:** six static HTML pages share the same header/footer markup. Pages contain structure only; each text node has a `data-i18n="section.key"` attribute (also `data-i18n-alt`, `data-i18n-aria-label`, `data-i18n-placeholder`).
- **Content:** `js/i18n.js` holds one object `window.I18N` with identical key trees for `kk`, `ru`, `en` (content separated from presentation).
- **Behaviour:** `js/main.js` (IIFE, ES5) — `detectLang` (`?lang=` → `localStorage` → `kk`), `applyLang` (text, alt, aria-label, placeholder, `<html lang>`, title, description, `aria-pressed`), mobile menu, scroll animations, lightbox (`<dialog>`, arrows, Esc, focus return), form UI. `js/validate.js` holds the pure rules (`validateField`, `buildMailto`) shared by the browser and the Node tests; `main.js` looks it up lazily because it is loaded only on the contact page.
- **Presentation:** one `css/style.css` with custom properties (palette wine `#7a1f24`, cream `#f7f1e8`, ink `#151112`, red `#d7353d`), dark full-bleed bands made with CSS only (`box-shadow` + `clip-path`, no extra wrapper markup), responsive grid, `prefers-reduced-motion`.
- **Navigation:** the same 5-item menu on every page with `aria-current="page"`; language buttons stay on the current page, so the visitor is never lost.
- **Storage:** only `localStorage["portfolio-lang"]`. No cookies, database or server code.
- **Hosting:** InfinityFree Apache; `.htaccess` sets UTF-8, the 404 page, HTTPS redirect, security headers and blocks repo files.

### 3.5 Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off |
|---|---|---|---|
| D1 | Client-side i18n with one dictionary file instead of three copies of each page | `/kk/ /ru/ /en/` static copies (generated) | ✔ one place to edit, no build step, instant switch. ✖ text depends on JavaScript (mitigated: static Kazakh title/description + `<noscript>` notice); search engines index Kazakh only. |
| D2 | `mailto:` form instead of a server-side form | PHP `mail()` (disabled on InfinityFree), third-party form service | ✔ no data stored, no third party, nothing to secure. ✖ visitor needs an email app; no delivery confirmation. |
| D3 | Google Fonts with Cyrillic-ext (Prata, Unbounded, Cormorant Garamond, IBM Plex Mono, Inter). Playfair Display was rejected because it lacks ә, қ, ң, ө | Self-hosted fonts, system fonts | ✔ correct Kazakh letters in every style. ✖ one external request to Google — disclosed in the privacy statement; self-hosting is in the backlog. |
| D4 | Validation rules extracted to `js/validate.js` | Keep inside `main.js` | ✔ the same code is unit-tested and shipped. ✖ one more script tag on the contact page. |
| D5 | Redesign done only in CSS + small markup changes (dark bands via `box-shadow`/`clip-path`, outlined numbers via `-webkit-text-stroke`) | Rewrite pages with a CSS framework (Bootstrap/Tailwind) | ✔ no dependencies, i18n and tests untouched (19/19 still pass). ✖ hand-written CSS grew to ≈ 34 KB and needed manual responsive fixes (6.5). |
| D6 | Original design from my own references, not from a classmate's site | Reuse layout of a similar student site | ✔ complies with "Do not copy"; ✖ more design work. |

### 3.6 Reuse and licences

| Component | Licence |
|---|---|
| Prata, Unbounded, Cormorant Garamond, IBM Plex Mono, Inter (Google Fonts) | SIL Open Font License 1.1 |
| Code generated with Bolt.new and edited by me / Claude Code | MIT (see `LICENSE`) |
| 3D renders, photos and personal text | © Kaldybay Khanshaiym, all rights reserved (see `LICENSE`) |
| Node.js built-in test runner (dev only) | MIT (Node.js) |
| Mermaid (renders diagrams in this report only, not part of the site) | MIT |

No npm packages are used by the site (`package.json` has no dependencies).

---

## T4. Vibe-coded implementation

- **Platform:** Bolt.new (free tier) generated the first version from my requirements (Bolt project memory in `.bolt/memory.md`); Claude Code continued in the same repository. Prompts and responses: `03_AI_Evidence.pdf`. Screenshots of my Bolt chat (versions 7–9, free token limit): section 1.5.
- **Code:** semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `dialog`, `footer`), one CSS file with custom properties, vanilla JS. Content separated in `js/i18n.js`.
- **Repository:** `README.md` (run, test, deploy), `AGENTS.md` (scope, conventions, acceptance criteria for agents), `LICENSE`, `docs/` (report, diagrams, screenshots), `tests/`.
- **Clean-up after generation:** removed 7 duplicate images (`* copy.webp` — byte-identical, unused), Bolt default `og:image`/Twitter tags pointing to bolt.new, hard-coded English labels, the unused avatar image and its inline `onerror` handler; fixed the misspelled name `Khanhsaiym`. No secrets or unnecessary packages found.

---

## T5. Three-language experience

- Complete kk / ru / en for content, navigation, buttons, form labels, placeholders, validation messages, alt text, aria-labels, titles and meta descriptions (tests T01–T06 prove key parity and no empty strings).
- Switching is available in the header of every page (in the hamburger menu on mobile) and keeps the current page (FR-03); the choice persists (FR-04).
- `<html lang>` is updated on switch; all files are UTF-8 (`<meta charset="UTF-8">`, `AddDefaultCharset UTF-8`).
- Kazakh letters ә ғ қ ң ө ұ ү һ і render in every font used (all have the Cyrillic-ext subset) — see screenshots in 8.2 (local); on the deployed site: see the deployed screenshots in 8.2.
- **Translation review done by me:** RU hobbies were left in Kazakh → translated; RU achievements mixed English (`Letter of Gratitude`) → translated; Kazakh `оқимен айналысамын` → `оқимын`; section labels were English in every language → translated. Proper names of awards («Апта үздігі», «Елбасы — Табыстың жеті бағыты») stay in Kazakh with a translation in brackets. T04 fails if Kazakh-only letters appear in Russian text (except an explicit allow-list of proper names) or Cyrillic in English text.

---

## T6. Testing, security and quality

### 6.1 Automated tests (`npm test`, Node built-in runner, 19 tests)

```
✔ T01 every language has exactly the same keys
✔ T02 no translation is empty or a leftover placeholder
✔ T03 every data-i18n key used in HTML exists in all languages
✔ T04 Kazakh text uses Kazakh letters; Russian text contains no untranslated Kazakh
✔ T05 every page has translated title and meta description in all languages
✔ T06 form validation messages exist in all languages
✔ T07 each page declares UTF-8, Kazakh default language, viewport and a static title
✔ T08 each page has one h1, a skip link, landmarks and a 3-button language switcher
✔ T09 navigation marks exactly the current page with aria-current
✔ T10 every internal link, image and script points to an existing file
✔ T11 every image has an alt attribute and a translated alt key
✔ T12 only Google Fonts is loaded from outside the site
✔ T13 contact form fields are labelled and length-limited; no secrets or phone numbers
✔ T14 404 page uses root-absolute paths and .htaccess wires it up with HTTPS redirect
✔ T15 no duplicate or unreferenced images are shipped
✔ T16 name: required, 2–80 characters, trimmed
✔ T17 email: accepts normal addresses, rejects malformed ones
✔ T18 message: 10 to 2000 characters after trimming
✔ T19 mailto link percent-encodes user input (no header injection)
ℹ tests 19 · pass 19 · fail 0
```

T04 failed on its first run (Russian text contains the award name «Апта үздігі»); I decided it is a proper name and added it to an explicit allow-list. The suite was re-run after every content and design change in iterations 3–5 (always 19/19).

### 6.2 Browser checks (local, Claude Code built-in browser and Microsoft Edge headless, Chromium)

| ID | Check | Result |
|---|---|---|
| B01 | 6 pages × 3 languages via `?lang=`: `<html lang>`, title, empty `data-i18n` nodes, images without alt, active button | 18/18 pass, 0 empty nodes |
| B02 | Contact form, RU, 375 px: invalid name/email/message | 3 translated errors, 3 × `aria-invalid="true"` |
| B03 | 6 pages × 3 languages × widths 360 / 768 / 1280 px: page `scrollWidth` vs viewport, and every `h1`, `h2`, `h3`, section label, hero word and CTA title for clipped text | 54/54 pass after fixes in 6.5 (first run: 15 failures) |
| B04 | Lightbox on About: click on the bowling photo | opens with the correct image (index 5 of 10) |
| B05 | Keyboard on Projects (EN): Tab → skip link; Enter on first render → lightbox opens with focus inside; → shows next render; Esc closes; focus returns to the trigger | Pass |

### 6.3 Manual tests (local and deployed)

| ID | Test | Expected | Local | Deployed |
|---|---|---|---|---|
| M01 | Navigate all menu links from every page | correct page, `aria-current` moves | Pass | Pass: every page has the same 5 links, `aria-current` on the right one |
| M02 | Switch KZ→RU→EN on Projects, then open About | About in EN | Pass | Pass (`lang=en` after switching on Projects) |
| M03 | Open `/?lang=ru` | Russian | Pass | Pass |
| M04 | 360 / 768 / 1280 / 1920 px | no overflow, hamburger < 768 | Pass (B03) | Pass at 360, 768, 1280 (no horizontal scroll, hamburger at 360); 1920 not checked on host |
| M05 | Keyboard only: Tab → skip link, menu, lightbox ← → Esc | all operable, focus visible and returned | Pass (B05) | Pass: Tab → skip link; Enter opens lightbox, focus on Close, → next photo, Esc closes, focus returns |
| M06 | Valid form submit | email app opens with subject/body | Pass (T19: link built correctly) | Pass: empty form shows 3 Russian errors; valid form builds the `mailto:` link, shows the thank-you text and resets |
| M07 | `http://` URL | redirected to `https://` | n/a | Pass: `http://…/education.html` opened as `https://…/education.html` |
| M08 | `/does-not-exist/deep/page` | styled 404 with working links | n/a (local server has no `.htaccess`) | Pass: status 404, styled page, all links absolute (`/css/…`, `/index.html`) |
| M09 | Firefox, Edge, Safari/iOS, Chrome/Android | same rendering | Edge + Chromium pass | Chromium pass; Firefox and Safari/iOS not tested on the host |
| M10 | Kazakh letters render correctly | ә ғ қ ң ө ұ ү һ і visible | Pass (screenshots) | Pass (deployed screenshots) |
| M11 | JavaScript disabled | Kazakh title + 3-language notice | Pass in static HTML (T07) | Pass: served HTML of all 5 pages contains the `<noscript>` notice |

**User test with another person:** `[FILL: "classmate A", date, device; tasks: find my major, switch to Russian, open the 3D gallery, send me a message; observed problems and what I changed]`.

### 6.4 Requirements traceability

| AC | Requirement | Tests | Result |
|---|---|---|---|
| AC-01 | FR-01 | T07, T08, M01, screenshots | Pass |
| AC-02 | FR-02, FR-03 | T01, T03, T05, T08, B01, M02 | Pass |
| AC-03 | FR-04 | M02, M03 | Pass (local) |
| AC-04 | FR-05 | T03, B01 | Pass |
| AC-05 | FR-06, NFR-03 | T11, B04, B05, M05 | Pass (local) |
| AC-06 | FR-07 | T06, T16–T18, B02 | Pass |
| AC-07 | FR-07, NFR-04 | T19, M06 | Pass (T19, M06 deployed) |
| AC-08 | FR-09, NFR-05 | T12, review of `privacyText` | Pass |
| AC-09 | NFR-01 | B03, M04 | Pass |
| AC-10 | NFR-03 | T08, T11, B05 | Pass |
| AC-11 | FR-10 | T14, M08 | Pass (T14, M08 deployed) |

### 6.5 Defects found and corrected

| Defect | Severity | Fix | Verified by |
|---|---|---|---|
| RU hobbies shown in Kazakh | High (incomplete translation) | Translated | T04 |
| English section labels in kk/ru | Medium | Moved to `label.*` keys | T03, B01 |
| Title "Portfolio" and empty description before JS / without JS | Medium | Static kk title/description | T07 |
| Blank page with JS disabled, no explanation | Medium | `<noscript>` notice in 3 languages | T07 |
| 404 page broken for nested URLs | Medium | Root-absolute paths | T14 |
| No `.htaccess` (no 404, no HTTPS redirect) | High | Added | T14 |
| Bolt.new `og:image` advertising bolt.new | Low | Removed | T12 |
| Duplicate images uploaded twice | Low | Deleted | T15 |
| No max length on form fields | Low | `maxlength` + rule in `validate.js` | T13, T16, T18 |
| Name misspelt `Khanhsaiym` | Medium | `Khanshaiym` | review |
| `main.js` crashed on pages without `validate.js` | High | lazy lookup of `window.ContactValidation` | browser console, all pages |
| Redesign: giant "PORTFOLIO" word hidden under the sticky header | High | removed negative top margin of the hero | screenshot |
| Redesign: red circle behind the portrait covered notes and buttons | High | circle sized to the photo, `isolation: isolate`, notes/buttons above it | screenshot |
| Redesign, mobile: name overlapped the note columns | High | mobile hero re-ordered with CSS grid areas | B03, screenshot |
| Redesign: outlined section labels clipped ("3D модельдеу" cut off) in 15 page/language combinations | Medium | only the number is outlined; label text small and wrapping | B03 |
| Long words (`ОБРАЗОВАНИЕ`, `конфиденциальности`) overflowed at 360 px | Medium | smaller min font size, `overflow-wrap`/`hyphens` | B03 |
| Page title touched the header on inner pages | Low | top margin on first `h1` | screenshot |
| New photo not visible for the user | — (not a code defect) | browser cache; reload with Ctrl+F5 | B04 |

### 6.6 Security and dependability review

| Area | Status |
|---|---|
| HTTPS | Free InfinityFree SSL, active on 06.12.2026; `.htaccess` redirects HTTP → HTTPS |
| Input validation | Client-side only, because no input reaches a server; values are only percent-encoded into a `mailto:` link (T19); text is inserted with `textContent`, never `innerHTML` |
| Secrets | None needed; T13 scans sources; `.htaccess` denies `README.md`, `AGENTS.md`, `package.json` etc. if uploaded |
| Authentication | Not implemented (no private content) — no fake login page |
| Headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` (if `mod_headers` is enabled on the free plan) |
| Graceful failure | 404 page; `<noscript>`; `localStorage` access wrapped in `try/catch`; validation module looked up lazily |
| Backup | Git repository https://github.com/Khanshaiymm/Personal-Website, tags `v1.0` (first upload) and `v1.1` (final), release archive `release/htdocs-v1.0.zip` |

---

## T7. Repository, AI workflow and agentic code review

- AI exchanges with exact prompts and complete responses: `03_AI_Evidence.pdf` (7 Claude Code exchanges + Bolt.new record).
- Context engineering: the agent was given the assignment PDF, the Bolt project with `AGENTS.md` (scope, conventions, acceptance criteria), `.bolt/memory.md`, the repository map and the relevant files; for content it got my own files (certificates PDF, notebooks, photos) instead of descriptions.

### Agentic review (Claude Code, Claude Opus 5.5) — findings and my decisions

| # | Suggestion | Decision | Reason / evidence |
|---|---|---|---|
| A1 | Russian hobbies and parts of achievements are not translated | **Accepted** | Confirmed on `about.html?lang=ru`; fixed; T04 guards it |
| A2 | Add static `<title>`/description and `<noscript>` because all text is injected by JS | **Accepted** | Before: tab title "Portfolio"; T07 |
| A3 | Add `.htaccess` with 404, UTF-8 and HTTPS redirect; make 404 links root-absolute | **Accepted** | T14 |
| A4 | Extract validation into a pure module and unit-test it | **Accepted** | T16–T19 |
| A5 | "Russian text must contain no Kazakh letters" (test T04) | **Corrected** | Award names are proper names; kept the rule with an explicit allow-list |
| A6 | Rebuild the site as generated per-language static pages with a Node build step | **Rejected** | Breaks the "upload as-is to htdocs" constraint in `AGENTS.md`; mitigated by A2 |
| A7 | Add a strict Content-Security-Policy header | **Deferred** | Needs testing on the free host and Google Fonts allow-listing; the inline `onerror` that blocked it is gone; next improvement |
| A8 | Self-host fonts | **Deferred** | Privacy gain; disclosed in the privacy statement meanwhile |
| A9 | Use another student's published site as a source of logic and layout (my request) | **Rejected by the agent, agreed by me** | Brief: "Do not copy"; general patterns were re-done in my own style instead |
| A10 | Blur other players' names on the bowling score screens and third-party signatures on award letters | **Accepted** | NFR-05; checked the images before publishing |

---

## T8. Deployment, launch evidence and reflection

### 8.1 Deployment steps (InfinityFree)

1. Create a free InfinityFree account and a free subdomain (e.g. `<studentid>.free.nf`). No purchases.
2. Control panel → SSL/TLS → issue the free certificate; wait until it is active.
3. Online File Manager (or FTP) → `htdocs/` → upload the contents of `release/htdocs-v1.0.zip` (`index.html`, `education.html`, `projects.html`, `about.html`, `contact.html`, `404.html`, `.htaccess`, `css/`, `js/`, `assets/`). Do **not** upload `docs/`, `tests/`, `package.json`, `.bolt/`.
4. Open `https://<subdomain>/` and run manual tests M01–M11 on the public URL.
5. The release is tagged in Git: `v1.0` (first upload), `v1.1` (final version, smaller hero word and 404 spacing).

### 8.2 Launch evidence

| Item | Value |
|---|---|
| Public URL | https://khanshaiymm.great-site.net |
| Final commit | `b17e758` — last commit that changed the site files; the uploaded files are byte-identical to the repository (checked 06.12.2026). Later commits change only `docs/`. |
| Release tag / archive | `v1.1` (final; `v1.0` = first upload) / `release/htdocs-v1.0.zip` |
| Launch date | 06.12.2026 |
| Backup mirror | https://khanshaiymm.github.io/Personal-Website/ (GitHub Pages; not the submitted URL) |
| Screenshots (deployed) | below |
| Hosting limitations | InfinityFree free plan: no outgoing PHP mail, daily hit limits, possible "security check" page on first visit, `mod_headers` may be ignored, SSL setup can take up to ~1 hour |

**Deployed screenshots (https://khanshaiymm.great-site.net, 06.12.2026):**

![Deployed home page, Kazakh, desktop](screenshots/deployed-home-kk.jpg)

![Deployed home page, Russian, mobile 360 px](screenshots/deployed-home-ru-mobile.jpg)

![Deployed Education page, Kazakh](screenshots/deployed-education-kk.jpg)

![Deployed 404 page for /does-not-exist/deep/page](screenshots/deployed-404-kk.jpg)

**Local screenshots (Microsoft Edge, before deployment):**

![Home page, Kazakh, desktop 1280 px](screenshots/home-kk-desktop.png)

![Home page, Russian, mobile 375 px](screenshots/home-ru-mobile.png)

![Education page, Kazakh, desktop](screenshots/education-kk-desktop.png)

![About page, English, desktop](screenshots/about-en-desktop.png)

![Contact page, English, desktop](screenshots/contact-en-desktop.png)

![404 page, Kazakh](screenshots/404-kk-desktop.png)

### 8.3 Reflection

In Bolt.new I started by describing the site I wanted (Bolt saved these requirements in its project memory): a static personal website in Kazakh, Russian and English, without a build step, so that the files could be uploaded to InfinityFree as they are. Bolt quickly produced a working skeleton with a shared header, a language switcher, a dictionary file and a 3D gallery. I improved it with short, specific prompts, for example to fix the lightbox and a missing render, until the free monthly tokens ran out on 1 December. At first this looked almost finished, but when I started checking it carefully I saw how much was still wrong. The Russian version still had hobbies in Kazakh, achievements were half in English, section labels were in English in all three languages, my name was misspelt, and the page metadata still advertised bolt.new. Without JavaScript the pages were blank. The first output was a good start, not a result.

The biggest change from the first prompt to launch was the way I worked. In the second iteration I gave Claude Code the assignment PDF, the repository and the AGENTS.md file with my constraints, and asked it to review the site against my requirements. Some suggestions I accepted (translations, static titles, .htaccess, a separate validation module with unit tests). I corrected one: the test that forbids Kazakh letters in Russian text was too strict, because award names are proper names. I rejected the idea of rebuilding the site with a build step, because it broke my "upload as-is" constraint. When I asked the agent to take ideas from another student's website, it refused and explained the "Do not copy" rule. I agreed, and I am glad, because a similar site could fail both of us.

After that I filled the site with my real content: four 3D projects from my 3ds Max course, seven AI labs from CSCI1210, my certificates, hobbies, JUZ40 awards and personal photos. Here I learned that privacy is a design task too. I removed photos of film frames because of copyright, blurred other people's names on bowling score screens and signatures on award letters, and re-encoded all photos so that GPS data is removed. I kept my phone, address and grades off the site.

I verified the work in several ways. Nineteen automated tests check translation keys, empty strings, untranslated text, links, alt text, the 404 setup and the form rules; I ran them after every change. In the browser I checked six pages in three languages at 360, 768 and 1280 pixels. This was useful: after the redesign the first check found fifteen cases of clipped headings and a hero section that was hidden under the header on desktop and overlapping on mobile. I also tested the lightbox with the keyboard only. `[FILL: what the other person found in the user test.]`

Some limitations remain. The text depends on JavaScript, so search engines mostly see the Kazakh title. Fonts are loaded from Google, which I disclose in the privacy statement. The contact form needs an email app, and the free hosting may show a security-check page and may ignore security headers.

My next improvement would be to self-host the fonts and add a Content-Security-Policy, and then to add links to my GitHub projects. The main lesson for me is that AI can write code quickly, but I am still responsible for every fact, translation and image on the site, and only careful checking makes the result trustworthy.
