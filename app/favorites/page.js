import PageHero from "@/components/PageHero";
import FavoritesList from "@/components/FavoritesList";
import FaqList from "@/components/FaqList";
import {
  BuyingTips,
  CitiesSection,
  FeaturedSection,
  MortgageCta,
  NewsletterSection,
  SectionHeading,
} from "@/components/Sections";
import { FAQS } from "@/lib/content";
import { PROPERTIES } from "@/lib/properties";

export const metadata = {
  title: "Saved favorites",
  description:
    "Your saved homes in Sweden, stored privately in your browser. Compare prices and monthly costs across your shortlist.",
};

/**
 * Favorites page — 7 sections: hero, saved list (summary + grid/empty
 * state), featured suggestions, cities, buying tips, mortgage CTA,
 * FAQ + newsletter.
 */
export default function FavoritesPage() {
  return (
    <>
      <PageHero
        eyebrow="Your shortlist"
        title="Saved favorites"
        lede="Homes you hearted, kept privately in this browser. Compare asking prices, fees and monthly costs before booking viewings."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Favorites" }]}
      />

      <section className="section" aria-label="Saved homes">
        <div className="container">
          <FavoritesList properties={PROPERTIES} />
        </div>
      </section>

      <FeaturedSection limit={3} />
      <CitiesSection />
      <BuyingTips />
      <MortgageCta />

      <section className="section section--tinted" aria-labelledby="favorites-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Good to know" title="Shortlist questions" />
          <FaqList items={FAQS.slice(0, 3)} />
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
