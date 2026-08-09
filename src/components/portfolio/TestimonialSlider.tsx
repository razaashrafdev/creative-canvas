import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useTestimonials } from "@/hooks/useTestimonials";

export function TestimonialSlider() {
  const { testimonials, loading } = useTestimonials();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (testimonials.length === 0) return;
    const id = window.setInterval(() => {
      setI((v) => (v + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  useEffect(() => {
    if (i >= testimonials.length && testimonials.length > 0) {
      setI(0);
    }
  }, [testimonials.length, i]);

  if (loading) {
    return (
      <div className="mt-12">
        <div className="flex items-center justify-center rounded-3xl border border-border-strong bg-card/60 p-8 backdrop-blur-xl sm:p-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  const t = testimonials[i];

  return (
    <div className="mt-12">
      <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-card/60 p-8 backdrop-blur-xl sm:p-12">
        <Quote className="absolute -right-4 -top-6 h-40 w-40 text-primary/10" strokeWidth={1} />
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <p className="text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl md:text-4xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              {t.avatar ? (
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/40"
                />
              ) : (
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-lg font-bold text-primary">
                  {t.name.charAt(0)}
                </span>
              )}
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-4 bg-border-strong"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
            className="grid h-11 w-11 place-items-center rounded-full border border-border-strong hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setI((v) => (v + 1) % testimonials.length)}
            className="grid h-11 w-11 place-items-center rounded-full border border-border-strong hover:border-primary hover:text-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
