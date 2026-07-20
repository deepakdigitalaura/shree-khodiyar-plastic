import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";
import { fadeRise, staggerParent, viewportOnce } from "@/lib/motion";
import { whatsappHref } from "@/lib/site";
import { trackEvent, fireAdsConversion } from "@/lib/analytics";
import { submitLeadFn } from "@/lib/public-actions";

type Props = {
  ctaLabel: string;
  eyebrow?: string;
  heading?: React.ReactNode;
  sub?: string;
  whatsappNumber?: string;
};

export function LeadForm({
  ctaLabel,
  eyebrow = "Get in touch",
  heading,
  sub,
  whatsappNumber,
}: Props) {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [shake, setShake] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setPhoneError(true);
      setShake((s) => s + 1);
      return;
    }
    setPhoneError(false);
    setSubmitError(false);
    setSubmitting(true);
    try {
      await submitLeadFn({
        data: {
          name: String(data.get("name") || ""),
          phone,
          business: String(data.get("business") || ""),
          city: String(data.get("city") || ""),
          requirement: String(data.get("requirement") || ""),
          message: String(data.get("message") || ""),
        },
      });
      trackEvent("generate_lead", {
        city: data.get("city"),
        monthly_requirement: data.get("requirement"),
      });
      fireAdsConversion();
      setSuccess(true);
      await new Promise((r) => setTimeout(r, 1400));
      navigate({ to: "/thank-you" });
    } catch {
      setSubmitError(true);
      setShake((s) => s + 1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="enquire"
      className="relative border-t border-border/60 py-20 md:py-28 mesh-bg grain"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr]">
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
            {eyebrow}
          </motion.p>
          <motion.h2
            variants={fadeRise}
            className="mt-3 text-4xl font-bold leading-[1.05] md:text-5xl"
          >
            {heading ?? (
              <>
                Tell us what you need — <span className="text-gradient">we'll reply fast.</span>
              </>
            )}
          </motion.h2>
          <motion.p variants={fadeRise} className="mt-4 max-w-lg text-base text-muted-foreground">
            {sub ??
              "Share your requirement and we'll come back with material availability, size options and a competitive wholesale quote."}
          </motion.p>
          <motion.div variants={fadeRise} className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref(undefined, whatsappNumber)}
              target="_blank"
              rel="noopener"
              onClick={() => trackEvent("whatsapp_click", { location: "form_side" })}
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4" /> Or WhatsApp us directly
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          key={shake}
          initial={{ x: 0 }}
          animate={{ x: shake ? [0, -10, 10, -6, 6, 0] : 0 }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={onSubmit} className="glass relative overflow-hidden p-6 md:p-8">
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 grid place-items-center bg-background/85 backdrop-blur"
                >
                  <div className="text-center">
                    <svg viewBox="0 0 60 60" className="mx-auto h-16 w-16 text-success">
                      <motion.circle
                        cx="30"
                        cy="30"
                        r="27"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      <motion.path
                        d="M18 31 L27 40 L43 22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                      />
                    </svg>
                    <p className="mt-4 font-display text-lg font-semibold">Enquiry received</p>
                    <p className="mt-1 text-sm text-muted-foreground">Redirecting...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full Name" name="name" required autoComplete="name" />
              <Field
                label="Phone Number"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                required
                pattern="[6-9][0-9]{9}"
                placeholder="10-digit mobile"
                error={phoneError ? "Enter a valid 10-digit Indian mobile" : undefined}
              />
              <Field label="Business Name" name="business" required className="md:col-span-2" />
              <SelectField label="City" name="city" required>
                <option value="">Select city</option>
                <option>Ahmedabad</option>
                <option>Surat</option>
                <option>Vadodara</option>
                <option>Other</option>
              </SelectField>
              <SelectField label="Monthly Requirement" name="requirement" required>
                <option value="">Select requirement</option>
                <option>Less than 20 sheets</option>
                <option>20–50 sheets</option>
                <option>50–100 sheets</option>
                <option>100+ sheets</option>
              </SelectField>
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Requirement details{" "}
                  <span className="normal-case tracking-normal text-muted-foreground/60">
                    (optional)
                  </span>
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Thickness, colour, sizes, quantity..."
                  className="w-full rounded-xl border border-input bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:bg-background/60 focus:ring-2 focus:ring-ring/40"
                />
              </div>
            </div>
            {submitError && (
              <p className="mt-4 text-sm text-destructive">
                Something went wrong sending your enquiry. Please try again, or WhatsApp us directly.
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-6 w-full !py-4 text-base disabled:opacity-70"
            >
              {submitting ? "Sending..." : ctaLabel}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        {...rest}
        className={`w-full rounded-xl border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:bg-background/60 focus:ring-2 focus:ring-ring/40 ${
          error
            ? "border-destructive focus:border-destructive"
            : "border-input focus:border-primary"
        }`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <select
        {...rest}
        className="w-full appearance-none rounded-xl border border-input bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:bg-background/60 focus:ring-2 focus:ring-ring/40"
      >
        {children}
      </select>
    </div>
  );
}

// silence unused import warning if any tree-shakes weirdly
void Check;
