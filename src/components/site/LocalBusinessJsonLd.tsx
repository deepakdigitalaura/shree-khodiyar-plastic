import type { SiteSettings } from "@/lib/db/queries";

export function LocalBusinessJsonLd({ settings }: { settings: SiteSettings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.name,
    telephone: settings.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.line1,
      addressLocality: settings.address.city,
      addressRegion: settings.address.region,
      postalCode: "382415",
      addressCountry: settings.address.country,
    },
    areaServed: "IN",
    description:
      "Wholesale acrylic (PMMA) sheet supplier — all thickness 1mm–50mm, 100% virgin material, dispatched pan-India from Ahmedabad.",
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
