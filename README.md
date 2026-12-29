# VA Innogen Solutions

A routed, responsive IT and AI company website built with React, TypeScript, Vite, React Router, Framer Motion, and Lucide icons.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts.

## Production build

```sh
npm run build
npm run preview
npm run typecheck
npm run lint
```

The optimized static site is generated in `dist/`.

## Structure

```text
src/
  App.tsx          Route definitions
  main.tsx         React entry point
  components/      Reusable layout, SEO, reveal, CTA, and card components
  pages/           Home, services, AI, industries, work, careers, about, contact, legal, and 404 pages
  data/site.js     Shared navigation, company, service, and technology content
  styles.css       Consistent design tokens and responsive application styles
index.html         Static SEO metadata and organization structured data
public/            Robots, sitemap, and static-host routing fallback
```

The site includes responsive navigation, a services dropdown, routed pages, scroll reveals, keyboard focus states, reduced-motion handling, SEO metadata, structured data, and a contact flow that opens the visitor's email application. The AI demo is explicitly simulated and does not claim a connected backend. Project concepts are labeled as samples rather than client work.
