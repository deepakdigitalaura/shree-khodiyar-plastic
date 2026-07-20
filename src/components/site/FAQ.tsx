import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";

const faqs = [
  {
    q: "What thickness do you stock?",
    a: "We stock 1mm to 50mm in all common increments — transparent, coloured, opaque, mirror/MoP, fluorescent and designer finishes are all available.",
  },
  {
    q: "Do you deliver outside Ahmedabad?",
    a: "Yes. We dispatch pan-India — same-day inside Ahmedabad, and via tracked logistics partners to every other state.",
  },
  {
    q: "What's the minimum order quantity?",
    a: "We work with both small workshops and large bulk buyers. Share your monthly requirement on the enquiry form and we'll confirm availability and pricing.",
  },
  {
    q: "Do you offer credit terms?",
    a: "Orders are processed against confirmed payment terms discussed at enquiry. Speak to us directly for your specific requirement.",
  },
  {
    q: "How fast can I get a quote?",
    a: "Fill in the enquiry form and our team will get back to you with availability, sizes and a wholesale quote — or WhatsApp us for a faster reply.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative border-t border-border/60 py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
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
            Frequently asked
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            Quick answers <br />
            <span className="text-gradient">before you enquire.</span>
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-4 max-w-md text-muted-foreground">
            Still not sure? Message us on WhatsApp — we're happy to help.
          </motion.p>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.06)}
          className="glass divide-y divide-border/60 overflow-hidden"
        >
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li key={f.q} variants={fadeRise}>
                <button
                  className={`relative flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors md:px-6 ${
                    isOpen ? "bg-primary/5" : ""
                  }`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-primary transition-opacity ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden
                  />
                  <span className="font-display text-base font-semibold md:text-lg">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-background/40 text-primary"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-sm leading-relaxed text-muted-foreground md:px-6 md:text-base">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
