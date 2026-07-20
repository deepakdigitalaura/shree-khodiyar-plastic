import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import warehouseImg from "@/assets/warehouse-facility.png";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration: 1.8,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toString() + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, mv]);
  return <span ref={ref}>0{suffix}</span>;
}

export function WhyBuyDirect() {
  const stats = [
    { value: 200, suffix: "+", label: "Businesses supplied nationwide" },
    { value: 18, suffix: "", label: "Thickness options, 1mm to 50mm" },
    { value: 20, suffix: "%", label: "Lower than typical market rates" },
  ];
  const points = [
    "No trader markup — always priced direct from our warehouse.",
    "100% Virgin PMMA — no yellowing, consistent optical clarity.",
    "Bulk depth — one of Gujarat's largest acrylic stockholdings, no stock-out delays.",
  ];
  return (
    <section
      id="why-us"
      className="relative border-t border-border/60 py-20 md:py-28 mesh-bg grain"
    >
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.1)}
        >
          <motion.p
            variants={fadeRise}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            Why buy direct
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            The cost of a trader
            <br />
            <span className="text-gradient">is the cost you don't pay us.</span>
          </motion.h2>
          <motion.p
            variants={fadeRise}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            We stock PMMA acrylic sheets at our own Ahmedabad warehouse and dispatch them wholesale
            across India, without cutting corners on material grade.
          </motion.p>
          <motion.ul variants={staggerParent(0.08)} className="mt-6 space-y-3">
            {points.map((p) => (
              <motion.li key={p} variants={fadeRise} className="flex gap-3 text-sm md:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
                <span className="text-foreground/90">{p}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={staggerParent(0.1)}
            className="mt-10 grid grid-cols-3 gap-3 md:gap-4"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeRise} className="glass p-4 md:p-5">
                <div className="text-3xl font-extrabold tracking-tight md:text-4xl">
                  <span className="text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                </div>
                <div className="mt-1 text-xs leading-snug text-muted-foreground md:text-sm">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative min-h-[320px]"
        >
          <div className="glass absolute inset-0 overflow-hidden lg:static lg:h-full">
            <img
              src={warehouseImg}
              alt="Colored acrylic sheets stacked in Shree Khodiyar Plastic's Ahmedabad warehouse showing depth of inventory"
              width={1600}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 glass px-5 py-4 md:-left-8">
            <div className="text-2xl font-extrabold text-gradient">Kathwada GIDC</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Ahmedabad Warehouse
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
