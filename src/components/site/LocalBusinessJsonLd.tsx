import type { SiteSettings, Testimonial } from "@/lib/db/queries";

export function LocalBusinessJsonLd({
  settings,
  testimonials = [],
}: {
  settings: SiteSettings;
  testimonials?: Testimonial[];
}) {
  const rated = testimonials.filter(
    (t): t is Testimonial & { rating: number } => typeof t.rating === "number",
  );

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.name,
    url: "https://shreekhodiyarplastics.in/",
    image: "https://shreekhodiyarplastics.in/cropped-SKP-1-1536x394-1-1-1-1024x263.png",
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

  // Only added when real, visible ratings exist on the page — Google's structured-data
  // guidelines require review/rating markup to match what's actually shown to visitors,
  // so this must stay in sync with the star display in SocialProof.tsx (same rated[] source).
  if (rated.length > 0) {
    const avg = rated.reduce((sum, t) => sum + t.rating, 0) / rated.length;
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(avg.toFixed(1)),
      reviewCount: rated.length,
      bestRating: 5,
      worstRating: 1,
    };
    data.review = rated.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: t.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: t.quote,
    }));
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
