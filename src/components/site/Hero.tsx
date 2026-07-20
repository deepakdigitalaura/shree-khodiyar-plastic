import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeRise, staggerParent } from "@/lib/motion";

type Props = {
  eyebrow: string;
  heading: React.ReactNode;
  sub: string;
  ctaLabel: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
};

export function Hero({
  eyebrow,
  heading,
  sub,
  ctaLabel,
  ctaHref = "#enquire",
  image,
  imageAlt,
  imageWidth = 1600,
  imageHeight = 1200,
}: Props) {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 pb-16 md:pb-28 mesh-bg grain">
      <div className="container-page relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerParent(0.09, 0.1)}
          className="relative z-10"
        >
          <motion.div
            variants={fadeRise}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary md:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
            {eyebrow}
          </motion.div>
          <motion.h1
            variants={fadeRise}
            className="mt-5 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight md:text-6xl xl:text-7xl"
          >
            {heading}
          </motion.h1>
          <motion.p
            variants={fadeRise}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {sub}
          </motion.p>
          <motion.div variants={fadeRise} className="mt-8 flex flex-wrap items-center gap-3">
            <a href={ctaHref} className="btn-primary text-base">
              {ctaLabel} <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
          className="relative"
        >
          <div className="relative rounded-xl border border-border/60 bg-surface p-2 shadow-[var(--shadow-elegant)]">
            <div className="overflow-hidden rounded-lg">
              <img
                src={image}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
