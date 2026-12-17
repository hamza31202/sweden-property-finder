import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PROPERTIES } from "../lib/properties.js";
import {
  SITE_NAME,
  SITE_URL,
  STATIC_ROUTES,
  THEME_COLOR,
  buildManifest,
  buildRobots,
  buildSitemapEntries,
  buildWebsiteJsonLd,
} from "../lib/site.js";

describe("buildSitemapEntries", () => {
  it("includes every static route exactly once", () => {
    const entries = buildSitemapEntries();
    for (const route of STATIC_ROUTES) {
      const url = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
      assert.equal(entries.filter((entry) => entry.url === url).length, 1, url);
    }
  });

  it("includes one entry per property detail page", () => {
    const entries = buildSitemapEntries();
    assert.equal(entries.length, STATIC_ROUTES.length + PROPERTIES.length);
    for (const property of PROPERTIES) {
      assert.ok(entries.some((entry) => entry.url === `${SITE_URL}/properties/${property.id}`));
    }
  });

  it("uses absolute HTTPS URLs with valid priorities and no duplicates", () => {
    const entries = buildSitemapEntries();
    const urls = entries.map((entry) => entry.url);
    assert.equal(new Set(urls).size, urls.length);
    for (const entry of entries) {
      assert.ok(entry.url.startsWith("https://"), entry.url);
      assert.ok(entry.priority >= 0 && entry.priority <= 1, entry.url);
    }
  });

  it("excludes the personal favorites page", () => {
    assert.ok(buildSitemapEntries().every((entry) => !entry.url.endsWith("/favorites")));
  });
});

describe("buildRobots", () => {
  it("allows all crawlers on public pages but blocks API and favorites", () => {
    const robots = buildRobots();
    assert.equal(robots.rules.userAgent, "*");
    assert.equal(robots.rules.allow, "/");
    assert.deepEqual(robots.rules.disallow, ["/api/", "/favorites"]);
  });

  it("points crawlers at the sitemap", () => {
    assert.equal(buildRobots().sitemap, `${SITE_URL}/sitemap.xml`);
  });
});

describe("buildManifest", () => {
  it("carries the brand name, colours and start URL", () => {
    const manifest = buildManifest();
    assert.equal(manifest.name, SITE_NAME);
    assert.ok(manifest.short_name.length > 0);
    assert.equal(manifest.start_url, "/");
    assert.equal(manifest.display, "standalone");
    assert.equal(manifest.theme_color, THEME_COLOR);
    assert.match(manifest.background_color, /^#[0-9a-f]{6}$/i);
  });

  it("points at the SVG favicon served from app/icon.svg", () => {
    const [icon] = buildManifest().icons;
    assert.equal(icon.src, "/icon.svg");
    assert.equal(icon.type, "image/svg+xml");
  });
});

describe("buildWebsiteJsonLd", () => {
  it("is valid schema.org WebSite data for this site", () => {
    const jsonLd = buildWebsiteJsonLd();
    assert.equal(jsonLd["@context"], "https://schema.org");
    assert.equal(jsonLd["@type"], "WebSite");
    assert.equal(jsonLd.name, SITE_NAME);
    assert.equal(jsonLd.url, SITE_URL);
    // Must survive the JSON.stringify used in the root layout.
    assert.deepEqual(JSON.parse(JSON.stringify(jsonLd)), jsonLd);
  });

  it("advertises the real property-search query parameter", () => {
    const { potentialAction } = buildWebsiteJsonLd();
    assert.equal(potentialAction["@type"], "SearchAction");
    assert.equal(
      potentialAction.target.urlTemplate,
      `${SITE_URL}/properties?query={search_term_string}`,
    );
    assert.equal(potentialAction["query-input"], "required name=search_term_string");
  });
});
