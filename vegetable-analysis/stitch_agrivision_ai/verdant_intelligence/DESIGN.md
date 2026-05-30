---
name: Verdant Intelligence
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daef'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8fd'
  surface-container-highest: '#dce2f7'
  on-surface: '#141b2b'
  on-surface-variant: '#3d4a3d'
  inverse-surface: '#293040'
  inverse-on-surface: '#edf0ff'
  outline: '#6d7b6c'
  outline-variant: '#bccbb9'
  surface-tint: '#006e2f'
  primary: '#006e2f'
  on-primary: '#ffffff'
  primary-container: '#22c55e'
  on-primary-container: '#004b1e'
  inverse-primary: '#4ae176'
  secondary: '#1f6c3a'
  on-secondary: '#ffffff'
  secondary-container: '#a4f1b2'
  on-secondary-container: '#24703e'
  tertiary: '#855300'
  on-tertiary: '#ffffff'
  tertiary-container: '#ef9900'
  on-tertiary-container: '#5c3800'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6bff8f'
  primary-fixed-dim: '#4ae176'
  on-primary-fixed: '#002109'
  on-primary-fixed-variant: '#005321'
  secondary-fixed: '#a6f4b5'
  secondary-fixed-dim: '#8bd79b'
  on-secondary-fixed: '#00210b'
  on-secondary-fixed-variant: '#005226'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f9f9ff'
  on-background: '#141b2b'
  surface-variant: '#dce2f7'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 32px
  gutter: 24px
  card-gap: 20px
  sidebar-width: 280px
---

## Brand & Style

This design system targets high-precision agriculture, blending field-level utility with high-end SaaS sophistication. The brand personality is **authoritative, innovative, and organic**. It bridges the gap between raw biological data and sleek artificial intelligence.

The visual style is **Modern Apple-inspired Glassmorphism**. The UI should feel like a premium tool—airy, precise, and high-fidelity. By utilizing layered translucency and soft, ambient shadows, the design system creates a sense of depth that mimics a clean laboratory environment. Every interaction should feel intentional and smooth, fostering trust in the AI's diagnostic capabilities.

## Colors

The palette is rooted in the natural world but refined for high-tech digital interfaces. 

- **Primary Green (#22C55E):** Used for growth indicators, primary actions, and successful AI confirmations.
- **Dark Green (#166534):** Reserved for deep-level navigation elements and high-contrast typography to ensure grounding and legibility.
- **Accent Orange (#F59E0B):** A strategic highlight color used for alerts, crop stress warnings, and ripening data points.
- **Neutral Stack:** Utilizes a cool-toned gray scale (Slate) to maintain a modern, clean tech aesthetic.

**Dark Mode Implementation:** In dark mode, surfaces shift to deep slates rather than pure black to preserve the glassmorphic depth. Background blurs should use a white tint at 5% opacity for "frosted" overlays.

## Typography

The system utilizes **Inter** for its neutral, highly legible Swiss-style characteristics, ensuring complex agricultural data remains accessible. For technical data and UI labels, **Geist** is introduced to provide a modern, developer-grade precision.

Headlines should use tight letter-spacing and heavy weights to create a "premium editorial" feel. Body text maintains generous line heights to ensure readability during long diagnostic sessions. All data points (pH levels, nitrogen content, moisture %) should use the `mono-data` role for perfect character alignment in tables and charts.

## Layout & Spacing

This design system follows a **Fluid Grid** model with a 12-column structure for desktop. 

- **The Dashboard Layout:** A fixed-width sidebar (280px) on the left, with a fluid content area that adjusts margins based on screen width (32px padding on desktop, 16px on mobile).
- **Spacing Rhythm:** Based on an 8px baseline. Use 24px (3x) for major component gaps and 12px (1.5x) for internal card padding to create a dense but breathable information hierarchy.
- **Responsive Reflow:** On mobile, the 12-column grid collapses to a single-column layout. Cards transition from multi-column rows to vertically stacked modules. The sidebar hides behind a "glass" hamburger menu overlay.

## Elevation & Depth

Depth is the cornerstone of this design system. It uses three distinct layers to organize information:

1.  **Floor (Level 0):** The base background layer in `#F8FAFC`. Completely flat.
2.  **Glass Surface (Level 1):** Primary content cards. Uses a white background at 70% opacity with a `24px` backdrop-blur. The border is a 1px solid white at 40% opacity (appearing as a subtle highlight).
3.  **Floating Element (Level 2):** Modals, dropdowns, and tooltips. These use a slightly higher opacity (90%) and an "Ambient Shadow"—a 20px blur with a 4% black tint and 2% primary green tint to simulate light passing through a leaf.

Avoid traditional heavy black shadows; instead, use color-tinted shadows to keep the interface feeling light and biological.

## Shapes

The shape language is **Soft-Rounded**, echoing the organic forms of agriculture while maintaining the structure of a professional tool. 

Standard components (inputs, small buttons) use a `0.5rem` radius. Feature cards and larger containers use `1rem` (`rounded-lg`) to create a friendlier, modern SaaS container feel. Circular elements are reserved exclusively for AI status indicators and user avatars.

## Components

- **Glassmorphism Cards:** The primary container. Must feature a subtle 1px inner border to simulate the edge of a glass pane. Content inside should have 24px of padding.
- **AI Indicators:** Pulsing gradients using the Primary Green to Secondary Green. When "Analyzing," use a frosted glass skeleton loader with a horizontal shimmer effect.
- **Buttons:** 
  - *Primary:* Solid Primary Green with white text and a subtle 4px top-down inner light gradient.
  - *Secondary:* Glass-style with a semi-transparent border and Primary Green text.
- **Input Fields:** Minimalist design with a focus on "Active" states. When focused, the border should glow with a 4px soft Primary Green spread.
- **Sidebar Navigation:** Use active state indicators that are vertical "pills" on the left edge. Icons should be thin-line (2px weight) to match the Inter typography.
- **Interactive Charts:** Use smooth spline curves (not jagged lines) for growth data. Fills under the lines should be soft gradients of Light Green to Transparent.
- **Loading Skeletons:** Use a soft "pulse" animation rather than a sliding shimmer, maintaining a calm, organic feeling.