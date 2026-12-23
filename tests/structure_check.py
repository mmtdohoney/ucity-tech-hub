"""Standard-library checks that run in GitHub Actions without browser dependencies."""
from pathlib import Path
import re
import subprocess
import sys
root=Path(__file__).resolve().parents[1]
app=(root/'index.html').read_text()
labs=(root/'assets/labs.js').read_text()
lab_ids=re.findall(r"\{id:'([^']+)',cat:", labs)
assert len(lab_ids)==12, (len(lab_ids),lab_ids)
assert len(set(lab_ids))==len(lab_ids)
for name in ('data.js','app.js','resources.js','labs.js'):
    assert re.search(r'src="assets/'+re.escape(name)+r'(?:\?[^"]*)?"',app),name
for name in ('style.css','labs.css'):
    assert re.search(r'href="assets/'+re.escape(name)+r'(?:\?[^"]*)?"',app),name
for img in re.findall(r"pic:'([^']+)'", labs):
    assert (root/'assets/images'/(img+('.webp' if img=='me1-keys' else '.jpg'))).is_file(),img
assert 'screen-looks' in labs and 'renderScreenLooks' in labs
for name in ('labs.js','app.js','resources.js','data.js'):
    result=subprocess.run(['node','--check',str(root/'assets'/name)],capture_output=True,text=True)
    if result.returncode: raise AssertionError(result.stderr)
subprocess.run([sys.executable,str(root/'scripts/build_site.py')],check=True)
assert (root/'dist/index.html').is_file()
assert not (root/'dist/assets').exists(), 'Holding site leaked private assets'
subprocess.run([sys.executable,str(root/'scripts/build_site.py')],env={'UCITY_SITE_RELEASE':'full'},check=True)
assert (root/'dist/assets/labs.js').is_file()
assert (root/'dist/assets/release.json').is_file()
assert (root/'dist/assets/release.js').is_file()
assert len(list((root/'dist/assets/images').glob('*.jpg')))==19
assert (root/'dist/assets/images/me1-keys.webp').read_bytes().startswith(b'RIFF')
for photo in ('confidence-add-action.webp','confidence-lyrics-layout.webp'):
    assert (root/'dist/assets/images'/photo).read_bytes().startswith(b'RIFF')
assert not (root/'dist/.github').exists()
assert not (root/'dist/docs').exists()
assert not (root/'dist/tests').exists()
print('PASS: 12 labs, required JS/CSS, 19 JPG photos + original ME-1 WebP, safe holding/full build isolation.')

