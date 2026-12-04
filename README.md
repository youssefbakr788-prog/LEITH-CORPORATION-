# OUR LITTLE UNIVERSE — LOLA Birthday Edition · V3 Luxury

A creative and interactive birthday site for Lola, crafted from HTML/CSS/SVG/Canvas. It contains **no personal photos** and requires no backend.

## Start

Open `index.html` in Chrome, Edge, or Safari, or publish the whole folder with all adjacent files. Use the cinematic “Open Your Gift” button (or skip). On the original secret page, the phrase is `بحبك`. You can customize messages in `content.js`.

## Experiences

1. **Rose Rain / heart**: layered canvas petals rain, then converge into a stylized heart.
2. **Magic Gift**: an animated burgundy gift box with gold bow, interactive opening.
3. **Journey Through Stars**: LOVE / DREAMS / FOREVER / LOLA typographic portal.
4. **Galactic hub** with rose, heart, cake, gifts, letter, and final scene.
5. **Infinite Bouquet**: build a 22-rose bouquet, saves count locally.
6. **Birthday Wish**: interactive cake, blow candles and write wish (stored on this device only).
7. **Twelve Letters**: envelope grid and accessible letter dialog.
8. **Butterfly Garden**: six interactive stylized SVG butterflies.
9. **Catch My Heart**: collect 15 hearts within 60 seconds.
10. **Enchanted Rose**: seven-stage opening SVG flower enclosed in a glass bell.

## Project files

- `index.html`: full experience
- `style.css`: original site and V2 styles
- `script.js`: original app interactions (updated navigation)
- `content.js`: personalizable messages and phrase
- `luxury.css`: V3 styling
- `luxury.js`: V3 animations and interactions

## Notes

The visuals are handcrafted illustrated/vector/CSS and motion graphics; they are **not live footage or actual 3D photogrammetry**. They are designed to feel dimensional, clear, and professional while remaining fast on phones. `prefers-reduced-motion` is respected where possible. Music is optional and only activates on user interaction. Photos are not used. Audio and the site have no required external APIs (Google Fonts optional).

Password is a **playful gate, not secure access control**. GitHub Pages makes the website and its client code public. The birthday is January 1 Cairo time. The content and game progress stay in localStorage.

## Quality checks

`node --check script.js` and `node --check luxury.js` passed. A full Chromium visual/interaction test was attempted, but the environment blocked both file and loopback navigation; please review on phone/desktop before sending.
