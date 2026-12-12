import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { CITIES } from "@/lib/properties";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">Sweden Property Finder</p>
          <p>
            A calmer way to buy a home in Sweden: clear prices in SEK, honest
            monthly costs and guidance from first viewing to keys.
          </p>
          <p className="footer-demo-note">
            Portfolio demo with sample data — listings are not real homes for sale.
          </p>
        </div>

        <nav aria-label="Explore" className="footer-col">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/properties">All properties</Link></li>
            <li><Link href="/favorites">Saved favorites</Link></li>
            <li><Link href="/mortgage-calculator">Mortgage calculator</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Cities" className="footer-col">
          <h2>Cities</h2>
          <ul>
            {CITIES.map((city) => (
              <li key={city}>
                <Link href={`/properties?city=${encodeURIComponent(city)}`}>
                  Homes in {city}
                </Link>
              </li>
            ))}
            <li><a href="/api/properties">Listings API (JSON)</a></li>
          </ul>
        </nav>

        <div className="footer-col footer-newsletter">
          <h2>New-listing alerts</h2>
          <p>One email when a home matching your cities appears. No spam.</p>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            Built by{" "}
            <a href="https://github.com/hamza31202" target="_blank" rel="noreferrer">
              Muhammad Hamza Khan
            </a>{" "}
            ·{" "}
            <a
              href="https://www.linkedin.com/in/hamza-khan-fullstack-developer/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>{" "}
            ·{" "}
            <a href="https://hamzakhan-com.netlify.app/" target="_blank" rel="noreferrer">
              Portfolio
            </a>
          </p>
          <p>Sample data · Prices in SEK · Not financial advice</p>
        </div>
      </div>
    </footer>
  );
}
