import { useSettings } from "@/hooks/useSettings";

export function SiteFooter() {
  const { designer } = useSettings();

  return (
    <footer className="relative mt-16 border-t border-border/60 bg-surface">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:pt-24 lg:pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Studio</p>
            <p className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Have a project in mind? <span className="text-gradient-orange">Let&apos;s build it.</span>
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
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-foreground">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-foreground">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-foreground">
                  Work
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-foreground">
                  Process
                </a>
              </li>
              <li>
                <a href="#cta" className="hover:text-foreground">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {designer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-8">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {designer.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
