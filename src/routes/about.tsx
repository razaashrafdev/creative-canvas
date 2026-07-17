import { createFileRoute } from "@tanstack/react-router";
import { designer, timeline } from "@/content/portfolio";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { Reveal, RevealStagger, revealItem } from "@/components/portfolio/Reveal";
import { ToolsShowcase } from "@/components/portfolio/ToolsShowcase";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ayaan Kapoor" },
      { name: "description", content: `${designer.bio}` },
      { property: "og:title", content: "About — Ayaan Kapoor" },
      { property: "og:description", content: designer.bio },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16">
        <OrangeBlobs />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">About the studio</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-tight">
              A solo practice, <span className="text-gradient-orange">built on craft</span> and long conversations.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-border-strong">
              <img
                src={designer.portrait}
                alt={designer.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Studio principal</p>
                <p className="mt-1 text-2xl font-semibold">{designer.name}</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal>
              <p className="text-2xl leading-relaxed text-foreground sm:text-3xl">
                {designer.bio}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {designer.longBio}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-6 border-t border-border/60 pt-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Based in</p>
                  <p className="mt-2 text-lg font-medium">{designer.location}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Say hello</p>
                  <a href={`mailto:${designer.email}`} className="mt-2 block text-lg font-medium hover:text-primary">
                    {designer.email}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeader
          eyebrow="Timeline"
          title="A short version of a longer story."
        />
        <RevealStagger className="mt-14 space-y-4">
          {timeline.map((t, i) => (
            <motion.div
              key={t.title}
              variants={revealItem}
              className="group grid grid-cols-1 gap-4 rounded-3xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/50 sm:grid-cols-[220px_auto_1fr] sm:items-center sm:gap-8 sm:p-8"
            >
              <p className="text-sm font-medium uppercase tracking-widest text-primary">{t.year}</p>
              <span className="hidden h-2 w-2 rounded-full bg-primary sm:block" />
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
              </div>
              <span className="pointer-events-none absolute" aria-hidden>{i}</span>
            </motion.div>
          ))}
        </RevealStagger>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeader
          eyebrow="Toolkit"
          title="What I work in."
        />
        <ToolsShowcase />
      </section>
    </>
  );
}
