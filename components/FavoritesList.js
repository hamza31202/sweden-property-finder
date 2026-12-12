"use client";

import Link from "next/link";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";
import { useFavorites } from "./useFavorites";
import { formatPriceSEK } from "@/lib/properties";

/**
 * Saved-homes list for /favorites, driven by localStorage favorites.
 * Renders a summary strip plus the grid, or a helpful empty state.
 */
export default function FavoritesList({ properties }) {
  const { favoriteIds, toggleFavorite, clearFavorites, loaded } = useFavorites();
  const saved = properties.filter((property) => favoriteIds.includes(property.id));

  if (!loaded) {
    return (
      <p className="results-note" role="status">
        Loading your saved homes…
      </p>
    );
  }

  if (saved.length === 0) {
    return (
      <div className="empty-state empty-state--large">
        <p className="empty-icon" aria-hidden="true">♡</p>
        <h2>No saved homes yet</h2>
        <p>
          Tap the heart on any home and it will be saved here in your browser —
          no account needed. Your shortlist survives reloads on this device.
        </p>
        <Link href="/properties" className="button button--accent button--large">
          Browse homes
        </Link>
      </div>
    );
  }

  const totalValue = saved.reduce((sum, property) => sum + property.price, 0);
  const averagePrice = Math.round(totalValue / saved.length);
  const cities = [...new Set(saved.map((property) => property.city))];

  return (
    <>
      <dl className="summary-strip" aria-label="Your shortlist summary">
        <div>
          <dt>Saved homes</dt>
          <dd>{saved.length}</dd>
        </div>
        <div>
          <dt>Cities</dt>
          <dd>{cities.join(", ")}</dd>
        </div>
        <div>
          <dt>Average asking price</dt>
          <dd>{formatPriceSEK(averagePrice)}</dd>
        </div>
        <div>
          <dt>Combined value</dt>
          <dd>{formatPriceSEK(totalValue)}</dd>
        </div>
      </dl>

      <div className="results-bar">
        <p aria-live="polite" role="status">
          {saved.length} saved {saved.length === 1 ? "home" : "homes"}
        </p>
        <button type="button" className="button button--ghost" onClick={clearFavorites}>
          Clear all favorites
        </button>
      </div>

      <ul className="property-grid">
        {saved.map((property, index) => (
          <Reveal as="li" key={property.id} delay={(index % 3) * 90}>
            <PropertyCard
              property={property}
              isFavorite
              onToggleFavorite={toggleFavorite}
            />
          </Reveal>
        ))}
      </ul>
    </>
  );
}
