# LEITH V5.1 — JARVIS + Password-only entry

**Site access password:** set by site owner (do not publish your personal password in README).

Website unlock now uses a single password; no email required to open the website. The login is a **client-side UI lock, not cryptographic security**: GitHub Pages source can be inspected, and a determined visitor could bypass the lock. Do not rely on it to protect private personal data. Cloud synchronization remains protected separately using Supabase Auth and properly configured Row Level Security.

The website passcode is remembered only for the browser tab/session; close browser and reopen to use the password again. Do not share your password with others.

## Deployment

Upload **all 12 files** from this ZIP to the repository root, including `access.js`. Commit and open the GitHub Pages URL. Make a backup of your JSON data first. Do not upload personal JSON backups or Supabase secret keys.

## Supabase sync

Use the **Cloud Sync** page to log in with your Supabase email/password **only if you want multi-device syncing**. This is distinct from the single site passcode. Your publishable key is fine in the frontend with correct RLS. Revoke the previously exposed `sb_secret_` key.

---

# LEITH CORPORATION V4 — FINAL GITHUB PACKAGE (Supabase-ready)

## What is implemented
- Full Arabic RTL responsive multi-view site using existing V1/V2/V3 application, same localStorage key `leith_corporation_v1` (no destructive reset).
- Floating animated LEITH assistant with navigation, return greeting, data-based answers and monthly review.
- New executive launchpad and upgraded background, animations, KPI cards, goal milestones, charts and reduced-motion support.
- Personal profile is **now stored inside the same LEITH state**, and thus syncs once cloud is activated. Earlier V3 profile is migrated locally only when the state has no profile. Personal info is NOT hardcoded in source code.
- Monthly CEO report with selected month, previous month comparison, browser Print/Save PDF. No automated email or scheduled report.
- Cloud client for **Supabase Auth + own-user RLS + revision-based optimistic locking** and local-first autosave. When differences cannot be resolved automatically, user chooses upload/download manually. Files are not silently replaced.

## Files to upload to GitHub Pages root
`index.html`, `style.css`, `v4.css`, `app.js`, `v3.js`, `v4.js`, `cloud.js`, `cloud-config.js`, `schema.sql`, `README.md`.

## START HERE: deploy safely
1. Open current LEITH site in your usual browser and use **Export Data**. Save a JSON backup locally. **Never upload backups to GitHub**.
2. Create a staging branch in GitHub `youssefbakr788-prog/LEITH-CORPORATION-` (note trailing hyphen). Upload all 10 files into repository root.
3. Check all page navigation, assistant commands, workouts, money, tasks, goals and monthly reports. Merge staging into main after checking.
4. Set up Supabase as described below. The GitHub Pages site **will not sync** until setup is completed.

## Supabase setup step by step
1. Create a private Supabase project at https://supabase.com/dashboard . Remember the database password securely; do not commit it.
2. Open **SQL Editor** and run `schema.sql` once. It creates `public.leith_state`, own-user RLS policies, and conflict-safe `leith_save_if_revision` RPC.
3. Under **Authentication > Providers > Email**, enable email sign-in (OTP/magic link). Confirm your project's email delivery limits, especially if using free plan.
4. Under **Authentication > URL Configuration** set **Site URL** to `https://youssefbakr788-prog.github.io/LEITH-CORPORATION-/` and include that EXACT URL under **Redirect URLs**. Also add a testing deployment URL if required.
5. Under **Project Settings > API Keys** copy **Project URL** and **publishable/anon key**, NOT the `service_role` or `secret` key. In `cloud-config.js` set `{url:'https://YOUR_PROJECT.supabase.co',publishableKey:'YOUR_PUBLIC_KEY'}`.
6. Commit only the browser-safe URL/publishable key to GitHub. The database is protected by RLS; confirm RLS is enabled before allowing users.
7. Open the site on the browser that has your current data. Enter email in **☁️ Cloud** then click magic link. Select **⬆️ Upload device data** to make the initial cloud copy. Check that status shows sync active.
8. On the second device sign in using the same email. Select **⬇️ Download cloud data** after verifying the account and backing up any local data. Ensure the dashboard shows data from the first device.
9. Test with a small new task or non-sensitive test data, wait for cloud save confirmation, open second device or press **↻ Check sync** and verify same entry.

## Data and privacy
- This is not a live generative AI chatbot; LEITH uses deterministic rules and real logged data. No LLM API keys are included.
- LocalStorage is device/browser specific. Account cloud sync needs setup and internet; offline edits stay local and may require conflict resolution on reconnection.
- Profile/financial/faith data is sensitive. Do not share public screenshots/backups or push private JSON to GitHub.
- Do not clear browser storage during migration. Export regularly and keep backups off-site.
- Monthly reports are generated in browser when you open the page, and saved as PDF through browser Print/Save PDF. There is no background cron sending messages.
- GitHub Pages is a static host. For fully autonomous daily notifications / real AI and scheduled reports, you need a secure backend (e.g. Supabase Edge Functions + cron), credentials, and explicit authorization.

## Tests
Validate JavaScript syntax via `node --check app.js`, etc. Test manual actions in a browser; test cloud only after you personally set up Supabase.


## V5 • JARVIS Blue / Black / Silver + account password gate
- `jarvis.css` overrides the previous purple and gold palette with midnight black, arc blue and platinum silver.
- The full-screen LEITH lock screen is connected to **Supabase Auth Email+Password**. There is no hard-coded site password.
- In Supabase Dashboard → Authentication → Providers → Email, enable Email provider, then choose whether email confirmation is required. Keep confirmation on for security.
- The password login requires an Auth account created by the Sign up button. Password must be >= 8 characters, and Supabase may enforce stronger requirements.
- Old magic-link login was replaced with email/password login in both welcome screen and Cloud Sync.
- After logging in, open Cloud Sync and choose **Upload device data** or **Download cloud data** after reviewing. Existing V4 revision-aware conflict protection is retained.
- IMPORTANT: **GitHub Pages files are public**. The password screen is not server protection of source code; Supabase Auth + database RLS protect private cloud records. Avoid uploading private documents or secrets. Existing localStorage data on a shared browser is not encrypted: use a trusted device.
- Secret API keys must never go in GitHub. **Rotate the previously exposed `sb_secret_` key** from Supabase Dashboard if not already revoked.
- Upload the whole extracted folder (11 files) to repository root and hard-refresh.
