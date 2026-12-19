# Ichsan Fadhlika — Portfolio

My personal portfolio, designed and built by me. Each section is a page in a sketchbook:
as you turn to it, a hand-drawn sketch draws itself next to the content: a line portrait,
wireframes, the first screens of my projects, my career as a staircase, a paper plane.

**Live:** https://my-portfolio-ichsanf.vercel.app

## Built with

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Motion (animations)
- SVG + CSS for the sketches (no canvas, no 3D library)

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Project structure

- `src/sections/`: the six pages (Intro, About, Skills, Projects, Experience, Contact)
- `src/sketch/`: the sketchbook drawings and the pen/notes helpers
- `src/constants/data.ts`: all the content (profile, projects, experience)

© 2026 Ichsan Fadhlika
