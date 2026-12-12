import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CITIES,
  PROPERTIES,
  calculateMonthlyPayment,
  filterProperties,
  formatPriceSEK,
  getPropertyById,
  pricePerSqm,
  sortProperties,
} from "../lib/properties.js";

describe("sample data", () => {
  it("contains 12 listings across all four cities", () => {
    assert.equal(PROPERTIES.length, 12);
    for (const city of CITIES) {
      assert.ok(
        PROPERTIES.some((property) => property.city === city),
        `expected at least one listing in ${city}`,
      );
    }
  });

  it("has unique ids and sensible numbers", () => {
    const ids = new Set(PROPERTIES.map((property) => property.id));
    assert.equal(ids.size, PROPERTIES.length);
    for (const property of PROPERTIES) {
      assert.ok(property.price > 0, property.id);
      assert.ok(property.sizeSqm > 0, property.id);
      assert.ok(property.beds >= 1, property.id);
    }
  });
});

describe("formatPriceSEK", () => {
  it("formats kronor with Swedish separators", () => {
    // sv-SE groups thousands with a narrow no-break space; normalise spaces
    // so the test does not depend on the exact unicode separator.
    const formatted = formatPriceSEK(6495000).replace(/\s/g, " ");
    assert.equal(formatted, "6 495 000 kr");
  });

  it("rounds to whole kronor and handles invalid input", () => {
    assert.equal(formatPriceSEK(1234.6).replace(/\s/g, " "), "1 235 kr");
    assert.equal(formatPriceSEK(Number.NaN), "—");
  });
});

describe("filterProperties", () => {
  it("returns everything when no filters are given", () => {
    assert.equal(filterProperties(PROPERTIES).length, PROPERTIES.length);
    assert.equal(filterProperties(PROPERTIES, {}).length, PROPERTIES.length);
  });

  it("filters by city and type", () => {
    const stockholm = filterProperties(PROPERTIES, { city: "Stockholm" });
    assert.ok(stockholm.length > 0);
    assert.ok(stockholm.every((property) => property.city === "Stockholm"));

    const houses = filterProperties(PROPERTIES, { type: "House" });
    assert.ok(houses.every((property) => property.type === "House"));
  });

  it("filters by minimum bedrooms and maximum price", () => {
    const results = filterProperties(PROPERTIES, { minBeds: 3, maxPrice: 7000000 });
    assert.ok(results.length > 0);
    assert.ok(results.every((p) => p.beds >= 3 && p.price <= 7000000));
  });

  it("searches title, area, city and type case-insensitively", () => {
    const results = filterProperties(PROPERTIES, { query: "södermalm" });
    assert.equal(results.length, 1);
    assert.equal(results[0].area, "Södermalm");
  });

  it("supports favorites-only filtering", () => {
    const favoriteIds = [PROPERTIES[0].id, PROPERTIES[3].id];
    const results = filterProperties(PROPERTIES, { favoritesOnly: true, favoriteIds });
    assert.deepEqual(
      results.map((property) => property.id).sort(),
      [...favoriteIds].sort(),
    );
  });

  it("returns an empty list for impossible combinations", () => {
    assert.equal(
      filterProperties(PROPERTIES, { city: "Malmö", maxPrice: 100000 }).length,
      0,
    );
  });
});

describe("sortProperties", () => {
  it("sorts by price ascending and descending", () => {
    const ascending = sortProperties(PROPERTIES, "price-asc");
    assert.equal(ascending[0].price, Math.min(...PROPERTIES.map((p) => p.price)));

    const descending = sortProperties(PROPERTIES, "price-desc");
    assert.equal(descending[0].price, Math.max(...PROPERTIES.map((p) => p.price)));
  });

  it("puts featured homes first by default", () => {
    const sorted = sortProperties(PROPERTIES, "featured");
    const firstNonFeatured = sorted.findIndex((property) => !property.featured);
    assert.ok(sorted.slice(0, firstNonFeatured).every((property) => property.featured));
  });

  it("does not mutate the input array", () => {
    const originalOrder = PROPERTIES.map((property) => property.id);
    sortProperties(PROPERTIES, "price-desc");
    assert.deepEqual(
      PROPERTIES.map((property) => property.id),
      originalOrder,
    );
  });
});

describe("getPropertyById / pricePerSqm", () => {
  it("finds a property and returns null for unknown ids", () => {
    assert.equal(getPropertyById(PROPERTIES[0].id).id, PROPERTIES[0].id);
    assert.equal(getPropertyById("does-not-exist"), null);
  });

  it("calculates price per square metre", () => {
    assert.equal(pricePerSqm({ price: 5000000, sizeSqm: 100 }), 50000);
    assert.equal(pricePerSqm({ price: 5000000, sizeSqm: 0 }), 0);
  });
});

describe("calculateMonthlyPayment", () => {
  it("calculates an annuity payment", () => {
    // 1 000 000 kr at 4% over 25 years ≈ 5 278 kr/month.
    const payment = calculateMonthlyPayment({
      loanAmount: 1000000,
      annualInterestRate: 4,
      years: 25,
    });
    assert.ok(Math.abs(payment - 5278) < 1, `got ${payment}`);
  });

  it("handles zero interest as straight-line repayment", () => {
    const payment = calculateMonthlyPayment({
      loanAmount: 1200000,
      annualInterestRate: 0,
      years: 10,
    });
    assert.equal(payment, 10000);
  });

  it("returns 0 for invalid input instead of NaN", () => {
    assert.equal(
      calculateMonthlyPayment({ loanAmount: 0, annualInterestRate: 3.5, years: 25 }),
      0,
    );
    assert.equal(
      calculateMonthlyPayment({ loanAmount: 1000000, annualInterestRate: 3.5, years: 0 }),
      0,
    );
    assert.equal(
      calculateMonthlyPayment({ loanAmount: "x", annualInterestRate: 3.5, years: 25 }),
      0,
    );
  });

  it("increases with the interest rate", () => {
    const low = calculateMonthlyPayment({ loanAmount: 2000000, annualInterestRate: 2, years: 25 });
    const high = calculateMonthlyPayment({ loanAmount: 2000000, annualInterestRate: 5, years: 25 });
    assert.ok(high > low);
  });
});
