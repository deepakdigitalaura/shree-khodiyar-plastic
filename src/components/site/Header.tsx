import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { SiteData } from "./site-data";

export function Header({ data }: { data: SiteData }) {
  const [open, setOpen] = useState(false);
  const navLinks = data.navLinks;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/cropped-SKP-1-1536x394-1-1-1-1024x263.png"
            alt="Shree Khodiyar Plastic"
            className="h-9 w-auto md:h-11"
          />
          <span className="sr-only">{data.settings.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={`tel:${data.settings.phoneTel}`}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="btn-ghost !py-2 !px-3 md:!px-4"
            aria-label={`Call ${data.settings.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden md:inline">{data.settings.phoneDisplay}</span>
            <span className="md:hidden">Call</span>
          </a>
          <a href="#enquire" className="btn-primary hidden !py-2 !px-4 text-sm md:inline-flex">
            Get Price List
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-md border border-border/60 text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background lg:hidden">
          <div className="container-page flex flex-col py-2">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/40 py-3 text-sm font-medium text-foreground last:border-none"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 mb-3 justify-center"
            >
              Get Price List
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
