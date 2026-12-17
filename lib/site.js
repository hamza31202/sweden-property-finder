/**
 * Site-wide SEO helpers: canonical origin, the public static routes, and
 * builders for the sitemap.xml / robots.txt metadata routes.
 *
 * Kept framework-free (like lib/properties.js) so the same logic is reused
 * by app/sitemap.js, app/robots.js and the unit tests with no dependencies.
 */

import { PROPERTIES } from "./properties.js";

export const SITE_URL = "https://sweden-property-finder.netlify.app";

export const SITE_NAME = "Sweden Property Finder";

export const SITE_DESCRIPTION =
  "Search apartments, houses and townhouses across Sweden. Filter by city, bedrooms and price in SEK, save favorites, and estimate your monthly mortgage cost.";

/** Brand colours from app/globals.css, shared by the manifest and theme-color. */
export const THEME_COLOR = "#0b2a4a";
export const BACKGROUND_COLOR = "#f7f9fb";

/** Public pages that should be indexed, with crawl priority hints. */
export const STATIC_ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/properties", changeFrequency: "weekly", priority: 0.9 },
  { path: "/mortgage-calculator", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
];

/**
 * Sitemap entries for every static page plus one entry per property
 * detail page, so new listings are picked up automatically.
 * The favorites page is personal (localStorage) and intentionally excluded.
 */
export function buildSitemapEntries(properties = PROPERTIES) {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const propertyEntries = properties.map((property) => ({
    url: `${SITE_URL}/properties/${property.id}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...propertyEntries];
}

/**
 * robots.txt rules: allow all crawlers (including AI search bots) on the
 * public site, keep them out of the JSON API and the personal favorites
 * page, and point them at the sitemap.
 */
export function buildRobots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/favorites"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

/**
 * Web app manifest (app/manifest.js): lets browsers offer "add to home
 * screen" with the brand name, colours and the SVG favicon as the icon.
 */
export function buildManifest() {
  return {
    name: SITE_NAME,
    short_name: "Property Finder",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: BACKGROUND_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

/**
 * schema.org WebSite structured data for the root layout, so search
 * engines can show the site name correctly and understand the
 * property-search entry point.
 */
export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en-SE",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/properties?query={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
