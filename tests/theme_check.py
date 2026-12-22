"""Unified visual system and progressive help browsing static regression checks."""
from pathlib import Path
import subprocess
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
css=(root/'assets/theme.css').read_text()
js=(root/'assets/theme.js').read_text()
app=(root/'assets/app.js').read_text()
assert 'href="assets/theme.css"' in html
assert 'src="assets/theme.js"' in html
assert html.index('href="assets/home.css"') < html.index('href="assets/theme.css"')
for ident in ['theme-toggle','global-find','home-page','library-page','browse-more']:
assert f'id="{ident}"' in html,ident
assert html.count('= 10, 'Missing outline icons: no emoji-only navigation'
assert 'data-theme="dark"' in css and 'data-theme="light"' in css
for component in ['.home-hero','.case','.detail','.lab-card','.builder-panel','.resource','.check','.side','.home-topic']:
assert component in css,component
assert "localStorage.setItem(key,next)" in js
assert "e.key==='/'" in js and "e.metaKey||e.ctrlKey" in js
assert 'visibleCount=12' in app and 'rows.slice(0,visibleCount)' in app
assert "$('#browse-more').addEventListener('click'" in app
for name in ['theme.js','app.js','home.js','labs.js','service_builder.js']:
r=subprocess.run(['node','--check',str(root/'assets'/name)],capture_output=True,text=True)
assert r.returncode == 0, f'{name}: {r.stderr}'
print('PASS: consistent light/dark design system, theme persistence, quick search, article paging and syntax.')