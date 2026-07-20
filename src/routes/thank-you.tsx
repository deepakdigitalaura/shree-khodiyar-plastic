import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { getPageMetaFn, getSiteSettingsFn } from "@/lib/public-actions";

export const Route = createFileRoute("/thank-you")({
  loader: async () => {
    const [meta, settings] = await Promise.all([
      getPageMetaFn({ data: "/thank-you" }),
      getSiteSettingsFn(),
    ]);
    return { ...meta, whatsappNumber: settings.whatsappNumber };
  },
  head: ({ loaderData }) => ({
    meta: [
      ...(loaderData?.title ? [{ title: loaderData.title }] : []),
      ...(loaderData?.description
        ? [{ name: "description", content: loaderData.description }]
        : []),
      { name: "robots", content: loaderData?.robots || "noindex" },
    ],
    scripts: loaderData?.extraHeadTags ? [{ children: loaderData.extraHeadTags }] : [],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  const { whatsappNumber } = Route.useLoaderData();
  return (
    <div className="relative min-h-screen bg-background grain">
      <div className="container-page flex min-h-screen flex-col items-center justify-center py-16 text-center">
        <Link to="/" className="mb-10">
          <img
            src="/cropped-SKP-1-1536x394-1-1-1-1024x263.png"
            alt="Shree Khodiyar Plastic"
            className="mx-auto h-12 w-auto"
          />
        </Link>

        <motion.svg
          viewBox="0 0 80 80"
          className="h-24 w-24 text-primary"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8 }}
          />
          <motion.path
            d="M24 42 L36 54 L58 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />
        </motion.svg>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-4xl font-extrabold leading-tight md:text-5xl"
        >
          We've received <span className="text-gradient">your enquiry.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-4 max-w-md text-base text-muted-foreground"
        >
          Our team will call you back with availability, sizes and a wholesale quote.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href={whatsappHref("Hi, I just sent an enquiry on your site.", whatsappNumber)}
            target="_blank"
            rel="noopener"
            onClick={() => trackEvent("whatsapp_click", { location: "thank_you" })}
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" /> Or message us on WhatsApp
          </a>
          <Link to="/" className="btn-ghost">
            Back to home
          </Link>
        </motion.div>

        <p className="mt-8 text-xs text-muted-foreground">
          Didn't mean to submit? WhatsApp us — we'll ignore the enquiry.
        </p>
      </div>
    </div>
  );
}
