import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import {
  HowItWorks,
  MortgageCta,
  SectionHeading,
  TestimonialsSection,
  TrustBadges,
} from "@/components/Sections";
import { FAQS, SERVICES } from "@/lib/content";

export const metadata = {
  title: "Services — buying, selling, valuation & mortgage advice",
  description:
    "Property services in Stockholm, Gothenburg, Malmö and Uppsala: buying guidance, selling, written valuations and mortgage advice with transparent fees.",
};

const SERVICE_ICONS = {
  key: "🔑",
  tag: "🏷️",
  chart: "📊",
  calculator: "🧮",
};

const PRICING = [
  ["Buying guidance", "Free for buyers", "Our fee is paid by the seller in a standard Swedish transaction, so buyer guidance costs you nothing."],
  ["Selling commission", "From 1.5% of final price", "Includes valuation, presentation advice, listing and viewing management. Exact quote after a valuation visit."],
  ["Written valuation", "1 995 kr fixed", "Comparable-sales report for remortgaging, estate or separation matters, delivered within 48 hours."],
  ["Mortgage advice session", "Free 30-minute intro", "Monthly-cost modelling and a bank-ready checklist. No obligation, no product sales."],
];

/**
 * Services page — 8 sections: hero, service grid, process, pricing,
 * trust badges, testimonials, FAQ, mortgage CTA.
 */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Help at every step of the move"
        lede="Buying, selling, valuing or financing — one team that explains the Swedish rules in plain language and shows its maths."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <SectionHeading eyebrow="What we do" title="Our services" />
          <ul className="card-grid card-grid--4">
            {SERVICES.map((service, index) => (
              <Reveal as="li" key={service.title} delay={index * 80}>
                <article className="info-card info-card--service">
                  <span className="info-card-icon info-card-icon--emoji" aria-hidden="true">
                    {SERVICE_ICONS[service.icon]}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul className="check-list">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />

      <section className="section section--tinted" aria-labelledby="pricing-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Transparent pricing"
            title="Fees, stated up front"
            lede="Sample pricing for this demo. In a live service these figures would be confirmed in writing before any work begins."
          />
          <ul className="card-grid card-grid--4">
            {PRICING.map(([title, price, text], index) => (
              <Reveal as="li" key={title} delay={index * 80}>
                <article className="pricing-card">
                  <h3>{title}</h3>
                  <p className="pricing-amount">{price}</p>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
          <p className="section-note">
            No hidden charges: photography, styling and legal review are quoted
            separately before you commit to anything.
          </p>
        </div>
      </section>

      <TrustBadges />
      <TestimonialsSection />

      <section className="section" aria-labelledby="services-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Good to know" title="Service questions" />
          <FaqList items={FAQS} />
        </div>
      </section>

      <MortgageCta />

      <section className="section section--compact" aria-labelledby="services-cta-heading">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <p className="section-eyebrow">Not sure where to start?</p>
                <h2 id="services-cta-heading">Book a free intro call</h2>
                <p>Tell us about your move and we will suggest the right next step — no obligation.</p>
              </div>
              <Link href="/contact" className="button button--accent button--large">
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
