# FORM & FRAME®

An independent design concept by Ansh Verma / Tantra Developers. FORM & FRAME® is a fictional paid social creative studio. STILL, MONO and RITUAL are original concept campaigns.

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Vite serves the development app at `http://localhost:5173` and writes the production build to `dist/`.

## Vercel deployment

Import the repository as a Vercel project or run `npx vercel` from the project directory. `vercel.json` selects the Vite preset, runs `npm run build` and publishes `dist/`. The site runs as a static application. [Vercel’s Vite documentation](https://vercel.com/docs/frameworks/frontend/vite)

The build uses Vercel’s production hostname for canonical URLs and Open Graph images when that variable is exposed. Set `SITE_URL` to the public site URL to specify a custom canonical domain. The contact form is a browser-only demonstration and discards its fields when closed.

## Design system and structure

- `src/components/layout/` contains navigation and the footer. `src/components/sections/` contains each editorial section. `src/components/ui/` houses campaign imagery, actions, the wordmark and the shared native dialog.
- `src/data/studio.js` contains the concept projects, navigation, services, process and principles. `src/hooks/useStudioMotion.js` scopes GSAP and ScrollTrigger to the page and connects Lenis for mouse-driven scrolling. Motion loads its dialog animation features on demand. The three systems respect the visitor’s reduced-motion setting.
- `src/styles/foundation.css` defines the Tailwind colour and font tokens, spacing, timing, 1440px content width, and 12-column desktop and 4-column mobile grids. The other stylesheets cover the hero, work, remaining sections and dialogs.
- Carbon Black `#171715` and Warm Ivory `#F3F0E8` define the palette. Manrope sets the display hierarchy, Inter handles body and interface copy, and Instrument Serif Italic marks select editorial phrases.

## Assets and attribution

Campaign photographs were generated for this project with OpenAI’s built-in ImageGen tool. `public/images/` contains responsive WebP variants and the Open Graph cover. The campaign type, layouts and mockups are composed in React and CSS.

- `still.webp` and `still-small.webp` depict an unlabelled dark frosted-glass skincare bottle on warm limestone, with hard light, a long shadow and monochrome film texture.
- `mono.webp` and `mono-small.webp` depict a fashion portrait in profile in a charcoal wool blazer, with angled sunlight across an ivory concrete wall and black-and-white film grain.
- `ritual.webp` and `ritual-small.webp` depict a near-black unlabelled beverage can with condensation, lit from the side on a rough slate pedestal.
- `social-cover.jpg` crops STILL and MONO into a share card with the studio’s positioning statement. `public/favicon.svg` contains the studio’s frame mark.

Manrope, Inter and Instrument Serif are self-hosted WOFF2 subsets distributed under the SIL Open Font License. Their license files are in `public/fonts/`. [Manrope](https://fontsource.org/fonts/manrope) · [Inter](https://fontsource.org/fonts/inter) · [Instrument Serif](https://fontsource.org/fonts/instrument-serif)
