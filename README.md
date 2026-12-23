# Kishore S — Portfolio

A quiet, white-black-grey single-page portfolio. Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lenis.
No GSAP, no three.js, no external scripts at runtime; fonts are self-hosted.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Content

**All text lives in `src/lib/data.ts`** and comes from `Kishores_UX_UI_Designer_Resume.pdf` (including its embedded
LinkedIn link). Components only read from that file. The résumé is a UX/UI designer's, so the brief's
developer-only parts were adapted rather than invented:

| # | Section | Component | Source in résumé |
|---|---------|-----------|------------------|
| – | Hero | `hero/Hero.tsx` | Name, role, headline, tools line |
| 01 | About (lanyard ID card) | `sections/About.tsx` | Summary (verbatim), contact, location |
| 02 | Skills (periodic table) | `sections/Skills.tsx` | Expertise, Design tools, AI tools |
| 03 | Work (two accordions) | `sections/Work.tsx` | Selected projects (4) + Additional projects (4) |
| 04 | Experience (timeline) | `sections/Experience.tsx` | Education + Professional Experience |
| 05 | Highlights (pinned gallery) | `sections/Highlights.tsx` | Only stated figures: 3+ yrs, 6 in-house, 5 client, 180+ / 150+ / 100+ screens, 30+ eTRACK+ enhancements |
| 06 | Contact | `sections/Contact.tsx` | Email, phone, LinkedIn, Behance |

Removed because the résumé has no data for them: **Certifications**, GitHub links, CGPA/honours, ID numbers,
coding-platform achievements. Work panels show only figures stated in the résumé (screens, months, enhancements) — no invented UI screenshots.

## Rebuilding the hero video

`source/intro.mp4` → `public/hero/hero.mp4` + `hero.webm`, `poster.jpg`, `portrait-bust.webp`, `og.jpg`:

```bash
python3 scripts/build-hero-assets.py                 # defaults suit the supplied 1280×720 clip
python3 scripts/build-hero-assets.py W H X Y         # custom crop (width height x y)
```

Needs `ffmpeg`, `numpy`, `Pillow`. The script crops around the figure, whitens the backdrop (`colorlevels`, tuned to
0.935 for this clip's grey wall — the brief's 0.98 left a visible box), and makes a seamless loop with a 0.5 s video
`xfade` plus a sample-accurate equal-power audio cross-fade done in numpy (no retiming, so lips stay in sync).
The portrait is cropped from `source/photo.png`.

## Notes

- Sound: the hero tries to play with sound and falls back to muted if the browser blocks it; the first pointer/key/touch
  unlocks it. The video pauses when <35 % of the hero is visible.
- `prefers-reduced-motion` disables smooth scrolling and decorative motion.
- Tested: no horizontal overflow at 390 and 1440 px; first-load JS ≈ 128 kB.

## Credits & licences

Brand logos in `public/logos/` are copied from [simple-icons](https://simpleicons.org) (CC0) and
[devicon](https://devicon.dev) (MIT); see `LICENSE-simple-icons.txt` and `LICENSE-devicon.txt`. Logos are trademarks
of their respective owners and used only to identify the tools listed in the résumé.
Fonts: Inter Tight, Instrument Serif, JetBrains Mono (SIL OFL), via Fontsource.

## Hosting on GitHub Pages (free)

1. Create a **public** repo named exactly `YOUR-USERNAME.github.io` and push this project to branch `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` now rebuilds and publishes. Live at `https://YOUR-USERNAME.github.io`.

The site is exported as static files (`output: "export"`), so it also works on Cloudflare Pages / Netlify.
Custom domain later: add it in Settings → Pages, then set `NEXT_PUBLIC_SITE_URL` in `.github/workflows/deploy.yml`.
Editing: change `src/lib/data.ts`, commit, push.
