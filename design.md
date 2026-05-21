# Walsh Kang portfolio — design & build rules

Design reference for [walshswebsite](https://www.walshkang.com): a React 18 + TypeScript + Vite + Tailwind + shadcn/ui personal site for **GTM Engineer & Product Strategist** positioning.

**When docs conflict, code and shipped copy win over README.**

---

## Product intent

The site is a **credibility stack**, not a generic landing template. Lead with the GTM thesis (hero + blueprints), then proof (projects + outcomes), then context (skills, journey, contact).

The organic blob portrait in the hero is a visual motif — not the page's primary message. Positioning comes from `index.html` and `HeroPM.tsx`.

---

## 1. Source of truth (no invented content)

Pull all user-facing text from existing sources only:

| What | Where |
|------|--------|
| Title, meta, JSON-LD | `index.html` |
| Hero name, role, thesis | `src/components/HeroPM.tsx` |
| Section order & about copy | `src/pages/SinglePage.tsx` |
| GTM frameworks | `src/content/data/blueprints.ts` |
| Projects (slug, tier, tagline, tags, outcomes, URLs) | `src/content/data/projects.ts` |
| Case study body | `src/content/projects/*.md` (imported via `?raw` in `projects.ts`) |
| Career timeline | `src/content/data/experience.ts` |
| Skills groups | `src/components/Skills.tsx` (inline arrays) |
| CTA copy | `src/components/ContactCTA.tsx`, hero buttons in `HeroPM.tsx` |
| Analytics event names | `src/lib/analytics.ts` — only use defined `AnalyticsEvent` values |

### Hard rules

- No placeholder lorem, no generic “portfolio” filler, no new product names or metrics.
- If it isn't in those files (or assets they reference), it doesn't appear in the UI.

### Terminology to preserve

Use exact casing where shown:

- *GTM Engineer & Product Strategist*
- *go-to-market*
- *value architecture*
- *institutional adoption*
- *buying centers*
- *enterprise gtm blueprints*
- *technical validation*
- *growth & value stack*
- *about me*
- *View résumé*
- *Try the Live Demo*
- *View on GitHub*
- *View framework*
- *let's work together*

---

## 2. Information architecture

### Credibility stack (home page)

Section order in `SinglePage.tsx`:

1. **Hero** — positioning + organic blob portrait + outline CTAs (résumé, LinkedIn, GitHub)
2. **Outcome band** — logo marquee from `experience.ts` institutions (`OutcomeBand.tsx`, `animate-marquee`)
3. **Enterprise GTM blueprints** — accordion cards (`EnterpriseGTMBlueprints.tsx`, `#blueprints`)
4. **Technical validation** — project proof (`TechnicalValidation.tsx`, `#projects`)
5. **Growth & value stack** — three labeled skill columns (`Skills.tsx`)
6. **About / journey** — narrative + `experiences[]` grid with logos, `DateBadge`, tags (`experience.ts`)
7. **Contact** — gradient CTA band (`ContactCTA.tsx`)

Gradient dividers separate blueprints → validation and skills → about.

### Data shapes drive layout

**Blueprint** (`blueprints.ts`):

```ts
interface Blueprint {
  slug: string;
  title: string;
  problem: string;
  frameworks: string[];  // expandable accordion content
  proofLine: string;
  tags: string[];
}
```

**Project** (`projects.ts`):

```ts
type ProjectTier = "hero" | "featured" | "experiment";

interface Project {
  slug: string;
  title: string;
  tier: ProjectTier;
  date: string;
  tagline: string;
  description: string;
  coverImage?: string;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudyMd?: string;
  tags: string[];
  outcomes?: string[];
}
```

- **Hero** tier: full-width card with embedded video
- **Featured** tier: grid cards
- **Experiment** tier: available on `/projects` index, not home hero grid

### Routes

From `App.tsx` — do not add routes without a router entry:

| Path | Page |
|------|------|
| `/` | `SinglePage` |
| `/resume` | `Resume` |
| `/projects` | `ProjectIndex` |
| `/projects/:slug` | `ProjectDetail` |
| `/demo/transit-spoke` | `TransitSpokeDemo` |

Do not resurrect README routes (`/media`, `/about`) unless they exist in `App.tsx`.

---

## 3. Visual system

Inherit tokens and patterns from the codebase — do not introduce a parallel design system.

### Colors & radius

From `src/index.css` (`:root` / `.dark` HSL variables):

- Warm neutrals for background/foreground
- Green `primary` ~150°
- `--radius: 0.5rem`

Use semantic tokens: `bg-background`, `text-foreground`, `border-border`, `text-primary`, etc. Avoid hardcoded hex except where noted below.

### Tailwind mapping

From `tailwind.config.ts`:

- Container max width: `1400px` (`2xl` breakpoint)
- Font: `font-sans` → Geist (fallback Inter)
- Colors map to CSS variables via `hsl(var(--*))`
- Custom animation: `animate-ambient`

### Typography

- **Font:** Geist 300–600 (loaded in `index.css`)
- **Base scale** (`index.css`): `h1` text-4xl, `h2` text-2xl
- **Section titles:** lowercase + `border-b-2 border-primary/30` + `text-4xl md:text-5xl font-medium tracking-tight`
- **Hero:** `text-5xl md:text-6xl font-bold` with gradient name treatment

### Layout

- Content width: `max-w-7xl mx-auto px-4 md:px-8`
- Section spacing: `py-16 md:py-24` (hero uses tighter `py-10 md:py-14`)
- Cards: `border border-border bg-card`, hover `hover:border-primary/40`

### Components

shadcn/ui under `src/components/ui/` — compose via existing section components before adding primitives:

- `Card`, `Badge`, `Button`, `Accordion`, `AspectRatio`
- Section wrappers: `HeroPM`, `OutcomeBand`, `EnterpriseGTMBlueprints`, `TechnicalValidation`, `Skills`, `ContactCTA`
- Utilities: `Reveal`, `DateBadge`, `PageLayout`

### Motion

- **Reveal:** IntersectionObserver, `duration-700`, directions `up` / `left` / `right`
- Prefix interactive motion with `motion-safe:`
- `prefers-reduced-motion` rules in `index.css` disable animations globally
- Reuse utility classes from `index.css`:
  - `hover-lift`, `hover-glow`, `hover-float`, `hover-tilt`, `hover-shimmer`
  - `animate-marquee` (18s, disabled under reduced motion)
  - `animate-ambient`

### Dark / light mode

`next-themes` via `ThemeToggle`. Always use semantic color tokens so both modes work without per-component overrides.

### Navbar exception

`Navbar.tsx` uses an intentional emerald gradient bar (`from-emerald-950 via-emerald-900 to-emerald-950`) with mouse-tracking glow. Do not flatten it to theme tokens without explicit request.

### Hero portrait

Organic blob via inline `borderRadius` on the hero image in `HeroPM.tsx` — not a separate asset treatment. Image uses `loading="eager"` and `fetchPriority="high"`.

---

## 4. Implementation conventions

### Paths & imports

- Path alias: `@/` → `src/`

### Adding content

- **Frameworks:** extend `src/content/data/blueprints.ts`
- **Projects:** extend `src/content/data/projects.ts` + add markdown under `src/content/projects/` with `?raw` import
- **Experience:** extend `src/content/data/experience.ts`
- **Skills:** edit inline arrays in `Skills.tsx`

### Project CTAs

Respect optional URL fields on each project:

- `liveUrl` → “Try the Live Demo”
- `githubUrl` → “View on GitHub”
- `videoUrl` → embedded player on hero cards

Track interactions with `trackEvent()` using only these event names:

```ts
type AnalyticsEvent =
  | "resume_click"
  | "email_click"
  | "linkedin_click"
  | "github_click"
  | "case_study_click"
  | "scroll_depth";
```

### Case study prose

Render markdown with `prose-custom` classes defined in `index.css`.

### Accessibility

- Keyboard navigation on clickable project cards (`role="button"`, `tabIndex`, `onKeyDown`)
- `aria-label` on marquee (`OutcomeBand.tsx`)
- Lazy-load non-hero media
- Reduced-motion support on all animations

---

## 5. Pre-ship checklist

Before merging or deploying:

- [ ] Every string traceable to a source file in §1
- [ ] Section order matches credibility stack (or change is intentional and documented)
- [ ] Tokens and components match existing files — no parallel design system
- [ ] README claims verified against `App.tsx` and `SinglePage.tsx`
- [ ] `npm run build` passes
- [ ] No new routes without a router entry in `App.tsx`

---

## 6. Key file map

```
index.html                          # Meta, OG, JSON-LD
src/App.tsx                         # Routes
src/pages/SinglePage.tsx            # Home section order + about copy
src/pages/ProjectIndex.tsx          # All projects
src/pages/ProjectDetail.tsx         # Case study detail
src/components/HeroPM.tsx           # Hero positioning + portrait
src/components/OutcomeBand.tsx      # Institution marquee
src/components/EnterpriseGTMBlueprints.tsx
src/components/TechnicalValidation.tsx
src/components/Skills.tsx
src/components/ContactCTA.tsx
src/components/Navbar.tsx           # Emerald gradient nav
src/content/data/blueprints.ts
src/content/data/projects.ts
src/content/data/experience.ts
src/content/projects/*.md
src/index.css                       # Tokens, motion, prose-custom
tailwind.config.ts                  # Tailwind extensions
src/lib/analytics.ts                # Event names
```
