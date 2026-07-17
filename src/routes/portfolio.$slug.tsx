import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
import { MagneticLink } from "@/components/portfolio/MagneticButton";
import { Reveal } from "@/components/portfolio/Reveal";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Ayaan Kapoor` },
        { name: "description", content: project.summary },
        { property: "og:title", content: `${project.title} — Ayaan Kapoor` },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/portfolio/${project.slug}` },
        { property: "og:image", content: project.cover },
        { name: "twitter:image", content: project.cover },
      ],
      links: [{ rel: "canonical", href: `/portfolio/${project.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-4 pt-32">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Project not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">This one's not on the shelf.</h1>
        <p className="mt-4 text-muted-foreground">Head back to the archive.</p>
        <div className="mt-6">
          <MagneticLink to="/portfolio" variant="primary">All projects</MagneticLink>
        </div>
      </div>
    </div>
  ),
  component: CaseStudy,
});

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to work
        </Link>
      </div>

      <header className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em]">
            <span className="rounded-full border border-border-strong px-3 py-1 text-primary">{project.category}</span>
            <span className="text-muted-foreground">{project.year}</span>
            <span className="text-muted-foreground">— {project.client}</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-[0.95] tracking-tight">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{project.summary}</p>
        </Reveal>
      </header>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong">
            <img
              src={project.cover}
              alt={project.title}
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div className="space-y-8">
            <Reveal>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Client</p>
                <p className="mt-2 text-lg font-medium">{project.client}</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Role</p>
                <p className="mt-2 text-lg font-medium">{project.role}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Deliverables</p>
                <ul className="mt-2 space-y-1 text-lg font-medium">
                  {project.deliverables.map((d: string) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-widest text-primary">The brief</p>
              <p className="text-balance text-2xl leading-relaxed sm:text-3xl">{project.brief}</p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The final system is built to last — a small, defensible set of decisions that
                the client can extend confidently as their business grows.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-7xl px-4 pb-24 sm:px-6">
        <Reveal>
          <Link
            to="/portfolio/$slug"
            params={{ slug: next.slug }}
            className="group flex items-center justify-between gap-6 border-t border-border/60 pt-10"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Next project</p>
              <p className="mt-3 text-balance text-4xl font-semibold tracking-tight transition-colors group-hover:text-primary sm:text-5xl">
                {next.title}
              </p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-border-strong transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
