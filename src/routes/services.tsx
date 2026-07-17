import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { ServicesGrid } from "@/components/portfolio/ServicesGrid";
import { MagneticLink } from "@/components/portfolio/MagneticButton";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { Reveal } from "@/components/portfolio/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Ayaan Kapoor" },
      {
        name: "description",
        content: "Brand identity, editorial, packaging, digital, art direction, and motion — the six services offered by the studio.",
      },
      { property: "og:title", content: "Services — Ayaan Kapoor" },
      { property: "og:description", content: "Six services offered by the studio." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16">
        <OrangeBlobs />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">What I do</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-tight">
              A focused set of <span className="text-gradient-orange">services</span>, delivered end to end.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Every engagement is run by me — the same designer who took the first call.
              No agency layers, no rotating account teams.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <ServicesGrid />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-32 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-card/60 p-10 sm:p-14">
            <SectionHeader
              eyebrow="How we work"
              title="Small, deliberate engagements."
              description="Most projects run four to twelve weeks. I take on a handful each quarter — enough to give each one my full attention, few enough to keep the standard where it belongs."
              action={<MagneticLink to="/process" variant="ghost">See the process</MagneticLink>}
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
