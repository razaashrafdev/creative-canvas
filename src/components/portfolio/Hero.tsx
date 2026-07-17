import { motion } from "framer-motion";
import { ArrowDown, Award, Sparkle } from "lucide-react";
import { designer } from "@/content/portfolio";
import { MagneticLink, MagneticAnchor } from "./MagneticButton";
import { OrangeBlobs, GridBackdrop } from "./OrangeBlobs";
import { AnimatedNumber } from "./AnimatedNumber";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 md:pt-32">
      <OrangeBlobs />
      <GridBackdrop />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-16">
        <div className="relative">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
          >
            <Sparkle className="h-3 w-3 text-primary" /> Available Q1 · {designer.location.split("—")[0].trim()}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.92] tracking-[-0.04em]"
          >
            Design that
            <br />
            <span className="text-gradient-orange">feels inevitable.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I'm {designer.name.split(" ")[0]} — a graphic designer building brand
            identities, editorial systems, and packaging for founders and creative
            teams. Nine years in practice, one designer, no handoffs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticLink to="/portfolio" variant="primary">See selected work</MagneticLink>
            <MagneticLink to="/contact" variant="ghost">Start a project</MagneticLink>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-border/60 pt-8 sm:grid-cols-4">
            {designer.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
              >
                <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  <AnimatedNumber value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-primary/40 via-primary/10 to-transparent blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-surface">
            <img
              src={designer.portrait}
              alt={`Portrait of ${designer.name}`}
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-border-strong bg-background/60 px-3 py-1.5 text-[11px] uppercase tracking-widest backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> On the desk now
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl border border-border-strong bg-background/70 p-3 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">14× awarded</p>
                  <p className="truncate text-xs text-muted-foreground">TDC · D&AD · Brand New</p>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-xs text-muted-foreground">Est.</p>
                <p className="text-sm font-semibold">2016</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {designer.socials.slice(0, 4).map((s) => (
              <MagneticAnchor
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                variant="ghost"
                withArrow={false}
                className="!px-4 !py-2 text-xs"
              >
                {s.label}
              </MagneticAnchor>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mb-8 flex max-w-7xl items-center justify-center gap-2 px-4 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:px-6">
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-primary" /> Scroll to explore
      </div>
    </section>
  );
}
