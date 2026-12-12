import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  HowItWorks,
  SectionHeading,
  StatsBar,
  TestimonialsSection,
} from "@/components/Sections";
import { AGENTS } from "@/lib/content";

export const metadata = {
  title: "About us",
  description:
    "Sweden Property Finder helps buyers compare homes by true monthly cost across Stockholm, Gothenburg, Malmö and Uppsala. Meet the team and our values.",
};

const VALUES = [
  ["Honest numbers first", "Asking price is only half the story. We always show the association fee, price per m² and an estimated monthly cost beside it."],
  ["Calm, not pressure", "Bidding is stressful enough. We agree ceilings in advance and never rush a decision you have to live in."],
  ["Local knowledge", "Neighbourhoods differ street by street. Our advisors live in the cities they cover and know which courtyards get the evening sun."],
  ["Plain language", "Bostadsrätt, avgift, lagfart, pantbrev — Swedish buying has its own vocabulary. We translate every term before you sign anything."],
];

/**
 * About page — 8 sections: hero, story, stats, values, team,
 * how we work, testimonials, CTA.
 */
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A calmer way to buy a home in Sweden"
        lede="We started Sweden Property Finder because comparing homes should not require a spreadsheet, a dictionary and a leap of faith."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="section" aria-labelledby="story-heading">
        <div className="container two-col">
          <Reveal>
            <p className="section-eyebrow">Our story</p>
            <h2 id="story-heading">Built from a buyer's frustration</h2>
            <p>
              Anyone who has bought a home in Sweden knows the pattern: a
              beautiful listing, an asking price that looks manageable — and
              then the monthly association fee, the bidding war and the bank's
              amortisation rules arrive as surprises.
            </p>
            <p>
              We built the tool we wished existed: every home presented with
              its price per square metre, its monthly fee and a realistic
              mortgage estimate on the same page. Then we added advisors who
              explain the process in plain language, in English or Swedish,
              whether you are moving across the street or across the world.
            </p>
            <p>
              Today we cover Stockholm, Gothenburg, Malmö and Uppsala, helping
              first-time buyers, growing families and relocators compare homes
              by what they truly cost to live in.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="story-panel" role="img" aria-label="Illustration of Swedish rooftops at dusk">
              <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="storySky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14508c" />
                    <stop offset="100%" stopColor="#0b2a4a" />
                  </linearGradient>
                </defs>
                <rect width="480" height="360" fill="url(#storySky)" />
                <circle cx="392" cy="70" r="34" fill="#f2c230" />
                <g fill="#081f38">
                  <path d="M0 360 L0 230 L70 190 L140 230 L140 360 Z" />
                  <path d="M120 360 L120 200 L210 150 L300 200 L300 360 Z" />
                  <path d="M280 360 L280 240 L360 195 L440 240 L440 360 Z" />
                  <path d="M420 360 L420 260 L480 225 L480 360 Z" />
                </g>
                <g fill="#f7d774">
                  {[
                    [45, 255], [85, 255], [45, 295], [175, 215], [220, 215],
                    [175, 260], [220, 260], [175, 305], [330, 265], [375, 265], [330, 305],
                  ].map(([x, y]) => (
                    <rect key={`${x}-${y}`} x={x} y={y} width="18" height="24" rx="2" />
                  ))}
                </g>
              </svg>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBar />

      <section className="section section--tinted" aria-labelledby="values-heading">
        <div className="container">
          <SectionHeading eyebrow="Our values" title="What we optimise for" />
          <ul className="card-grid card-grid--4">
            {VALUES.map(([title, text], index) => (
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

      <section className="section" aria-labelledby="team-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Meet the team"
            title="Advisors who know their streets"
            lede="Fictional sample team for this demo — in a live service, these are the people who would walk viewings with you."
            href="/contact"
            linkLabel="Talk to us"
          />
          <ul className="card-grid card-grid--3">
            {AGENTS.map((agent, index) => (
              <Reveal as="li" key={agent.name} delay={index * 90}>
                <article className="agent-card">
                  <span
                    className="agent-avatar"
                    aria-hidden="true"
                    style={{ background: `linear-gradient(150deg, hsl(${agent.hue} 60% 45%), hsl(${agent.hue} 65% 28%))` }}
                  >
                    {agent.initials}
                  </span>
                  <h3>{agent.name}</h3>
                  <p className="agent-role">{agent.role}</p>
                  <p>{agent.bio}</p>
                  <ul className="chip-list">
                    {agent.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />
      <TestimonialsSection />

      <section className="section" aria-labelledby="about-cta-heading">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <p className="section-eyebrow">Start your search</p>
                <h2 id="about-cta-heading">See what your budget buys in Sweden</h2>
                <p>Browse the current sample listings or talk to an advisor about your move.</p>
              </div>
              <div className="cta-actions">
                <Link href="/properties" className="button button--accent button--large">
                  Browse homes
                </Link>
                <Link href="/contact" className="button button--light button--large">
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
