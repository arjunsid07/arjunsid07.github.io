# Arjun Sidana · Portfolio

A graphics-heavy personal portfolio built with **Next.js 15 (App Router) + React 19 + TypeScript**. It is exported as a
static site and deployed to **GitHub Pages** with GitHub Actions. There is no backend: the contact form writes to a
Google Sheet (see [docs/google-sheet-contact.md](docs/google-sheet-contact.md)).

## What's inside

| Layer | Tech |
| --- | --- |
| Framework | Next.js 15 (static export), React 19, TypeScript |
| Styling | Tailwind CSS v4, custom CSS (grain, conic borders, gradients) |
| Scroll & timeline animation | GSAP 3 + ScrollTrigger (pinning, scrubbing, snapping, container animations) |
| Smooth scrolling | Lenis |
| UI motion | Framer Motion (nav, menu, role rotator, form states) |
| 3D | Three.js with React Three Fiber + Drei (distorted blob, rings, particles, sparkles) |
| Icons | react-icons (Simple Icons, Tabler, Feather) |

### Sections
1. **Preloader**: stuttering 0→100% counter, orbiting tech icons, letter reveal and a 6-column curtain exit.
2. **Hero**: WebGL scene with mouse parallax, split-character name reveal, rotating roles, magnetic CTAs.
3. **About**: clip-path photo reveal with parallax, spinning text badge, scroll-scrubbed word highlight, count-up stats.
4. **Tech arsenal**:
   - *Spotlight*: a pinned stage where each core technology takes over the screen with a circular colour wipe,
     a spinning brand-colour icon disc, a 3D character reveal and a proficiency meter. It snaps per technology.
   - *Tag cloud*: every tag flies in from random positions and assembles as you scroll.
   - *Velocity marquees*: speed and direction follow your scroll, with skew.
5. **Experience**: a self-drawing timeline with a comet head; cards fly in with 3D rotation.
6. **Selected work**: a horizontal pinned gallery with 3D tilt and glare cards (stacked vertically on mobile).
7. **Hall of fame**: achievements with animated conic borders.
8. **Contact**: floating-label form → Google Sheet, with success and error states and a giant gradient footer.

It also has a custom blend-mode cursor with labels, a scroll progress bar, film grain, ambient gradient blobs and
`prefers-reduced-motion` support.

## Edit your content

Everything lives in **[src/data/profile.ts](src/data/profile.ts)**: text, links, skills, experience, projects and achievements.
- Photo: `src/assets/arjun.jpg`
- Résumé: `public/Arjun_Sidana_Resume.pdf`
- Brand icons: `src/components/icons.tsx`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out
```

## Deploy to GitHub Pages

1. Create a GitHub repository, for example `portfolio`, or `<username>.github.io` to serve it from the root domain.
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
   It sets the correct base path automatically.
5. Optional: add the `NEXT_PUBLIC_SHEET_URL` repository variable to enable the Google Sheet contact form.

Your site will be at `https://<username>.github.io/<repo>/`, or `https://<username>.github.io/` for a `<username>.github.io` repo.
