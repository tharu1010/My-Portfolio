# Mihiri Tharushika

React and TypeScript portfolio built with Vite, Tailwind CSS, GSAP ScrollTrigger, Motion, Lenis and Lucide. Fonts are served locally.

## Local development

Use Node 22.12 or newer. Run `npm ci`, then `npm run dev`. Run `npm run build` for type checking and a production bundle in `dist`. Inspect it with `npm run preview`.

## Publishing

The workflow in `.github/workflows/pages.yml` builds both cinematic-2027 and main. Only main deploys. Select GitHub Actions as the Pages source under repository Settings → Pages before deployment. Relative asset paths support the /My-Portfolio/ project URL.

## Content

- Edit profile, career, education and research in `src/main.tsx` and the project list in `src/Gallery.tsx`.
- The downloadable CV is the updated December 2026 copy. Review its contact and referee details before publishing.
- The hero uses an AI-assisted lighting and background edit of `assets/img/about3.jpg`. The six WebP project illustrations are generated concepts, labeled in the gallery and detail views.
- Weda.lk test results come from the [individual draft](https://weda-research-portfolio.vercel.app/assets/documents/Component%204/IT22914200_DRAFT.pdf). The 20, 10 and 5 counts are design targets. Publication status follows the CV.
- The legacy assets directory remains for source material. Vite only copies public and imported files to dist.
