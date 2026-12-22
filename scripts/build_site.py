#!/usr/bin/env python3
"""Safe-by-default Cloudflare Pages build: holding page until private Access is verified.

UCITY_SITE_RELEASE=full publishes only reviewed static app files (not docs, tests, .github).
Never use this setting to replace proper server-side access controls.
"""
import os
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir()
mode = os.environ.get('UCITY_SITE_RELEASE', 'holding').strip().lower()
headers = '''/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Robots-Tag: noindex, nofollow, noarchive
  X-Frame-Options: DENY
'''
(DIST / '_headers').write_text(headers)
(DIST / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')
if mode == 'holding':
    (DIST / 'index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UCity Tech Hub · Coming Soon</title><style>body{background:#0e1824;color:#fff;font-family:system-ui,Arial,sans-serif;min-height:90vh;display:grid;place-items:center;padding:1rem;margin:0}.card{max-width:540px;background:#1d2c40;padding:2.2rem;border:1px solid #405573;border-radius:15px;line-height:1.7}h1{margin-top:0}p{color:#d8e6f3}</style></head><body><main class="card"><h1>UCity Tech Hub</h1><p>The practice site is preparing for a private launch. Training materials are not public.</p><p>Production staff: contact the UCity tech team for access.</p></main></body></html>''')
    print('Built SAFE HOLDING SITE. No internal app files or photographs are included.')
elif mode == 'full':
    shutil.copy2(ROOT/'index.html',DIST/'index.html')
    shutil.copytree(ROOT/'assets',DIST/'assets')
    required = ['assets/app.js','assets/data.js','assets/labs.js','assets/labs.css','assets/style.css','assets/resources.js']
    for path in required:
        if not (DIST/path).is_file():
            raise RuntimeError(f'Missing required asset: {path}')
    print('Built FULL SITE. VERIFY CLOUDFLARE ACCESS BEFORE MAKING IT AVAILABLE.')
else:
    raise ValueError('UCITY_SITE_RELEASE must be holding or full')
