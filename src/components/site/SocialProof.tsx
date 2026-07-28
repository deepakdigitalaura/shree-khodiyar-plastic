import { useRef } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Quote, ArrowLeft, ArrowRight, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import type { Testimonial } from "@/lib/db/queries";

export function SocialProof({ testimonials }: { testimonials: Testimonial[] }) {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
  );
  const [carouselRef, api] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay.current]);

  return (
    <section id="reviews" className="relative border-t border-border/60 bg-surface py-20 md:py-28">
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
            Social proof
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            Trusted by <span className="text-gradient">200+ businesses</span> nationwide.
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-4 text-base text-muted-foreground">
            Laser cutting studios, signage fabricators, interior fit-out teams and wholesalers —
            repeat orders every month.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.1)}
          className="mt-10"
        >
          <div className="overflow-hidden" ref={carouselRef}>
            <div className="-ml-4 flex">
              {testimonials.map((q) => (
                <div
                  key={q.id}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <blockquote className="glass glass-hover flex h-full flex-col p-6">
                    <Quote className="h-6 w-6 text-primary" />
                    {typeof q.rating === "number" && (
                      <div className="mt-3 flex gap-0.5" aria-label={`${q.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < q.rating! ? "fill-primary text-primary" : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                    <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                      "{q.quote}"
                    </p>
                    <footer className="mt-6 flex items-center justify-between gap-2">
                      {q.profileUrl ? (
                        <a
                          href={q.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold hover:text-primary hover:underline"
                        >
                          {q.name}
                        </a>
                      ) : (
                        <span className="font-semibold">{q.name}</span>
                      )}
                      {q.role && (
                        <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
                          <BadgeCheck className="h-3 w-3" />
                          {q.role}
                        </div>
                      )}
                    </footer>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => api?.scrollPrev()}
                aria-label="Previous testimonial"
                className="grid h-9 w-9 place-items-center rounded-full border border-border/60 text-foreground transition-colors hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => api?.scrollNext()}
                aria-label="Next testimonial"
                className="grid h-9 w-9 place-items-center rounded-full border border-border/60 text-foreground transition-colors hover:bg-muted"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
