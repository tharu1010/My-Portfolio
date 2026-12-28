# Mihiri Tharushika

The burgundy-portrait branch contains the Next.js App Router source. The existing GitHub Pages site serves a static export from the root of main with .nojekyll. Keep the source branch when updating the deployed build.

## Development

Use Node.js 22.12 or later. Run npm ci and npm run dev. Run npm run typecheck and npm run build before publishing. Output is in out/. The site uses TypeScript, Tailwind, Motion, GSAP, Lenis and Three.js vector math. Motion effects load after hydration. The contact form opens a prefilled email in the visitor's email client.

## Hosting

For GitHub Pages, set NEXT_PUBLIC_BASE_PATH=/My-Portfolio at build time. In PowerShell use $env:NEXT_PUBLIC_BASE_PATH = '/My-Portfolio' before npm run build. Publish the contents of out/ including _next/ and keep .nojekyll at the root. The existing Pages workflow targets earlier branches. Build the static export locally for this branch. To switch to Actions deployment, choose GitHub Actions in Pages settings and merge the source into main.

For Vercel, import the source branch, use the Next.js preset, leave NEXT_PUBLIC_BASE_PATH unset and set NEXT_PUBLIC_SITE_URL to the production URL including the trailing slash. The current export serves precompressed WebP images using next/image. For on-demand image optimization on Vercel, remove output: export and images.unoptimized from next.config.mjs.

## Editing

- data/profile.ts holds profile links, skills, timeline, memberships and credentials. The internship dates and downloadable CV follow Mihiri_Tharushika_Modern_CV (1).pdf.
- data/projects.ts supplies the project list. Keep existing indexes stable for URLs and image names. Add matching case descriptions in app/projects/[id]/page.tsx and preview art in app/Work.tsx.
- data/research.ts contains publications and evaluation data from the ICCMM final paper. The Research Square entry is a preprint. IEEE co-authorship is listed with the conference program pending a proceedings record.
- app/page.tsx contains the introduction and biography. app/Research.tsx renders the research dashboard. app/style.css controls theme and typography.
- public/mihiri-suit.webp is a transparent cutout of the supplied suit portrait with AI-assisted background removal. Weda.lk shows the research website. Other project previews are labeled concepts. Credential dialogs reference the CV because matching certificate originals were unavailable.
