import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useServices } from "@/hooks/useServices";
import { RevealStagger, revealItem } from "./Reveal";
import { motion } from "framer-motion";

const iconMap = Icons as unknown as Record<string, LucideIcon>;

export function ServicesGrid() {
  const { services, loading } = useServices();

  if (loading) {
    return (
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="animate-pulse rounded-3xl border border-border bg-card/70 p-8"
          >
            <div className="h-14 w-14 rounded-2xl bg-muted" />
            <div className="mt-8 h-6 w-32 rounded bg-muted" />
            <div className="mt-3 h-4 w-full rounded bg-muted" />
            <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <RevealStagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => {
        const Icon = iconMap[s.icon] ?? Icons.Star;
        return (
          <motion.article
            key={s.id}
            variants={revealItem}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:[box-shadow:var(--shadow-glow-soft)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-border-strong bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="relative mt-8 text-2xl font-semibold tracking-tight">{s.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
              {s.description}
            </p>
          </motion.article>
        );
      })}
    </RevealStagger>
  );
}
