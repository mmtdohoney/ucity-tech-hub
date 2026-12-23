"""Validate Sunday service practice module and related static assets."""
from pathlib import Path
import re
import subprocess
root=Path(__file__).resolve().parents[1]
h=(root/'index.html').read_text()
for script in ('service_builder.js','smart_search.js','advanced_cases.js','advanced_resources.js'):
    assert f'assets/{script}' in h,script
    result=subprocess.run(['node','--check',str(root/'assets'/script)],capture_output=True,text=True)
    assert result.returncode==0,result.stderr
assert 'id="builder-page"' in h
assert 'data-page="builder"' in h
assert 'assets/service_builder.css' in h
s=(root/'assets/service_builder.js').read_text()
for label in ('Announcement Loop','Intro Countdown','Community Break','Sermon Slides','Prayer and Benediction','MultiTracks'):
    assert label in s,label
assert (root/'docs/SERVICE_AND_OBS_GUIDES.md').is_file()
subprocess.run(['node',str(root/'tests/search_check.js')],check=True)
print('PASS: service builder, MultiTracks fallback, scripts and offline symptom search')
