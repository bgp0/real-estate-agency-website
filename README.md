# Harbor & Vale — Real Estate Agency Website

A real-estate agency website with filterable/sortable property listings, a live mortgage calculator and viewing enquiries — HTML, CSS and vanilla JavaScript, no dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/real-estate-agency-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Harbor & Vale homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/real-estate-agency-website/**

## Overview

Harbor & Vale is a fictional real-estate agency. The page is a working mini property portal: eight listings rendered from JavaScript data can be filtered by property type and minimum bedrooms and sorted by price or floor area, with a live results count and an empty state when nothing matches. Each listing's "Book a viewing" button pre-fills the enquiry form, and a slider-driven mortgage calculator estimates monthly payments as you drag. Agent profiles and a validated contact form round it out.

## Features

- **Property listings** — 8 homes (houses, apartments, townhouses) with price, beds, baths, floor area (m²) and badges, rendered from a JavaScript data array
- **Filter & sort** — by type and minimum bedrooms; sort by price ascending/descending or largest area; live "N homes" results count and a friendly empty state
- **Book a viewing** — each card's button pre-fills the enquiry form message with the chosen home and scrolls to it
- **Mortgage calculator** — sliders for price, deposit, interest rate and term; monthly payment, loan amount, total interest and total repaid recalculate on every input using the standard amortisation formula
- **Agent profiles** — three agents with specialties
- **Enquiry form** — name, email, interest and message with validation and personalised confirmation
- **Fully responsive** — listing grid steps 3 → 2 → 1 columns at 960px/600px, with layout changes at 880px and a hamburger menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Data-driven listings** — `renderListings()` filters and sorts a copy of the `listings` array, clones a card template per home and binds its viewing button; controls re-render on `change`, keeping UI and data in sync without a framework
- **Mortgage maths** — `renderMortgage()` applies `M = P·r(1+r)ⁿ / ((1+r)ⁿ − 1)` to slider values and formats results as currency with `toLocaleString`
- **Form pre-fill handoff** — viewing buttons write the property name into the contact textarea, demonstrating cross-section state passing in vanilla JS
- **Coastal palette** — deep teal, sand and mist tokens; the hero house scene is CSS shapes

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
real-estate-agency-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Listings render/filter/sort, mortgage calculator, enquiry form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/real-estate-agency-website.git
cd real-estate-agency-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Filter listings by type and bedrooms, then sort by price or size.
2. Click "Book a viewing" on a home — the enquiry form is pre-filled for you.
3. Drag the mortgage sliders to see monthly payment and total interest update live.

## Roadmap

- [ ] Map view with clustered pins and area search
- [ ] Saved favourites and email alerts for new listings
- [ ] Property detail pages with photo galleries and floor plans
- [ ] Affordability check including income and existing debts

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Harbor & Vale is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
