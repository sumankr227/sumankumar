# Suman Kumar — The Curious Designer

Personal design portfolio. Next.js (App Router) · TypeScript · Tailwind CSS · Motion · Lucide.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Structure

```
app/                      routes: / , /work/[slug], sitemap, robots, 404
components/home/          hero, project panels, about, contact
components/case-study/    hero, overview, chapter navigation, content blocks, next project
components/layout/        header (wordmark + Resume only), footer
content/site.ts           personal details, links, resume URL
content/projects.ts       the five projects (homepage + case-study metadata)
content/case-studies/     one file per case study — chapters and blocks
public/images/covers/     project covers (Figma: COVER-IMAGES-OF-ALL-PROJECT)
public/images/portrait/   homepage portrait (same file, node 5:74)
public/images/work/<slug> case-study boards exported from each project's own Figma file
```

To edit copy, change the files in `content/`. Image dimensions live in `content/image-sizes.json`.

## Deployment

Import the GitHub repository into Vercel. Set `NEXT_PUBLIC_SITE_URL` once a custom domain is connected.
