import { business, services, serviceAreas, yearsInBusiness } from "@/content/site";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jconn-demo.rivora.example";

export function organizationJsonLd() {
  const a = business.address;
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${SITE_URL}/#business`,
    name: business.legalName,
    url: SITE_URL,
    telephone: "+1-512-479-0510",
    email: business.email,
    foundingDate: String(business.foundedYear),
    address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country },
    openingHours: business.hours.schema,
    paymentAccepted: business.paymentMethods.join(", "),
    areaServed: serviceAreas.map((s) => ({ "@type": "City", name: `${s.name}, TX` })),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Roofing services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })) },
    slogan: `Protecting Austin homes for ${yearsInBusiness()} years`,
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
