export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://viewearn-beta.vercel.app";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ViewEarn",
    alternateName: "ویو ارن",
    url: SITE_URL,
    logo: `${SITE_URL}/opengraph-image`,
    description:
      "Bilingual (English and Urdu) Pakistani social media promoter and affiliate earning platform where members earn cash rewards for verified views.",
    areaServed: { "@type": "Country", name: "Pakistan" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "info@viewearn.store",
      telephone: "+92-313-8654411",
      availableLanguage: ["English", "Urdu"],
      areaServed: "PK",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ViewEarn",
    url: SITE_URL,
    inLanguage: ["en-PK", "ur-PK"],
    description: "Promote. Get Views. Earn Money.",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
