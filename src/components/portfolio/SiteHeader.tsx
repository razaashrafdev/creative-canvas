import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { MagneticAnchor } from "./MagneticButton";
import { useSettings } from "@/hooks/useSettings";

const nav = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "testimonials", label: "Testimonials" },
  { id: "cta", label: "Contact" },
] as const;

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = `/#${id}`;
  }
}

export function SiteHeader() {
  const { designer } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);

    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const offset = 120;
    let current = "";
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= offset) {
        current = s.id;
      }
    }
    setActive(current);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setOpen(false);
  }, [active]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/60 bg-background/70 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] md:py-5">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-w-0 cursor-pointer items-center gap-2 text-base font-semibold tracking-tight"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
              S
            </span>
            <span className="truncate">{designer.name}</span>
          </button>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-border bg-surface/60 px-2 py-1 backdrop-blur">
              {nav.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="relative cursor-pointer rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-0 rounded-full bg-primary/15 ring-1 ring-primary/40"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span
                      className={`relative z-10 ${active === item.id ? "text-foreground" : ""}`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden md:block">
              <MagneticAnchor
                href={
                  designer.whatsappNumber
                    ? `https://wa.me/${designer.whatsappNumber.replace(/[^0-9]/g, "")}`
                    : "#cta"
                }
                variant="primary"
                className="!py-2 !px-5 text-xs"
                target={designer.whatsappNumber ? "_blank" : undefined}
                rel={designer.whatsappNumber ? "noopener noreferrer" : undefined}
              >
                Let&apos;s talk
              </MagneticAnchor>
            </div>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-foreground md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] md:hidden"
          >
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
              className="absolute inset-0 flex flex-col bg-background"
            >
              <div className="flex items-center justify-end px-4 py-4">
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-1 flex-col justify-center px-6">
                <ul className="flex flex-col gap-1">
                  {nav.map((item, i) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <button
                        onClick={() => scrollTo(item.id)}
                        className="block w-full cursor-pointer border-b border-border py-4 text-left text-3xl font-semibold tracking-tight"
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                  <MagneticAnchor
                    href={
                      designer.whatsappNumber
                        ? `https://wa.me/${designer.whatsappNumber.replace(/[^0-9]/g, "")}`
                        : "#cta"
                    }
                    variant="primary"
                    target={designer.whatsappNumber ? "_blank" : undefined}
                    rel={designer.whatsappNumber ? "noopener noreferrer" : undefined}
                  >
                    Start a project
                  </MagneticAnchor>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
