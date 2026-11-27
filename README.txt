LEITH CORPORATION — FIX: Blue / Black / Silver + Separate Pages

WHY: The current GitHub repo loads the old multi-colored theme and has missing/ineffective CSS for route visibility.

INSTALL:
1. Download/extract this ZIP.
2. Place leith-theme-fix.css and leith-navigation-fix.js beside index.html in your GitHub repository.
3. In index.html, add this line BEFORE </head>:
   <link rel="stylesheet" href="leith-theme-fix.css">
4. In index.html, add this line BEFORE </body>:
   <script defer src="leith-navigation-fix.js"></script>
5. Commit all changed files to main and reload the website with Ctrl+F5.

If editing locally with Python available: put both assets and apply_fix.py next to index.html, and run `python apply_fix.py`. It updates index.html automatically and makes a backup.

RESULT:
- Each tab shows only its own section, with a URL such as #finance or #health.
- Midnight black, blue and silver replace the major purple, green and gold styling.
- Existing data/localStorage, password, forms, and calculations stay untouched.

NOTE: This patch is prepared but could not be pushed automatically: GitHub integration returned 403 Resource not accessible by integration on write.
