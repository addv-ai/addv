/**
 * Every word of copy on the site lives here.
 *
 * Product copy is transcribed from the live product sites (rawen.in,
 * 483lens.ai, stylezion.vercel.app). Nothing here is invented except the
 * `approach` narrative, which is flagged in the handover notes.
 */

export type DomainId = "education" | "pharma" | "commerce";

export type Product = {
  id: string;
  name: string;
  domain: DomainId;
  domainLabel: string;
  status: string;
  statusTone: "live" | "soon" | "dev";
  tagline: string;
  blurb: string;
  facts: string[];
  proof: { value: string; label: string; detail: string; isWord?: boolean };
  href: string;
  external: boolean;
  ctaLabel: string;
  ctaMeta: string;
  brand: string;
  brandSoft: string;
  logo:
    | { kind: "image"; src: string; alt: string; width: number; height: number; plate: "navy" | "light" }
    | { kind: "type"; title: string; sub: string };
};

export const SITE = {
  name: "addV Innovations",
  tagline: "One company. Multiple innovations.",
  email: "contact@addv.ai",
  city: "Hyderabad, India",
  url: "https://addv.ai",
  blurb:
    "One company. Multiple innovations. AI-powered products across education, pharmaceuticals and commerce.",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/focus", label: "Focus" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "rawen",
    name: "Rawen",
    domain: "education",
    domainLabel: "Education",
    status: "Launching soon",
    statusTone: "soon",
    tagline: "A mirror, not a monitor.",
    blurb:
      "A screenless wristband that senses when you are truly focused, then shows you an honest picture of your study day. No screen, one button, nothing to type.",
    facts: ["No screen", "One button", "Motion · light · heart rate", "Android app first"],
    proof: {
      value: "7 days",
      label: "Battery on a single charge",
      detail:
        "Stores 4+ days of sessions offline and syncs over Bluetooth once a day. No microphone, camera or GPS. Under ₹2,500 at launch, from Hyderabad — waitlist members get first access.",
    },
    href: "https://rawen.in/",
    external: true,
    ctaLabel: "Visit rawen.in",
    ctaMeta: "External",
    brand: "#f2a03d",
    brandSoft: "rgba(242,160,61,0.14)",
    logo: {
      kind: "image",
      src: "/logos/rawen.png",
      alt: "Rawen logo",
      width: 460,
      height: 138,
      plate: "navy",
    },
  },
  {
    id: "lens483",
    name: "483 Lens",
    domain: "pharma",
    domainLabel: "Pharmaceuticals",
    status: "Live",
    statusTone: "live",
    tagline: "Spot regulatory patterns before they spot your site.",
    blurb:
      "FDA inspection intelligence for compliance, quality and regulatory affairs teams. Search historical 483 observations, warning letters, investigator profiles and inspection records to strengthen readiness before auditors arrive.",
    facts: ["Deep Search", "Investigator Intelligence", "Ask Lens", "Multi-model reports"],
    proof: {
      value: "120K+",
      label: "FDA Form 483 observations indexed",
      detail:
        "Alongside 8K+ warning letters, 2,500+ investigator profiles and 25+ years of inspection data. Semantic ranking surfaces the matching observation even when your wording and the source text do not overlap.",
    },
    href: "https://483lens.ai/",
    external: true,
    ctaLabel: "Visit 483lens.ai",
    ctaMeta: "External",
    brand: "#2e8ff5",
    brandSoft: "rgba(46,143,245,0.14)",
    logo: {
      kind: "image",
      src: "/logos/lens483.png",
      alt: "483 Lens logo — Inspection Intelligence",
      width: 440,
      height: 212,
      plate: "light",
    },
  },
  {
    id: "stylezion",
    name: "Stylezion",
    domain: "commerce",
    domainLabel: "Commerce",
    status: "Live",
    statusTone: "live",
    tagline: "Love life, love fashion.",
    blurb:
      "The online storefront for SB Designs — handpicked Indian fashion, jewellery, gifts, home decor, kids' stationery and accessories, all under one roof and shipping across India.",
    facts: ["COD across India", "7-day exchange", "WhatsApp ordering", "Ships India-wide"],
    proof: {
      value: "12",
      label: "Categories in one storefront",
      detail:
        "Sarees, kurtis and co-ords, jewellery, bags and accessories, home decor, gifts, stationery, trendy items, seasonal and occasions, hair accessories, everyday essentials, and a kids' corner.",
    },
    href: "https://stylezion.vercel.app/",
    external: true,
    ctaLabel: "Visit stylezion.vercel.app",
    ctaMeta: "External",
    brand: "#d81b73",
    brandSoft: "rgba(216,27,115,0.14)",
    logo: {
      kind: "image",
      src: "/logos/sbdesigns.png",
      alt: "SB Designs logo — Love Life, Love Fashion",
      width: 400,
      height: 230,
      plate: "light",
    },
  },
  {
    id: "dmf",
    name: "DMFs and Dossiers",
    domain: "pharma",
    domainLabel: "Pharmaceuticals",
    status: "In development",
    statusTone: "dev",
    tagline: "Regulatory documents, drafted from your data.",
    blurb:
      "An internal small language model that creates Drug Master Files and regulatory dossiers from given input data. Built inside addV Innovations; there is no public product site.",
    facts: ["Internal product", "Small language model", "Drug Master Files", "Regulatory dossiers"],
    proof: {
      value: "In development",
      label: "No public release yet",
      isWord: true,
      detail:
        "The model takes given input data and drafts the DMF and dossier documents from it. Everything about availability, scope and pilots goes through addV Innovations directly.",
    },
    href: "/contact",
    external: false,
    ctaLabel: "Enquire about DMFs and Dossiers",
    ctaMeta: "Internal",
    brand: "#6366f1",
    brandSoft: "rgba(99,102,241,0.14)",
    logo: { kind: "type", title: "DMFs & Dossiers", sub: "addV Internal" },
  },
];

