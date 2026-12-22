"""Unified visual system and progressive help browsing static regression checks."""
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text()
css = (root / 'assets/theme.css').read_text()
js = (root / 'assets/theme.js').read_text()
app = (root / 'assets/app.js').read_text()

assert 'href="assets/theme.css"' in html
assert 'src="assets/theme.js"' in html
assert html.index('href="assets/home.css"') < html.index('href="assets/theme.css"')

for ident in ('theme-toggle', 'global-find', 'home-page', 'library-page', 'browse-more'):
    assert 'id="' + ident + '"' in html, ident
assert html.count('<svg ') >= 10, 'Missing outline icons'
assert 'data-theme="dark"' in css and 'data-theme="light"' in css
for component in ('.home-hero', '.case', '.detail', '.lab-card', '.builder-panel', '.resource', '.check', '.side', '.home-topic'):
    assert component in css, component
assert 'localStorage.setItem(key,next)' in js
assert "e.key==='/'" in js and 'e.metaKey||e.ctrlKey' in js
assert 'visibleCount=12' in app and 'rows.slice(0,visibleCount)' in app
assert "browse-more" in app

for name in ('theme.js', 'app.js', 'home.js', 'labs.js', 'service_builder.js'):
    result = subprocess.run(['node', '--check', str(root / 'assets' / name)], capture_output=True, text=True)
    assert result.returncode == 0, name + ': ' + result.stderr

print('PASS: site-wide light/dark themes, quick search, accessible icons, article paging and JS syntax.')
