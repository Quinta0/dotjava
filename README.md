# Dot Java

Learn Java one small program at a time. Thirty short lessons, from your first line of code to records and pattern matching. Every example is a complete Java 25 program, shown with exactly what it prints.

Built with [Vite](https://vitejs.dev/) and React, and designed with the Kanso design language.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173/dotjava/](http://localhost:5173/dotjava/).

## Editing lessons

All content lives in [`src/content/lessons.ts`](src/content/lessons.ts). Each section becomes a page at `/#/topic/:id`, and each lesson can be linked directly with `?lesson=<id>`.

Every lesson's `code` must be a complete program that runs with `java Main.java`, and its `output` must be exactly what that program prints. To check this against a real JVM (needs JDK 25+ and Node 22.18+), run:

```bash
npm run verify           # all lessons
npm run verify -- loops  # just the lessons whose id contains "loops"
```

CI runs the same check before each deploy.

## Design

Styles are plain CSS in [`src/styles.css`](src/styles.css), with no framework. Every colour, size, radius and timing value is a Kanso token defined at the top of that file: the Washi/Sumi body with the Structural paint, Instrument Serif for headlines, Jost for the interface and Geist Mono for code. Light and dark modes follow the system setting, and the moon/sun button overrides it.

## Build

```bash
npm run build
```

This outputs a static site to `dist/`. Pushing to `main` deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## License

MIT