export const DOMAIN_FILTERS = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "pharma", label: "Pharma" },
  { id: "commerce", label: "Commerce" },
] as const;

export const STATS = [
  { value: 4, label: "Products", detail: "Rawen, 483 Lens, Stylezion, DMFs and Dossiers." },
  { value: 3, label: "Domains", detail: "Education, pharmaceuticals, commerce." },
  { value: 3, label: "Live products", detail: "Each with its own public site and brand." },
  { value: 1, label: "In development", detail: "An internal SLM for DMFs and dossiers." },
] as const;

export const DOMAINS = [
  {
    id: "education",
    index: "01",
    title: "Education",
    lede: "Making a study habit measurable instead of self-reported.",
    kv: [
      { k: "Product", v: "Rawen" },
      { k: "Form", v: "Screenless wristband + Android app" },
      { k: "Status", v: "Launching soon" },
      { k: "Site", v: "rawen.in", href: "https://rawen.in/" },
    ],
    body: [
      "Study time is almost always self-reported, and self-report is exactly where the honesty goes. Rawen's own framing of the problem is blunt: you will say you studied three hours; the band shows the real number.",
      "The design constraint follows from that. A device meant to correct a distraction problem cannot itself be a distraction, so Rawen has no screen, no microphone, no camera and no GPS — one button, and sensors for motion, light and heart rate. It stores several days of sessions offline and syncs over Bluetooth once a day, which is also why a single charge lasts about a week.",
      "The product is deliberately positioned as a mirror rather than a monitor: the daily summary is for the student, not for anyone watching them.",
    ],
    links: [{ label: "See the Rawen product card", href: "/products#rawen" }],
  },
  {
    id: "pharma",
    index: "02",
    title: "Pharmaceuticals",
    lede: "Regulatory intelligence and document drafting, grounded in the record.",
    kv: [
      { k: "Products", v: "483 Lens · DMFs and Dossiers" },
      { k: "Users", v: "Quality, regulatory affairs, compliance and audit teams" },
      { k: "Status", v: "483 Lens live · DMFs and Dossiers in development" },
      { k: "Site", v: "483lens.ai", href: "https://483lens.ai/" },
    ],
    body: [
      "The FDA publishes an enormous amount of enforcement material — Form 483 observations, warning letters, investigator records, inspection metadata. It is public, and it is close to unusable at the scale a compliance team actually needs. 483 Lens indexes 120K+ observations, 8K+ warning letters and 2,500+ investigator profiles across 25+ years of inspection data, and puts semantic search over the whole thing.",
      "That matters because the phrase a quality team types and the phrase an investigator wrote rarely match. Deep Search ranks on meaning rather than keywords, so a query about sterility failures surfaces the observation that describes one without using the word. Ask Lens answers plain-language questions and cites the source observation or letter behind every claim.",
      "The second product in this domain points the other way. Where 483 Lens reads the regulatory record, DMFs and Dossiers writes into it — an internal small language model that drafts Drug Master Files and regulatory dossiers from given input data. It has no public site; enquiries come through addV.",
    ],
    links: [
      { label: "See the 483 Lens card", href: "/products#lens483" },
      { label: "See the DMFs and Dossiers card", href: "/products#dmf" },
    ],
  },
  {
    id: "commerce",
    index: "03",
    title: "Commerce",
    lede: "Storefronts for independent Indian retailers, on the channels they already use.",
    kv: [
      { k: "Product", v: "Stylezion" },
      { k: "For", v: "SB Designs — Love Life, Love Fashion" },
      { k: "Status", v: "Live" },
      { k: "Site", v: "stylezion.vercel.app", href: "https://stylezion.vercel.app/" },
    ],
    body: [
      "A lot of independent Indian retail runs on WhatsApp, cash on delivery and a catalogue that changes every week. A storefront that ignores any of those three is a storefront the shop cannot actually use.",
      "Stylezion is the online store for SB Designs, and it is built around those realities rather than against them: cash on delivery across India, a 7-day exchange, WhatsApp ordering with a real person answering, and shipping nationwide. The catalogue spans twelve categories — sarees, kurtis and co-ords, jewellery, bags and accessories, home decor, gifts, stationery, trendy items, seasonal and occasion pieces, hair accessories, everyday essentials and a kids' corner.",
      "The promise on the storefront is simply everything you love, under one roof — handpicked, and restocked often enough that there is always something new.",
    ],
    links: [{ label: "See the Stylezion product card", href: "/products#stylezion" }],
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "Start from work somebody is already doing by hand",
    body: "Not from a technology looking for a use. Every product begins with a task that a real person is currently doing manually and badly — estimating their own study hours, reading inspection reports one at a time, taking orders through a chat thread, retyping source data into a regulatory document.",
    note: "if we cannot name the person doing it by hand today, it is not a product yet.",
  },
  {
    n: "02",
    title: "Narrow until the product has one job",
    body: "The scope gets cut before anything is built, not after. Rawen could have been a smartwatch; it ended up as a band with no screen and one button, because its one job is to show an honest study number and a screen would have worked against that. 483 Lens could have been a compliance suite; it leads with search, because finding the right observation is the job.",
    note: "the constraint usually comes from the problem itself — a device that fixes distraction cannot be a distraction.",
  },
  {
    n: "03",
    title: "Build against real data, early",
    body: "Prototypes run on the actual corpus, not a sample. For 483 Lens that meant the published FDA record — observations, warning letters, investigator profiles, inspection metadata — indexed at full scale before the interface was designed around it. Working with the real thing is how you find out that keyword search does not survive contact with how inspectors write.",
    note: "where a model makes a claim, the claim carries its source. Ask Lens cites the observation or letter behind every answer.",
  },
  {
    n: "04",
    title: "Give it its own name and its own front door",
    body: "A product launches as a brand, not as a menu item under the parent company. Rawen, 483 Lens and Stylezion each have their own name, their own site and their own audience — students, regulatory teams and shoppers do not belong on the same homepage. addV stays the company behind them.",
    note: "shared engineering and design; separate brand, domain and go-to-market.",
  },
  {
    n: "05",
    title: "Run it, and keep the standard the same",
    body: "Shipping is the start of the stage, not the end of it. Live products keep getting the same attention as new ones, and internal tools are held to the standard of the public ones — DMFs and Dossiers has no customers looking at it and is being built as carefully as the products that do.",
    note: "one of the four products is internal. It is on this site anyway.",
  },
] as const;

