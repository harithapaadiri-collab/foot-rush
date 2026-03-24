# Foot Rush

## Current State
The app has a white-themed frontend with dark header/footer and orange accents. Key areas with white backgrounds:
- App.tsx: `bg-white` on main container
- FreshDrops.tsx: `bg-white` section
- ProductCard.tsx: `bg-white` card background
- index.css: `--background: 1 0 0` (OKLCH white)

## Requested Changes (Diff)

### Add
- Vibrant colorful theme: deep purple/violet background with vivid orange, electric yellow, hot pink, and cyan accents
- Colorful gradient hero overlay
- Bright gradient section backgrounds
- Colorful product card backgrounds (gradient)
- Neon-style highlights on hover states

### Modify
- `index.css`: Update CSS custom properties to a dark vibrant palette (deep indigo/violet base with vivid accent colors)
- `App.tsx`: Remove `bg-white`, use `bg-background`
- `FreshDrops.tsx`: Replace `bg-white` with colorful gradient
- `ProductCard.tsx`: Replace white card with vibrant card style
- `tailwind.config.js`: Update brand colors to match vibrant palette

### Remove
- All `bg-white` classes on main sections and cards

## Implementation Plan
1. Update `index.css` with vivid OKLCH color tokens (deep violet bg, vivid orange primary, electric yellow accent, hot pink secondary)
2. Update `tailwind.config.js` brand color extensions
3. Fix `App.tsx` to remove `bg-white`
4. Update `FreshDrops.tsx` section background
5. Update `ProductCard.tsx` card styles
6. Update `Benefits.tsx`, `CategoryPromo.tsx`, `Newsletter.tsx` if they have white backgrounds
