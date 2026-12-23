import { homeFaqs, siteLastModified, socialProfiles } from "@/lib/geo-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { transferFaqs } from "@/lib/transfer-faqs";
import type { Destination, Service, Tour } from "@/types/site";
import type { BlogPost } from "./blog";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: absoluteUrl("/assets/tarragon/logo-white.png"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [...socialProfiles],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 439/2, Galle Road",
      addressLocality: "Pamburana, Matara",
      addressCountry: "LK",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.email,
        telephone: siteConfig.phone,
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    inLanguage: "en",
    dateModified: siteLastModified,
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
    },
  };
}

export function homeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    description:
      "Learn about the local travel team behind Tarragon Leisure's tailored Sri Lanka tours.",
    url: absoluteUrl("/about"),
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    description: "Contact Tarragon Leisure to plan your Sri Lanka trip.",
    url: absoluteUrl("/contact"),
  };
}

export function collectionPageJsonLd(
  name: string,
  path: string,
  items: Array<Tour | Destination | Service | BlogPost>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    numberOfItems: items.length,
  };
}

export function destinationJsonLd(destination: Destination) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.blurb,
    url: absoluteUrl(`/destinations/${destination.slug}`),
    image: absoluteUrl(destination.image),
    touristType: ["Leisure travelers", "Adventure travelers"],
  };
}

export function tourTripJsonLd(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    image: tour.gallery.map((image) => absoluteUrl(image)),
    url: absoluteUrl(`/tours/${tour.slug}`),
    touristType: ["Leisure travelers", "Adventure travelers"],
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    itinerary: {
      "@type": "ItemList",
      itemListElement: tour.itinerary.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: day.title,
        description: day.details,
      })),
    },
  };
}

export function buildArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": absoluteUrl(`/blog/${post.slug}#article`),
    headline: post.title,
    description: post.summary,
    image: absoluteUrl(post.image),
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.updatedAt).toISOString(),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/tarragon/logo-white.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
  };
}

export function buildFaqSchema(post: BlogPost) {
  if (!post.faq || post.faq.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item: any) => ({
      "@type": "Question",
      name: item.question || item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer || item.a,
      },
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: absoluteUrl(siteConfig.defaultOgImage),
    sameAs: [...socialProfiles],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 439/2, Galle Road",
      addressLocality: "Pamburana",
      addressRegion: "Matara",
      addressCountry: "LK",
    },
    priceRange: "$$$",
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
  };
}

export function transfersServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private Chauffeur Transfers & Day Tours from Mirissa",
    description:
      "Book private car and KDH van transfers from Mirissa to Colombo, Ella, Yala, Kandy, airport and more. Fixed price quoted on WhatsApp, English-speaking chauffeur, door-to-door hotel pickup.",
    url: absoluteUrl("/transfers"),
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 439/2, Galle Road",
        addressLocality: "Pamburana, Matara",
        addressCountry: "LK",
      },
    },
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Transfer Routes & Day Tours",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mirissa to Colombo private transfer" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mirissa to Ella private transfer" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mirissa to Airport Katunayake transfer" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Yala safari tour from Mirissa" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mirissa to Kandy private transfer" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mirissa to Galle private transfer" },
        },
      ],
    },
  };
}

/** Bump when the /transfers page content changes. */
export const transfersLastModified = "2026-12-23";

export function transfersWebPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Private Chauffeur Transfers & Day Tours from Mirissa",
    url: absoluteUrl("/transfers"),
    inLanguage: "en-GB",
    dateModified: transfersLastModified,
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
    },
  };
}

export function transfersFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: transferFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
