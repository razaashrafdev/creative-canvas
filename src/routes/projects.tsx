import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/portfolio/SectionHeader";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Reveal } from "@/components/portfolio/Reveal";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <section className="relative isolate mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:pt-32 lg:pt-40">
      <Reveal>
        <SectionHeader
          eyebrow="Work"
          title="All projects."
          description="A complete collection of recent work. Each project is one I'd happily walk you through in person."
        />
      </Reveal>
      <PortfolioGrid />
    </section>
  );
}
