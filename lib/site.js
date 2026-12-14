/**
 * Site-wide SEO helpers: canonical origin, the public static routes, and
 * builders for the sitemap.xml / robots.txt metadata routes.
 *
 * Kept framework-free (like lib/properties.js) so the same logic is reused
 * by app/sitemap.js, app/robots.js and the unit tests with no dependencies.
 */

import { PROPERTIES } from "./properties.js";

export const SITE_URL = "https://sweden-property-finder.netlify.app";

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
