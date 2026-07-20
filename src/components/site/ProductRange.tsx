import { motion } from "framer-motion";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import transparentImg from "@/assets/acrylic-edge-clarity.png";
import colouredImg from "@/assets/acrylic-color-range.png";
import mirrorImg from "@/assets/acrylic-mirror-finish.png";
import opaqueImg from "@/assets/acrylic-opaque.png";
import fluorescentImg from "@/assets/acrylic-fluorescent.png";
import designedImg from "@/assets/acrylic-designed-patterned.png";

type Finish = {
  name: string;
  description: string;
  gradient: string;
  image?: string;
};

const finishes: Finish[] = [
  {
    name: "Transparent",
    description: "Crystal-clear PMMA, ideal for signage, displays and aquariums.",
    gradient:
      "radial-gradient(120% 120% at 20% 10%, oklch(0.95 0.02 220 / 0.55), transparent 55%), linear-gradient(135deg, oklch(0.85 0.05 220 / 0.4), oklch(0.65 0.09 220 / 0.5))",
    image: transparentImg,
  },
  {
    name: "Coloured",
    description: "Deep, saturated colours across the full spectrum.",
    gradient:
      "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.7 0.2 80) 45%, oklch(0.6 0.22 300))",
    image: colouredImg,
  },
  {
    name: "Opaque",
    description: "Solid opaque white, black and pastels for backlit signage.",
    gradient:
      "linear-gradient(135deg, oklch(0.95 0.01 240) 0%, oklch(0.85 0.02 240) 50%, oklch(0.25 0.02 240) 100%)",
    image: opaqueImg,
  },
  {
    name: "Mirror / MoP",
    description: "Metallised mirror-finish acrylic in silver, gold and rose.",
    gradient:
      "linear-gradient(135deg, oklch(0.92 0.02 250), oklch(0.75 0.04 250) 40%, oklch(0.55 0.06 250))",
    image: mirrorImg,
  },
  {
    name: "Fluorescent",
    description: "Edge-lit fluorescent PMMA — high glow for LED signage.",
    gradient: "linear-gradient(135deg, oklch(0.88 0.22 140), oklch(0.85 0.22 200))",
    image: fluorescentImg,
  },
  {
    name: "Designed / Patterned",
    description: "Frosted, textured and printed designer sheets for interiors.",
    gradient:
      "repeating-linear-gradient(45deg, oklch(0.4 0.04 260) 0 8px, oklch(0.5 0.04 260) 8px 16px)",
    image: designedImg,
  },
];

const thicknesses = [
  "1mm",
  "2mm",
  "3mm",
  "4mm",
  "5mm",
  "6mm",
  "8mm",
  "10mm",
  "12mm",
  "15mm",
  "18mm",
  "20mm",
  "25mm",
  "30mm",
  "35mm",
  "40mm",
  "45mm",
  "50mm",
];

export function ProductRange() {
  return (
    <section id="products" className="relative border-t border-border/60 py-20 md:py-28">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.08)}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeRise}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            Product range
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            Every finish, every thickness — <span className="text-gradient">in stock.</span>
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-5 text-base text-muted-foreground">
            Six finish families — transparent, coloured, opaque, mirror/MoP, fluorescent and
            designer sheets — each one ready to cut, print or fabricate on arrival.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.07)}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {finishes.map((f) => (
            <motion.article
              key={f.name}
              variants={fadeRise}
              className="glass glass-hover group relative overflow-hidden p-5"
            >
              {f.image ? (
                <div className="mb-5 h-40 w-full overflow-hidden rounded-md">
                  <img
                    src={f.image}
                    alt={`${f.name} acrylic sheet finish`}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className="mb-5 h-40 w-full rounded-md shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                  style={{ backgroundImage: f.gradient }}
                  aria-hidden
                />
              )}
              <h3 className="font-display text-lg font-semibold">{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-10 glass p-5 md:p-6"
        >
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Thickness available
            </span>
            <span className="text-sm text-muted-foreground">
              1mm <span className="text-primary">—</span> 50mm
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-9">
            {thicknesses.map((t) => (
              <span
                key={t}
                className="rounded-full border border-primary/30 bg-primary/10 px-2 py-1.5 text-center text-sm font-medium text-primary"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
