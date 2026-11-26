# LEITH CORPORATION — Your Life. Your Company.

An evolving Arabic-first personal life operating system. Your time is your capital.

## Run
Open `index.html` in a browser, or host all files together using GitHub Pages (Settings → Pages → Deploy from a branch → main → /(root)). No build step needed.

## First version
- Daily time capital: 1440 minutes, with logged allocations across departments.
- Gym: 40-day Anterior/Posterior program, per-set weight and rep recording, body logs, food, water, sleep.
- Habit tracker, prayers, Quran/adhkar.
- Learning time, financial transaction ledger, project list.
- Original wisdom cards and sourced Quran verse and hadith excerpt.
- Backup export/import JSON.

## Data & privacy
This MVP saves data **only in the browser's localStorage**, under `leith_corporation_v1`. GitHub Pages hosts static code and **does not** sync private data between browsers/devices. Export backups regularly. Clearing browser storage deletes locally saved data. Never publish real private logs in the GitHub repository. Use a private authenticated backend such as Supabase for cross-device sync later.

## Financial accounting
Savings are modeled as transfers out of available cash into a savings bucket; they are **not** expenses. Balance displayed is the net of recorded income minus expenses and savings transfers; enter starting funds as an income/balance adjustment if required, clearly labeled. It is not a verified bank balance.

## Program note
An example workout program, not medical advice. Tailor intensity to fitness level and medical limitations. Nutrition and body-composition estimates are user-entered and not medical diagnoses.

## Roadmap
Progress charts, workout timer, editable exercise library, detailed project goals, dynamic calendar, verified religious library, searchable food database, secure cloud sync, automated tests and accessibility improvements.
