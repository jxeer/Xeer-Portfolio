# Julian Xeer Portfolio

A modern, single-page portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features a dark gradient theme with smooth animations, scroll-based navigation, and a fully responsive design.

## Features

- Dark Gradient Theme: Beautiful teal → indigo → purple gradients throughout
- Smooth Animations: Scroll-reveal animations with Framer Motion
- Fully Responsive: Mobile-first design with hamburger menu
- Accessible: Semantic HTML, focus rings, skip-to-content link
- Animated Robot: CSS-animated robot hero with float and blink effects
- Project Carousel: Browse through featured projects with smooth transitions
- Active Navigation: Automatic section highlighting based on scroll position

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3 (with `@tailwindcss/typography` + `tailwindcss-animate`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Forms:** React Hook Form + Zod + EmailJS (client-side delivery)
- **Routing:** Wouter (lightweight client-side routing)
- **State:** TanStack Query (configured for future API use)

## Getting Started

```bash
npm install
npm run dev          # Start dev server on http://localhost:5173
npm run build        # Build for production → dist/
npm run preview      # Preview the production build
npm run check        # Run TypeScript type check
```

## Project Structure

```
.
├── index.html                # Vite entry HTML
├── public/                   # Static assets served as-is (favicon, etc.)
├── src/
│   ├── assets/               # Images/videos imported by components
│   ├── components/           # Section + UI components
│   │   └── ui/               # shadcn/ui primitives
│   ├── data/                 # Static data (projects, skills, timeline, etc.)
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utilities (cn, queryClient)
│   ├── pages/                # Route components
│   ├── App.tsx               # Root with providers + Router
│   ├── main.tsx              # React DOM mount
│   └── index.css             # Tailwind base + theme tokens
├── vercel.json               # Vercel deployment config
├── vite.config.ts            # Vite + path aliases
├── tailwind.config.ts        # Tailwind theme
├── tsconfig.json             # TS path aliases
└── package.json
```

## Deployment

### Vercel

This project is preconfigured for Vercel:

1. Push the repo to GitHub.
2. Import the project in Vercel (framework preset auto-detected as **Vite**).
3. Deploy — Vercel reads `vercel.json` and runs `npm run build`, serving `dist/`.

`vercel.json` uses a single rewrite to `index.html` so client-side routing works on refresh.

### Other Static Hosts

After `npm run build`, deploy the contents of `dist/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, etc.). For hosts that need SPA fallback, configure a rewrite from `/*` to `/index.html`.

## Path Aliases

- `@/*` → `src/*`
- `@assets/*` → `src/assets/*`

## Accessibility

- Semantic HTML5 landmarks
- Skip-to-content link
- ARIA labels on icon-only buttons
- Focus visible indicators
- Respects `prefers-reduced-motion`
- Sufficient color contrast

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with graceful degradation.

## Support

For issues or questions, please open an issue on GitHub or contact the developer.

---

**Note:** This is a static portfolio site with no backend. The contact form uses [EmailJS](https://www.emailjs.com/) for client-side email delivery — configure your service/template/public key in `src/components/Contact.tsx`.
