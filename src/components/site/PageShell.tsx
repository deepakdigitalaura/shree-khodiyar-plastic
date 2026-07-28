import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyMobileBar } from "./StickyMobileBar";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { LocalBusinessJsonLd } from "./LocalBusinessJsonLd";
import type { SiteData } from "./site-data";

export function PageShell({ data, children }: { data: SiteData; children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <LocalBusinessJsonLd settings={data.settings} testimonials={data.testimonials} />
      <Header data={data} />
      <main>{children}</main>
      <Footer data={data} />
      <StickyMobileBar data={data} />
      <FloatingWhatsApp whatsappNumber={data.settings.whatsappNumber} />
    </div>
  );
}
