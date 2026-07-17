import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { designer } from "@/content/portfolio";
import { OrangeBlobs } from "@/components/portfolio/OrangeBlobs";
import { Reveal } from "@/components/portfolio/Reveal";
import { MagneticButton } from "@/components/portfolio/MagneticButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ayaan Kapoor" },
      { name: "description", content: `Get in touch with the studio. ${designer.email}.` },
      { property: "og:title", content: "Contact — Ayaan Kapoor" },
      { property: "og:description", content: "Start a project with the studio." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16">
        <OrangeBlobs />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Say hello</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-[0.95] tracking-tight">
              Let's build something <span className="text-gradient-orange">worth keeping</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Fill in a few details and I'll reply within 24 hours. Prefer email? {" "}
              <a className="underline underline-offset-4 hover:text-primary" href={`mailto:${designer.email}`}>{designer.email}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-card/60 p-8 backdrop-blur-xl sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Company" name="company" />
                <Field label="Budget (USD)" name="budget" />
              </div>
              <div className="mt-5">
                <Field label="Project" name="project" as="textarea" required />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  By submitting you agree to be contacted about your project.
                </p>
                <MagneticButton type="submit" variant="primary" withArrow>
                  {sent ? "Sent — talk soon" : "Send message"}
                </MagneticButton>
              </div>

              {sent && (
                <div className="mt-6 flex items-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm">
                  <Check className="h-4 w-4 text-primary" /> Thanks — I'll be in touch within a day.
                </div>
              )}
            </form>
          </Reveal>

          <div className="space-y-4">
            <Reveal>
              <InfoCard icon={<Mail className="h-5 w-5" />} label="Email" value={designer.email} href={`mailto:${designer.email}`} />
            </Reveal>
            <Reveal delay={0.05}>
              <InfoCard icon={<MapPin className="h-5 w-5" />} label="Studio" value={designer.location} />
            </Reveal>
            <Reveal delay={0.1}>
              <InfoCard icon={<Phone className="h-5 w-5" />} label="Phone" value="+91 98200 00000" href="tel:+919820000000" />
            </Reveal>
            <Reveal delay={0.15}>
              <div className="overflow-hidden rounded-3xl border border-border-strong">
                <iframe
                  title="Studio location — Mumbai"
                  src="https://www.google.com/maps?q=Mumbai,India&output=embed"
                  className="h-64 w-full grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-border bg-card/60 p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Follow along</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {designer.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-full border border-border-strong px-4 py-2 text-xs uppercase tracking-widest hover:border-primary hover:text-primary"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  as,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "textarea";
}) {
  const shared =
    "peer w-full rounded-2xl border border-border-strong bg-background/60 px-4 pb-3 pt-6 text-sm text-foreground placeholder-transparent transition-colors focus:border-primary focus:outline-none";
  return (
    <label className="relative block">
      {as === "textarea" ? (
        <textarea name={name} required={required} rows={5} placeholder={label} className={shared} />
      ) : (
        <input name={name} type={type} required={required} placeholder={label} className={shared} />
      )}
      <span className="pointer-events-none absolute left-4 top-2 text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </label>
  );
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-3xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/60">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-base font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
