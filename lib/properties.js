/**
 * Data layer for Sweden Property Finder.
 *
 * This is a portfolio demo, so the listings below are realistic sample data
 * written by hand — not real homes for sale. Area names are real Swedish
 * neighbourhoods, but no listing points at a real person's address.
 *
 * Keeping the data and the pure helper functions in one framework-free module
 * means the same logic can be reused by:
 *   - server components (the home page and the property detail pages),
 *   - the JSON API route (app/api/properties/route.js), and
 *   - the unit tests (tests/properties.test.js) with no extra dependencies.
 */

export const CITIES = ["Stockholm", "Gothenburg", "Malmö", "Uppsala"];

export const PROPERTY_TYPES = ["Apartment", "House", "Townhouse"];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "size-desc", label: "Largest first" },
  { value: "price-per-sqm", label: "Lowest price per m²" },
];

export const PROPERTIES = [
  {
    id: "sodermalm-light-filled-apartment",
    title: "Light-filled apartment near Nytorget",
    city: "Stockholm",
    area: "Södermalm",
    type: "Apartment",
    price: 6495000,
    beds: 2,
    baths: 1,
    sizeSqm: 68,
    monthlyFee: 3850,
    yearBuilt: 1929,
    energyClass: "D",
    hue: 210,
    featured: true,
    description:
      "A bright corner apartment in a classic 1920s building, a short walk from Nytorget's cafés. High ceilings, herringbone parquet and a south-facing balcony make the living room feel generous for its size.",
    features: ["Balcony", "Herringbone parquet", "High ceilings", "Shared laundry", "Bike storage", "Near metro"],
  },
  {
    id: "vasastan-family-apartment",
    title: "Family apartment by Vasaparken",
    city: "Stockholm",
    area: "Vasastan",
    type: "Apartment",
    price: 9950000,
    beds: 3,
    baths: 2,
    sizeSqm: 104,
    monthlyFee: 5200,
    yearBuilt: 1908,
    energyClass: "E",
    hue: 28,
    featured: true,
    description:
      "A calm three-bedroom home facing Vasaparken with original stucco details, a renovated kitchen and two bathrooms. The park, schools and Odenplan station are all within a few minutes on foot.",
    features: ["Park view", "Renovated kitchen", "Two bathrooms", "Fireplace", "Elevator", "Storage unit"],
  },
  {
    id: "hammarby-sjostad-waterfront-flat",
    title: "Waterfront flat in Hammarby Sjöstad",
    city: "Stockholm",
    area: "Hammarby Sjöstad",
    type: "Apartment",
    price: 5750000,
    beds: 2,
    baths: 1,
    sizeSqm: 74,
    monthlyFee: 4600,
    yearBuilt: 2007,
    energyClass: "C",
    hue: 190,
    featured: false,
    description:
      "Modern waterfront living with floor-to-ceiling windows over the canal, an open-plan kitchen and a glazed balcony for long Swedish summer evenings. Tram and ferry connections are right outside.",
    features: ["Water view", "Glazed balcony", "Open-plan kitchen", "Garage space available", "Gym in building", "Near tram"],
  },
  {
    id: "bromma-detached-house-garden",
    title: "Detached house with a sunny garden",
    city: "Stockholm",
    area: "Bromma",
    type: "House",
    price: 12400000,
    beds: 4,
    baths: 2,
    sizeSqm: 168,
    monthlyFee: 0,
    yearBuilt: 1962,
    energyClass: "C",
    hue: 130,
    featured: true,
    description:
      "A well-kept family house on a quiet, tree-lined street in Bromma. Four bedrooms, a fireplace, a large south-facing garden and a separate guest cottage that works well as a home office.",
    features: ["Large garden", "Guest cottage", "Fireplace", "Garage", "Home office", "Near lake swimming"],
  },
  {
    id: "haga-charming-apartment",
    title: "Charming apartment in Haga",
    city: "Gothenburg",
    area: "Haga",
    type: "Apartment",
    price: 3895000,
    beds: 1,
    baths: 1,
    sizeSqm: 52,
    monthlyFee: 2900,
    yearBuilt: 1898,
    energyClass: "E",
    hue: 350,
    featured: false,
    description:
      "A characterful one-bedroom flat in Gothenburg's oldest suburb, above the cobbled streets and cinnamon-bun cafés of Haga. Tiled stove, deep window sills and a shared courtyard garden.",
    features: ["Tiled stove", "Courtyard garden", "Original details", "Shared laundry", "Central location"],
  },
  {
    id: "majorna-townhouse-terrace",
    title: "Townhouse with terrace in Majorna",
    city: "Gothenburg",
    area: "Majorna",
    type: "Townhouse",
    price: 6250000,
    beds: 3,
    baths: 2,
    sizeSqm: 118,
    monthlyFee: 3400,
    yearBuilt: 2016,
    energyClass: "B",
    hue: 160,
    featured: true,
    description:
      "A modern townhouse over three floors near the harbour baths of Majorna. The top-floor terrace catches the evening sun, and the tram takes you into the centre in fifteen minutes.",
    features: ["Roof terrace", "Three floors", "Underfloor heating", "Parking space", "Near harbour baths"],
  },
  {
    id: "orgryte-villa-lake-view",
    title: "Villa with lake view in Örgryte",
    city: "Gothenburg",
    area: "Örgryte",
    type: "House",
    price: 8900000,
    beds: 4,
    baths: 2,
    sizeSqm: 186,
    monthlyFee: 0,
    yearBuilt: 1974,
    energyClass: "D",
    hue: 95,
    featured: false,
    description:
      "A spacious villa overlooking the Delsjön lakes, with a sauna, a wood-burning stove and forest trails starting at the end of the street. Renovated bathrooms and a new roof in recent years.",
    features: ["Lake view", "Sauna", "Wood stove", "Double garage", "Forest trails", "New roof"],
  },
  {
    id: "vastra-hamnen-sea-view-apartment",
    title: "Sea-view apartment in Västra Hamnen",
    city: "Malmö",
    area: "Västra Hamnen",
    type: "Apartment",
    price: 4495000,
    beds: 2,
    baths: 1,
    sizeSqm: 79,
    monthlyFee: 4100,
    yearBuilt: 2011,
    energyClass: "B",
    hue: 200,
    featured: true,
    description:
      "Wake up to views of the Öresund bridge from this energy-efficient apartment in Malmö's western harbour. The Turning Torso, sea baths and the university are all on your doorstep.",
    features: ["Sea view", "Balcony", "Energy efficient", "Garage space available", "Near sea baths", "Elevator"],
  },
  {
    id: "mollevangen-city-apartment",
    title: "City apartment by Möllevångstorget",
    city: "Malmö",
    area: "Möllevången",
    type: "Apartment",
    price: 2495000,
    beds: 1,
    baths: 1,
    sizeSqm: 47,
    monthlyFee: 2350,
    yearBuilt: 1935,
    energyClass: "D",
    hue: 45,
    featured: false,
    description:
      "A smart first home in lively Möllevången, Malmö's most international neighbourhood. The market square, Folkets Park and Triangeln station are all a short walk away.",
    features: ["Balcony", "Renovated bathroom", "Shared laundry", "Near station", "Good first home"],
  },
  {
    id: "limhamn-house-near-sea",
    title: "Family house near the sea in Limhamn",
    city: "Malmö",
    area: "Limhamn",
    type: "House",
    price: 6950000,
    beds: 4,
    baths: 2,
    sizeSqm: 154,
    monthlyFee: 0,
    yearBuilt: 1988,
    energyClass: "C",
    hue: 175,
    featured: false,
    description:
      "A bright family house in old Limhamn, minutes from the harbour, the beach and the limestone quarry nature reserve. Sunny garden, conservatory and a separate studio above the garage.",
    features: ["Conservatory", "Studio above garage", "Sunny garden", "Near beach", "Fireplace"],
  },
  {
    id: "luthagen-apartment-river-view",
    title: "Apartment with river view in Luthagen",
    city: "Uppsala",
    area: "Luthagen",
    type: "Apartment",
    price: 3650000,
    beds: 2,
    baths: 1,
    sizeSqm: 66,
    monthlyFee: 3200,
    yearBuilt: 1948,
    energyClass: "D",
    hue: 260,
    featured: false,
    description:
      "A peaceful two-bedroom apartment looking over the Fyris river, in one of Uppsala's most popular areas. Cycle paths along the water lead straight into the city centre and university.",
    features: ["River view", "Balcony", "Cycle storage", "Shared laundry", "Near university"],
  },
  {
    id: "kungsangen-modern-townhouse",
    title: "Modern townhouse in Kungsängen",
    city: "Uppsala",
    area: "Kungsängen",
    type: "Townhouse",
    price: 5295000,
    beds: 3,
    baths: 2,
    sizeSqm: 112,
    monthlyFee: 3750,
    yearBuilt: 2021,
    energyClass: "A",
    hue: 20,
    featured: true,
    description:
      "A nearly new, energy-class-A townhouse with a private patio, solar panels and smart heating. The station and Uppsala's city centre are a ten-minute cycle ride away.",
    features: ["Solar panels", "Private patio", "Energy class A", "Smart heating", "Parking space", "Near station"],
  },
];

