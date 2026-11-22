# CareSphere HMS — UI/UX Design System Guide

## 1. Brand Identity & Visual Language: Fresh Light Green

The CareSphere clinical interface is built upon a high-contrast, low-fatigue palette engineered for intensive healthcare environments:

| Token Name | Hex Code | Tailwind Utility Class | Semantic Purpose |
| :--- | :--- | :--- | :--- |
| **Primary Green** | `#167D55` | `bg-brand-primary`, `text-brand-primary` | Primary action buttons, active navigation states, key metric highlights |
| **Dark Green** | `#105B3E` | `bg-brand-dark`, `text-brand-dark` | Hover states, card subheadings, primary panel gradients |
| **Light Green** | `#E8F5EC` | `bg-brand-light`, `text-brand-light` | Pill badges, chart background tracks, active row highlights |
| **Page Background**| `#F3FAF5` | `bg-brand-bg` | Main dashboard canvas, root document background |
| **Pure White** | `#FFFFFF` | `bg-white`, `bg-brand-white` | Elevated clinical cards, tables, modal surfaces, inputs |
| **Main Text** | `#20352B` | `text-brand-text` | Primary headings, table data, patient UHID numbers |
| **Secondary Text** | `#64756B` | `text-brand-text-secondary` | Labels, timestamps, metadata, queue wait duration |
| **Border Color** | `#DFEAE2` | `border-brand-border` | Subtle dividing lines, table borders, card borders |

## 2. Typography & Layout Specifications
- **Font Stack**: Standard System UI / Inter (`font-sans`), subpixel antialiasing.
- **Minimum Font Floor**: $12\text{px}$ (`text-xs`) to ensure readability on medical tablet screens.
- **Card Styling**: Rounded corners (`rounded-xl`), subtle single-pixel border (`border-brand-border`), light elevation (`shadow-xs` / `shadow-sm`).
- **Focus States**: High visibility keyboard focus ring (`focus:ring-2 focus:ring-brand-primary focus:ring-offset-2`).

## 3. Core Reusable Primitives
1. `Button`: `primary`, `secondary`, `outline`, `ghost`, `danger` with disabled and spinner states.
2. `Input`: Accessible semantic inputs with icons, floating error text, and aria attributes.
3. `Badge`: Healthcare status indicators (`success`, `warning`, `danger`, `info`, `default`).
4. `KPICard`: Elevated metric cards with trend arrow indicator (+/-% comparison).
5. `Card`: Standardized clinical container with title, subtitle, and top-right action slots.
6. `SearchInput`: Debounced instant search input with clear button.
7. `Avatar`: Initials-based circular badge with border rings.
8. `Skeleton`: Animated pulse placeholders for asynchronous data transitions.
