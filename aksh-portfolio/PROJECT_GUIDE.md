# Portfolio project guide

## Structure

- `src/app/page.tsx` assembles the navigation, introduction, selected work, experience, stack, education, recognition, and contact sections.
- `src/app/layout.tsx` defines page metadata and the initial dark theme.
- `src/app/globals.css` defines theme tokens, the responsive layout, focus styles, and reduced-motion behavior.
- `src/lib/data.ts` is the source for résumé-backed portfolio content and links.
- `src/components/layout/Navbar.tsx` displays a desktop file explorer and horizontally scrollable mobile navigation. A scroll observer marks the current section, including contact at the bottom of the page.
- `src/components/ui/SectionHeading.tsx` renders the consistent shell command, section title, and index.
- `src/components/ui/ProjectCard.tsx` renders project details, results, source links, and decorative technical diagrams. The waveforms and diagrams illustrate each project's concept; they are not measured outputs.
- `src/components/ui/Terminal.tsx` provides a local command interface.
- `src/components/ui/ThemeToggle.tsx` switches between charcoal and paper themes, saving the preference when browser storage is available.
- `public/resume.pdf` is the current downloadable résumé; `public/icon.svg` is the favicon.

## Terminal

Commands: `help`, `whoami`, `neofetch`, `ls`, `ls -la`, `projects`, `experience`, `skills`, `education`, `contact`, `resume`, `github`, `clear`.

`cd projects` and `cd` followed by another section name navigate to that section. The file names shown in the explorer also work. `open resume` and `open github` return links. Up and down arrows recall command history. The terminal does not execute operating-system commands or send user input to a server. It keeps at most 20 displayed entries.

## Styling

The primary tokens are `--bg`, `--surface`, `--surface-raised`, `--text`, `--secondary`, `--muted`, `--border`, and `--accent`. The light theme overrides these tokens. System fonts avoid external font requests and build-time font dependencies.

Desktop uses a fixed 224px explorer and a centered content column. At 900px, the explorer becomes horizontal navigation. At 640px, project cards and the introduction stack vertically. Links have keyboard focus indicators, navigation has an accessible label and current-section state, and terminal output uses a live log. Reduced-motion preferences disable the cursor animation and smooth scrolling.

## Verification and publishing

Run `npm run lint`, `npm run typecheck`, and `npm run build`. Check the terminal, anchors, theme toggle, and résumé in a browser at desktop and mobile widths. Vercel deployment guidance is in `README.md`.
