# IrkGeo Portal: Geological Exploration of the Irkutsk Region

Static, responsive geoportal created as a course project for the discipline
**Introduction to Web Technologies** (INRTU, Siberian School of Geosciences).

**Author:** Lyubov Alekseevna Mordovina, group ITGb-25-1

## Features

- Semantic HTML5 landing page: header, hero, projects, about, contacts, footer
- Interactive SVG map of the Irkutsk Region (hover, focus, click tooltips) without external libraries
- Gallery of 6 projects (3 wells, 2 seismic surveys, 1 GIS project) built with CSS Grid
- District filter with smooth transitions; the choice is saved in `localStorage`
- Project details in an accessible `<dialog>` modal, loaded asynchronously from `public/data/projects.json`
- Static contact form with client-side validation and a draft saved in `localStorage`
- Sass (variables, mixins, nesting, partials), BEM naming, mobile-first media queries (320–1920 px)
- WebP images with `srcset`/`sizes`, lazy loading and explicit dimensions
- ARIA attributes, skip link, visible focus states, `prefers-reduced-motion` support

## Tech stack

HTML5 · Sass/SCSS · Vanilla JavaScript (ES modules) · SVG · Vite · GitHub Pages

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install       # install Vite and Sass
npm run dev       # development server with hot reload
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Project structure

```
├── index.html                # page markup (entry point for Vite)
├── vite.config.js            # build configuration (relative base for GitHub Pages)
├── public/
│   ├── data/projects.json    # project data loaded with fetch()
│   ├── images/               # WebP illustrations (400 and 640 px; hero 960 and 1920 px)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── scss/                 # Sass partials: _variables, _mixins, _base, blocks…
│   │   └── main.scss
│   └── js/                   # ES modules: nav, filter, modal, map, form, data, storage
│       └── main.js
└── .github/workflows/deploy.yml  # automatic deployment to GitHub Pages
```

## Quality checks (local build)

| Check | Result |
|---|---|
| Lighthouse (mobile and desktop) | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| Nu HTML Checker (W3C engine) | No errors |
| CSS validator (W3C engine) | No errors |

## Data disclaimer

Field and district names are public. Well numbers, depths, volumes and map positions are
illustrative values prepared for this educational project.
