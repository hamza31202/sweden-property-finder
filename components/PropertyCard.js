import Link from "next/link";
import PropertyVisual from "./PropertyVisual";
import { formatNumber, formatPriceSEK, pricePerSqm } from "@/lib/properties";

/**
 * One property in the results grid.
 * Rendered inside the client-side explorer, so it receives the favorite
 * state and toggle handler as props and stays a plain presentational
 * component.
 */
export default function PropertyCard({ property, isFavorite, onToggleFavorite }) {
  return (
    <article className="property-card">
      <div className="property-card-media">
        <PropertyVisual property={property} />
        {property.featured ? <span className="badge">Featured</span> : null}
        <button
          type="button"
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${property.title} from favorites`
              : `Save ${property.title} to favorites`
          }
          onClick={() => onToggleFavorite(property.id)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={isFavorite ? "currentColor" : "none"}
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
        <p className="property-card-meta">
          <span>{property.type}</span>
          <span aria-hidden="true">·</span>
          <span>
            {property.beds} bed{property.beds === 1 ? "" : "s"}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {property.baths} bath{property.baths === 1 ? "" : "s"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{property.sizeSqm} m²</span>
        </p>
        <p className="property-card-submeta">
          {formatNumber(pricePerSqm(property))} kr/m²
          {property.monthlyFee > 0
            ? ` · ${formatPriceSEK(property.monthlyFee)}/month fee`
            : " · No monthly fee"}
        </p>
      </div>
    </article>
  );
}
