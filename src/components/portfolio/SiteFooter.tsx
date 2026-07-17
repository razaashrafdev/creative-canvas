import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { designer } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border/60 bg-surface">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Studio</p>
            <p className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Have a project in mind? <span className="text-gradient-orange">Let's build it.</span>
            </p>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Available for a small number of new engagements each quarter. Reply within 24 hours.
            </p>
            <a
              href={`mailto:${designer.email}`}
              className="mt-6 inline-flex items-center gap-2 text-lg font-medium underline-offset-4 hover:text-primary hover:underline"
            >
              {designer.email}
            </a>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-foreground">Work</Link></li>
              <li><Link to="/process" className="hover:text-foreground">Process</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Elsewhere</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {designer.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Newsletter</p>
            <p className="mt-4 text-sm text-muted-foreground">Quarterly notes on the work. No spam.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex items-center gap-2 rounded-full border border-border-strong bg-background p-1.5"
            >
              <input
                type="email"
                required
                placeholder="you@studio.com"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-accent"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border/60 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {designer.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-xs uppercase tracking-widest hover:border-primary hover:text-primary"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
