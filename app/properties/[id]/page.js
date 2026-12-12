import Link from "next/link";
import { notFound } from "next/navigation";
import MortgageCalculator from "@/components/MortgageCalculator";
import PropertyVisual from "@/components/PropertyVisual";
import {
  PROPERTIES,
  formatNumber,
  formatPriceSEK,
  getPropertyById,
  pricePerSqm,
} from "@/lib/properties";

/**
 * Property detail page.
 *
 * Every listing is pre-rendered at build time (SSG) via generateStaticParams,
 * and each page gets its own SEO title/description via generateMetadata.
 * Unknown ids fall through to the styled not-found page.
 */
// Only the ids from generateStaticParams exist; anything else is a real 404
// instead of an on-demand render.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ id: property.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) return { title: "Property not found" };

  const title = `${property.title} — ${property.area}, ${property.city}`;
  const description = `${property.type} for sale in ${property.area}, ${property.city}: ${property.beds} beds, ${property.baths} baths, ${property.sizeSqm} m². Asking price ${formatPriceSEK(property.price)}.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website", locale: "en_SE" },
  };
}

export default async function PropertyPage({ params }) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  const facts = [
    ["Asking price", formatPriceSEK(property.price)],
    ["Price per m²", `${formatNumber(pricePerSqm(property))} kr/m²`],
    [
      "Monthly fee",
      property.monthlyFee > 0 ? `${formatPriceSEK(property.monthlyFee)}/month` : "None (freehold)",
    ],
    ["Living area", `${property.sizeSqm} m²`],
    ["Bedrooms", String(property.beds)],
    ["Bathrooms", String(property.baths)],
    ["Property type", property.type],
    ["Year built", String(property.yearBuilt)],
    ["Energy class", property.energyClass],
  ];

  return (
    <div className="container property-detail">
      <p className="breadcrumb">
        <Link href="/">← Back to search</Link>
      </p>

      <PropertyVisual property={property} large />

      <div className="detail-grid">
        <article>
          <p className="property-card-location">
            {property.area} · {property.city}
          </p>
          <h1>{property.title}</h1>
          <p className="detail-price">{formatPriceSEK(property.price)}</p>
          <p className="detail-summary">
            {property.beds} bed{property.beds === 1 ? "" : "s"} · {property.baths} bath
            {property.baths === 1 ? "" : "s"} · {property.sizeSqm} m² · {property.type}
          </p>

          <h2>About this home</h2>
          <p>{property.description}</p>

          <h2>Features</h2>
          <ul className="feature-list">
            {property.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </article>

        <aside>
          <section className="facts" aria-labelledby="facts-heading">
            <h2 id="facts-heading">Facts</h2>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <MortgageCalculator price={property.price} monthlyFee={property.monthlyFee} />
        </aside>
      </div>
    </div>
  );
}
