
# Premium Graphic Designer Portfolio — Build Plan

The project is a blank TanStack Start template — no existing portfolio content exists. I'll build the entire multi-page portfolio from scratch using the exact color palette, typography, and section list from your brief, populated with realistic placeholder content (designer persona "Ayaan Kapoor", 8 sample projects, 4 testimonials, 6 tools, 4 certificates) that you can swap out later.

## Design system

- **Palette (tokens in `src/styles.css`, oklch):** primary `#FF7A00`, accent `#FF9F1A`, bg `#050505`, surface `#0B0B0B`, card `#121212`, border `rgba(255,122,0,0.15)`, text `#FFF / #BEBEBE / #8A8A8A`. Dark-only site (no light mode toggle unless asked).
- **Type:** Space Grotesk (headings + body) via `<link>` in `__root.tsx` head, wired through `--font-sans` in `@theme`. Tight tracking, oversized display sizes, generous line-height for body.
- **Surfaces:** glass cards (`bg-white/[0.02] backdrop-blur-xl` + orange 15% border), soft orange glow shadows via `--shadow-glow`, 1.25rem radii, gradient dividers.
- **Reusable primitives** in `src/components/ui-portfolio/`: `GlassCard`, `MagneticButton`, `SectionHeader`, `OrangeGlow`, `RevealOnScroll`, `MarqueeRow`, `Cursor`.

## Motion & interactions

Framer Motion (`motion`) for reveals, staggered lists, hero shape parallax, testimonial slider, modal transitions. Custom cursor (desktop only, `matchMedia` gated). Scroll progress bar at top. Magnetic CTAs. Smooth scroll via `lenis`. All motion respects `prefers-reduced-motion`.

## Routes (multi-page, each with its own head() meta)

```text
src/routes/
  __root.tsx              nav + footer + scroll progress + cursor
  index.tsx               Home (hero + condensed teasers)
  about.tsx               Bio, timeline, skills
  services.tsx            6 service cards
  portfolio.tsx           Filterable masonry grid
  portfolio.$slug.tsx     Case study detail page
  process.tsx             5-step workflow timeline
  contact.tsx             Form + socials + map embed
```

Nav header: transparent → glass on scroll, sticky, animated underline for active link, full-screen mobile drawer.

## Section inventory (all from your brief)

1. **Hero** — oversized display headline, animated abstract orange blobs (SVG + CSS), designer portrait with orange rim-light gradient, dual CTA (magnetic), social icons rail, animated stat counters (Projects / Clients / Years / Awards).
2. **About** — split layout: portrait + bio; vertical experience timeline; skills summary grid.
3. **Services** — 6 glass cards with large Lucide outline icons, orange border glow on hover, tilt effect.
4. **Portfolio** — category chips (Branding / Editorial / Packaging / Web / Illustration / Motion), masonry grid, hover overlay with title + category, click → detail route with hero image, brief, gallery, next-project link. Modal quick-preview on grid.
5. **Tools** — animated badge row (Photoshop, Illustrator, Figma, Canva, CorelDraw, XD) with proficiency bars.
6. **Process** — 5-step alternating timeline (Discovery → Research → Design → Revision → Delivery).
7. **Testimonials** — glass card slider (Framer Motion + auto-advance), large `"` mark, avatar, role.
8. **Certificates** — gallery grid with hover zoom + lightbox (accessible dialog).
9. **Contact** — two-column: form (name/email/subject/message with floating labels + client-side validation) + info card with socials + embedded Google Maps iframe.
10. **Footer** — brand mark, quick links, socials, newsletter input (client-only for now), back-to-top FAB.

Home route composes hero + condensed strips of services/portfolio/testimonials/CTA so the landing feels complete while dedicated routes carry the depth.

## Content strategy

Realistic placeholder persona baked into a single `src/content/portfolio.ts` module (bio, projects, testimonials, tools, certificates, timeline). Easy to swap later — one file, typed exports.

## Images

Generated as JPGs into `src/assets/` (hero portrait, 8 portfolio covers, 4 testimonial avatars, 4 certificate images). All imported as ES modules. Leaf routes (portfolio detail, home) set `og:image` from the hero/cover; `__root.tsx` keeps no `og:image`.

## SEO & a11y

- Per-route `head()` with unique title/description/og.
- Semantic landmarks, single H1 per route, alt text on every image, focus rings on interactive elements, `aria-label` on icon-only buttons, dialog uses shadcn `Dialog` (focus trap).
- `prefers-reduced-motion` disables parallax + auto-slider + cursor.

## Technical notes

- Framer Motion (`motion`), `lenis` for smooth scroll — install via `bun add`.
- No backend needed for this scope (form posts to a placeholder handler; can be wired to Lovable Cloud later on request).
- Tailwind v4 tokens only — no hardcoded hex in JSX.
- All new components tree-shakable, colocated under `src/components/portfolio/*`.

## Deliverables

- Full design-token overhaul in `src/styles.css` (palette + shadows + radii).
- Font wiring in `__root.tsx` (Space Grotesk `<link>`).
- Global chrome: `SiteHeader`, `SiteFooter`, `ScrollProgress`, `CustomCursor`, `SmoothScroll`.
- 7 route pages listed above, each fully composed.
- Content module + generated imagery.
- Placeholder replaced at `/` — no more blank-app splash.

After you approve, I'll build it in one pass.
