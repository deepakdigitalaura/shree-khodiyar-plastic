import { Users, ShieldCheck, PackageCheck, Tag, MapPinned, Warehouse } from "lucide-react";

const items = [
  { icon: Users, label: "200+ Happy Customers" },
  { icon: ShieldCheck, label: "100% Virgin Material" },
  { icon: PackageCheck, label: "Bulk Stock, Zero Stock-Outs" },
  { icon: Tag, label: "Wholesale Pricing" },
  { icon: MapPinned, label: "Pan-India Dispatch" },
  { icon: Warehouse, label: "Own Ahmedabad Warehouse" },
];

function Track() {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3">
      {items.map(({ icon: Icon, label }, i) => (
        <li
          key={`${label}-${i}`}
          className="flex items-center gap-3 whitespace-nowrap rounded-md border border-border/60 bg-surface px-4 py-3 text-sm"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </span>
          <span className="font-medium">{label}</span>
        </li>
      ))}
    </ul>
  );
}

export function TrustStrip() {
  return (
    <section
      aria-label="Trust indicators"
      className="relative overflow-hidden border-y border-border/60 py-5"
    >
      <div
        className="group flex w-max motion-reduce:animate-none"
        style={{ animation: "marquee-x 32s linear infinite" }}
      >
        <div className="[animation-play-state:running] group-hover:[animation-play-state:paused]">
          <Track />
        </div>
        <div
          aria-hidden
          className="[animation-play-state:running] group-hover:[animation-play-state:paused]"
        >
          <Track />
        </div>
      </div>
    </section>
  );
}
