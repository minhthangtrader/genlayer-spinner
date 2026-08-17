# GenLayer Spinner

### Intelligent Contracts in Motion

A lightweight, dependency-free SVG loading spinner designed for the
GenLayer ecosystem.

The visual system represents an AI execution core surrounded by
synchronized validator nodes. The animation communicates continuous
verification, distributed execution, and changing consensus state without
requiring text or complex UI.

---

## Design Rationale

The spinner is built around three visual layers:

### 1. Intelligent Execution Core

The center contains a two-layer animated core.

- Primary layer represents intelligent execution.
- Secondary layer represents active AI/data processing.
- Pulsing scale communicates an active execution state.
- A subtle halo provides hierarchy without excessive visual noise.

### 2. Validator Rings

Two independent circular paths surround the core.

The primary ring represents the validator set.

The secondary ring moves in the opposite direction to communicate that
multiple participants are independently processing and verifying state.

The asymmetric dash patterns prevent the animation from looking like a
generic circular progress indicator.

### 3. Validator Nodes

Four distributed nodes occupy the cardinal points of the system.

Their independent pulse phases create a continuous synchronized-but-not-
identical visual rhythm.

This avoids suggesting that every validator executes in exactly the same
sequence while maintaining a coherent consensus system.

---

## Feature Matrix

| Feature | Implementation |
|---|---|
| SVG | Native vector paths/circles |
| JavaScript | None required |
| React | Reusable TypeScript component |
| Tailwind | Compatible |
| Light/Dark mode | CSS custom properties |
| Responsive | `viewBox="0 0 64 64"` |
| Micro size | Designed for 16px+ |
| Hero size | Designed for 128px+ |
| Animation | CSS keyframes |
| Reduced motion | `prefers-reduced-motion` |
| External dependencies | Zero |
| Runtime state | CSS-only |
| GPU-friendly transforms | Rotation/scale/opacity |
| Accessibility | `role="status"` + label |

The animation is intentionally small and DOM-light. Exact FPS and bundle
size depend on the browser, device, build pipeline, and surrounding
application. The implementation is designed to minimize layout and paint
work rather than claiming a universal 60 FPS guarantee.

---

## Project Structure

```text
genlayer-spinner/
├── index.html
├── GenLayerSpinner.tsx
├── genlayer-spinner.css
└── README.md
