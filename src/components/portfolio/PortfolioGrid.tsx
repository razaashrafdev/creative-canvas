import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useProjects, type Project } from "@/hooks/useProjects";
import { useServices } from "@/hooks/useServices";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const { projects, loading } = useProjects();
  const { services } = useServices();
  const [active, setActive] = useState<string>("All");

  const categories = useMemo(() => {
    const serviceNames = services.map((s) => s.title);
    return ["All", ...serviceNames];
  }, [services]);

  const list = useMemo(() => {
    const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [active, limit, projects]);

  if (loading) {
    return (
      <div className="mt-12 flex justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
              active === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border-strong text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

const spans = [
  "sm:row-span-2",
  "",
  "lg:row-span-2",
  "",
  "sm:col-span-2 lg:col-span-1",
  "",
  "lg:row-span-2",
  "",
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const navigate = useNavigate();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className={`group relative overflow-hidden rounded-3xl border border-border bg-card ${spans[index % spans.length]}`}
    >
      <div className="block h-full">
        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-auto sm:h-full sm:min-h-[380px]">
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-90" />

          <div className="absolute inset-x-5 top-5 flex items-center justify-between">
            <span className="rounded-full border border-border-strong bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground">{project.year}</span>
          </div>

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs uppercase tracking-widest text-muted-foreground">
                {project.client}
              </p>
              <h3 className="mt-1 truncate text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (project.live_url) {
                  window.open(project.live_url, "_blank", "noreferrer");
                } else {
                  navigate({ to: "/project/$slug", params: { slug: project.slug } });
                }
              }}
              className="cursor-pointer grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border-strong bg-background/60 backdrop-blur transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
