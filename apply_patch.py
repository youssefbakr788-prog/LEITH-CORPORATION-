#!/usr/bin/env python3
"""Install optional LEITH V6 assets next to the existing index.html."""
from pathlib import Path
root = Path(__file__).resolve().parent
index = root / 'index.html'
if not index.exists():
    raise SystemExit('Copy files to existing LEITH repository root containing index.html first.')
s = index.read_text(encoding='utf-8')
if 'leith-performance.css' not in s:
    s = s.replace('</head>', '<link rel="stylesheet" href="leith-performance.css"/>\n</head>', 1)
if 'leith-performance.js' not in s:
    s = s.replace('</body>', '<script defer src="leith-performance.js"></script>\n</body>', 1)
index.write_text(s,encoding='utf-8')
print('Patched index.html; no other files modified by script.')
