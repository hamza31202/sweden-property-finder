# Sweden Property Finder 🇸🇪

A polished **Next.js real-estate property search** demo for Swedish cities — search and filter homes in Stockholm, Gothenburg, Malmö and Uppsala, save favorites, open a detail page for every home, and estimate the real monthly cost with a built-in mortgage calculator.

> **Honest note:** this is a portfolio demo project built by [Muhammad Hamza Khan](https://github.com/hamza31202). The 12 listings are realistic sample data written by hand (real neighbourhood names, invented homes) — they are not real properties for sale. The code, however, is production-shaped: the same structure would work unchanged against a real listings API.

**▶ Live demo:** [sweden-property-finder.netlify.app](https://sweden-property-finder.netlify.app)

## Features

- **Search & filters** — free-text search (area, city, keyword), city, property type, minimum bedrooms, maximum price in SEK, and sorting by price, size or price per m²
- **Live results count** with an accessible empty state and one-click filter reset
- **Favorites** — heart any home; favorites persist in `localStorage` and can be filtered with "Favorites only"
- **Property detail pages** — `/properties/[id]` with description, feature list, facts panel (price/m², monthly fee, energy class, year built…) and breadcrumbs
- **Mortgage calculator** — down payment (starting at Sweden's 15% minimum), interest rate and loan term → monthly mortgage + housing association fee = estimated total monthly cost
- **JSON API** — `GET /api/properties?city=Malmö&minBeds=2&sort=price-asc` returns filtered listings, reusing the exact same logic as the UI
- **SEO** — per-page titles/descriptions and Open Graph metadata, including a generated description for every property
- **Accessible** — semantic landmarks, skip link, labelled form controls, `aria-pressed` favorite buttons, `aria-live` results announcements, visible focus states, reduced-motion support
- **Responsive** — hand-written CSS (no framework), from mobile to desktop
- **Fast** — detail pages are statically generated at build time; cover art is generated CSS/SVG, so there are zero image requests

## Screenshots

<!-- TODO: add screenshots before sharing widely, e.g.:
![Home page with search and filters](docs/screenshot-home.png)
![Property detail page with mortgage calculator](docs/screenshot-detail.png)
-->

_See the [live demo](https://sweden-property-finder.netlify.app) for the home page, filters, property cards and detail pages._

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
│   ├── layout.js                  # Root layout, site metadata, header/footer
│   ├── page.js                    # Home page (server component + hero)
│   ├── globals.css                # All styles, responsive + accessible
│   ├── loading.js                 # Loading state
│   ├── not-found.js               # Styled 404 page
│   ├── properties/[id]/page.js    # Property detail (SSG + per-page metadata)
│   └── api/properties/route.js    # JSON API with the same filters as the UI
├── components/
│   ├── Header.js / Footer.js      # Site chrome (server components)
│   ├── PropertyExplorer.js        # Search, filters, sorting, favorites (client)
│   ├── PropertyCard.js            # One listing in the results grid
│   ├── PropertyVisual.js          # Generated CSS/SVG cover art (no images)
│   └── MortgageCalculator.js      # Monthly cost estimator (client)
├── lib/
│   └── properties.js              # Sample data + pure helpers (filter/sort/format/loan math)
├── tests/
│   └── properties.test.js         # Unit tests, run with `node --test`
├── next.config.mjs
├── jsconfig.json                  # "@/" import alias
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
- [ ] Saved searches and email alerts
- [ ] Swedish language version (i18n)
- [ ] Compare-two-homes view (price/m², fee, monthly cost side by side)

## Author

**Muhammad Hamza Khan** — Full-Stack Developer (Frontend-Focused) working with React.js, Next.js and WordPress; 50+ web projects across real estate, SaaS and e-commerce. Relocating to Sweden in January 2027.

- GitHub: [github.com/hamza31202](https://github.com/hamza31202)
- LinkedIn: [linkedin.com/in/hamza-khan-fullstack-developer](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
- Portfolio: [hamzakhan-com.netlify.app](https://hamzakhan-com.netlify.app/)

## License

MIT — free to use as a learning reference. Sample listing data is fictional.
