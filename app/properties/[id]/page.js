import Link from "next/link";
import { notFound } from "next/navigation";
import MortgageCalculator from "@/components/MortgageCalculator";
import PropertyVisual from "@/components/PropertyVisual";
import PropertyCard from "@/components/PropertyCard";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import { Breadcrumbs } from "@/components/PageHero";
import { SectionHeading } from "@/components/Sections";
import { AGENTS, CITY_INFO, FAQS } from "@/lib/content";
import {
  PROPERTIES,
  calculateMortgageBreakdown,
  formatNumber,
  formatPriceSEK,
  getCityStats,
  getPropertyById,
  getSimilarProperties,
  pricePerSqm,
} from "@/lib/properties";

/**
 * Property detail page — 8 sections: gallery, overview, facts & features,
 * monthly cost + calculator, location/area, agent contact, similar homes,
 * FAQ + CTA. Statically generated with per-page SEO metadata.
 */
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

const AGENT_BY_CITY = {
  Stockholm: AGENTS[0],
  Gothenburg: AGENTS[1],
  Malmö: AGENTS[1],
  Uppsala: AGENTS[2],
};

export default async function PropertyPage({ params }) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  const agent = AGENT_BY_CITY[property.city] ?? AGENTS[0];
  const cityInfo = CITY_INFO.find((city) => city.name === property.city);
  const cityStats = getCityStats(property.city);
  const similar = getSimilarProperties(property, 3);
  const estimate = calculateMortgageBreakdown({
    price: property.price,
    downPaymentPercent: 15,
    annualInterestRate: 3.5,
    years: 25,
    monthlyFee: property.monthlyFee,
  });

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
    ["Area", `${property.area}, ${property.city}`],
  ];

  return (
    <>
      <div className="container property-detail">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Properties", href: "/properties" },
            { label: property.city, href: `/properties?city=${encodeURIComponent(property.city)}` },
            { label: property.area },
          ]}
        />

        {/* 1 — Gallery */}
        <section aria-label={`Gallery for ${property.title}`} className="gallery">
          <PropertyVisual property={property} large />
          <ul className="gallery-thumbs" aria-label="More illustrated views">
            {[24, -18, 48].map((shift, index) => (
              <li key={shift}>
                <PropertyVisual
                  property={{ ...property, hue: (property.hue + shift + 360) % 360 }}
                />
                <span className="gallery-caption">
                  {["Street view", "Evening light", "Neighbourhood"][index]} (illustration)
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="detail-grid">
          <article>
            {/* 2 — Overview */}
            <p className="property-card-location">
              {property.area} · {property.city}
            </p>
            <h1>{property.title}</h1>
            <p className="detail-price">{formatPriceSEK(property.price)}</p>
            <ul className="detail-summary-list" aria-label="Key facts">
              <li>{property.beds} bed{property.beds === 1 ? "" : "s"}</li>
              <li>{property.baths} bath{property.baths === 1 ? "" : "s"}</li>
              <li>{property.sizeSqm} m²</li>
              <li>{property.type}</li>
              <li>Built {property.yearBuilt}</li>
              <li>Energy {property.energyClass}</li>
            </ul>

            <h2>About this home</h2>
            <p>{property.description}</p>
            <p>
              Homes in {property.area} are currently listed at an average of{" "}
              {formatNumber(cityStats.averagePricePerSqm)} kr/m² across{" "}
              {property.city}; this home is priced at{" "}
              {formatNumber(pricePerSqm(property))} kr/m², which makes it{" "}
              {pricePerSqm(property) <= cityStats.averagePricePerSqm
                ? "competitively priced for the city"
                : "a premium option for the city"}
              . Viewings are held by appointment — use the agent form to book.
            </p>

            {/* 3 — Features & amenities */}
            <h2>Features &amp; amenities</h2>
            <ul className="feature-list">
              {property.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
              <li>Fibre broadband ready</li>
              <li>Storage space</li>
            </ul>

            {/* 5 — Location / area */}
            <h2>Living in {property.area}, {property.city}</h2>
            {cityInfo ? <p>{cityInfo.description}</p> : null}
            <ul className="chip-list">
              {(cityInfo?.highlights ?? []).map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <dl className="summary-strip summary-strip--inline" aria-label={`${property.city} market snapshot`}>
              <div>
                <dt>Homes listed in {property.city}</dt>
                <dd>{cityStats.count}</dd>
              </div>
              <div>
                <dt>Average asking price</dt>
                <dd>{formatPriceSEK(cityStats.averagePrice)}</dd>
              </div>
              <div>
                <dt>Average per m²</dt>
                <dd>{formatNumber(cityStats.averagePricePerSqm)} kr</dd>
              </div>
            </dl>
            <p>
              <Link href={`/properties?city=${encodeURIComponent(property.city)}`}>
                See all homes in {property.city} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </article>

          <aside>
            {/* 3 — Facts */}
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

            {/* 4 — Monthly cost + calculator */}
            <section className="monthly-cost" aria-labelledby="monthly-cost-heading">
              <h2 id="monthly-cost-heading">Estimated monthly cost</h2>
              <p className="monthly-cost-amount">
                {formatPriceSEK(estimate.totalMonthlyCost)}
                <span>/month</span>
              </p>
              <p>
                With 15% down ({formatPriceSEK(estimate.downPayment)}), a loan
                of {formatPriceSEK(estimate.loanAmount)} at 3.5% over 25 years
                {property.monthlyFee > 0
                  ? `, plus the ${formatPriceSEK(property.monthlyFee)} association fee`
                  : ""}
                . Adjust the numbers below.
              </p>
            </section>
            <MortgageCalculator price={property.price} monthlyFee={property.monthlyFee} />

            {/* 6 — Agent contact */}
            <section className="agent-contact" aria-labelledby="agent-heading">
              <div className="agent-contact-head">
                <span
                  className="agent-avatar"
                  aria-hidden="true"
                  style={{ background: `linear-gradient(150deg, hsl(${agent.hue} 60% 45%), hsl(${agent.hue} 65% 28%))` }}
                >
                  {agent.initials}
                </span>
                <div>
                  <h2 id="agent-heading">{agent.name}</h2>
                  <p className="agent-role">{agent.role}</p>
                </div>
              </div>
              <p>{agent.bio}</p>
              <ContactForm variant="agent" propertyTitle={property.title} />
            </section>
          </aside>
        </div>
      </div>

      {/* 7 — Similar properties */}
      <section className="section section--tinted" aria-labelledby="similar-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Keep looking"
            title="Similar homes"
            lede={`More homes in and around ${property.city} at a comparable price.`}
            href="/properties"
            linkLabel="Browse all homes"
          />
          <ul className="property-grid">
            {similar.map((candidate, index) => (
              <Reveal as="li" key={candidate.id} delay={index * 90}>
                <PropertyCard property={candidate} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 8 — FAQ + CTA */}
      <section className="section" aria-labelledby="detail-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Good to know" title="Before you book a viewing" />
          <FaqList items={FAQS.slice(0, 3)} />
          <Reveal>
            <div className="cta-banner cta-banner--spaced">
              <div>
                <p className="section-eyebrow">Next step</p>
                <h2>Want the full monthly-cost picture?</h2>
                <p>Run this home through the full mortgage calculator with your own deposit and income.</p>
              </div>
              <Link href="/mortgage-calculator" className="button button--accent button--large">
                Open calculator
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
