# OUR LITTLE UNIVERSE — LOLA · V4 Cinematic

Standalone Arabic/English **static** romantic birthday experience. Start by opening `index.html` (or serve folder with `python -m http.server 8000`). Works without a backend; all assets and QR generation JS are bundled locally. Google Fonts in original CSS may require internet, but local font fallbacks work.

## Included
- Rose-rain cinematic intro, heart-shaped petal reveal, gift opening, star tunnel, playful phrase password **بحبك**.
- Birthday reveal, galaxy hub, interactive animated cake, enchanting rose, Catch My Heart game, wax-sealed letter, five surprise gifts, finale confetti/fireworks, bouquet, butterfly garden, twelve secret letters.
- **V4** birthday newspaper scene with **optional** childhood photo (uploaded locally in the viewer only; never saved to a server), animated storybook with five pages, pocket watch with spinning hands, revealing gold mirror, crystalline heart burst, music box with original synthesized chimes, birthday balloons, zoomable moon, printable heart-themed QR card.
- **No personal photos included**. There is a placeholder for a childhood photo. To preview one, open the newspaper and use its local upload button. That file remains only in browser memory; it won't be distributed with the ZIP or another person's device. For a permanent picture on the recipient's site, replace the image markup with a vetted local asset explicitly supplied and approved.

## QR card instructions
1. Publish these files to a real HTTPS URL (GitHub Pages works).
2. Open QR room in the website. Paste the **actual published URL**, click **اعمل QR**, then **اطبع الكارت**.
3. **Test with a phone camera before printing.** The QR is generated locally with an MIT-licensed QR-code library; a heart frame is **outside** the code so scanners can read its quiet zone and corner markers.
4. Before a real public address is provided, a functional QR is **not** pre-generated; this prevents printing one that links to the wrong site.

## Notes
- This is a playful birthday website, **not** actual password-protected hosting. Anyone with a public URL can see page source.
- All birthday countdown dates are interpreted in the Cairo timezone using the existing V3 script. The birthday is January 1; no age is assumed.
- Scene illustrations are vector/CSS pseudo-3D and **not truly photorealistic 3D assets**. Custom modeled/texture-mapped objects would be needed to claim film-quality realism.
- Music is OFF until clicked. Accessibility: reduced-motion CSS, keyboard-button controls, escape-to-close letter modal, animation skip.
- Files to customize: `content.js` and body copy in `index.html`. Share or publish all files **together**, not the HTML alone.
