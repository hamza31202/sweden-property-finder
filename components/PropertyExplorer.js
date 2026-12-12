"use client";

import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";
import { useFavorites } from "./useFavorites";
import {
  CITIES,
  PROPERTY_TYPES,
  SORT_OPTIONS,
  filterProperties,
  formatPriceSEK,
  sortProperties,
} from "@/lib/properties";

const MAX_PRICE_OPTIONS = [3000000, 4000000, 5000000, 6500000, 8000000, 10000000];

/**
 * Interactive search + filters + results grid.
 *
 * Used on the /properties page. Initial filter values can arrive via URL
 * query params (home hero search, city cards, footer links) and are passed
 * in as `initialFilters`; after that, filtering is instant client-side.
 * Favorites persist in localStorage via the shared useFavorites hook.
 */
export default function PropertyExplorer({ properties, initialFilters = {} }) {
  const [query, setQuery] = useState(initialFilters.query ?? "");
  const [city, setCity] = useState(initialFilters.city ?? "");
  const [type, setType] = useState(initialFilters.type ?? "");
  const [minBeds, setMinBeds] = useState(initialFilters.minBeds ?? 0);
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice ?? 0);
  const [sort, setSort] = useState(initialFilters.sort ?? "featured");
  const [favoritesOnly, setFavoritesOnly] = useState(Boolean(initialFilters.favoritesOnly));
  const { favoriteIds, toggleFavorite } = useFavorites();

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
          {results.map((property, index) => (
            <Reveal as="li" key={property.id} delay={(index % 3) * 90}>
              <PropertyCard
                property={property}
                isFavorite={favoriteIds.includes(property.id)}
                onToggleFavorite={toggleFavorite}
              />
            </Reveal>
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
