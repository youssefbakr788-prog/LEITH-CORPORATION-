# LEITH V9 — Mobile UI Update (based on complete V8)

This package contains all the V8 files plus `leith-mobile.css` and `leith-mobile.js` and an updated `index.html`.

## Updated mobile UI
- Touch-friendly fixed bottom navigation: Dashboard, Tasks (including Faith/Habits), Money, Health, and More.
- More menu provides all existing remaining sections and backup import/export/undo.
- Mobile dashboard has compact two-column KPI cards and simpler header.
- Responsive single-column forms, better typography, iOS keyboard zoom prevention, safer bottom spacing and viewport safe-area support.
- Reduced continuous decorative elements and lighter section transitions.
- Original desktop look remains unchanged.
- No changes to existing app.js, cloud.js, career.js, or any browser data storage key.

## Deploy
1. On your CURRENT LEITH website and SAME browser, click Export data and keep the JSON safely off GitHub.
2. Extract ZIP, upload its **contents** into repository root (not a nested folder) and replace matching files.
3. Commit, wait for GitHub Pages deployment, open on phone and refresh; if old styles remain, clear SITE CACHE ONLY, not site storage.
4. Test adding task, recording a prayer and a habit, saving finance, exporting backup and opening Career OS.

## Safety / limitations
The single LEITH passcode is only a client-side visual gate, not a secure server login. Avoid storing secrets in publicly served files. Mobile responsiveness was checked by inspecting CSS/JS and static checks; actual behavior can vary across devices. Career OS may need its own further mobile tuning.

# LEITH V8 — Clean Dashboard + All-in-One Tasks

## Changes
- Removed from visible navigation and normal routes: Ask Leith, Daily Journal, Vision, Memory, Quotes.
- Religion (prayers/adhkar) and Habits moved into the Tasks section as internal tabs, preserving original localStorage records and legacy element IDs used by `app.js`.
- New dashboard with **real** tasks, prayers, habits, goals, balance and logged time.
- Existing finance, health, goals, Career OS, cloud sync, password, settings, timer and backup scripts retained.
- Original older sections' markup kept internally where required for legacy JS initialization. Deleted **from interface, not erased from user storage**.
- Password remains `Leith` (capital L) as in previous V7; site passcode is only UI gating, not secure authentication.

## Install
1. On your CURRENT website in the browser, click Export Data and keep the JSON safely outside GitHub.
2. Extract ZIP and upload all files from this folder **directly into repository root** (not as a nested folder) replacing existing files with same names.
3. GitHub Settings > Pages: wait for successful deployment and open site. Hard refresh `Ctrl+F5`.
4. Test Tasks tabs, prayer checkboxes, habit checkboxes, adding/deleting tasks, finance, Career OS, backup, password and cloud sync before entering important information.

## Limitations
- No data was deleted or migrated. LocalStorage remains browser/device specific.
- A successful source syntax check is not a full browser end-to-end test.
- The code and front-end password hash are public when hosted on GitHub Pages; don't upload private documents or secrets.
- GitHub connector didn't permit writing the changes to the repository (403); publication requires you to upload manually.
