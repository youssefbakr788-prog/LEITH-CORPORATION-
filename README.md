# LEITH CORPORATION V2 — GitHub Pages

**Upgrade of the existing LEITH site.** Keep the existing GitHub Pages URL and browser storage origin unchanged.

## What's new
- Premium animated corporate hero artwork, responsive RTL design and accessible reduced-motion support.
- To-Do list: categories, priorities, due dates, completed history.
- Measurable goals: targets, current value, days remaining, progress percentage.
- Reports: logged time across seven days, completed workouts, study hours, transactions, tasks.
- LEITH Memory Vault: user-controlled local preferences/goals/decisions; rule-based assistant can recall saved notes.
- All original sections preserved: time capital, health and gym, prayer and adhkar, study, finance, projects, original quotes, local LEITH assistant, export/import and undo.

## CRITICAL: Backup first
1. On your **current live site** click **تصدير بياناتي** and save the JSON file privately.
2. Verify it is nonempty and keep a copy somewhere other than your browser.
3. Do not delete browser data, rename domain, or upload backups to public GitHub.
4. In GitHub repository `youssefbakr788-prog/LEITH-CORPORATION-`, replace **index.html**, **style.css**, **app.js**, **README.md** in the same root folder.
5. GitHub Settings > Pages > main / (root) if not enabled.
6. Refresh on the **same browser and same site URL**; records should continue from the existing `leith_corporation_v1` key.
7. Test with a disposable task first. Check export JSON and undo before entering sensitive records.

## Important limitations
- Saving is **localStorage only**, plus browser-local snapshots. These are NOT backups safe from browser/device loss.
- Phone and desktop **DO NOT sync yet**; remote Supabase Auth/RLS and migration still need to be built and tested.
- LEITH assistant is **rule-based**, not generative AI; stored memories are editable/deletable on this browser only.
- Never put private user data or AI API secret keys inside the public GitHub repo.
- V2 does not claim that data can never be lost. Export JSON before EVERY update and regularly while using the site.


## V2.3 — LEITH DAILY INTELLIGENCE
- New **جورنال ليث اليومي** right in the navigation. When the user opens the website, the dashboard uses existing local records to show today's logged time, open/completed tasks, study, workouts, habits, prayers, and goal percentage/remaining amount/days until due.
- The advisor now responds to **«وصلت لفين وفاضل قد إيه؟»** with a locally computed progress briefing.
- **حفظ عدد اليوم في الأرشيف** stores a dated snapshot into the same existing localStorage schema. Later visits can inspect past saved snapshots.
- **طباعة / PDF** opens browser print; choose **Save as PDF** if desired.
- All original project files and localStorage key (`leith_corporation_v1`) are preserved. Existing user data are merged, not reset.
- **Important:** This is **NOT automatic 7am delivery while devices are off**. The report refreshes **when the user opens the site or data changes**. Future autonomous delivery, device sync and generative AI require a secure cloud backend and scheduled automation.
- Before replacing GitHub files, export JSON from the CURRENT website and verify that the backup is saved away from the browser. Never upload private JSON to the public repo.
