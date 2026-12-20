# michaelboydsi.com

Personal site for Michael Boyd — data scientist. Built with [Astro](https://astro.build) + Tailwind CSS, static output, deployed to GitHub Pages.

## Local development

```sh
npm install
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve the built site
```

Node.js 20.19+ or 22.12+ is required.

> Note: `package.json` pins `@astrojs/astro2tsx` to 0.1.5 via an npm override —
> version 0.1.6 has a CJS/ESM interop bug that breaks `astro check`
> (`convertToTsx is not a function`). Remove the override once 0.1.7+ ships.


## Content source of truth

All bio, skills, experience, and education text lives in `src/data/resume.ts`
(parsed from the current Data Scientist resume). Pages import from it — never
hand-copy that text into pages.


