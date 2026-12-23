import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { services } from "@/lib/site-data";

/**
 * Single source of truth for generative-engine-optimisation (GEO) data.
 * Consumed by the JSON-LD helpers, the homepage FAQ section and the
 * /ai/*.json + /.well-known/ai.txt route handlers so they never drift apart.
 */

/** Bump this only when the homepage content genuinely changes. */
export const siteLastModified = "2026-12-23";

export const socialProfiles = [
  "https://www.facebook.com/tarragonleisure",
  "https://www.instagram.com/tarragonleisure",
] as const;

export type HomeFaq = { question: string; answer: string };

export const homeFaqs: HomeFaq[] = [
  {
    question: "When is the best time to visit Sri Lanka?",
    answer:
      "Sri Lanka has two monsoon seasons, so the best time depends on the coast. The south-west beaches and hill country are at their best from mid-December to March, while the east coast, including Arugam Bay, is best from May to October. Yala leopard spotting is strongest from February to July.",
  },
  {
    question: "Do I need a visa to travel to Sri Lanka?",
    answer:
      "Yes, you need an Electronic Travel Authorisation (ETA) before you fly. Since 25 May 2026 the 30-day tourist ETA is free for UK citizens and for nationals of some European countries, including Germany and France, but you must still apply online at the official site, eta.gov.lk, and your passport needs at least six months' validity on arrival. Apply at least a week before your flight and avoid third-party sites that charge a fee.",
  },
  {
    question: "Does Tarragon Leisure create tailor-made Sri Lanka tours?",
    answer:
      "Yes. We are a travel company based in Matara and we design every itinerary around your dates, pace and interests. Our trips include family-friendly tours, beach holidays, city tours, honeymoons, wildlife safaris and fully customised journeys.",
  },
  {
    question: "How much is a private transfer from Mirissa to Colombo?",
    answer:
      "It depends on the vehicle, a private car or a KDH van. Send us your date and pickup point on WhatsApp and we'll give you a fixed price, with highway tolls and fuel included. Every transfer comes with an English-speaking chauffeur and door-to-door hotel pickup.",
  },
  {
    question: "How do I start planning my trip with Tarragon Leisure?",
    answer:
      "Message us on WhatsApp at +94 77 72 50 794 or use the contact page with your travel dates, group size and the experiences you want. A local expert from our Matara team will come back to you with a proposed itinerary.",
  },
];

export const aiSummary = {
  name: siteConfig.name,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  location: {
    address: siteConfig.address,
    country: "Sri Lanka",
  },
  contact: {
    email: siteConfig.email,
    phone: siteConfig.phone,
    whatsapp: `https://wa.me/${siteConfig.whatsapp}`,
    contactPage: absoluteUrl("/contact"),
  },
  socialProfiles,
  keyPages: {
    tours: absoluteUrl("/tours"),
    destinations: absoluteUrl("/destinations"),
    transfers: absoluteUrl("/transfers"),
    blog: absoluteUrl("/blog"),
    about: absoluteUrl("/about"),
  },
  llmsTxt: absoluteUrl("/llms.txt"),
  lastModified: siteLastModified,
};

export const aiServices = [
  ...services.map((service) => ({
    name: service.title,
    description: service.blurb,
    url: absoluteUrl("/tours"),
  })),
  {
    name: "Private Chauffeur Transfers & Day Tours",
    description:
      "Private car and KDH van transfers from Mirissa to Colombo, Ella, Kandy, Galle, Katunayake airport and Yala, with an English-speaking chauffeur and a fixed price quoted before you book.",
    url: absoluteUrl("/transfers"),
  },
];
