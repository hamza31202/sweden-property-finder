import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  THEME_COLOR,
  buildWebsiteJsonLd,
} from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Sweden Property Finder — Homes in Stockholm, Gothenburg, Malmö & Uppsala",
    template: "%s | Sweden Property Finder",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Muhammad Hamza Khan", url: "https://github.com/hamza31202" }],
  openGraph: {
    title: SITE_NAME,
    siteName: SITE_NAME,
    description:
      "A multi-page Next.js real-estate website: search, favorites, property pages, services, a full mortgage calculator and a JSON API.",
    type: "website",
    locale: "en_SE",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export const viewport = {
  themeColor: THEME_COLOR,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebsiteJsonLd()) }}
        />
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
