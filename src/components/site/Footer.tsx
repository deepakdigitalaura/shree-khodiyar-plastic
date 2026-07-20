import type { SiteData } from "./site-data";

export function Footer({ data }: { data: SiteData }) {
  return (
    <footer className="relative border-t border-border/60 bg-surface pb-24 pt-16 md:pb-16">
      <div className="container-page grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <img
            src="/cropped-SKP-1-1536x394-1-1-1-1024x263.png"
            alt="Shree Khodiyar Plastic"
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {data.footerTagline}
          </p>
          <address className="mt-6 not-italic text-sm text-muted-foreground">
            <div className="font-medium text-foreground">{data.settings.name}</div>
            <div>{data.settings.address.line1}</div>
            <div>{data.settings.address.line2}</div>
            <div className="mt-2">
              <a href={`tel:${data.settings.phoneTel}`} className="hover:text-primary">
                {data.settings.phoneDisplay}
              </a>{" "}
              (office)
            </div>
            {data.contacts.map((c) => (
              <div key={c.id}>
                <a href={`tel:${c.phoneTel}`} className="hover:text-primary">
                  {c.phoneDisplay}
                </a>{" "}
                ({c.name})
              </div>
            ))}
          </address>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {data.navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Shipping
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {data.footerShippingLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {data.settings.name}. All rights reserved.
      </div>
    </footer>
  );
}
