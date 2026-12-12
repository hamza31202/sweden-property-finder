"use client";

import { useEffect, useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import {
  CITIES,
  PROPERTY_TYPES,
  SORT_OPTIONS,
  filterProperties,
  formatPriceSEK,
  sortProperties,
} from "@/lib/properties";

const FAVORITES_KEY = "sweden-property-finder:favorites";
const MAX_PRICE_OPTIONS = [3000000, 4000000, 5000000, 6500000, 8000000, 10000000];

/**
 * Interactive search + filters + results grid.
 *
 * This is the one client component on the home page: the hero and page shell
 * are rendered on the server, and only this explorer ships JavaScript for
 * filtering, sorting and favorites. Favorites persist in localStorage so a
 * visitor's saved homes survive a reload — no account or backend needed.
 */
export default function PropertyExplorer({ properties }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [minBeds, setMinBeds] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [sort, setSort] = useState("featured");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Load saved favorites after mount (localStorage is browser-only).
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) ?? "[]");
      if (Array.isArray(saved)) setFavoriteIds(saved.filter((id) => typeof id === "string"));
    } catch {
      // Corrupted storage should never break the page — start empty.
      setFavoriteIds([]);
    }
  }, []);

  function toggleFavorite(id) {
    setFavoriteIds((current) => {
      const next = current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id];
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Storage may be unavailable (private mode); favorites still work
        // for the current session.
      }
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setCity("");
    setType("");
    setMinBeds(0);
    setMaxPrice(0);
    setSort("featured");
    setFavoritesOnly(false);
  }

  const results = useMemo(() => {
    const filtered = filterProperties(properties, {
      query,
      city,
      type,
      minBeds,
      maxPrice,
      favoritesOnly,
      favoriteIds,
    });
    return sortProperties(filtered, sort);
  }, [properties, query, city, type, minBeds, maxPrice, favoritesOnly, favoriteIds, sort]);

  const hasActiveFilters =
    query || city || type || minBeds > 0 || maxPrice > 0 || favoritesOnly;

  return (
    <section aria-labelledby="search-heading" className="explorer">
      <h2 id="search-heading" className="visually-hidden">
        Search properties
      </h2>

      <form
        className="filters"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="field field--search">
          <label htmlFor="filter-query">Search area or keyword</label>
          <input
            id="filter-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. Södermalm, balcony, townhouse…"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="filter-city">City</label>
          <select id="filter-city" value={city} onChange={(event) => setCity(event.target.value)}>
            <option value="">All cities</option>
            {CITIES.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-type">Property type</label>
          <select id="filter-type" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="">All types</option>
            {PROPERTY_TYPES.map((typeName) => (
              <option key={typeName} value={typeName}>
                {typeName}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-beds">Min. bedrooms</label>
          <select
            id="filter-beds"
            value={minBeds}
            onChange={(event) => setMinBeds(Number(event.target.value))}
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-price">Max. price</label>
          <select
            id="filter-price"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          >
            <option value={0}>No limit</option>
            {MAX_PRICE_OPTIONS.map((price) => (
              <option key={price} value={price}>
                Up to {formatPriceSEK(price)}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-sort">Sort by</label>
          <select id="filter-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--checkbox">
          <label htmlFor="filter-favorites">
            <input
              id="filter-favorites"
              type="checkbox"
              checked={favoritesOnly}
              onChange={(event) => setFavoritesOnly(event.target.checked)}
            />
            Favorites only ({favoriteIds.length})
          </label>
        </div>
      </form>

      <div className="results-bar">
        <p aria-live="polite" role="status">
          {results.length} {results.length === 1 ? "home" : "homes"} found
          {city ? ` in ${city}` : " across Sweden"}
        </p>
        {hasActiveFilters ? (
          <button type="button" className="button button--ghost" onClick={resetFilters}>
            Clear all filters
          </button>
        ) : null}
      </div>

      {results.length > 0 ? (
        <ul className="property-grid">
          {results.map((property) => (
            <li key={property.id}>
              <PropertyCard
                property={property}
                isFavorite={favoriteIds.includes(property.id)}
                onToggleFavorite={toggleFavorite}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h3>No homes match your search</h3>
          <p>
            {favoritesOnly && favoriteIds.length === 0
              ? "You have not saved any favorites yet. Tap the heart on a home to save it here."
              : "Try a different city, raise the maximum price, or clear the filters to see every home."}
          </p>
          <button type="button" className="button" onClick={resetFilters}>
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
