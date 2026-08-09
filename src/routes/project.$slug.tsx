import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Home } from "lucide-react";
import { useProjects } from "@/hooks/useProjects";
import { notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/project/$slug")({
  component: ProjectDetailPage,
  notFoundComponent: () => (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] animate-float-slow rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8rem] top-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-1/3 h-[380px] w-[380px] animate-float-slow rounded-full bg-primary/10 blur-[110px]" />

      <div className="relative z-10 max-w-lg text-center">
        <h1 className="text-[clamp(6rem,20vw,12rem)] font-semibold leading-none tracking-tight text-gradient-orange">
          404
        </h1>

        <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          Project not found
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          This project doesn't exist — or it was moved to a different shelf.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </div>
  ),
});

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  const { projects, loading } = useProjects();
  const project = projects.find((p) => p.slug === slug);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
        <div className="relative z-10 max-w-lg text-center">
          <h1 className="text-[clamp(6rem,20vw,12rem)] font-semibold leading-none tracking-tight text-gradient-orange">
            404
          </h1>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
            Project not found
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative isolate mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:pt-32 lg:pt-40">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" />
        All projects
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-hidden rounded-3xl border border-border">
          <img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {project.client}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-3">
            <span className="rounded-full border border-border-strong bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
              {project.category}
            </span>
            <span className="rounded-full border border-border-strong bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
              {project.year}
            </span>
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground">{project.summary}</p>

          {project.description && <p className="mt-4 leading-relaxed">{project.description}</p>}

          {(project.live_url || project.github_url) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {project.brief && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">Brief</h2>
            <p className="mt-3 leading-relaxed">{project.brief}</p>
          </div>
        )}

        {project.role && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">Role</h2>
            <p className="mt-3">{project.role}</p>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
              Technologies
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border-strong px-3 py-1 text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {project.features && project.features.length > 0 && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">Features</h2>
            <ul className="mt-3 space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.deliverables && project.deliverables.length > 0 && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
              Deliverables
            </h2>
            <ul className="mt-3 space-y-2">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm">
                  <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
