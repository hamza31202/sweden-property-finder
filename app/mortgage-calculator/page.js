import Link from "next/link";
import PageHero from "@/components/PageHero";
import MortgageCalculatorFull from "@/components/MortgageCalculatorFull";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import { FeaturedSection, SectionHeading } from "@/components/Sections";
import { FAQS } from "@/lib/content";

export const metadata = {
  title: "Mortgage calculator — monthly cost in Sweden",
  description:
    "Calculate your Swedish mortgage: 15% minimum down payment, interest, term and association fee, with affordability check and year-by-year amortisation chart.",
};

const RULES = [
  ["85% mortgage cap", "Banks may lend at most 85% of the price, so the down payment (kontantinsats) is at least 15%."],
  ["Amortisation requirements", "Loans above 70% of the home's value must amortise at least 2% a year; above 50%, at least 1%. High loan-to-income adds more."],
  ["Association fee (avgift)", "For bostadsrätt apartments the monthly fee covers heating, water and maintenance — it belongs in every monthly-cost comparison."],
  ["Extra purchase costs", "Houses also carry lagfart (title registration, 1.5% of price) and pantbrev (mortgage deeds, 2% of the loan amount)."],
];

const TIPS = [
  ["Stress-test your budget", "Check the monthly cost at 2 percentage points above today's rate. If it still works, rate rises will not force a move."],
  ["A bigger deposit cuts two costs", "More down payment means a smaller loan and possibly a lower amortisation requirement — the calculator shows both effects."],
  ["Compare fee + mortgage together", "Two homes at the same price can differ by thousands per month once the association fee is included."],
  ["Get a loan promise early", "A lånelöfte (loan promise) from your bank makes your bids credible and your ceiling clear before viewings start."],
];

/**
 * Mortgage page — 8 sections: hero, calculator + breakdown chart,
 * Swedish rules, tips, featured homes, FAQ, CTA.
 * (Calculator form, affordability and chart count as distinct blocks.)
 */
export default function MortgageCalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Mortgage calculator"
        title="What will your home really cost per month?"
        lede="Enter a price and see the full picture: down payment, loan, interest, amortisation, association fee — and how the balance falls year by year."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Mortgage calculator" }]}
      />

      <section className="section" aria-label="Mortgage calculator">
        <div className="container">
          <MortgageCalculatorFull />
        </div>
      </section>

      <section className="section section--tinted" aria-labelledby="rules-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Swedish mortgage rules"
            title="Four rules that shape your loan"
            lede="General information for this demo — always confirm current rules with your bank."
          />
          <ul className="card-grid card-grid--4">
            {RULES.map(([title, text], index) => (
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

      <section className="section" aria-labelledby="mortgage-tips-heading">
        <div className="container">
          <SectionHeading eyebrow="Smart borrowing" title="Tips before you talk to the bank" />
          <ul className="card-grid card-grid--4">
            {TIPS.map(([title, text], index) => (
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

      <FeaturedSection limit={3} />

      <section className="section section--tinted" aria-labelledby="mortgage-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Good to know" title="Mortgage questions" />
          <FaqList items={FAQS.slice(0, 3)} />
        </div>
      </section>

      <section className="section" aria-labelledby="mortgage-cta-heading">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <p className="section-eyebrow">Free intro session</p>
                <h2 id="mortgage-cta-heading">Want a second pair of eyes on the numbers?</h2>
                <p>Book a free 30-minute mortgage advice session and bring your calculator results.</p>
              </div>
              <Link href="/contact" className="button button--accent button--large">
                Book advice
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
