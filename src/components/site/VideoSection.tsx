import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import stockArrivalVideo from "@/assets/stock-arrival.mp4";
import warehouseHandlingVideo from "@/assets/warehouse-handling.mp4";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";

const clips = [
  {
    video: stockArrivalVideo,
    label: "New stock arrival",
    caption: "Imported acrylic sheets arriving and unloaded at our Ahmedabad warehouse.",
  },
  {
    video: warehouseHandlingVideo,
    label: "Warehouse handling",
    caption: "Our team handling and moving acrylic sheets inside the warehouse.",
  },
];

function VideoCard({ video, label, caption }: (typeof clips)[number]) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      variants={fadeRise}
      className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-border/60 bg-black shadow-[var(--shadow-elegant)]"
    >
      <video
        ref={videoRef}
        src={video}
        playsInline
        controls={isPlaying}
        preload="metadata"
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
        className="h-full w-full cursor-pointer object-cover"
      />
      {!isPlaying && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-background/10" />
          <button
            type="button"
            aria-label={`Play ${label} video`}
            onClick={togglePlay}
            className="absolute inset-0 grid place-items-center"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 group-hover:scale-105 md:h-16 md:w-16">
              <Play className="h-5 w-5 translate-x-0.5 fill-current md:h-7 md:w-7" />
            </span>
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
            <p className="text-sm font-semibold text-white">{label}</p>
            <p className="mt-0.5 text-xs text-white/80">{caption}</p>
          </div>
        </>
      )}
    </motion.div>
  );
}

export function VideoSection() {
  return (
    <section className="relative border-t border-border/60 py-20 md:py-28">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.09)}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={fadeRise}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            Real stock, real dispatch
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            Bulk stock, <span className="text-gradient">dispatched fast.</span>
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-4 text-base text-muted-foreground">
            A quick look inside our Ahmedabad warehouse — loading and dispatch, every day.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerParent(0.1)}
          className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 md:gap-6"
        >
          {clips.map((clip) => (
            <VideoCard key={clip.label} {...clip} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
