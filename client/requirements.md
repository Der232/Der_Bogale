## Packages
framer-motion | Essential for smooth scroll animations, staggering, and page transitions
react-hook-form | Form state management
@hookform/resolvers | Zod validation for forms

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  display: ["var(--font-display)"],
}

Tailwind Config - extend colors:
Add custom glass and gradient utilities if needed, but standard Tailwind suffices with CSS variables.

Assumes API endpoints:
GET /api/projects
GET /api/experiences
POST /api/messages
