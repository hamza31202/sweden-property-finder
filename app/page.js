import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import {
  CitiesSection,
  FeaturedSection,
  HowItWorks,
  MortgageCta,
  NewsletterSection,
  SectionHeading,
  StatsBar,
  TestimonialsSection,
  TrustBadges,
} from "@/components/Sections";
import { FAQS } from "@/lib/content";
import { CITIES, PROPERTIES } from "@/lib/properties";

export const metadata = {
  title: "Sweden Property Finder — Homes in Stockholm, Gothenburg, Malmö & Uppsala",
  description:
    "Search apartments, houses and townhouses across Sweden with clear SEK prices, honest monthly costs, saved favorites and a built-in mortgage calculator.",
};

/**
 * Home page — 8 sections:
 * 1 hero + search, 2 stats bar, 3 featured homes, 4 cities,
 * 5 how it works, 6 trust badges, 7 testimonials, 8 mortgage CTA + FAQ + newsletter.
 * Server-rendered shell; interactivity lives in small client components.
 */
export default function HomePage() {
  return (
    <>
      {/* 1 — Hero with search */}
      <section className="hero">
        <div className="hero-skyline" aria-hidden="true">
          <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" focusable="false">
            <g fill="rgb(255 255 255 / 0.07)">
              <rect x="40" y="90" width="110" height="130" rx="4" />
              <rect x="180" y="55" width="90" height="165" rx="4" />
              <rect x="300" y="115" width="130" height="105" rx="4" />
              <rect x="1010" y="70" width="100" height="150" rx="4" />
              <rect x="1140" y="110" width="140" height="110" rx="4" />
              <rect x="1310" y="45" width="90" height="175" rx="4" />
            </g>
            <g fill="rgb(242 194 48 / 0.55)">
              {[
                [70, 115], [105, 115], [70, 150], [205, 85], [235, 120], [205, 155],
                [340, 140], [385, 140], [1040, 100], [1075, 135], [1180, 140],
                [1230, 140], [1340, 80], [1370, 115],
              ].map(([x, y]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width="14" height="18" rx="2" />
              ))}
            </g>
          </svg>
        </div>
        <div className="container hero-inner">
          <p className="hero-eyebrow">Stockholm · Gothenburg · Malmö · Uppsala</p>
          <h1>Find a home you will love in Sweden</h1>
          <p className="hero-lede">
            Browse apartments, houses and townhouses with clear prices in SEK,
            honest monthly costs and a built-in mortgage calculator — so you
            can compare homes the way a buyer actually would.
          </p>
          <HeroSearch />
          <ul className="hero-quicklinks" aria-label="Popular searches">
            <li><Link href="/properties?city=Stockholm">Stockholm apartments</Link></li>
            <li><Link href="/properties?type=House">Houses with gardens</Link></li>
            <li><Link href="/properties?minBeds=3">3+ bedrooms</Link></li>
            <li><Link href="/properties?maxPrice=4000000">Under 4 000 000 kr</Link></li>
          </ul>
        </div>
      </section>

      {/* 2 — Stats */}
      <StatsBar />

      {/* 3 — Featured homes */}
      <FeaturedSection limit={6} />

      {/* 4 — Cities */}
      <CitiesSection />

      {/* 5 — How it works */}
      <HowItWorks />

      {/* 6 — Trust badges */}
      <TrustBadges />

      {/* 7 — Testimonials */}
      <TestimonialsSection />

      {/* 8 — Mortgage CTA */}
      <MortgageCta />

      {/* 9 — FAQ preview + newsletter */}
      <section className="section" aria-labelledby="home-faq-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Good to know"
            title="Questions every buyer asks"
            href="/contact"
            linkLabel="Ask us anything"
          />
          <FaqList items={FAQS.slice(0, 3)} />
        </div>
      </section>
      <NewsletterSection />
    </>
  );
}
