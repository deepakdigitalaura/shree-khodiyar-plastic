import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp({ whatsappNumber }: { whatsappNumber: string }) {
  return (
    <a
      href={whatsappHref(undefined, whatsappNumber)}
      target="_blank"
      rel="noopener"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-transform hover:scale-105 md:flex"
    >
      <MessageCircle className="h-6 w-6" fill="currentColor" />
    </a>
  );
}