/** Format a number as Swedish kronor, e.g. 6495000 -> "6 495 000 kr". */
export function formatPriceSEK(amount) {
  if (!Number.isFinite(amount)) return "—";
  return `${new Intl.NumberFormat("sv-SE").format(Math.round(amount))} kr`;
}

/** Format a plain number with Swedish thousands separators. */
export function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("sv-SE").format(value);
}

export function pricePerSqm(property) {
  if (!property || !property.sizeSqm) return 0;
  return Math.round(property.price / property.sizeSqm);
}

export function getPropertyById(id) {
  return PROPERTIES.find((property) => property.id === id) ?? null;
}

export function getFeaturedProperties() {
  return PROPERTIES.filter((property) => property.featured);
}

/**
 * Filter a list of properties. Every filter is optional; an empty/absent
 * value means "no restriction". Unknown values simply match nothing, which
 * keeps the API route safe against arbitrary query strings.
 */
export function filterProperties(properties, filters = {}) {
  const {
    query = "",
    city = "",
    type = "",
    minBeds = 0,
    maxPrice = 0,
    favoritesOnly = false,
    favoriteIds = [],
  } = filters;

  const needle = String(query).trim().toLowerCase();
  const favorites = new Set(favoriteIds);

  return properties.filter((property) => {
    if (city && property.city !== city) return false;
    if (type && property.type !== type) return false;
    if (minBeds && property.beds < Number(minBeds)) return false;
    if (maxPrice && property.price > Number(maxPrice)) return false;
    if (favoritesOnly && !favorites.has(property.id)) return false;
    if (needle) {
      const haystack = `${property.title} ${property.area} ${property.city} ${property.type}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
}

/** Return a new, sorted array. The input array is never mutated. */
export function sortProperties(properties, sort = "featured") {
  const sorted = [...properties];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "size-desc":
      return sorted.sort((a, b) => b.sizeSqm - a.sizeSqm);
    case "price-per-sqm":
      return sorted.sort((a, b) => pricePerSqm(a) - pricePerSqm(b));
    case "featured":
    default:
      return sorted.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price,
      );
  }
}

/**
 * Monthly payment for a standard amortising loan (annuity formula).
 * Returns 0 for invalid input instead of NaN so the UI can render safely.
 */
export function calculateMonthlyPayment({ loanAmount, annualInterestRate, years }) {
  const principal = Number(loanAmount);
  const rate = Number(annualInterestRate);
  const termYears = Number(years);

  if (!Number.isFinite(principal) || principal <= 0) return 0;
  if (!Number.isFinite(termYears) || termYears <= 0) return 0;
  if (!Number.isFinite(rate) || rate < 0) return 0;

  const payments = termYears * 12;
  if (rate === 0) return principal / payments;

  const monthlyRate = rate / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, payments);
  return (principal * monthlyRate * factor) / (factor - 1);
}

/** Homes similar to the given one: same city first, then closest price. */
export function getSimilarProperties(property, count = 3) {
  if (!property) return [];
  return PROPERTIES.filter((candidate) => candidate.id !== property.id)
    .sort((a, b) => {
      const cityScore = Number(b.city === property.city) - Number(a.city === property.city);
      if (cityScore !== 0) return cityScore;
      return Math.abs(a.price - property.price) - Math.abs(b.price - property.price);
    })
    .slice(0, count);
}

/** Aggregate stats for one city, used on the home page city cards. */
export function getCityStats(city, properties = PROPERTIES) {
  const homes = properties.filter((property) => property.city === city);
  if (homes.length === 0) {
    return { city, count: 0, averagePrice: 0, averagePricePerSqm: 0, lowestPrice: 0 };
  }
  const averagePrice = Math.round(
    homes.reduce((sum, property) => sum + property.price, 0) / homes.length,
  );
  const averagePricePerSqm = Math.round(
    homes.reduce((sum, property) => sum + pricePerSqm(property), 0) / homes.length,
  );
  return {
    city,
    count: homes.length,
    averagePrice,
    averagePricePerSqm,
    lowestPrice: Math.min(...homes.map((property) => property.price)),
  };
}

/**
 * Full mortgage breakdown for the standalone calculator page.
 * Returns zeros for invalid input so the UI can render safely.
 */
export function calculateMortgageBreakdown({
  price,
  downPaymentPercent = 15,
  annualInterestRate = 3.5,
  years = 25,
  monthlyFee = 0,
} = {}) {
  const safePrice = Number(price);
  const percent = Math.min(100, Math.max(0, Number(downPaymentPercent) || 0));
  const fee = Math.max(0, Number(monthlyFee) || 0);
  if (!Number.isFinite(safePrice) || safePrice <= 0) {
    return {
      price: 0, downPayment: 0, loanAmount: 0, monthlyPayment: 0,
      firstMonthInterest: 0, firstMonthAmortisation: 0, monthlyFee: fee,
      totalMonthlyCost: fee, totalInterest: 0, totalCost: 0,
    };
  }
  const downPayment = Math.round((safePrice * percent) / 100);
  const loanAmount = safePrice - downPayment;
  const monthlyPayment = calculateMonthlyPayment({
    loanAmount,
    annualInterestRate,
    years,
  });
  const firstMonthInterest = (loanAmount * (Number(annualInterestRate) || 0)) / 100 / 12;
  const payments = Math.max(0, Number(years) || 0) * 12;
  const totalInterest = Math.max(0, monthlyPayment * payments - loanAmount);
  return {
    price: safePrice,
    downPayment,
    loanAmount,
    monthlyPayment,
    firstMonthInterest,
    firstMonthAmortisation: Math.max(0, monthlyPayment - firstMonthInterest),
    monthlyFee: fee,
    totalMonthlyCost: monthlyPayment + fee,
    totalInterest,
    totalCost: downPayment + monthlyPayment * payments + fee * payments,
  };
}

/**
 * Year-by-year amortisation summary: for each year, how much interest and
 * principal were paid and what balance remains. Used for the CSS bar chart
 * and table on the mortgage page.
 */
export function buildAmortisationSchedule({ loanAmount, annualInterestRate, years } = {}) {
  const principal = Number(loanAmount);
  const termYears = Math.floor(Number(years));
  if (!Number.isFinite(principal) || principal <= 0) return [];
  if (!Number.isFinite(termYears) || termYears <= 0) return [];

  const monthlyPayment = calculateMonthlyPayment({
    loanAmount: principal,
    annualInterestRate,
    years: termYears,
  });
  const monthlyRate = (Number(annualInterestRate) || 0) / 100 / 12;

  const schedule = [];
  let balance = principal;
  for (let year = 1; year <= termYears && balance > 0.5; year += 1) {
    let interestPaid = 0;
    let principalPaid = 0;
    for (let month = 0; month < 12 && balance > 0.5; month += 1) {
      const interest = balance * monthlyRate;
      const principalPart = Math.min(balance, monthlyPayment - interest);
      interestPaid += interest;
      principalPaid += principalPart;
      balance -= principalPart;
    }
    schedule.push({
      year,
      interestPaid: Math.round(interestPaid),
      principalPaid: Math.round(principalPaid),
      remainingBalance: Math.max(0, Math.round(balance)),
    });
  }
  return schedule;
}
