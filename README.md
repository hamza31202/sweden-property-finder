# Sweden Property Finder 🇸🇪

A full multi-page **Next.js real-estate website** for Swedish cities — search and filter homes in Stockholm, Gothenburg, Malmö and Uppsala, save favorites, explore rich property detail pages, use a standalone mortgage calculator with amortisation chart, and browse services, about and contact pages. Every page has 6–8 content sections, scroll-reveal animations and a fully responsive layout.

> **Honest note:** this is a portfolio demo project built by [Muhammad Hamza Khan](https://github.com/hamza31202). The 12 listings are realistic sample data written by hand (real neighbourhood names, invented homes) — they are not real properties for sale. The code, however, is production-shaped: the same structure would work unchanged against a real listings API.

**▶ Live demo:** [sweden-property-finder.netlify.app](https://sweden-property-finder.netlify.app)

## Pages

| Route | What it contains |
| --- | --- |
| `/` | Hero with search, stats, featured homes, city cards, how it works, trust badges, testimonials, mortgage CTA, FAQ, newsletter |
| `/properties` | Full search + filters (initial values via query params), results, cities, buying tips, FAQ, newsletter |
| `/properties/[id]` | Gallery, overview, facts & features, monthly-cost estimate + calculator, area guide, agent contact form, similar homes, FAQ |
| `/about` | Story, stats, values, team, process, testimonials, CTA |
| `/services` | Buying / selling / valuation / mortgage advice, process, transparent pricing, FAQ |
| `/mortgage-calculator` | Full calculator with affordability check, amortisation chart + year-by-year table, Swedish mortgage rules and tips |
| `/contact` | Contact cards, validated form, office map visual, offices, advisors, FAQ, newsletter |
| `/favorites` | Saved homes from `localStorage` with shortlist summary, suggestions, tips and FAQ |

## Features

- **Search & filters** — free-text search (area, city, keyword), city, property type, minimum bedrooms, maximum price in SEK, and sorting by price, size or price per m²; home hero search and city cards deep-link into `/properties` with query params
- **Favorites** — heart any home; favorites persist in `localStorage`, sync across header/cards/pages, and get their own `/favorites` shortlist page with summary stats
- **Property detail pages** — `/properties/[id]` with gallery, breadcrumbs, facts, features, area market snapshot, agent enquiry form and similar homes
- **Mortgage calculators** — per-property estimate plus a standalone page with down payment (from Sweden's 15% minimum), interest, term, association fee, affordability ratio and amortisation chart/table
- **Validated forms** — contact, agent enquiry and newsletter forms with inline errors, focus management and honest demo confirmations (nothing is sent)
- **Animations** — scroll-reveal sections and subtle 3D tilt on property cards (IntersectionObserver + CSS transforms, reduced-motion safe, content visible without JS)
- **JSON API** — `GET /api/properties?city=Malmö&minBeds=2&sort=price-asc` returns filtered listings, reusing the exact same logic as the UI
- **SEO** — per-page titles/descriptions and Open Graph metadata, including a generated description for every property, plus a generated `/sitemap.xml` (static pages + every property), a `/robots.txt` that allows crawlers on public pages while keeping them out of the API and the personal favorites page, an SVG favicon, a web app manifest with brand colours, Twitter card metadata and schema.org `WebSite` structured data with a `SearchAction`
- **Accessible** — semantic landmarks, skip link, labelled form controls, `aria-pressed` favorite buttons, `aria-live` announcements, visible focus states, mobile menu with Escape to close
- **Responsive** — hand-written CSS (no framework), mobile menu and grids that adapt from phone to desktop with no horizontal overflow
- **Fast** — detail pages are statically generated at build time; cover art is generated CSS/SVG, so there are zero image requests

## Screenshots

<!-- TODO: add screenshots before sharing widely, e.g.:
![Home page with search and filters](docs/screenshot-home.png)
![Property detail page with mortgage calculator](docs/screenshot-detail.png)
-->

_See the [live demo](https://sweden-property-finder.netlify.app) for all pages, filters, property cards and detail pages._

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router) + React |
| Language | JavaScript (ES modules) |
| Styling | Hand-written CSS in `app/globals.css` — no Tailwind, no UI library |
| Data | Sample listings + pure helper functions in `lib/properties.js` |
| API | Next.js Route Handler (`app/api/properties/route.js`) |
| Tests | Node's built-in test runner (`node --test`) — zero extra dependencies |
| State | React state + `localStorage` for favorites |

## Getting started

Requirements: **Node.js 18.18+** (20+ recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
# Production build + start
npm run build
npm start

# Unit tests for the data-layer helpers
npm test
```

No environment variables are needed — the demo runs on built-in sample data. See `.env.example` if you later connect a real listings API.

### Try the API

```bash
curl "http://localhost:3000/api/properties?city=Stockholm&minBeds=2&sort=price-asc"
```

Supported parameters: `query`, `city`, `type`, `minBeds`, `maxPrice`, `sort`
(`featured` | `price-asc` | `price-desc` | `size-desc` | `price-per-sqm`).

## Project structure

```text
sweden-property-finder/
├── app/
│   ├── layout.js                    # Root layout, site metadata, header/footer
│   ├── page.js                      # Home (hero search, featured, cities, …)
│   ├── globals.css                  # Design system, responsive + animations
│   ├── loading.js / not-found.js    # Loading state + styled 404
│   ├── properties/page.js           # Listing page (query-param initial filters)
│   ├── properties/[id]/page.js      # Property detail (SSG + per-page metadata)
│   ├── about/ services/ contact/    # Marketing pages
│   ├── mortgage-calculator/         # Standalone calculator page
│   ├── favorites/                   # Saved-homes shortlist page
│   ├── sitemap.js / robots.js       # Generated /sitemap.xml + /robots.txt
│   ├── icon.svg / manifest.js       # SVG favicon + generated web app manifest
│   └── api/properties/route.js      # JSON API with the same filters as the UI
├── components/
│   ├── Header.js / Footer.js        # Sticky nav + mobile menu, rich footer
│   ├── Sections.js                  # Reusable page sections (stats, cities, …)
│   ├── PropertyExplorer.js          # Search, filters, sorting, favorites
│   ├── PropertyCard.js              # Listing card with 3D tilt
│   ├── PropertyVisual.js            # Generated CSS/SVG cover art (no images)
│   ├── MortgageCalculator.js        # Per-property monthly-cost estimator
│   ├── MortgageCalculatorFull.js    # Full calculator + amortisation chart
│   ├── HeroSearch.js                # Home hero search -> /properties params
│   ├── ContactForm.js               # Contact + agent enquiry (validated)
│   ├── NewsletterForm.js            # Newsletter signup (validated)
│   ├── FavoritesList.js             # Shortlist grid + summary
│   ├── Reveal.js                    # Scroll-reveal animation wrapper
│   ├── PageHero.js                  # Inner-page hero + breadcrumbs
│   ├── FaqList.js                   # Native details/summary accordion
│   └── useFavorites.js              # Shared localStorage favorites hook
├── lib/
│   ├── properties.js                # Sample data + pure helpers (filter/sort/loan)
│   ├── content.js                   # Editorial content (cities, team, FAQs, …)
│   ├── site.js                      # Canonical URL + sitemap/robots/manifest/JSON-LD builders
│   └── forms.js                     # Pure form-validation helpers
├── tests/
│   ├── properties.test.js           # Data-layer unit tests
│   ├── site.test.js                 # Mortgage, city stats, similar, form tests
│   └── seo.test.js                  # Sitemap, robots, manifest + JSON-LD tests
├── next.config.mjs
├── jsconfig.json                    # "@/" import alias
└── package.json
```

## What this project demonstrates

- **Server vs. client components, deliberately** — the page shell, hero and detail pages render on the server; JavaScript ships only for the interactive explorer and calculator.
- **Static generation (SSG)** — `generateStaticParams` pre-renders every property page at build time, so detail pages are instant and crawlable.
- **SEO metadata** — `generateMetadata` builds a unique title and description per property (beds, baths, m², price) plus Open Graph tags.
- **A reusable data layer** — filtering, sorting, SEK formatting and loan maths live in one framework-free module shared by the UI, the API route and the tests. Swap the sample array for a `fetch()` to a real API and nothing else changes.
- **Accessibility as a feature** — labels on every control, keyboard-visible focus, screen-reader announcements for result counts, and `prefers-reduced-motion` support.
- **Performance thinking** — no CSS framework, no web fonts, no image downloads; system font stack and generated cover art keep the page light.
- **Real-world domain details** — prices and housing association fees (*avgift*) in SEK, price per m², energy class, and a mortgage estimate that starts at Sweden's 15% minimum down payment.

## Roadmap

- [ ] Connect a real listings source (replace the sample data in `lib/properties.js`)
- [ ] Map view with property pins per city
- [ ] Photo galleries with `next/image`
- [ ] Saved searches and real email alerts (forms are demo-only today)
- [ ] Swedish language version (i18n)
- [ ] Compare-two-homes view (price/m², fee, monthly cost side by side)

## Author

**Muhammad Hamza Khan** — Full-Stack Developer (Frontend-Focused) working with React.js, Next.js and WordPress; 50+ web projects across real estate, SaaS and e-commerce. Relocating to Sweden in January 2027.

- GitHub: [github.com/hamza31202](https://github.com/hamza31202)
- LinkedIn: [linkedin.com/in/hamza-khan-fullstack-developer](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
- Portfolio: [hamzakhan-com.netlify.app](https://hamzakhan-com.netlify.app/)

## License

MIT — free to use as a learning reference. Sample listing data is fictional.
