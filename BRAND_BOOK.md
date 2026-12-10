# UNCODED HUB — OFFICIAL BRAND BOOK
**Design Direction:** Swiss Editorial + Boutique Digital Design Studio  
**Palette Name:** Editorial Raspberry  
**Logo:** Keep the existing Uncoded Hub geometric emblem and `Uncoded Hub` Fraunces wordmark (`src/components/Logo.tsx`).

---

## 1. Finalised Colour Palette

### Primary Brand Colours (Raspberry Accents — 5%)
| Token / Name | Hex | Role |
|---|---|---|
| **Deep Raspberry** (`--color-signal-deep`) | `#8F1747` | Hover states, pressed buttons, deep accent emphasis |
| **Brand Raspberry** (`--color-signal`) | `#A71950` | Primary CTAs, active navigation, links, editorial eyebrows |
| **Rose** (`--color-signal-bright`) | `#D65B83` | Subtle highlights, secondary accents, light indicators |

### Background Colours (60% Dominant Grounds)
| Token / Name | Hex | Role |
|---|---|---|
| **Warm Ivory** (`--color-paper`) | `#F9F6F3` | Primary page canvas across homepage, portfolio, services, and blogs |
| **White** (`--color-paper-raised`) | `#FFFFFF` | Elevated cards, forms, modals, crisp editorial containers |
| **Blush** (`--color-blush` / `--color-signal-wash`) | `#F4DCE5` | Soft highlight bands, subtle callout cards, badge washes |

### Neutral Colours (20% Light Neutrals & 15% Charcoal)
| Token / Name | Hex | Role |
|---|---|---|
| **Charcoal** (`--color-ink`) | `#242024` | Primary typography, headlines, crisp borders/buttons (NOT large dark backgrounds) |
| **Soft Grey** (`--color-paper-sunk` / `--color-rule`) | `#E9E5DF` | Secondary alternating sections, subtle dividers, hairline borders |
| **Muted Text** (`--color-muted`) | `#62565A` | Body copy, captions, secondary metadata (WCAG AA compliant on `#F9F6F3` & `#FFFFFF`) |

---

## 2. Colour Application Ratios (Strict Rule)
- **60% Warm Ivory (`#F9F6F3`) and White (`#FFFFFF`)** — dominant website backgrounds across every page and blog.
- **20% Blush (`#F4DCE5`) and Soft Grey (`#E9E5DF`)** — secondary section contrast, cards, and quiet structural dividers.
- **15% Charcoal (`#242024`)** — primarily for typography, headlines, and clean small UI controls rather than large dark backgrounds.
- **5% Raspberry (`#A71950`, `#8F1747`, `#D65B83`)** — buttons, links, highlights, and key conversion elements. Never flood entire sections in raspberry.

---

## 3. Typography
- **Headlines & Display Numerals:** `Fraunces` (Regular 400 / Medium 500, self-hosted `/fonts/fraunces.woff2`)
- **Body Text, Navigation & UI:** `Inter` (Regular 400 / Semibold 600, self-hosted `/fonts/inter.woff2`)

---

## 4. Swiss Editorial Studio Principles
1. **Generous Whitespace:** Let headlines, mockups, and editorial grids breathe.
2. **Large, Short Headlines:** Confident Fraunces statements without trailing decorative italic words.
3. **Real Website Previews Lead:** Unobstructed 16:10 / 16:9 previews without floating corner pills or blurred overlays.
4. **Light-First Architecture:** Replace heavy full-bleed dark/black (`bg-ink`) page sections with Warm Ivory (`#F9F6F3`), White (`#FFFFFF`), Soft Grey (`#E9E5DF`), or Blush (`#F4DCE5`) paired with Charcoal (`#242024`) typography.
5. **Subtle Radiuses & Hairlines:** Crisp square or subtly rounded corners (`rounded-xl` / `rounded-2xl`) and 1px `#E9E5DF` hairlines instead of neon shadows or glassmorphism.
6. **Consistent Live Concept Labeling:** Clearly label all 50 demos as live sample concepts, never mislabeled as commissioned client work.
