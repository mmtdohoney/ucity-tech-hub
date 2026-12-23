"""GitHub Actions: search-first homepage stays wired to the existing help system."""
from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text(encoding='utf-8')
app=(root/'assets/app.js').read_text(encoding='utf-8')
js=(root/'assets/home.js').read_text(encoding='utf-8')
css=(root/'assets/home.css').read_text(encoding='utf-8')
assert 'id="home-page"' in html and 'id="library-page" class="hidden"' in html
assert 'id="home-search-form"' in html and 'id="home-search-results"' in html
assert 'class="site-searchbar"' in html and html.index('class="site-searchbar"') < html.index('id="home-page"')
assert 'home-hero' not in html and 'id="global-find"' not in html
assert html.count('data-home-category=') == 4
assert html.count('data-home-page=') >= 6
assert 'id="mobile-menu-button"' in html
assert 'class="mobile-menu-button"' in html
assert 'const pages=[\'home\',\'library\'' in app
assert 'window.UCITY_OPEN_CASE' in app
assert 'window.UCITY_SMART_SEARCH' in js
assert 'dispatchEvent(new Event(\'input\'' in js
assert '.home-topic-grid' in css and 'grid-template-columns:minmax(0,1fr)' in css
assert re.search(r'assets/home\.css',html) and re.search(r'assets/home\.js',html)
assert html.index('assets/app.js') < html.index('assets/home.js')
print('PASS: home search, categories, learning tools, navigation, search integration, and mobile layout wiring')
# Search is universal; Enter and common prompts must open a top-ranked guide.
assert 'openGuide(matches[0].id)' in js
assert 'openFirst(input.value)' in js
assert 'data-home-query' in html
assert 'window.UCITY_OPEN_FIRST_SEARCH' in js
assert 'UCITY_OPEN_FIRST_SEARCH(b.dataset.query,true)' in app
assert 'response.clarify' in js and 'response.autoOpen' in js
assert '.site-searchbar' in (root/'assets/theme.css').read_text(encoding='utf-8')


# Guides live inside the shared navigation shell, not a scroll-locking modal.
assert 'id="guide-page"' in html and 'id="close-detail"' in html
assert html.index('id="guide-page"') < html.index('</main>')
assert 'role="dialog"' not in html and 'id="detail-bg"' not in html
assert "document.body.style.overflow='hidden'" not in app

assert 'id="home-common-questions"' in html
assert 'id="home-common-label"' in html
assert html.index('assets/suggestions.js') < html.index('assets/app.js')
assert 'UCITY_POPULAR_GUIDES?.record(id)' in app
assert 'UCITY_REFRESH_SUGGESTIONS' in js
assert 'data-home-query="missing vocals in in-ears"' in html
