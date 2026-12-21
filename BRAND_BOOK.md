# UNCODED HUB — OFFICIAL DESIGN & BRAND BOOK
**Design Direction:** Swiss Editorial + Boutique Digital Design Studio  
**Palette Name:** Butter, Raspberry & Eggplant  
**Logo:** Keep the existing Uncoded Hub geometric emblem and `Uncoded Hub` Fraunces wordmark (`src/components/Logo.tsx`).

---

## 1. Finalised Colour Palette

### Primary Brand Triad & Eased Gradients
| Token / Name | Hex | Role |
|---|---|---|
| **Butter** (`--color-butter`) | `#F7D37B` | Warm luminous highlights, gold-tier framing, gradient highlight stop |
| **Raspberry** (`--color-signal`) | `#CF386D` | Primary CTAs, active navigation, links, key conversion accents |
| **Eggplant** (`--color-eggplant`) | `#3D1C4F` | Deep studio anchor, rich dark bands, tinted layered shadows |

#### Eased Brand Gradients (Multi-Stop — Never Harsh 2-Stop)
- **Primary Brand Eased Gradient (`--grad-brand`):**  
  `linear-gradient(135deg, #F7D37B 0%, #E78A6E 24%, #CF386D 52%, #8A2960 78%, #3D1C4F 100%)`
- **Soft Editorial Wash (`--grad-wash`):**  
  `radial-gradient(120% 90% at 85% 10%, rgba(247, 211, 123, 0.22) 0%, rgba(207, 56, 109, 0.08) 48%, rgba(61, 28, 79, 0.0) 100%)`
- **Deep Eggplant Studio Band (`--grad-eggplant`):**  
  `linear-gradient(160deg, #3D1C4F 0%, #321642 45%, #241030 100%)`

### Background & Neutral Colours
| Token / Name | Hex | Role |
|---|---|---|
| **Warm Ivory** (`--color-paper`) | `#FAF8F5` | Primary page canvas |
| **White** (`--color-paper-raised`) | `#FFFFFF` | Elevated cards, forms, modals |
| **Plum-Tinted Grey** (`--color-paper-sunk`) | `#F1ECF2` | Subtle secondary surfaces & structural contrast |
| **Deep Eggplant Ink** (`--color-ink`) | `#1E1326` | Primary headlines & body copy (plum-tinted near-black) |
| **Muted Plum Text** (`--color-muted`) | `#5A4D63` | Secondary copy (WCAG AA compliant on `#FAF8F5` & `#FFFFFF`) |
| **Hairline Border** (`--color-rule`) | `#E4DCE8` | Subtle 1px structural borders |

---

## 2. Tinted Shadows & Craft Rules
- **Tinted Shadows:** All elevated cards and lifted buttons use layered Eggplant-tinted shadows (`0 2px 6px rgba(61, 28, 79, 0.06), 0 14px 34px -8px rgba(61, 28, 79, 0.14)`).
- **Typography:** `Fraunces` (Regular/Medium, tight headline line-height `1.02–1.12`) + `Inter` (Regular `400` body, Semibold `600` buttons/UI, sentence case).
- **100svh & Overflow:** Full-viewport sections use `min-height: 100svh`; `html, body { overflow-x: clip; }`.
- **Single-Line Buttons & `0.97` Tactile Press:** Every button uses `white-space: nowrap`, generous side padding, and `:active { transform: scale(0.97); }`.
- **Motion:** Strictly `transform` and `opacity` at 24+ fps with `@media (hover: hover)` and `prefers-reduced-motion: reduce`.
