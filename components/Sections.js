import Link from "next/link";
import Reveal from "./Reveal";
import NewsletterForm from "./NewsletterForm";
import PropertyCard from "./PropertyCard";
import { CITY_INFO, PROCESS_STEPS, TESTIMONIALS } from "@/lib/content";
import {
  CITIES,
  PROPERTIES,
  formatNumber,
  formatPriceSEK,
  getCityStats,
  getFeaturedProperties,
} from "@/lib/properties";

/** Section heading block with eyebrow, title, lede and optional link. */
export function SectionHeading({ eyebrow, title, lede, href, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {lede ? <p className="section-lede">{lede}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="button button--ghost">
          {linkLabel ?? "View all"} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}

export function StatsBar() {
  const averagePerSqm = Math.round(
    PROPERTIES.reduce((sum, p) => sum + p.price / p.sizeSqm, 0) / PROPERTIES.length,
  );
  const stats = [
    [`${PROPERTIES.length}`, "Sample homes listed"],
    [`${CITIES.length}`, "Cities covered"],
    [`${formatNumber(averagePerSqm)} kr`, "Average price per m²"],
    ["15%", "Minimum down payment"],
  ];
  return (
    <section className="stats-bar" aria-label="Marketplace statistics">
      <div className="container">
        <dl className="stats-grid">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dd>{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function TrustBadges() {
  const badges = [
    ["Transparent monthly costs", "Asking price, fee and mortgage estimate on every home"],
    ["Price per m² compared", "See instantly whether a home is fair for its area"],
    ["No account needed", "Save favorites in your browser and pick up where you left off"],
    ["Guidance at every step", "Bidding, contracts and bank paperwork explained in plain language"],
  ];
  return (
    <section className="section" aria-labelledby="trust-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Why buyers trust us"
          title="Buying, without the guesswork"
          lede="Swedish home buying has its own rules — mortgage caps, association fees, open bidding. We make each one visible before you commit."
        />
        <ul className="card-grid card-grid--4">
          {badges.map(([title, text], index) => (
            <Reveal as="li" key={title} delay={index * 80}>
              <article className="info-card">
                <span className="info-card-icon" aria-hidden="true">✓</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FeaturedSection({ limit = 6 }) {
  const featured = getFeaturedProperties().slice(0, limit);
  return (
    <section className="section" aria-labelledby="featured-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Hand-picked"
          title="Featured homes"
          lede="A shortlist of standout listings across our four cities — sea views, roof terraces and energy-class-A townhouses."
          href="/properties"
          linkLabel="Browse all homes"
        />
        <ul className="property-grid">
          {featured.map((property, index) => (
            <Reveal as="li" key={property.id} delay={(index % 3) * 90}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CitiesSection() {
  return (
    <section className="section section--tinted" aria-labelledby="cities-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Where to live"
          title="Explore by city"
          lede="Four cities, four different ways of life. Compare average prices and jump straight into each city's listings."
        />
        <ul className="card-grid card-grid--4 city-grid">
          {CITY_INFO.map((city, index) => {
            const stats = getCityStats(city.name);
            return (
              <Reveal as="li" key={city.name} delay={index * 80}>
                <article
                  className="city-card"
                  style={{
                    background: `linear-gradient(160deg, hsl(${city.hue} 60% 42%), hsl(${city.hue} 65% 26%))`,
                  }}
                >
                  <h3>{city.name}</h3>
                  <p className="city-tagline">{city.tagline}</p>
                  <p>{city.description}</p>
                  <ul className="chip-list chip-list--light">
                    {city.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <dl className="city-stats">
                    <div>
                      <dt>Homes listed</dt>
                      <dd>{stats.count}</dd>
                    </div>
                    <div>
                      <dt>Avg. price</dt>
                      <dd>{formatPriceSEK(stats.averagePrice)}</dd>
                    </div>
                    <div>
                      <dt>Avg. per m²</dt>
                      <dd>{formatNumber(stats.averagePricePerSqm)} kr</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/properties?city=${encodeURIComponent(city.name)}`}
                    className="button button--accent"
                  >
                    Homes in {city.name}
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-heading">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="From shortlist to keys in four steps"
          lede="A clear process whether this is your first home or your fifth move."
        />
        <ol className="steps-grid">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 90}>
              <article className="step-card">
                <span className="step-number" aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section section--tinted" aria-labelledby="testimonials-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Buyer stories"
          title="What recent buyers say"
          lede="Sample stories from the demo dataset, in the spirit of the feedback this service is designed to earn."
        />
        <ul className="card-grid card-grid--3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal as="li" key={testimonial.name} delay={index * 90}>
              <figure className="testimonial-card">
                <span className="testimonial-stars" aria-label="Rated 5 out of 5">★★★★★</span>
                <blockquote>
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MortgageCta() {
  return (
    <section className="section" aria-labelledby="mortgage-cta-heading">
      <div className="container">
        <Reveal>
          <div className="cta-banner">
            <div>
              <p className="section-eyebrow">Know your monthly cost</p>
              <h2 id="mortgage-cta-heading">What would your home cost per month?</h2>
              <p>
                Try the full mortgage calculator: down payment from Sweden's 15%
                minimum, interest, term, association fee — plus an affordability
                check and year-by-year amortisation chart.
              </p>
            </div>
            <Link href="/mortgage-calculator" className="button button--accent button--large">
              Open the calculator
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section className="section section--tinted" aria-labelledby="newsletter-heading">
      <div className="container newsletter-layout">
        <div>
          <p className="section-eyebrow">Stay ahead of the market</p>
          <h2 id="newsletter-heading">New homes, straight to your inbox</h2>
          <p className="section-lede">
            The best homes in Stockholm, Gothenburg, Malmö and Uppsala often sell
            within days. Get a short alert when a matching home appears — and a
            monthly price-per-m² summary for your cities.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}

export function BuyingTips() {
  const tips = [
    [
      "Compare monthly cost, not just price",
      "A cheaper home with a high association fee can cost more every month than a pricier home with a low fee. Every listing here shows both.",
    ],
    [
      "Check the association's finances",
      "For bostadsrätt, ask for the annual report: debt per m² and planned renovations decide whether your fee will rise.",
    ],
    [
      "Set your bidding ceiling early",
      "Decide your maximum before the first bid, based on monthly cost you can carry at a higher interest rate than today's.",
    ],
    [
      "Budget for the extra costs",
      "Beyond the 15% down payment, houses carry lagfart and pantbrev costs, and every move needs insurance and moving expenses.",
    ],
  ];
  return (
    <section className="section" aria-labelledby="tips-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Buying tips"
          title="Four things smart buyers check"
        />
        <ul className="card-grid card-grid--4">
          {tips.map(([title, text], index) => (
            <Reveal as="li" key={title} delay={index * 80}>
              <article className="info-card">
                <span className="info-card-icon" aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
