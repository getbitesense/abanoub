# AbanouB.BassilY — personal site

Live: https://getbitesense.github.io/abanoub/

Static site, no build step. GitHub Pages serves `main` from the repo root.

## Files

- `index.html` — the page. Every visible string carries `data-ar` / `data-en`; the language toggle swaps them and flips `dir`.
- `styles.css` — all styling. Brand: background `#08070a`, red `#C80000`, Instrument Serif for Latin headlines, Noto Kufi Arabic for Arabic headlines, IBM Plex Sans Arabic for body.
- `app.js` — language toggle, mobile menu, scroll reveals, parallax, card tilt, scroll progress, and the switch that runs the service motion graphics only while the menu is on screen.
- `sparkle3d.js` — the real 3D sparkle in the hero. Loads three.js from a CDN only when the canvas is about to be seen, stops drawing off-screen, and does nothing under prefers-reduced-motion. Hidden under 1024px.
- `work.js` — the work/portfolio items. This is the only file to touch when adding real work.
- `assets/avatar-portrait.webp` and `assets/avatar-logo.webp` (240x240, about 11 KB together) are the two frames of the animated email avatar, cut from the 2.3 MB signature GIF he sent. `styles.css` runs the 6.5 s sequence and `app.js` starts it only when the contact block is on screen; it holds on the logo under prefers-reduced-motion.
- The contact email lives in one block in `index.html`, marked with a `CONTACT EMAIL` comment: the address link plus the copy button inside `#contactEmail`. Replace that whole div to change how the email is presented, and keep `data-copy` in step with the address.
- The six service motion graphics are inline SVG in `index.html` (`.mg--video`, `.mg--design`, `.mg--slides`, `.mg--brand`, `.mg--id`, `.mg--script`) animated from `styles.css`. Their base states are the finished compositions, so they still read with animation off.
- `assets/logo-mark.png` — logo with transparency, cut from the original logo. `assets/favicon.png` from the same source.

## Adding real work

1. Put the file in `assets/work/` (`.jpg` / `.webp` / `.mp4`).
2. Add an entry to `window.WORK_ITEMS` in `work.js`:

```js
{
  art: 'video',            // placeholder art if no image/video: identity | video | web | script
  image: 'assets/work/poster.jpg',   // wins over art
  video: 'assets/work/reel.mp4',     // wins over image
  href: 'https://…',       // optional: makes the whole card a link
  chip: '00:38',           // small label on the visual; { ar, en } for a bilingual one
  tag:  { ar: 'فيديو', en: 'Video' },
  title:{ ar: 'ريل تعريفي', en: 'Intro reel' },
  desc: { ar: '…', en: '…' }
}
```

Keep text pairs short: Arabic first, English second. No client names or results unless he supplies them.

## Deploying

`index.html` links the assets with a `?v=` number. Bump it whenever you change `styles.css`, `app.js` or `work.js` so browsers that cached the old file pick up the new one.

Pages is set to `main` / root. Pushing to `main` publishes in about a minute.

The account is `getbitesense`. This repo has a deploy key (`instinct site deploy key 2026-12-07`) with write access, but the private key was generated inside an ephemeral sandbox, so a later run needs to generate a new key and add it under Settings → Deploy keys (Allow write access), then push with:

```
git push git@github.com:getbitesense/abanoub.git main:main
```

## Do not touch

`getbitesense/getbitesense.github.io` is a separate site (a school project). Nothing here should modify it.
