import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, Layers, ShieldCheck, Ruler } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { WhyBuyDirect } from "@/components/site/WhyBuyDirect";
import { ProductRange } from "@/components/site/ProductRange";
import { DeliverySection } from "@/components/site/DeliverySection";
import { VideoSection } from "@/components/site/VideoSection";
import { SocialProof } from "@/components/site/SocialProof";
import { FAQ } from "@/components/site/FAQ";
import { FAQPageJsonLd } from "@/components/site/FAQPageJsonLd";
import { LeadForm } from "@/components/site/LeadForm";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import { getPageMetaFn, getSiteDataFn } from "@/lib/public-actions";
import heroImg from "@/assets/hero-warehouse-dispatch.png";
import edgeImg from "@/assets/edge-closeup.jpg";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [pageMeta, siteData] = await Promise.all([getPageMetaFn({ data: "/" }), getSiteDataFn()]);
    return { ...pageMeta, siteData };
  },
  head: ({ loaderData }) => ({
    meta: [
      ...(loaderData?.title ? [{ title: loaderData.title }] : []),
      ...(loaderData?.description
        ? [
            { name: "description", content: loaderData.description },
            { property: "og:description", content: loaderData.description },
            { name: "twitter:description", content: loaderData.description },
          ]
        : []),
      ...(loaderData?.title
        ? [
            { property: "og:title", content: loaderData.title },
            { name: "twitter:title", content: loaderData.title },
          ]
        : []),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData?.robots ? [{ name: "robots", content: loaderData.robots }] : []),
      ...(loaderData?.ogImage ? [{ property: "og:image", content: loaderData.ogImage }] : []),
      ...(loaderData?.schemaJson ? [{ "script:ld+json": loaderData.schemaJson }] : []),
    ],
    links: loaderData?.canonicalUrl ? [{ rel: "canonical", href: loaderData.canonicalUrl }] : [],
    scripts: loaderData?.extraHeadTags ? [{ children: loaderData.extraHeadTags }] : [],
  }),
  component: HomePage,
});

function WhyFabricators() {
  const cards = [
    {
      icon: Zap,
      title: "Clean laser cuts",
      text: "Consistent virgin PMMA gives you polished edges straight off the machine — less finishing, tighter production.",
    },
    {
      icon: ShieldCheck,
      title: "No yellowing over time",
      text: "100% virgin material stays optically clear year after year. No recycled batches, no cloudy runs.",
    },
    {
      icon: Layers,
      title: "Batch-to-batch consistency",
      text: "Same supplier, same stock stream — repeatable results across every order.",
    },
    {
      icon: Ruler,
      title: "Full thickness range",
      text: "1mm to 50mm in stock — from delicate LED-signage layers to structural fabrication.",
    },
  ];
  return (
    <section className="relative border-t border-border/60 bg-surface py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="relative min-h-[280px]"
        >
          <div className="glass absolute inset-0 overflow-hidden lg:static lg:h-full">
            <img
              src={edgeImg}
              alt="Macro close-up of a clean laser-cut edge on a transparent acrylic sheet, showing crystal clarity"
              width={1600}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.08)}
        >
          <motion.p
            variants={fadeRise}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            Built for laser cutting
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            Why fabricators <span className="text-gradient">switch — and stay.</span>
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-4 max-w-lg text-base text-muted-foreground">
            Every laser cutting job depends on material grade — recycled or blended acrylic drops
            the quality of your finished work. Here's what consistent virgin PMMA gets you, order
            after order.
          </motion.p>

          <motion.div variants={staggerParent(0.08)} className="mt-8 grid gap-3 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={fadeRise} className="glass glass-hover p-5">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function BulkOrderSection() {
  return (
    <section className="relative border-t border-border/60 py-16 md:py-24">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="glass grain relative overflow-hidden p-8 md:p-12"
        >
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Bulk & custom sizes
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
                Regular laser cutting orders?
                <br />
                <span className="text-gradient">Send us your monthly requirement.</span>
              </h3>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Bulk and custom-size enquiries are welcome. Share your usual sheet sizes, monthly
                consumption and preferred finishes — we'll quote you back fast.
              </p>
            </div>
            <a href="#enquire" className="btn-primary shrink-0">
              Get Bulk Quote for Laser Cutting
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HomePage() {
  const { siteData } = Route.useLoaderData();
  return (
    <PageShell data={siteData}>
      <Hero
        eyebrow="For Laser Cutting, Signage & Fabrication Businesses"
        heading={
          <>
            Wholesale Acrylic Sheets — <span className="text-gradient">1mm to 50mm</span>
          </>
        }
        sub="15–20% below typical market rates · 100% virgin PMMA, zero yellowing · dispatched pan-India from our Ahmedabad warehouse."
        ctaLabel="Get Wholesale Price List"
        image={heroImg}
        imageAlt="Shrink-wrapped pallet of acrylic sheets ready for dispatch in Shree Khodiyar Plastic's Ahmedabad warehouse, with a forklift loading a truck"
      />
      <TrustStrip />
      <WhyBuyDirect />
      <WhyFabricators />
      <ProductRange />
      <BulkOrderSection />
      <DeliverySection />
      <VideoSection />
      <SocialProof testimonials={siteData.testimonials} />
      <FAQ />
      <FAQPageJsonLd />
      <LeadForm
        ctaLabel="Get Wholesale Price List"
        eyebrow="Enquire now"
        heading={
          <>
            Get your <span className="text-gradient">wholesale price list</span>.
          </>
        }
        sub="Share your monthly requirement and we'll respond with availability, sizes and a competitive quote — no trader markup."
        whatsappNumber={siteData.settings.whatsappNumber}
      />
    </PageShell>
  );
}
