# Mehedi Hasan — Engineering Portfolio

Source for **[mehedithedue.github.io](https://mehedithedue.github.io/)**, the personal portfolio of Mehedi Hasan,
a backend and applied AI engineer. The site presents selected projects and a technical case study on building
an LLM-powered Text-to-SQL system with schema retrieval, controlled tool calling and SQL guardrails.

It is a static site: hand-written HTML and CSS with a small amount of vanilla JavaScript.
There is no framework, no build step and no dependencies to install.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Run locally](#run-locally)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Accessibility and performance](#accessibility-and-performance)
- [Design system](#design-system)
- [Adding a case study](#adding-a-case-study)
- [Content and confidentiality](#content-and-confidentiality)
- [License](#license)

## Features

- Single-page portfolio: projects, engineering practice, experience, capabilities, about and contact
- Long-form case study with SVG architecture and request-lifecycle diagrams, each with a text alternative
- Reusable case-study template
- Responsive 12-column layout, from 320px phones to wide desktops
- Works without JavaScript; the script only adds the mobile menu, active-section highlighting and a reveal effect
- SEO basics: canonical URLs, Open Graph and Twitter cards, JSON-LD `Person`, `sitemap.xml`, `robots.txt`, custom 404

## Tech stack

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styles | One CSS file with custom properties, CSS Grid and `clamp()` type scale |
| Script | ~70 lines of vanilla JavaScript (progressive enhancement) |
| Fonts | IBM Plex Sans, IBM Plex Mono, Source Serif 4 (Google Fonts) |
| Hosting | GitHub Pages, served from `master` |

## Run locally

Any static file server works. With Python 3:

```bash
git clone https://github.com/mehedithedue/mehedithedue.github.io.git
cd mehedithedue.github.io
python3 -m http.server 8765
```

Then open <http://localhost:8765/>.

Open pages through a server rather than as `file://` URLs so that root-relative paths and the 404 page behave as they do on GitHub Pages.

## Project structure

```text
.
├── index.html                                 # Home page
├── work/
│   ├── operations-analytics-assistant.html    # Featured case study
│   └── _case-study-template.html              # Template for new case studies (noindex)
├── assets/
│   ├── css/site.css                           # Entire design system, in numbered sections
│   ├── js/site.js                             # Mobile menu, section tracking, reveal
│   └── img/                                   # Social preview image, touch icon
├── favicon.svg
├── 404.html
├── robots.txt
├── sitemap.xml
└── .nojekyll                                  # Serve files as-is (no Jekyll processing)
```

## Deployment

GitHub Pages publishes the `master` branch root automatically on every push. No build or CI step is involved.

`.nojekyll` must stay in place. Without it, Jekyll would skip files that start with an underscore, such as the case-study template.

When you add or rename a page, update `sitemap.xml`.

## Accessibility and performance

- Aims for WCAG 2.2 AA: semantic landmarks, skip link, one `h1` per page, no skipped heading levels, visible focus styles
- Text contrast on the main background: body text 7.9:1, secondary labels 5.7:1, accent 5.2:1
- Respects `prefers-reduced-motion`; all motion is decorative
- Diagrams are inline SVG with `title`/`desc` and an expandable text version
- No images above the fold, no third-party scripts, fonts loaded with `display=swap`; total page weight is about 270 KB plus fonts

## Design system

Visual direction: dark technical editorial, engineering-blueprint detailing, restrained Swiss grid.

| Token | Value | Use |
|---|---|---|
| `--graphite` | `#14191D` | Page background |
| `--slate` | `#1D252A` | Alternate sections |
| `--steel` | `#293238` | Panels, diagram nodes |
| `--copper` | `#C17A53` | Accent: section numbers, active navigation, trust boundary in diagrams |
| `--ivory` | `#E8E5DC` | Headings, primary text |
| `--grey` | `#A3AFB2` | Body text |
| `--border` | `#39464C` | Rules and separators |
| `--muted` | `#82969A` | Metadata and labels |

- **Type:** IBM Plex Sans for text, IBM Plex Mono for labels, Source Serif 4 italic for one pull quote.
- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 120 px (`--s1` to `--s10`).
- **Grid:** 12 columns, 1240px maximum width.

## Adding a case study

1. Copy `work/_case-study-template.html` to `work/<slug>.html`.
2. Fill in every `TODO`, delete sections that don't apply, and remove the `noindex` meta tag.
3. Link it from the projects section of `index.html` and add it to `sitemap.xml`.



## Content and confidentiality

The featured case study describes client work in anonymised form. Company and product names, real schema,
queries, data and production screenshots are deliberately left out. All table names, examples and code samples are synthetic.
Code labelled "illustrative" or "pseudocode" is not the production implementation.

`assets/Mehedi-Hasan-Resume.pdf` is the public résumé .

## License

© 2026 Mehedi Hasan. All rights reserved.

The text, case studies and images on this site are not licensed for reuse.
If you would like to reuse part of the code, please [get in touch](mailto:mehedi.thedue@gmail.com).
