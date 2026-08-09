import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkle, Loader2 } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";
import { MagneticAnchor } from "./MagneticButton";
import { OrangeBlobs, GridBackdrop } from "./OrangeBlobs";
import { AnimatedNumber } from "./AnimatedNumber";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";
import avatar4 from "@/assets/avatar-4.jpg";

const portraits = [avatar1, avatar2, avatar3, avatar4];

export function Hero() {
  const { designer, loading } = useSettings();
  const [portrait] = useState(() => portraits[Math.floor(Math.random() * portraits.length)]);

  if (loading) {
    return (
      <section id="hero" className="relative isolate overflow-hidden pt-28 md:pt-32">
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  const displayPortrait = designer.portrait || portrait;

  return (
    <section id="hero" className="relative isolate overflow-hidden pt-28 md:pt-32">
      <OrangeBlobs />
      <GridBackdrop />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-16">
        <div className="relative">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
          >
            <Sparkle className="h-3 w-3 text-primary" /> {designer.location.split("—")[1]?.trim()}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.92] tracking-[-0.04em] md:text-[clamp(3rem,7vw,6rem)]"
          >
            Design that
            <br />
            <span className="text-gradient-orange">feels inevitable</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I&apos;m {designer.name.split(" ")[0]} — graphic designing, web & app
            development, and social media marketing for founders and
            creative teams. Nine years in practice, no handoffs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticAnchor href="#work" variant="primary">
              See selected work
            </MagneticAnchor>
            <MagneticAnchor
              href={
                designer.whatsappNumber
                  ? `https://wa.me/${designer.whatsappNumber.replace(/[^0-9]/g, "")}`
                  : "#cta"
              }
              variant="ghost"
              target={designer.whatsappNumber ? "_blank" : undefined}
              rel={designer.whatsappNumber ? "noopener noreferrer" : undefined}
            >
              Start a project
            </MagneticAnchor>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-border/60 pt-8 sm:grid-cols-4">
            {designer.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.04 }}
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
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-primary/40 via-primary/10 to-transparent blur-2xl"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-surface">
            <img
              src={displayPortrait}
              alt={`Portrait of ${designer.name}`}
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mb-8 flex max-w-7xl items-center justify-center gap-2 px-4 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:px-6">
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-primary" /> Scroll to explore
      </div>
    </section>
  );
}
