import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import { NewsletterSection, SectionHeading } from "@/components/Sections";
import { AGENTS, FAQS } from "@/lib/content";

export const metadata = {
  title: "Contact us",
  description:
    "Talk to Sweden Property Finder about buying, selling, valuation or mortgage advice in Stockholm, Gothenburg, Malmö and Uppsala.",
};

const OFFICES = [
  ["Stockholm", "Drottninggatan 12, 111 51 Stockholm", "Mon–Fri 09:00–17:00"],
  ["Gothenburg", "Kungsportsavenyen 4, 411 36 Gothenburg", "Mon–Fri 09:00–17:00"],
  ["Malmö", "Stortorget 8, 211 34 Malmö", "Mon–Fri 09:00–17:00"],
  ["Uppsala", "Dragarbrunnsgatan 20, 753 20 Uppsala", "Mon–Fri 09:00–17:00"],
];

/**
 * Contact page — 8 sections: hero, contact info cards, form + office/map
 * visual, offices grid, team mini-cards, FAQ, newsletter, CTA.
 */
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a property advisor"
        lede="Buying, selling or just curious what your budget buys? Send a message and we will reply within one working day."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section section--compact" aria-label="Contact details">
        <div className="container">
          <ul className="card-grid card-grid--4">
            {[
              ["📞", "Call us", "+46 8 123 4567", "tel:+4681234567"],
              ["✉️", "Email", "hello@example.se", "mailto:hello@example.se"],
              ["🕘", "Opening hours", "Mon–Fri 09:00–17:00", null],
              ["📍", "Head office", "Drottninggatan 12, Stockholm", null],
            ].map(([icon, title, text, href], index) => (
              <Reveal as="li" key={title} delay={index * 80}>
                <article className="info-card info-card--center">
                  <span className="info-card-icon info-card-icon--emoji" aria-hidden="true">{icon}</span>
                  <h2 className="info-card-title">{title}</h2>
                  <p>{href ? <a href={href}>{text}</a> : text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-form-heading">
        <div className="container two-col two-col--form">
          <Reveal>
            <p className="section-eyebrow">Send a message</p>
            <h2 id="contact-form-heading">How can we help?</h2>
            <p className="section-lede">
              Tell us about your move — areas you like, budget, timeline — and
              the right advisor will get back to you.
            </p>
            <ContactForm variant="contact" />
          </Reveal>
          <Reveal delay={120}>
            <div
              className="map-visual"
              role="img"
              aria-label="Stylised map illustration showing our four office cities: Stockholm, Gothenburg, Malmö and Uppsala"
            >
              <svg viewBox="0 0 480 420" aria-hidden="true" focusable="false">
                <rect width="480" height="420" fill="#eef4fa" />
                <g stroke="#c7d8ea" strokeWidth="10" strokeLinecap="round">
                  <path d="M60 380 C150 300 190 250 250 180 S380 80 430 40" fill="none" />
                  <path d="M40 120 C160 150 300 170 450 150" fill="none" />
                  <path d="M120 400 C180 300 300 260 420 300" fill="none" />
                </g>
                <g fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" fill="#0b2a4a">
                  <circle cx="330" cy="105" r="10" fill="#f2c230" stroke="#0b2a4a" strokeWidth="3" />
                  <text x="350" y="100">Uppsala</text>
                  <circle cx="365" cy="165" r="12" fill="#f2c230" stroke="#0b2a4a" strokeWidth="3" />
                  <text x="385" y="170">Stockholm</text>
                  <circle cx="140" cy="255" r="10" fill="#f2c230" stroke="#0b2a4a" strokeWidth="3" />
                  <text x="70" y="240">Gothenburg</text>
                  <circle cx="185" cy="365" r="10" fill="#f2c230" stroke="#0b2a4a" strokeWidth="3" />
                  <text x="205" y="370">Malmö</text>
                </g>
              </svg>
              <p className="map-caption">Four offices, one team — sample locations for this demo.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tinted" aria-labelledby="offices-heading">
        <div className="container">
          <SectionHeading eyebrow="Visit us" title="Our offices" />
          <ul className="card-grid card-grid--4">
            {OFFICES.map(([city, address, hours], index) => (
              <Reveal as="li" key={city} delay={index * 80}>
                <article className="info-card">
                  <h3>{city}</h3>
                  <p>{address}</p>
                  <p className="muted">{hours}</p>
                  <Link href={`/properties?city=${encodeURIComponent(city)}`}>
                    Homes in {city} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-team-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Who you will talk to"
            title="Meet your advisors"
            href="/about"
            linkLabel="More about us"
          />
          <ul className="card-grid card-grid--3">
            {AGENTS.map((agent, index) => (
              <Reveal as="li" key={agent.name} delay={index * 90}>
                <article className="agent-card agent-card--compact">
                  <span
                    className="agent-avatar"
                    aria-hidden="true"
                    style={{ background: `linear-gradient(150deg, hsl(${agent.hue} 60% 45%), hsl(${agent.hue} 65% 28%))` }}
                  >
                    {agent.initials}
                  </span>
                  <h3>{agent.name}</h3>
                  <p className="agent-role">{agent.role}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tinted" aria-labelledby="contact-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Before you write" title="Frequently asked questions" />
          <FaqList items={FAQS} />
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
