import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/portfolio/Hero";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { ServicesGrid } from "@/components/portfolio/ServicesGrid";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { TestimonialSlider } from "@/components/portfolio/TestimonialSlider";
import { MagneticAnchor } from "@/components/portfolio/MagneticButton";
import { Marquee } from "@/components/portfolio/Marquee";
import { Reveal, RevealStagger, revealItem } from "@/components/portfolio/Reveal";
import { process } from "@/content/portfolio";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { useSettings } from "@/hooks/useSettings";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

const marqueeWords = [
  "Web Development",
  "Graphic Designing",
  "Social Media Marketing",
  "App Development",
  "Branding",
  "Campaigns",
  "WordPress",
  "Logo Design",
  "Content Marketing",
  "Shopify",
  "Print Design",
  "Ads Management",
];

function LandingPage() {
  return (
    <>
      <Hero />

      <section aria-hidden className="border-y border-border/60 bg-surface/60">
        <Marquee>
          {marqueeWords.map((w) => (
            <span
              key={w}
              className="flex items-center gap-16 text-4xl font-medium tracking-tight text-muted-foreground sm:text-5xl"
            >
              {w}
              <span className="h-2 w-2 rounded-full bg-primary" />
            </span>
          ))}
        </Marquee>
      </section>

      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        eyebrow="Services"
        title={
          <>
            Three ways I can help
            <br />
            you look like you should.
          </>
        }
        description="I offer a focused set of services — graphic design, web & app development, and social media marketing. Every engagement runs through me from first call to final files."
      />
      <ServicesGrid />
    </section>
  );
}

function StepCard({
  step,
  title,
  detail,
  index,
  total,
}: {
  step: string;
  title: string;
  detail: string;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-120px 0px -120px 0px" });
  const [dotState, setDotState] = useState<"upcoming" | "active" | "completed">("upcoming");

  useEffect(() => {
    if (isInView) {
      setDotState("active");
    } else if (dotState === "active") {
      setDotState("completed");
    }
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      variants={revealItem}
      className="relative grid gap-6 rounded-3xl border border-border bg-card/60 p-8 sm:grid-cols-[80px_1fr] sm:p-10 lg:grid-cols-[120px_1fr_1fr] items-start"
    >
      <div className="text-6xl font-semibold tracking-tight text-gradient-orange sm:text-7xl">
        {step}
      </div>
      <div>
        <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          {detail}
        </p>
      </div>
      <div className="hidden lg:block">
        <div className="ml-auto flex h-full max-w-xs items-center justify-end gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          Phase {index + 1} of {total}
          <span className="h-1 w-10 rounded-full bg-primary" />
        </div>
      </div>
    </motion.div>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="relative isolate overflow-hidden py-24 lg:py-32">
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

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
        <div className="relative">
          <RevealStagger className="relative space-y-6">
            {process.map((p, i) => (
              <StepCard
                key={p.step}
                step={p.step}
                title={p.title}
                detail={p.detail}
                index={i}
                total={process.length}
              />
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" className="relative isolate mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        eyebrow="Selected Work"
        title="Recent projects."
        description="A cross-section of the last two years. Each project is one I'd happily walk you through in person."
      />
      <PortfolioGrid limit={3} />
      <div className="mt-10 flex justify-center">
        <a
          href="/projects"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-accent [box-shadow:var(--shadow-glow)]"
        >
          Explore more
        </a>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:pt-8 lg:py-32">
      <SectionHeader eyebrow="Kind Words" title="Trusted by builders." />
      <TestimonialSlider />
    </section>
  );
}

function CTASection() {
  const { designer } = useSettings();

  return (
    <section id="cta" className="mx-auto max-w-7xl px-4 pt-16 pb-16 sm:px-6 lg:pt-20 lg:pb-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-10 sm:p-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-8 md:grid-cols-1 md:items-center md:text-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary">Say hello</p>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Have a project? <br />
                <span className="text-gradient-orange">Let&apos;s make it inevitable.</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3 md:items-center">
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
          </div>
        </div>
      </Reveal>
    </section>
  );
}
