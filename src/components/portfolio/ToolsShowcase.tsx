import { motion } from "framer-motion";
import { tools } from "@/content/portfolio";
import { RevealStagger, revealItem } from "./Reveal";

export function ToolsShowcase() {
  return (
    <RevealStagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tools.map((t) => (
        <motion.div
          key={t.name}
          variants={revealItem}
          className="group rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/60"
        >
          <div className="flex items-center justify-between">
            <p className="font-medium">{t.name}</p>
            <span className="text-xs tabular-nums text-primary">{t.level}%</span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-background">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${t.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </motion.div>
      ))}
    </RevealStagger>
  );
}
