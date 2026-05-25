# Next-Gen Learning Dashboard

A futuristic, hardware-accelerated student dashboard built with Next.js App Router, Framer Motion, and Tailwind CSS. This prototype demonstrates advanced animation techniques, zero-layout-shift design, and component modularity without external data dependencies.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | App Router framework with Server/Client Component architecture |
| **React 19** | UI library with concurrent features |
| **TypeScript** | Type safety across all components |
| **Tailwind CSS v4** | Utility-first styling with CSS-first configuration |
| **Framer Motion** | Hardware-accelerated animations with spring physics |
| **Lucide React** | Consistent, tree-shakeable icon system |

---

## Architectural Choices

### Single-Page Design (No Routing)

The assessment explicitly requested **one page only** — no multi-page routing, no navigation between views. The sidebar navigation items use local React state (`useState`) to trigger the `layoutId` highlight animation, but they do not route anywhere. This keeps the bundle minimal and the architecture focused on the Bento grid presentation.

### Server vs. Client Component Split

| Component | Type | Reason |
|---|---|---|
| `page.tsx` | `'use client'` | Top-level orchestrator; needs Framer Motion `motion` wrappers for staggered entrance |
| `layout.tsx` | Server Component | Pure structural shell; no interactivity or browser APIs |
| `Sidebar` | `'use client'` | Requires `useState` for collapse/expand, `useEffect` for responsive resize listener, and `layoutId` animations |
| `HeroTile`, `CourseTile`, `ActivityTile` | `'use client'` | All require `whileHover` spring animations and Framer Motion variants |
| `ProgressBar` | `'use client'` | Animates `scaleX` via Framer Motion `motion.div` |

**Why not Server Components for tiles?** Framer Motion requires the React render cycle to animate. Server Components execute once on the server and emit static HTML — they cannot re-render, measure DOM nodes, or animate. Every interactive element (hover states, entrance stagger, progress bar fill) must be a Client Component.

### Zero Layout Shift Guarantee

All animations use **only** `transform` and `opacity`. No `width`, `height`, `margin`, or `padding` animations.

| Animation | Property | Details |
|---|---|---|
| Entrance stagger | `translateY(24px → 0)` + `opacity` | `motion.section` variants with `staggerChildren: 0.08` |
| Card hover | `scale(1.02)` | `whileHover` with spring physics (`stiffness: 300`, `damping: 20`) |
| Progress bar | `scaleX(0 → 1)` | `originX: 0` to animate from left; never touches `width` |
| Sidebar highlight | `layoutId` | Physical snapping motion via shared layout animation |
| Sidebar collapse | `transition-[width]` | CSS transition on width only; content fades via `opacity` |

### Spring Physics Over Easing

Every interactive animation uses `type: "spring"` rather than CSS `ease` or `cubic-bezier`. Spring physics produce natural, physical motion that feels "buttery" because they simulate mass, stiffness, and damping rather than fixed-duration curves.

```typescript
transition: { type: 'spring', stiffness: 300, damping: 20 }
