# Design Brief

**Category**: Productivity (marketplace, directory, search)  
**Tone**: Refined, trustworthy, international — premium aviation marketplace without generic tech aesthetics.  
**Differentiation**: Editorial-driven confidence. Efficiency ratings and financing visibility are design priorities, not afterthoughts.

## Palette

| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|-------------|-----------|---------|
| Primary | 0.35 0.15 250 | 0.65 0.15 250 | Aviation blue — authority, trust, sky |
| Secondary | 0.68 0.1 180 | 0.58 0.08 180 | Sage teal — accessibility, financing |
| Accent | 0.72 0.2 55 | 0.68 0.18 55 | Gold/amber — ratings, achievements, highlights |
| Success | 0.6 0.18 140 | 0.55 0.16 140 | Financing badge green — trust, growth |
| Neutral/Muted | 0.93 0.01 70 | 0.22 0.01 250 | Warm greys with sienna hint — editorial |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Red — alerts, removals |
| Background | 0.97 0.01 70 | 0.12 0.01 250 | Warm white / deep blue-black |
| Foreground | 0.18 0.02 250 | 0.95 0.01 70 | Deep blue / cream |

## Typography

| Role | Font | Weight | Use Case |
|------|------|--------|----------|
| Display/Headlines | Space Grotesk | 600, 700 | App title, section heads, school names |
| Body | Inter | 400, 600 | Copy, filter labels, descriptions |
| Mono | JetBrains Mono | 400, 600 | Costs, program durations, technical data |

Type Scale: 12/14/16/18/20/24/28/32 (px). Line-height: 1.5 body, 1.2 heads.

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card` + sky-gradient accent bar below | Navigation, branding; gradient signals premium |
| Filter Sidebar | `bg-sidebar` with `border-r`; persistent desktop, drawer mobile | Currency, country, program type, cost, rating, financing |
| Content Grid | `bg-background` alternating card backgrounds | Main listing; school cards on `bg-card` |
| School Card | `card-elevated` class with `rating-badge` + `financing-pill` | School name, country, programs, cost, 5-star rating, financing availability |
| Footer | `bg-muted/10` with `border-t` | Minimal, referenced, subtle |

## Component Patterns

| Pattern | Rule |
|---------|------|
| **Rating Badge** | `.rating-badge` utility — accent color background, 5-star icon, right-aligned on card |
| **Financing Pill** | `.financing-pill` utility — success color, "Financing Available" label, visible on card and detail page |
| **Filter Controls** | Dropdowns, toggles, sliders; always use semantic colors (not arbitrary greys) |
| **School Cards** | Title, country flag emoji, program type tags (secondary color), cost range (mono font), rating, financing |
| **Buttons** | Primary CTA: `bg-primary text-primary-foreground`. Secondary: `border border-border`. Minimal padding (8px 16px). |

## Spacing & Rhythm

- **Density**: 2rem container padding; 1rem gap between cards; 0.75rem base radius
- **Vertical Rhythm**: H1 (2rem margin-bottom), H2 (1.5rem), H3 (1rem), paragraph (1rem)
- **Sidebar Grid**: 1 column; form fields stack with 1rem gaps

## Motion & Interaction

- **Transitions**: `transition-smooth` (300ms cubic-bezier) for color, shadow, scale on hover
- **Hover States**: Card `shadow-md` + slight lift (scale 1.02) on hover; button foreground shift
- **Loading**: Pulse animation on rating badges while schools load
- **Error**: Destructive color text + icon; no flashing, steady state

## Constraints

- **No generic blue** (`#3B82F6` or similar) — use aviation primary (250° hue)
- **No gradient text** — gradients reserved for backgrounds and accents
- **No full-page backgrounds** — depth through layered surfaces and borders
- **No bouncy animations** — smooth, purposeful motion only
- **Responsive**: Mobile-first. Sidebar drawer on `<md`, persistent on `>=md`

## Signature Detail

**Sky-gradient accent bar** on header (primary → secondary) signals premium aviation context without being heavy. Connects brand to air travel seamlessly. Every school card's rating badge is **always visible and prominent** — efficiency is the decision driver for aspiring pilots.
