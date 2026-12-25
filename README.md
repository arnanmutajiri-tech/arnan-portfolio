# Arnan Ganza Mutajiri: portfolio

Live: https://arnan.is-a.dev

Static site (no build step). Deploy on Vercel with the framework preset set to "Other"; `index.html` is at the root.

- `js/head.js`: the pixel-block portrait (assembles, breaks under the cursor, explodes on scroll)
- `js/app.js`: intro, Lenis smooth scroll, GSAP ScrollTrigger scenes, physics skill pills (Matter.js), stacked project cards
- `vendor/`: GSAP 3.15.1, ScrollTrigger, Lenis 1.3.30, Matter.js 0.20.0 (served locally, no CDN)
- `vercel.json`: strict Content Security Policy and security headers

To change text, edit `index.html`. Photos are in `img/`, certificates in `docs/`.

## Offline (PWA)
`sw.js` saves the whole site on the first visit (comics a few seconds later), so it works with no internet and can be installed as an app. After adding or changing files, regenerate `sw.js` so visitors get the update (generator kept outside the repo in the project files: `portfolio/tools/gensw.py`).
