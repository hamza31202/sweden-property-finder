import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://sweden-property-finder.netlify.app"),
  title: {
    default: "Sweden Property Finder — Homes in Stockholm, Gothenburg, Malmö & Uppsala",
    template: "%s | Sweden Property Finder",
  },
  description:
    "Search apartments, houses and townhouses across Sweden. Filter by city, bedrooms and price in SEK, save favorites, and estimate your monthly mortgage cost.",
  authors: [{ name: "Muhammad Hamza Khan", url: "https://github.com/hamza31202" }],
  openGraph: {
    title: "Sweden Property Finder",
    description:
      "A multi-page Next.js real-estate website: search, favorites, property pages, services, a full mortgage calculator and a JSON API.",
    type: "website",
    locale: "en_SE",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
