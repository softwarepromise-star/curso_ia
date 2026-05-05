---
name: Active Breaks Tracking System
colors:
  surface: '#0a141e'
  surface-dim: '#0a141e'
  surface-bright: '#303a45'
  surface-container-lowest: '#050f18'
  surface-container-low: '#121c26'
  surface-container: '#16202a'
  surface-container-high: '#212b35'
  surface-container-highest: '#2c3640'
  on-surface: '#d9e3f1'
  on-surface-variant: '#bec8d1'
  inverse-surface: '#d9e3f1'
  inverse-on-surface: '#27313c'
  outline: '#88929b'
  outline-variant: '#3e4850'
  surface-tint: '#86cfff'
  primary: '#86cfff'
  on-primary: '#00344c'
  primary-container: '#24a1de'
  on-primary-container: '#00344c'
  inverse-primary: '#00658f'
  secondary: '#53e16f'
  on-secondary: '#003911'
  secondary-container: '#05b046'
  on-secondary-container: '#003a11'
  tertiary: '#ffb874'
  on-tertiary: '#4b2800'
  tertiary-container: '#de8100'
  on-tertiary-container: '#4a2800'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c8e6ff'
  primary-fixed-dim: '#86cfff'
  on-primary-fixed: '#001e2e'
  on-primary-fixed-variant: '#004c6d'
  secondary-fixed: '#72fe88'
  secondary-fixed-dim: '#53e16f'
  on-secondary-fixed: '#002107'
  on-secondary-fixed-variant: '#00531c'
  tertiary-fixed: '#ffdcbf'
  tertiary-fixed-dim: '#ffb874'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6a3b00'
  background: '#0a141e'
  on-background: '#d9e3f1'
  surface-variant: '#2c3640'
typography:
  h1:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  h2:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  safe-margin: 20px
---

## Brand & Style

The brand personality focuses on focused energy and quiet encouragement. It aims to evoke a sense of professional wellness—avoiding the "gamified" clutter of typical fitness apps in favor of a sophisticated, utility-first interface. The target audience consists of busy professionals and desk workers who value efficiency and a distraction-free environment.

This design system utilizes a **Modern/Corporate** style with subtle **Glassmorphism** accents. It prioritizes clarity through a monochromatic foundation, using vibrant color only to signal action or progress. The aesthetic is deeply rooted in Telegram’s dark mode philosophy: high-performance, low eye strain, and a sense of depth achieved through layered surfaces rather than heavy decoration.

## Colors

The palette is anchored by the signature Telegram Blue for primary interactions. The background architecture uses a dual-tone approach: a deeper navy for the base canvas and a lighter, desaturated blue-gray for elevated surfaces and containers. 

Accent colors are strictly functional: 
- **Primary (Blue):** Navigation, primary buttons, and active states.
- **Secondary (Green):** Completed streaks and positive progress.
- **Tertiary (Orange):** Pending breaks or "Time to Move" alerts.
- **Neutrals:** A range of grays that transition from deep blue-blacks to soft slate for secondary information.

## Typography

This design system employs a dual-font strategy to balance motivation with utility. **Lexend** is used for headlines and progress metrics; its design was specifically engineered for readability and has an inherent "athletic" yet clean feel that fits an active tracking context. 

**Inter** handles all functional UI text, descriptions, and settings. It provides the systematic, neutral clarity required for a data-heavy tracking app. Letter spacing is slightly increased on smaller labels to maintain legibility against dark backgrounds, preventing "light bleed" from white text.

## Layout & Spacing

The layout follows a fluid model with a focus on vertical rhythm. Content is housed within a safe margin of 20px on mobile devices. A 4-pixel baseline grid ensures consistent alignment of text and icons.

Spacing is used to group related "break" activities into logical blocks. Larger gaps (24px+) are used to separate the dashboard's primary progress ring from the activity feed. Items within a list (e.g., individual exercises) utilize 12px or 16px padding to maintain a compact, "chat-list" density characteristic of the inspiration.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** supplemented by **Soft Shadows**. 
1. **Level 0 (Base):** The deepest hex (#0E1621), used for the main application background.
2. **Level 1 (Cards/Items):** A slightly lighter blue-gray (#17212B). This level uses a very subtle 1px border (#242F3D) to define edges.
3. **Level 2 (Modals/Overlays):** The lightest surface (#242F3D) accompanied by a soft, diffused shadow (0px 8px 24px rgba(0,0,0,0.4)).

Shadows are never pure black; they are tinted with the background's navy hue to maintain a cohesive dark-mode atmosphere without looking "muddy."

## Shapes

The shape language is consistently **Rounded**. A standard radius of 0.5rem (8px) is applied to secondary buttons and small cards. For primary dashboard containers and major action areas, `rounded-xl` (24px) is used to create a more modern, friendly silhouette. Progress bars and toggle switches always utilize a full pill-shape to suggest movement and fluidity.

## Components

- **Primary Action Button:** Full-width with a primary blue background. Text is white, bold, and centered. No gradient; a flat color is used to match the modern aesthetic.
- **Activity Chips:** Small, rounded containers with a #242F3D background. Used for tagging the type of break (e.g., "Stretching", "Eyes", "Walking").
- **Progress Ring:** The central dashboard element. Uses a thick stroke for the background track (darker gray) and a vibrant blue or green for the active progress.
- **List Items:** Inspired by message threads. A horizontal layout with an icon on the left, primary text and subtext stacked in the center, and a timestamp or checkmark on the far right.
- **Input Fields:** Minimalist design with a background slightly lighter than the base level. Focus state is indicated by a 2px Telegram blue bottom border or halo.
- **Break Timer Card:** A specialized component featuring large Lexend numerals. Includes a subtle "glass" overlay effect when the timer is active to pull focus from the background.