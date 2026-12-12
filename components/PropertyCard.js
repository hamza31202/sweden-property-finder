"use client";

import { useRef } from "react";
import Link from "next/link";
import PropertyVisual from "./PropertyVisual";
import { useFavorites } from "./useFavorites";
import { formatNumber, formatPriceSEK, pricePerSqm } from "@/lib/properties";

/**
 * One property in a results grid, with a subtle 3D tilt on hover-capable
 * devices (disabled for touch and reduced-motion users).
 *
 * Favorite state can be controlled by a parent (the explorer) or managed
 * internally via useFavorites when rendered from a server component
 * (featured / similar sections).
 */
export default function PropertyCard({ property, isFavorite, onToggleFavorite }) {
  const cardRef = useRef(null);
  const favorites = useFavorites();
  const favorite = isFavorite ?? favorites.favoriteIds.includes(property.id);
  const toggle = onToggleFavorite ?? favorites.toggleFavorite;

  function handlePointerMove(event) {
    const card = cardRef.current;
    if (!card) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  }

  function handlePointerLeave() {
    if (cardRef.current) cardRef.current.style.transform = "";
  }

  return (
    <article
      ref={cardRef}
      className="property-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="property-card-media">
        <PropertyVisual property={property} />
        {property.featured ? <span className="badge">Featured</span> : null}
        <span className="badge badge--type">{property.type}</span>
        <button
          type="button"
          className={`favorite-button${favorite ? " is-favorite" : ""}`}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Remove ${property.title} from favorites`
              : `Save ${property.title} to favorites`
          }
          onClick={() => toggle(property.id)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={favorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="property-card-body">
        <p className="property-card-location">
          {property.area} · {property.city}
        </p>
        <h3 className="property-card-title">
          <Link href={`/properties/${property.id}`}>{property.title}</Link>
        </h3>
        <p className="property-card-price">{formatPriceSEK(property.price)}</p>
        <ul className="property-card-meta" aria-label="Property facts">
          <li>{property.beds} bed{property.beds === 1 ? "" : "s"}</li>
          <li>{property.baths} bath{property.baths === 1 ? "" : "s"}</li>
          <li>{property.sizeSqm} m²</li>
          <li>Built {property.yearBuilt}</li>
        </ul>
        <p className="property-card-submeta">
          {formatNumber(pricePerSqm(property))} kr/m²
          {property.monthlyFee > 0
            ? ` · ${formatPriceSEK(property.monthlyFee)}/month fee`
            : " · No monthly fee"}
          {` · Energy ${property.energyClass}`}
        </p>
        <Link href={`/properties/${property.id}`} className="card-link">
          View home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
