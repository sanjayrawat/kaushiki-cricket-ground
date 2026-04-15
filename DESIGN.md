# Design Brief: Kaushiki Cricket Ground

## Aesthetic & Tone
Premium sports venue showcase. Confident, aspirational, energetic. Editorial layout with sophisticated green + dark palette reflecting precision and pride of cricket excellence.

## Color Palette (OKLCH)
| Name | Light | Dark | Purpose |
|------|-------|------|---------|
| Primary (Cricket Green) | `0.52 0.24 130` | `0.62 0.22 130` | Primary actions, highlights, CTA buttons |
| Accent (Gold/Amber) | `0.70 0.22 65` | `0.72 0.20 65` | Achievement badge, secondary accents, hyperlinks |
| Secondary (Dark Slate) | `0.18 0 0` | `0.20 0 0` | Deep backgrounds, overlays, strong contrast |
| Background | `0.97 0.01 130` | `0.12 0 0` | Card and page backgrounds with subtle green tint |
| Foreground | `0.15 0 0` | `0.95 0 0` | Text, high contrast |
| Muted | `0.92 0.01 130` | `0.22 0.01 130` | Secondary text, borders, subtle zones |

## Typography
- **Display**: General Sans (geometric, modern, bold) — Headlines, nav, hero copy
- **Body**: DM Sans (refined, readable) — Paragraph text, descriptions, labels
- **Mono**: Geist Mono — Code, stats, technical details

## Elevation & Depth
| Zone | Treatment |
|------|-----------|
| Header | `bg-card` with `border-b border-border shadow-subtle` |
| Hero | Full-viewport with cricket ground image, dark gradient overlay (`from-secondary/95`), white text |
| Cards (Coach, Facility) | `bg-card shadow-card rounded-lg` with `border border-border` |
| Sections (About, Academy) | Alternating `bg-background` (default) and `bg-muted/30` for rhythm |
| Footer | `bg-secondary text-primary-foreground` with `border-t border-border` |

## Structural Zones
- **Header/Nav**: Sticky, dark background, logo + nav items + mobile hamburger
- **Hero**: Full viewport (60vh mobile, 70vh desktop), background image with overlay, ground name + tagline + "Book Now" CTA + Ranji Trophy badge
- **About**: Brief intro, location badge (Village Manglar, Ramnagar, Nainital, Uttarakhand 244715)
- **Coaches**: 2-column grid (1 column mobile) with coach cards (photo, name, cert, bio)
- **Facilities**: 4-column grid (2 mobile) with icon cards (Pitch, Nets, Parking, Greenery)
- **Academy**: Editorial section with headline + description + "Learn More" CTA
- **Booking CTA**: Prominent section with large button + subtext
- **Contact**: Address + static map placeholder + contact form CTA
- **Footer**: Copyright + links (Home, About, Academy, Book, Contact)

## Component Patterns
- **CTA Buttons**: `bg-primary hover:bg-opacity-90 text-primary-foreground` with `shadow-elevation` and smooth transition
- **Cards**: `bg-card border border-border rounded-lg p-6` with `shadow-card` on hover
- **Badges**: `bg-accent/10 text-accent border border-accent/30 rounded-full px-4 py-1` for achievement callout
- **Inputs**: `bg-input border border-border rounded-md` with focus ring in primary color
- **Mobile Menu**: Slide-in from left, overlay background, close button

## Motion & Animation
- **Entrance**: Hero content fades in on load (fade-in 0.5s), cards slide up from bottom (slide-in-up 0.6s)
- **Interaction**: Buttons scale 98% on hover with shadow elevation, cards lift slightly (shadow-card) on hover/focus
- **Smooth Default**: All transitions use cubic-bezier(0.4, 0, 0.2, 1), duration 0.3s

## Signature Detail
Green-tinted subtle gradient backgrounds on card sections (`bg-gradient-primary` class). Hero image overlaid with dark gradient to ensure text readability and create visual hierarchy. Ranji Trophy achievement badge with gold accent and border to draw eyes to achievement highlight.

## Responsive Breakpoints
- **Mobile** (< 640px): Single column, full-width hero, stacked cards, hamburger nav, 16px padding
- **Tablet** (640–1024px): 2-column grids, sidebar nav visible, 24px padding
- **Desktop** (> 1024px): Full layouts, container max-width 1400px, 32px padding

## Anti-Patterns to Avoid
- No generic blue or purple
- No rainbow charts or color overload
- No animation on every element — only entrance and interaction
- No serif fonts in body text
- Background images without overlays causing text readability issues
