/**
 * Editorial content for the marketing pages (About, Services, Contact, home).
 * All people and quotes below are fictional sample content for this demo.
 */

export const CITY_INFO = [
  {
    name: "Stockholm",
    tagline: "The capital, island by island",
    description:
      "From Södermalm's cafés to Bromma's garden suburbs, Stockholm mixes historic architecture with waterfront living and Sweden's strongest job market.",
    hue: 210,
    highlights: ["Metro & ferry network", "Waterfront districts", "Largest choice of homes"],
  },
  {
    name: "Gothenburg",
    tagline: "Harbour city with a local heart",
    description:
      "Sweden's second city pairs a working harbour and tram-lined avenues with characterful districts like Haga and leafy Majorna by the sea.",
    hue: 160,
    highlights: ["Trams everywhere", "Harbour baths", "Characterful old districts"],
  },
  {
    name: "Malmö",
    tagline: "International, coastal, connected",
    description:
      "Malmö looks across the Öresund bridge to Copenhagen. Expect sea baths, cycle-first streets and some of southern Sweden's best value per square metre.",
    hue: 190,
    highlights: ["Öresund bridge to Copenhagen", "Sea baths & beaches", "Strong value per m²"],
  },
  {
    name: "Uppsala",
    tagline: "University city on the Fyris river",
    description:
      "A historic university city 40 minutes from Stockholm, with riverside cycle paths, a famous cathedral and calmer prices than the capital.",
    hue: 260,
    highlights: ["40 min to Stockholm", "Riverside cycling", "University atmosphere"],
  },
];

export const AGENTS = [
  {
    name: "Elin Lindqvist",
    role: "Senior Property Advisor — Stockholm",
    initials: "EL",
    hue: 210,
    bio: "Elin has guided buyers through Stockholm's bostadsrätt market for over a decade, with a focus on Södermalm, Vasastan and family homes in Bromma.",
    focus: ["Apartments", "First-time buyers", "Bidding strategy"],
  },
  {
    name: "Jonas Bergström",
    role: "Property Advisor — Gothenburg & Malmö",
    initials: "JB",
    hue: 160,
    bio: "Jonas covers the west and south coasts, from Haga townhouses to Västra Hamnen sea-view apartments, and loves a good harbour-bath viewing route.",
    focus: ["Townhouses", "Coastal homes", "Relocation buyers"],
  },
  {
    name: "Sara Ahmed",
    role: "Mortgage & Buying Advisor — Uppsala",
    initials: "SA",
    hue: 20,
    bio: "Sara helps buyers understand the numbers: mortgage caps, amortisation rules and the true monthly cost behind every asking price.",
    focus: ["Mortgage planning", "Monthly-cost analysis", "New-build homes"],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "The monthly-cost estimate changed how we searched. We stopped falling for asking prices and started comparing what homes actually cost to live in.",
    name: "Maja & Erik",
    detail: "Bought in Hammarby Sjöstad, Stockholm",
  },
  {
    quote:
      "Clear prices per square metre, honest fees, no surprises. We found our townhouse in Majorna within two weeks of saving favorites here.",
    name: "Priya Nair",
    detail: "Bought in Majorna, Gothenburg",
  },
  {
    quote:
      "As a first-time buyer in Malmö, the mortgage calculator and the agent's guidance made the whole process feel calm and understandable.",
    name: "Omar Haddad",
    detail: "Bought in Möllevången, Malmö",
  },
];

export const FAQS = [
  {
    question: "How much deposit do I need to buy a home in Sweden?",
    answer:
      "Swedish mortgage rules cap loans at 85% of the purchase price, so you need at least a 15% down payment (kontantinsats), plus costs such as lagfart (title registration) and pantbrev (mortgage deeds) for houses. Our mortgage calculator starts at 15% for exactly this reason.",
  },
  {
    question: "What is the monthly fee (avgift) on apartments?",
    answer:
      "Most Swedish apartments are bostadsrätt — you own the right to live in the home and pay a monthly fee to the housing association. It typically covers heating, water, building insurance and shared maintenance. Every listing here shows the fee so you can compare true monthly costs.",
  },
  {
    question: "How does bidding work in Sweden?",
    answer:
      "Homes are usually sold by open bidding (budgivning) after public viewings. Bids are not legally binding until contracts are signed, which typically happens quickly after the seller accepts an offer. An advisor can help you set a ceiling before emotions take over.",
  },
  {
    question: "Can I buy if I am moving to Sweden from abroad?",
    answer:
      "Yes — there are no restrictions on foreign buyers owning property in Sweden. You will need a Swedish bank account and usually a personal identity number (personnummer) or coordination number for the mortgage and registration steps. We can walk you through the order of operations.",
  },
  {
    question: "Are the listings on this site real?",
    answer:
      "This is a portfolio demo built by Muhammad Hamza Khan. The 12 listings are realistic sample data with real neighbourhood names, but they are not real homes for sale, and the contact forms do not send messages anywhere.",
  },
];

export const SERVICES = [
  {
    title: "Buying a home",
    icon: "key",
    summary:
      "Search strategy, viewing routes, bidding advice and contract guidance — from first shortlist to keys in hand.",
    points: ["Personal shortlist & alerts", "Viewing accompaniment", "Bidding ceiling strategy", "Contract & completion support"],
  },
  {
    title: "Selling your home",
    icon: "tag",
    summary:
      "Pricing based on recent sales in your building and street, professional presentation and a bidding process that maximises your result.",
    points: ["Free valuation visit", "Styling & photography advice", "Listing copy that sells the lifestyle", "Open viewing management"],
  },
  {
    title: "Valuation",
    icon: "chart",
    summary:
      "A written valuation grounded in price-per-m² data, monthly fees and comparable sales — useful for selling, remortgaging or estate matters.",
    points: ["Comparable-sales analysis", "Fee & association health check", "Written report within 48 hours"],
  },
  {
    title: "Mortgage advice",
    icon: "calculator",
    summary:
      "Understand the mortgage cap, amortisation requirements and your true monthly cost before you bid — not after.",
    points: ["Monthly-cost modelling", "Amortisation rule guidance", "Bank-ready document checklist"],
  },
];

export const PROCESS_STEPS = [
  {
    title: "Tell us what home means to you",
    text: "A short call about areas, budget and must-haves. We translate it into a search brief and a realistic monthly-cost ceiling.",
  },
  {
    title: "Shortlist & viewings",
    text: "You get a curated shortlist with price per m² and monthly fees compared side by side, then we plan efficient viewing routes.",
  },
  {
    title: "Bid with a plan",
    text: "Before bidding starts we agree your ceiling and tactics, so every bid is a decision — not a reaction.",
  },
  {
    title: "Contracts & keys",
    text: "We coordinate contracts, deposit, bank and housing-association approval, and stay with you until moving day.",
  },
];