export const CONSTANTS = [
  {
    k: "Constant 01",
    title: "Evidence over assertion",
    body: "Where a product makes a claim about the world, it shows what the claim rests on — a cited source, a measured number, a real record.",
  },
  {
    k: "Constant 02",
    title: "Restraint in the interface",
    body: "Fewer surfaces, fewer settings, fewer things asking for attention. A screenless band and a single search box come from the same instinct.",
  },
  {
    k: "Constant 03",
    title: "The user owns the output",
    body: "Rawen's daily summary is for the student. A 483 Lens report is for the team that requested it. The product reports to the person using it.",
  },
] as const;

export const CONTACTS = [
  {
    id: "rawen",
    k: "Rawen · launching soon",
    v: "rawen.in",
    d: "Join the waitlist on the Rawen site — waitlist members get first access and a launch discount. Opens in a new tab.",
    href: "https://rawen.in/",
    external: true,
    brand: "#f2a03d",
  },
  {
    id: "lens483",
    k: "483 Lens · live",
    v: "483lens@addv.ai",
    d: "Demos, access requests and support for the FDA inspection intelligence platform.",
    href: "mailto:483lens@addv.ai?subject=483%20Lens%20enquiry",
    external: false,
    brand: "#2e8ff5",
  },
  {
    id: "stylezion",
    k: "Stylezion · live",
    v: "stylezion.vercel.app",
    d: "Orders and support for SB Designs run over WhatsApp on 94048 77058. Opens in a new tab.",
    href: "https://stylezion.vercel.app/",
    external: true,
    brand: "#d81b73",
  },
  {
    id: "dmf",
    k: "DMFs and Dossiers · in development",
    v: "contact@addv.ai",
    d: "The internal SLM for Drug Master Files and regulatory dossiers has no public site. Enquiries come here.",
    href: "mailto:contact@addv.ai?subject=DMFs%20and%20Dossiers%20enquiry",
    external: false,
    brand: "#6366f1",
  },
] as const;
