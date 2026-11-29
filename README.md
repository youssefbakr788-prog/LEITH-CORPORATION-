# LEITH V6 — SPEED & JARVIS UI HOTFIX

## What is in this package
- `access.js`: Site-UI access code changed to **Leith** (uppercase L). New session key ensures the old session token is not silently reused.
- `leith-performance.css`: black / electric blue / silver overrides, single section visible, lighter animations, hides redundant V4 promotional dashboard card and redundant quick links. All original features/data kept.
- `leith-performance.js`: Ctrl+K command palette, navigation isolation, Career OS link, local-ready label (not a fake cloud status).
- `apply_patch.py`: optional automated two-line installation into existing `index.html`.

## Install through GitHub web UI (recommended)
1. IMPORTANT: On your current LEITH site click Export Data first and save your JSON backup somewhere private. Do not upload it to GitHub.
2. Upload these 3 files into the same repo root as `index.html`, replacing `access.js` but keeping all other existing files:
   - `access.js`
   - `leith-performance.css`
   - `leith-performance.js`
3. Edit existing `index.html` on GitHub. Add just before `</head>`:
   `<link rel="stylesheet" href="leith-performance.css">`
   Add just before `</body>`:
   `<script defer src="leith-performance.js"></script>`
4. Commit the changes, refresh with Ctrl+Shift+R. Test Leith login, finance data, goals, navigation, Career OS.

## If editing a local downloaded repo
Copy package files into repo root and run `python apply_patch.py` in that folder, then commit and push. This script only adds the new CSS/JS tags and does not rewrite existing LEITH application JavaScript.

## Caveats
- This is a frontend VISUAL passcode, NOT secure authentication. Public GitHub Pages code can be bypassed. Keep sensitive data behind Supabase Auth/RLS or a proper server login.
- Existing account/cloud credentials are unchanged. No new secrets added.
- No claim of measurable speed improvement yet: test on your own phone and desktop. The overlay removes continuous full-screen animations and simplifies CSS, but existing large app.js still runs on load.
- GitHub connector in this chat returned HTTP 403 to updates. Files here are prepared for user upload, not deployed.
