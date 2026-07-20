import { useEffect, useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import type { SiteData } from "./site-data";

export function StickyMobileBar({ data }: { data: SiteData }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-background/85 backdrop-blur-xl transition-transform duration-500 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={`tel:${data.settings.phoneTel}`}
          onClick={() => trackEvent("phone_click", { location: "sticky_mobile" })}
          className="btn-ghost !py-3"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={whatsappHref(undefined, data.settings.whatsappNumber)}
          target="_blank"
          rel="noopener"
          onClick={() => trackEvent("whatsapp_click", { location: "sticky_mobile" })}
          className="btn-primary !py-3 text-sm"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
