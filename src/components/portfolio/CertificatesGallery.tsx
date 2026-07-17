import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { certificates } from "@/content/portfolio";
import { SectionHeader } from "./SectionHeader";
import { RevealStagger, revealItem } from "./Reveal";

export function CertificatesGallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    if (open !== null) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <SectionHeader
        eyebrow="Certificates & Awards"
        title="Recognition."
        description="A short list of awards and certifications from the last few years."
      />

      <RevealStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((c, i) => (
          <motion.button
            key={c.title}
            variants={revealItem}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card text-left transition-all hover:border-primary/60"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest text-primary">{c.year}</p>
              <p className="mt-2 text-sm font-medium leading-snug">{c.title}</p>
            </div>
          </motion.button>
        ))}
      </RevealStagger>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={certificates[open].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-background/85 p-4 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-border-strong bg-card"
            >
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-border-strong bg-background/60 backdrop-blur hover:border-primary hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
              <img src={certificates[open].image} alt={certificates[open].title} className="h-auto w-full" />
              <div className="border-t border-border/60 p-6">
                <p className="text-xs uppercase tracking-widest text-primary">{certificates[open].year}</p>
                <p className="mt-2 text-lg font-medium">{certificates[open].title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
