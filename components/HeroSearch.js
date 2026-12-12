"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CITIES, PROPERTY_TYPES, formatPriceSEK } from "@/lib/properties";

const MAX_PRICE_OPTIONS = [3000000, 4000000, 5000000, 6500000, 8000000, 10000000];

/**
 * Home hero search: collects a few criteria and navigates to /properties
 * with them as query params, where the explorer picks them up.
 */
export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState(0);

  function onSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("query", query.trim());
    if (city) params.set("city", city);
    if (type) params.set("type", type);
    if (maxPrice) params.set("maxPrice", String(maxPrice));
    const suffix = params.toString();
    router.push(suffix ? `/properties?${suffix}` : "/properties");
  }

  return (
    <form className="hero-search" role="search" onSubmit={onSubmit} aria-label="Search homes">
      <div className="field field--search">
        <label htmlFor="hero-query">Area or keyword</label>
        <input
          id="hero-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. Södermalm, sea view, townhouse…"
          autoComplete="off"
        />
      </div>
      <div className="field">
        <label htmlFor="hero-city">City</label>
        <select id="hero-city" value={city} onChange={(event) => setCity(event.target.value)}>
          <option value="">All cities</option>
          {CITIES.map((cityName) => (
            <option key={cityName} value={cityName}>{cityName}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="hero-type">Property type</label>
        <select id="hero-type" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">All types</option>
          {PROPERTY_TYPES.map((typeName) => (
            <option key={typeName} value={typeName}>{typeName}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="hero-price">Max. price</label>
        <select
          id="hero-price"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
        >
          <option value={0}>No limit</option>
          {MAX_PRICE_OPTIONS.map((price) => (
            <option key={price} value={price}>Up to {formatPriceSEK(price)}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="button button--accent hero-search-button">
        Search homes
      </button>
    </form>
  );
}
