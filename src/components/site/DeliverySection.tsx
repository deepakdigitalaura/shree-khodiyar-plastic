import { motion } from "framer-motion";
import { Warehouse, Truck, PackageCheck, MapPin } from "lucide-react";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import dispatchImg from "@/assets/warehouse-dispatch.png";

const steps = [
  {
    icon: Warehouse,
    title: "Dispatched from Ahmedabad",
    text: "Every order ships from our own Kathwada GIDC warehouse — no intermediate handling.",
  },
  {
    icon: Truck,
    title: "Same-day in Ahmedabad",
    text: "Local orders inside Ahmedabad are delivered the same working day where possible.",
  },
  {
    icon: PackageCheck,
    title: "Pan-India delivery",
    text: "Every other city and state is served through trusted logistics partners, tracked door to door.",
  },
  {
    icon: MapPin,
    title: "Warehouse walk-ins welcome",
    text: "Based in Ahmedabad? Visit Kathwada GIDC to inspect stock in person — call ahead to schedule a tour.",
  },
];

export function DeliverySection() {
  return (
    <section id="delivery" className="relative border-t border-border/60 py-20 md:py-28 mesh-bg">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.09)}
        >
          <motion.p
            variants={fadeRise}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            Delivery, pan-India
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            From our Ahmedabad warehouse{" "}
            <span className="text-gradient">to your workshop, anywhere in India.</span>
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-5 max-w-lg text-base text-muted-foreground">
            One warehouse, one handler, start to finish — your order never passes through a trader
            on its way to you.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.08)}
        >
          <motion.div variants={fadeRise} className="glass mb-4 overflow-hidden">
            <img
              src={dispatchImg}
              alt="Warehouse staff loading acrylic sheets onto a delivery truck for pan-India dispatch"
              width={1200}
              height={800}
              loading="lazy"
              className="h-48 w-full object-cover md:h-56"
            />
          </motion.div>
          <ul className="glass grid gap-1 p-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                variants={fadeRise}
                className="flex items-start gap-4 rounded-md px-4 py-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-base font-semibold">
                    <span className="mr-2 font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
