"""Run from the project root after copying the two -fix assets there.
Only index.html is edited. Makes a backup before the first edit.
"""
from pathlib import Path
p=Path('index.html')
if not p.exists(): raise SystemExit('Error: run in the project folder containing index.html')
for asset in ('leith-theme-fix.css','leith-navigation-fix.js'):
    if not Path(asset).exists():raise SystemExit('Missing '+asset+' in the project folder')
s=p.read_text(encoding='utf-8')
if '<link rel="stylesheet" href="leith-theme-fix.css">' not in s:
    if '</head>' not in s:raise SystemExit('Cannot find </head>')
    s=s.replace('</head>','<link rel="stylesheet" href="leith-theme-fix.css">\n</head>',1)
if '<script defer src="leith-navigation-fix.js"></script>' not in s:
    if '</body>' not in s:raise SystemExit('Cannot find </body>')
    s=s.replace('</body>','<script defer src="leith-navigation-fix.js"></script>\n</body>',1)
if s != p.read_text(encoding='utf-8'):
    backup=Path('index.before-leith-fix.html')
    if not backup.exists():backup.write_text(p.read_text(encoding='utf-8'),encoding='utf-8')
    p.write_text(s,encoding='utf-8')
print('Done: colors fixed and sections isolated. Existing localStorage and app code unchanged.')
