# MOTSB2B Design Kit

You are building the design foundation for MOTSB2B, a premium B2B lead-generation agency website. This is the visual "constitution" — build it as reusable tokens, CSS utilities, and components that every future page will use. Aim for top-2% modern SaaS quality (reference feel: Clay, Linear, Vercel, Framer). Dark theme with glass + glossy surfaces and a warm light-orange brand accent. Restraint over decoration — depth comes from light and shadow, not borders or clutter.

TECH: React + Tailwind + shadcn/ui (Lovable default). Put tokens as CSS variables in index.css / globals, extend tailwind.config, and build the reusable components listed at the end.

=== COLOR TOKENS (CSS variables) ===

--bg:            #0A0908;   /* near-black, faint warm undertone */

--surface-1:     #14110E;

--surface-2:     #1B1712;

--glass-fill:    rgba(255,255,255,0.045);

--glass-fill-2:  rgba(255,255,255,0.07);

--border:        rgba(255,255,255,0.08);

--border-strong: rgba(255,255,255,0.14);

--text:          #F7F5F2;                 /* headings, warm white */

--text-body:     rgba(255,255,255,0.70);

--text-muted:    rgba(255,255,255,0.45);

--accent:        #FF9F5A;                 /* light orange — CHANGE ONLY THIS TO RESKIN */

--accent-strong: #F5843E;

--accent-hi:     #FFB878;                 /* lighter tint for gloss top edge */

--accent-glow:   rgba(255,159,90,0.42);

--accent-2:      #F2C879;                 /* soft warm gold — use sparingly */

--btn-text:      #1A1206;                 /* near-black text on orange buttons */

=== TYPOGRAPHY ===

Load "Geist" (Google Fonts) for everything. Headings: weight 600, letter-spacing -0.02em, tight leading. Body: weight 400, line-height 1.6, color var(--text-body).

Scale: H1 clamp(2.75rem, 6vw, 4.5rem) / H2 clamp(2rem, 4vw, 3rem) / H3 1.5rem / body 1rem–1.125rem.

Use big, confident headings with generous whitespace. Never cram.

=== SPACING & RADII ===

Radii: sm 10px, md 14px, lg 20px, xl 28px, pill 999px. Default card radius = lg (20px).

Sections: vertical padding clamp(5rem, 10vw, 8rem). Max content width 1200px, centered, comfortable gutters.

=== SIGNATURE EFFECTS (build these as reusable utility classes) ===

1) .glass-card — the core surface:

background: var(--glass-fill);

backdrop-filter: blur(20px) saturate(140%);

-webkit-backdrop-filter: blur(20px) saturate(140%);

border: 1px solid var(--border);

border-radius: 20px;

box-shadow:

  inset 0 1px 0 0 rgba(255,255,255,0.08),      /* top inner highlight */

  0 8px 32px -8px rgba(0,0,0,0.6);              /* soft depth */

position: relative;

/* top sheen: add ::before with linear-gradient(180deg, rgba(255,255,255,0.09), transparent 45%), border-radius inherit, pointer-events none */

On hover: border-color var(--border-strong), lift translateY(-2px), transition 300ms ease.

2) .btn-primary — glossy pill button (light orange, dark text):

background: linear-gradient(180deg, var(--accent-hi) 0%, var(--accent) 55%, var(--accent-strong) 100%);

color: var(--btn-text); border-radius: 999px; padding: 0.85rem 1.6rem; font-weight: 600;

box-shadow:

  inset 0 1px 0 rgba(255,255,255,0.55),        /* bright gloss highlight on top edge */

  inset 0 -1px 0 rgba(0,0,0,0.20),

  0 8px 24px -6px var(--accent-glow);           /* warm colored glow */

On hover: brightness(1.06) + stronger glow. Add a subtle diagonal sheen sweep on hover via ::after.

3) .btn-glass — secondary button: .glass-card styling, pill radius, text var(--text).

4) Gradient mesh background (site-wide, behind content):

A fixed full-screen layer on var(--bg) with 2–3 large soft radial-gradient blobs: warm orange var(--accent) top-left and soft gold var(--accent-2) bottom-right, each ~7–12% opacity, heavily blurred (they should feel like ambient glow, never obvious circles). Content sits above it.

5) Noise/grain overlay: a fixed full-screen layer, tiny SVG/base64 noise texture at opacity 0.035, mix-blend-mode: overlay, pointer-events none. (This kills gradient banding and is the secret to a "expensive" look.)

6) .glow-accent — utility to add var(--accent-glow) drop-shadow to key elements/icons.

=== NAV ===

Sticky top nav as a glass bar (.glass-card style, but blur 24px, subtle bottom border only). Logo left, links center, .btn-primary right. Dropdowns are glass panels with the same treatment. Nav shrinks/gains stronger blur on scroll.

=== MOTION ===

Use framer-motion. Sections fade + rise 16px on scroll-into-view (stagger children ~60ms). Buttons/cards have 200–300ms ease transitions. Subtle, never bouncy. Respect prefers-reduced-motion.

=== COMPONENTS TO BUILD NOW (reusable, so pages just compose them) ===

- <Section> wrapper (handles padding + max-width + scroll animation)

- <GlassCard> (with optional hover lift)

- <Button variant="primary|glass|ghost">

- <Pill>/<Badge> (small glass chip, e.g. for eyebrow labels)

- <SectionHeading> (eyebrow pill + H2 + optional sub-line)

- <Nav> + <Footer> shells (I'll give exact link content next)

Deliverable for THIS prompt: a working home shell showing the dark warm mesh background, noise overlay, a glass sticky nav (placeholder links), one demo <GlassCard>, and both button variants — so I can confirm the look before we add real content. Do NOT add real page content yet.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/749017ea-900e-477f-8b39-25f976d22d74).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
