import { BUSINESS_INFO } from "./constants";
import type { Metadata } from "next";

export function generatePageMetadata({
  title,
  description,
  path = "",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = `${BUSINESS_INFO.domain}${path}`;
  const fullTitle = `${title} | ${BUSINESS_INFO.name}`;

  const defaultKeywords = [
    "Home appliance repair in Bhondsi",
    "Chimney repair in Bhondsi",
    "Gas stove repair in Bhondsi",
    "Gas hob repair in Bhondsi",
    "Mixer grinder repair in Bhondsi",
    "Home appliance service in Bhondsi",
    "Chimney cleaning service Maruti Kunj",
    "Kitchen chimney servicing Sohna",
    "Built-in hob repair Gurgaon",
    "Varsha Home Appliances Bhondsi",
  ];

  const mergedKeywords = Array.from(new Set([...keywords, ...defaultKeywords]));

  return {
    title: fullTitle,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_INFO.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    "@id": `${BUSINESS_INFO.domain}/#organization`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    url: BUSINESS_INFO.domain,
    telephone: `+91${BUSINESS_INFO.phone}`,
    description: "Professional repair and servicing for kitchen chimneys, gas stoves, built-in hobs, and mixer grinders in Bhondsi, Maruti Kunj, Sohna, and Gurgaon.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "46, Mayur Kunj, Near CD School, Maruti Kunj Road",
      addressLocality: "Bhondsi",
      addressRegion: "Haryana",
      postalCode: "122102",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.3619",
      longitude: "77.0652",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Bhondsi" },
      { "@type": "AdministrativeArea", name: "Maruti Kunj" },
      { "@type": "AdministrativeArea", name: "Sohna" },
      { "@type": "AdministrativeArea", name: "Gurgaon" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}`,
    ],
  };
}

export function generateServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_INFO.name,
      telephone: `+91${BUSINESS_INFO.phone}`,
      url: BUSINESS_INFO.domain,
      address: {
        "@type": "PostalAddress",
        streetAddress: "46, Mayur Kunj, Near CD School, Maruti Kunj Road",
        addressLocality: "Bhondsi",
        addressRegion: "Haryana",
        postalCode: "122102",
        addressCountry: "IN",
      },
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Bhondsi" },
      { "@type": "AdministrativeArea", name: "Maruti Kunj" },
      { "@type": "AdministrativeArea", name: "Sohna" },
      { "@type": "AdministrativeArea", name: "Gurgaon" },
    ],
    url: `${BUSINESS_INFO.domain}${path}`,
    description,
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${BUSINESS_INFO.domain}${item.url}`,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
