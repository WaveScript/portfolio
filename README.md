# WaveScript: Jennifer Ofojee's portfolio

React 19, TypeScript, Vite and Tailwind CSS 4.

## Run it
Needs Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then production build into dist/
npm run preview    # serve dist/ locally
```

**Not yet verified:** `npm install`, `npm run dev` and `npm run build` have not been run on this code,
because the package registry was unreachable where it was written. It was tested with an esbuild and
Tailwind compiler build, and type-checked against stand-in React types. Run `npm run build` first and
fix or report anything it flags.

**Framer Motion and Lucide React are not used.** Animations are CSS plus a small IntersectionObserver
component (`components/ui/Reveal.tsx`); icons are inline SVGs (`components/ui/Icon.tsx`).

## Edit your content
| What | Where |
| --- | --- |
| Name, availability, email, social links, CV path | `src/data/site.ts` |
| Projects, screenshots, status, GitHub and demo links | `src/data/projects.ts` |
| About highlights, skills, services, education and dates | `src/data/content.ts` |
| Colours and fonts | `@theme` in `src/styles/index.css` |
| Page title and social sharing text | `index.html` |

Empty links are hidden, so the site never shows a dead button.

## Structure
```
src/
  components/{layout,sections,projects,ui}
  layouts/  pages/  data/  hooks/  lib/  styles/  assets/
public/     CV, favicon, social image, redirect rules
```

## Contact form
1. `VITE_CONTACT_ENDPOINT` set: the form POSTs JSON to it (e.g. a Formspree form URL).
2. Otherwise, `email` set in `site.ts`: opens the visitor's email app (mailto).
3. Neither (current state): nothing is sent; the message is copied and the visitor is told.

## Environment variables
Copy `.env.example` to `.env`. Both are public values; never put secrets in `VITE_` variables.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Your live address, used for canonical and Open Graph tags |
| `VITE_CONTACT_ENDPOINT` | Optional form service URL |

## Deploy
- **Vercel:** import the repository; framework Vite, build `npm run build`, output `dist`.
- **Netlify:** same build command and output folder.
- Add the environment variables in the host's settings, then redeploy.
- Hosting under a sub-path (such as GitHub Pages project sites) needs `base` in `vite.config.ts`
  and matching changes to the absolute paths and the 404 check in `App.tsx`.

Unknown addresses show the custom 404 page (the server returns status 200 because of the SPA rewrite).

## Still needed from you
- [ ] Email address
- [ ] GitHub, LinkedIn and X profile URLs
- [ ] Your own CV (replace `public/cv/Jennifer-Ofojee-CV.pdf`; the current one is a basic draft)
- [ ] Screenshots of Estalytix, Swiift, ShelfSpace, Campus Connect (in `public/projects/`)
- [ ] ShelfSpace and Campus Connect: features and tech stack
- [ ] Each project's status, GitHub link and live demo (if shareable)
- [ ] Your role on each project (solo or team, and which parts you built)
- [ ] Aptech dates, and whether the diploma is completed or in progress
- [ ] Any internships, jobs or client work to add to the timeline
- [ ] Domain name
- [ ] Check the About and services wording sounds like you
