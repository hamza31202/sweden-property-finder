import PropertyExplorer from "@/components/PropertyExplorer";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import {
  BuyingTips,
  CitiesSection,
  MortgageCta,
  NewsletterSection,
  SectionHeading,
  StatsBar,
} from "@/components/Sections";
import { FAQS } from "@/lib/content";
import { CITIES, PROPERTIES, PROPERTY_TYPES, SORT_OPTIONS } from "@/lib/properties";

export const metadata = {
  title: "Properties for sale in Sweden",
  description:
    "Browse all sample homes for sale in Stockholm, Gothenburg, Malmö and Uppsala. Filter by city, type, bedrooms and price in SEK, and save your favorites.",
};

function parseInitialFilters(searchParams) {
  const city = CITIES.includes(searchParams.city) ? searchParams.city : "";
  const type = PROPERTY_TYPES.includes(searchParams.type) ? searchParams.type : "";
  const sort = SORT_OPTIONS.some((option) => option.value === searchParams.sort)
    ? searchParams.sort
    : "featured";
  const minBeds = [0, 1, 2, 3, 4].includes(Number(searchParams.minBeds))
    ? Number(searchParams.minBeds)
    : 0;
  const maxPrice = Number(searchParams.maxPrice) > 0 ? Number(searchParams.maxPrice) : 0;
  return {
    query: typeof searchParams.query === "string" ? searchParams.query : "",
    city,
    type,
    minBeds,
    maxPrice,
    sort,
    favoritesOnly: searchParams.favorites === "1",
  };
}

/**
 * Properties listing page — 7 sections:
 * 1 page hero, 2 stats, 3 filters + results, 4 cities strip,
 * 5 buying tips, 6 mortgage CTA, 7 FAQ + newsletter.
 * Initial filters arrive via query params from hero search / city cards.
 */
export default async function PropertiesPage({ searchParams }) {
  const params = await searchParams;
  const initialFilters = parseInitialFilters(params ?? {});

  return (
    <>
      <PageHero
        eyebrow="All homes"
        title={
          initialFilters.city
            ? `Homes for sale in ${initialFilters.city}`
            : "Properties for sale in Sweden"
        }
        lede="Every listing shows asking price, price per square metre and the monthly association fee — compare the true cost of living, not just the headline price."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Properties" }]}
      />
      <StatsBar />
      <div className="container">
        <PropertyExplorer properties={PROPERTIES} initialFilters={initialFilters} />
      </div>
      <CitiesSection />
      <BuyingTips />
      <MortgageCta />
      <section className="section section--tinted" aria-labelledby="properties-faq-heading">
        <div className="container">
          <SectionHeading eyebrow="Before you bid" title="Buying questions, answered" />
          <FaqList items={FAQS.slice(0, 4)} />
        </div>
      </section>
      <NewsletterSection />
    </>
  );
}
