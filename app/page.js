import PropertyExplorer from "@/components/PropertyExplorer";
import { CITIES, PROPERTIES } from "@/lib/properties";

/**
 * Home page (server component).
 *
 * The hero and page shell are rendered on the server for fast first paint
 * and good SEO; only the interactive explorer is a client component.
 */
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">Stockholm · Gothenburg · Malmö · Uppsala</p>
          <h1>Find a home you will love in Sweden</h1>
          <p className="hero-lede">
            Browse apartments, houses and townhouses with clear prices in SEK,
            honest monthly costs and a built-in mortgage calculator — so you
            can compare homes the way a buyer actually would.
          </p>
          <ul className="hero-stats" aria-label="Marketplace highlights">
            <li>
              <strong>{PROPERTIES.length}</strong> sample homes
            </li>
            <li>
              <strong>{CITIES.length}</strong> cities
            </li>
            <li>
              <strong>SEK</strong> prices &amp; fees
            </li>
          </ul>
        </div>
      </section>

      <div className="container">
        <PropertyExplorer properties={PROPERTIES} />
      </div>
    </>
  );
}
