import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { ServicesGrid } from "@/components/portfolio/ServicesGrid";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { TestimonialSlider } from "@/components/portfolio/TestimonialSlider";
import { ToolsShowcase } from "@/components/portfolio/ToolsShowcase";
import { MagneticLink } from "@/components/portfolio/MagneticButton";
import { Marquee } from "@/components/portfolio/Marquee";
import { Reveal } from "@/components/portfolio/Reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

const marqueeWords = [
  "Brand Identity",
  "Editorial",
  "Packaging",
  "Art Direction",
  "Type Design",
  "Motion",
  "Print",
  "Web",
];

function Index() {
  return (
    <>
      <Hero />

      <section aria-hidden className="border-y border-border/60 bg-surface/60">
        <Marquee>
          {marqueeWords.map((w) => (
            <span key={w} className="flex items-center gap-16 text-4xl font-medium tracking-tight text-muted-foreground sm:text-5xl">
              {w}
              <span className="h-2 w-2 rounded-full bg-primary" />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeader
          eyebrow="Services"
          title={<>Six ways I can help<br />you look like you should.</>}
          description="I offer a focused set of services, sized for a solo studio. Every engagement runs through me from first call to final files."
          action={<MagneticLink to="/services" variant="ghost">All services</MagneticLink>}
        />
        <ServicesGrid />
      </section>

      <section className="relative isolate mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeader
          eyebrow="Selected Work"
          title="Recent projects."
          description="A cross-section of the last two years. Each project is one I'd happily walk you through in person."
          action={<MagneticLink to="/portfolio" variant="ghost">View all</MagneticLink>}
        />
        <PortfolioGrid limit={6} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeader
          eyebrow="Toolkit"
          title="Sharp tools, used well."
          description="Software is a means. These are the ones I reach for daily."
        />
        <ToolsShowcase />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeader
          eyebrow="Kind Words"
          title="Trusted by builders."
        />
        <TestimonialSlider />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-10 sm:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" aria-hidden />
            <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-primary">Say hello</p>
                <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                  Have a project? <br />
                  <span className="text-gradient-orange">Let's make it inevitable.</span>
                </h2>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <MagneticLink to="/contact" variant="primary">Start a project</MagneticLink>
                <MagneticLink to="/portfolio" variant="ghost">Browse the work</MagneticLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
