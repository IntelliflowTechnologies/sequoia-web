import { siteConfig, services } from "@/lib/data";

export default function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "LandscapeService"],
    "@id": "https://sequoialandscapesolutions.com/#organization",
    name: siteConfig.name,
    description:
      "Hyderabad's only landscape design studio. Bespoke outdoor environments for private residences, corporate campuses, hospitality properties, and real estate developments.",
    url: "https://sequoialandscapesolutions.com",
    telephone: siteConfig.phoneFormatted,
    email: siteConfig.email,
    priceRange: "₹₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Bank Transfer, Cheque",
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
      sameAs: "https://en.wikipedia.org/wiki/Hyderabad",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 255, Prasanth Hills, Raidurgam",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500032",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.4239",
      longitude: "78.4738",
    },
    founder: {
      "@type": "Person",
      name: "Priya S.V.",
      jobTitle: "Principal Landscape Architect",
    },
    foundingDate: "2009",
    numberOfEmployees: { "@type": "QuantitativeValue", value: 25 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landscape Design Services",
      itemListElement: services.map((s, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.shortDescription,
          url: `https://sequoialandscapesolutions.com/services/${s.slug}`,
        },
      })),
    },
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.linkedin,
    ],
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://sequoialandscapesolutions.com/#website",
    url: "https://sequoialandscapesolutions.com",
    name: siteConfig.name,
    description: siteConfig.tagline,
    publisher: { "@id": "https://sequoialandscapesolutions.com/#organization" },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://sequoialandscapesolutions.com/portfolio?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }}
      />
    </>
  );
}
