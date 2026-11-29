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
