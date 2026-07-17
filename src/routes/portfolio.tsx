import { createFileRoute } from "@tanstack/react-router";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { Reveal } from "@/components/portfolio/Reveal";
import { CertificatesGallery } from "@/components/portfolio/CertificatesGallery";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Work — Ayaan Kapoor" },
      { name: "description", content: "Selected brand identity, editorial, packaging, digital, and motion projects from the last few years." },
      { property: "og:title", content: "Work — Ayaan Kapoor" },
      { property: "og:description", content: "Selected projects from the studio." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-8">
        <OrangeBlobs />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Selected work</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.95] tracking-tight">
              A working <span className="text-gradient-orange">archive</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Filter by discipline. Click any project to read the case study.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <PortfolioGrid />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <CertificatesGallery />
      </section>
    </>
  );
}
