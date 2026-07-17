import { createFileRoute } from "@tanstack/react-router";
import { process } from "@/content/portfolio";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { Reveal, RevealStagger, revealItem } from "@/components/portfolio/Reveal";
import { motion } from "framer-motion";
import { TestimonialSlider } from "@/components/portfolio/TestimonialSlider";
import { SectionHeader } from "@/components/portfolio/SectionHeader";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — Ayaan Kapoor" },
      { name: "description", content: "Discovery, research, design, revision, delivery — the studio's five-step workflow." },
      { property: "og:title", content: "Process — Ayaan Kapoor" },
      { property: "og:description", content: "The studio's five-step workflow." },
      { property: "og:url", content: "/process" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16">
        <OrangeBlobs />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">The workflow</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-tight">
              Five steps, <span className="text-gradient-orange">no surprises</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Every project runs through the same five phases. Timing shifts. The order doesn't.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <RevealStagger className="relative space-y-6">
          <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:block" aria-hidden />

          {process.map((p, i) => (
            <motion.div
              key={p.step}
              variants={revealItem}
              className={`relative grid gap-6 rounded-3xl border border-border bg-card/60 p-8 sm:grid-cols-[80px_1fr] sm:p-10 lg:grid-cols-[120px_1fr_1fr] ${i % 2 === 1 ? "lg:pl-24" : ""}`}
            >
              <div className="text-6xl font-semibold tracking-tight text-gradient-orange sm:text-7xl">
                {p.step}
              </div>
              <div>
                <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {p.detail}
                </p>
              </div>
              <div className="hidden lg:block">
                <div className="ml-auto flex h-full max-w-xs items-center justify-end gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                  Phase {i + 1} of {process.length}
                  <span className="h-1 w-10 rounded-full bg-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeader eyebrow="Words from clients" title="Feedback along the way." />
        <TestimonialSlider />
      </section>
    </>
  );
}
