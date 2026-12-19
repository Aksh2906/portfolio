# Aksh Aggarwal — portfolio

A terminal-inspired portfolio for a Computer Engineering student at DTU, focused on machine learning, computer vision, and interactive systems.

## Develop

Run these commands from `aksh-portfolio/`:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a change:

```sh
npm run lint
npm run typecheck
npm run build
```

## Content and résumé

`src/lib/data.ts` holds personal links, selected projects, experience, skills, education, awards, and memberships. The introduction is in `HeroSection.tsx` and `AboutSection.tsx`.

`public/resume.pdf` is the résumé served by every website résumé link. Replace it when the résumé changes, and keep the root source copy (`Aksh Aggarwal resume.pdf`) in sync. Update `CURRENT_ROLE` in `src/lib/data.ts` to change the role shown on the homepage, in the experience section, in search previews and in the terminal.

## Vercel

The existing public URL is https://aksh-aggarwal.vercel.app/ and the Git remote is `Aksh2906/portfolio`. The app is inside `aksh-portfolio`, so the existing Vercel project should use that as its Root Directory, with the Next.js framework preset.

If Vercel is connected to this repository and `main` is its production branch, pushing changes to `main` triggers a production build and updates the existing URL. No new project or domain is needed. Local changes alone do not update the deployed site. For a CLI-only deployment, deploy again from the application directory to the existing Vercel project.

The repository does not contain Vercel project linkage, so verify Git integration and the production branch in the existing project's Vercel settings if a push does not trigger a build.

See `PROJECT_GUIDE.md` for the component structure and terminal behavior.
