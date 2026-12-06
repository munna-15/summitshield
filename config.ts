/** EDIT ONLY THIS FILE to rebrand the entire site (2-minute client setup). */
export const site = {
  businessName: "Summit Shield Roofing",
  tagline: "Trusted Residential & Commercial Roofing Experts",
  phoneNumber: "(512) 555-0194",
  email: "estimates@summitshieldroofing.com",
  city: "Austin",
  state: "TX",
  serviceAreas: [
    "Austin",
    "Round Rock",
    "Cedar Park",
    "Georgetown",
    "Pflugerville",
    "Lakeway",
  ],
  /** Contact-page Google Map pin. Use your full street address for an exact pin. */
  mapQuery: "Austin, TX",
  /** [lat, lng] for each service area, used by the home-page dot map. Add a line per city. */
  mapCoords: {
    Austin: [30.267, -97.743],
    "Round Rock": [30.508, -97.679],
    "Cedar Park": [30.505, -97.82],
    Georgetown: [30.633, -97.678],
    Pflugerville: [30.439, -97.62],
    Lakeway: [30.363, -97.979],
  } as Record<string, [number, number]>,
  yearsInBusiness: "15+",
  licenseNumber: "TX-ROOF-98421",
  themeColors: {
    primary: "#1E293B",
    accent: "#EA580C",
    background: "#F8FAFC",
  },
  rating: "4.9",
  reviewCount: "312",
  badges: [
    "Licensed & Insured",
    "GAF Certified",
    "5-Star Google Rated",
    "Lifetime Warranty",
  ],
  serviceOptions: [
    "Roof Replacement",
    "Roof Repair",
    "Storm/Hail Damage",
    "Commercial Roofing",
    "Gutter Installation",
  ],
  services: [
    {
      icon: "home",
      title: "Residential Roof Replacement",
      text: "Asphalt shingle, metal and tile roofs installed to manufacturer spec.",
      points: [
        "Architectural shingles & standing-seam metal",
        "Clay and concrete tile",
        "Full decking & ventilation upgrades",
      ],
    },
    {
      icon: "zap",
      title: "Emergency Roof & Leak Repair",
      text: "Fast tarping and permanent repairs, any hour, any day.",
      points: [
        "24/7 dispatch",
        "Same-day tarp & dry-in",
        "Flashing, vent & valley repair",
      ],
    },
    {
      icon: "cloud",
      title: "Storm & Hail Damage Restoration",
      text: "Documented damage, insurance-ready reports, full restoration.",
      points: [
        "Photo-documented inspections",
        "Claim paperwork support",
        "Impact-resistant upgrades",
      ],
    },
    {
      icon: "building",
      title: "Commercial Roofing Systems",
      text: "TPO, PVC, modified bitumen and coatings for flat and low-slope roofs.",
      points: [
        "TPO / PVC / mod-bit",
        "Maintenance plans",
        "Minimal business disruption",
      ],
    },
    {
      icon: "droplet",
      title: "Gutter & Siding Installation",
      text: "Seamless gutters and durable siding that protect your foundation.",
      points: [
        "Seamless aluminum gutters",
        "Gutter guards",
        "Fiber-cement & vinyl siding",
      ],
    },
    {
      icon: "scan",
      title: "Free Drone Roof Inspections",
      text: "High-res aerial imagery finds damage without anyone climbing up.",
      points: [
        "Zero-risk assessment",
        "Detailed photo report",
        "No cost, no obligation",
      ],
    },
  ],
  projects: [
    {
      title: "Full Architectural Shingle Replacement",
      loc: "Austin",
      cat: "Residential",
    },
    {
      title: "Hail Damage Restoration",
      loc: "Round Rock",
      cat: "Storm Damage",
    },
    {
      title: "Standing-Seam Metal Roof",
      loc: "Lakeway",
      cat: "Residential",
    },
    {
      title: "TPO Re-Roof, Retail Plaza",
      loc: "Cedar Park",
      cat: "Commercial",
    },
    {
      title: "Storm Leak Repair & Re-Deck",
      loc: "Georgetown",
      cat: "Storm Damage",
    },
    {
      title: "Tile Roof Replacement",
      loc: "Pflugerville",
      cat: "Residential",
    },
  ],
  pillars: [
    {
      icon: "dollar",
      title: "Upfront Honest Pricing",
      text: "Written, line-item quotes. No surprise add-ons.",
    },
    {
      icon: "shield",
      title: "Industry-Leading Warranties",
      text: "Lifetime workmanship and manufacturer-backed coverage.",
    },
    {
      icon: "check",
      title: "Clean Job Site Guarantee",
      text: "Magnet nail sweep of your whole property, every job.",
    },
    {
      icon: "heart",
      title: "Local & Family-Owned",
      text: "Your neighbors, here for the next storm too.",
    },
  ],
  reviews: [
    {
      name: "Megan R.",
      loc: "Round Rock",
      text: "Crew arrived exactly when promised, finished in a day and a half, and the yard was spotless. They even found nails in the driveway I'd never have seen.",
    },
    {
      name: "David & Lisa T.",
      loc: "Cedar Park",
      text: "After the hailstorm they handled everything with our insurance adjuster. We paid our deductible and nothing more. Incredible help.",
    },
    {
      name: "Carlos M.",
      loc: "Austin",
      text: "Honest quote, no pressure, and a leak fixed the same evening I called. Communication was great from start to finish.",
    },
  ],
  faqs: [
    {
      q: "How long does a roof replacement take?",
      a: "Most residential roofs are finished in 1–3 days, depending on size, pitch and weather.",
    },
    {
      q: "Do you help with insurance claims?",
      a: "Yes. We inspect, document damage with photos, meet your adjuster on the roof, and help with paperwork.",
    },
    {
      q: "Do you offer financing?",
      a: "Yes. Flexible monthly payment plans are available with approved credit. Ask at your free estimate.",
    },
    {
      q: "Is the roof inspection really free?",
      a: "Yes. Inspections, including drone inspections, are free with no obligation.",
    },
    {
      q: "What warranties do you provide?",
      a: "A lifetime workmanship warranty plus the manufacturer's material warranty.",
    },
  ],
  team: [
    {
      name: "Jake Morales",
      role: "Founder & Lead Estimator",
    },
    {
      name: "Sarah Whitfield",
      role: "Insurance Claims Manager",
    },
    {
      name: "Tom Delgado",
      role: "Master Crew Foreman",
    },
  ],
};

export const tel = "tel:+1" + site.phoneNumber.replace(/\D/g, "");

/** Image paths (files go in /public/images). Arrays match the order of services/projects/team above. */
export const images = {
  hero: "/images/hero.webp",
  ogImage: "/images/og-image.png",
  crew: "/images/crew.webp",
  team: ["/images/team-1.webp", "/images/team-2.webp", "/images/team-3.webp"],
  services: [
    "/images/svc-replacement.webp",
    "/images/svc-repair.webp",
    "/images/svc-storm.webp",
    "/images/svc-commercial.webp",
    "/images/svc-gutter.webp",
    "/images/svc-drone.webp",
  ],
  projects: [
    ["/images/p1-before.webp", "/images/p1-after.webp"],
    ["/images/p2-before.webp", "/images/p2-after.webp"],
    ["/images/p3-before.webp", "/images/p3-after.webp"],
    ["/images/p4-before.webp", "/images/p4-after.webp"],
    ["/images/p5-before.webp", "/images/p5-after.webp"],
    ["/images/p6-before.webp", "/images/p6-after.webp"],
  ],
};
