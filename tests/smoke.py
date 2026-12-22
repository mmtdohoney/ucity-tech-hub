from playwright.sync_api import sync_playwright
from pathlib import Path
from re import sub
root=Path(__file__).resolve().parents[1]
errors=[]

def load(page):
    html=(root/'index.html').read_text()
    html=sub(r'<script src="assets/[^>]+></script>','',html)
    html=sub(r'<link rel="stylesheet" href="assets/[^>]+>','',html)
    page.set_content(html, wait_until='load')
    for f in ['style.css','labs.css']: page.add_style_tag(path=str(root/'assets'/f))
    for f in ['data.js','resources.js','app.js','labs.js']:page.add_script_tag(path=str(root/'assets'/f))
    page.click('[data-page="training"]')

def start(page,id):
    if page.locator('#lab-workspace').is_visible():page.click('[data-lact="back"]')
    page.click(f'[data-lact="startLab"][data-val="{id}"]')

def status(page,expected):
    got=page.locator('#lab-workspace .lab-feedback').last.get_attribute('class')
    assert expected in got, (expected,got,page.locator('#lab-workspace .lab-feedback').last.inner_text())

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    d=browser.new_page(viewport={"width":1280,"height":800});d.on('pageerror',lambda e:errors.append(str(e)))
    load(d)
    assert d.locator('#lab-list .lab-card').count()==11, d.locator('#lab-list .lab-card').count()
    print('11 cards visible')
    start(d,'tv-transmitter')
    status(d,'warn');d.click('[data-lact="tv-source"]');d.click('[data-lact="tv-inspect"]')
    d.select_option('[data-lchange="tvhdmi"]','Known-good HDMI connected')
    status(d,'warn');d.click('[data-lact="tv-verify"]');status(d,'success')
    d.click('[data-lact="reset"]');status(d,'warn')
    print('TX recovery and reset PASS')
    start(d,'headset-crackle')
    status(d,'warn');d.click('[data-lact="mic-rf"]');d.click('[data-lact="mic-move"]')
    d.click('[data-lact="mic-retune"]');status(d,'danger');d.click('[data-lact="mic-retune"]')
    d.select_option('[data-lchange="headset"]','Known-good headset cable');d.click('[data-lact="mic-verify"]');status(d,'success')
    print('Wireless mic recovery PASS')
    start(d,'stream-echo')
    d.click('[data-lact="echo-monitor"]');status(d,'warn')
    d.locator('[data-lchange="echo-dlive"]').uncheck();status(d,'danger')
    d.locator('[data-lchange="echo-dlive"]').check();d.locator('[data-lchange="echo-camera"]').uncheck()
    d.click('[data-lact="echo-verify"]');status(d,'success')
    print('Echo audio path recovery PASS')
    start(d,'lower-thirds');d.select_option('[data-lchange="display"]','Extended');d.select_option('[data-lchange="output"]','BMD HDMI');d.click('[data-lact="key"]');status(d,'success')
    start(d,'pastor-camera');d.click('[data-lact="lcd"]');d.select_option('[data-lchange="cable"]','HDMI 5 (spare)');d.select_option('[data-lchange="preview"]','5 · Alternate input');status(d,'success')
    start(d,'propresenter');d.click('[data-lact="slide"][data-val="2"]');d.select_option('[data-lchange="group"]','Chorus');d.click('[data-lact="slide"][data-val="4"]');d.select_option('[data-lchange="group"]','Bridge');d.click('[data-lact="mode"][data-val="Edit"]');d.locator('input[data-lchange="fontSize"]').fill('43');d.locator('input[data-lchange="fontSize"]').dispatch_event('change');d.click('[data-lact="copy"]');d.click('[data-lact="paste"]');d.click('[data-lact="mode"][data-val="Show"]');status(d,'success')
    start(d,'screen-looks')
    status(d,'warn')
    d.select_option('[data-lchange="looks-theme"]','Lower Third')
    d.locator('input[data-lchange="looks-media"]').uncheck()
    d.select_option('[data-lchange="looks-output"]','BMD HDMI')
    d.click('[data-lact="looks-inspect"]')
    d.click('[data-lact="looks-verify"]')
    status(d,'success')
    # A change on the projector must be treated as a mistake; restore without losing the lower-thirds work.
    d.click('[data-lact="looks-target"][data-val="Projector"]')
    d.select_option('[data-lchange="looks-theme"]','Lower Third')
    status(d,'danger')
    d.select_option('[data-lchange="looks-theme"]','Full Slide')
    d.click('[data-lact="looks-verify"]')
    status(d,'success')
    print('Independent Projector + Lower Thirds Looks recovery PASS')
    start(d,'stream-audio');d.click('[data-lact="mix"][data-val="Stream Aux"]');d.locator('input[data-lchange="vocal2"]').fill('65');d.locator('input[data-lchange="vocal2"]').dispatch_event('change');status(d,'success')
    start(d,'vocal-dynamics');d.click('[data-lact="phrase"][data-val="Soft"]');d.click('[data-lact="phrase"][data-val="Belt"]');d.locator('input[data-lchange="makeup"]').fill('0');d.locator('input[data-lchange="makeup"]').dispatch_event('change');status(d,'success')
    start(d,'lighting');d.click('[data-lact="room"][data-val="Lowered"]');d.locator('input[data-lchange="backwall"]').uncheck();d.select_option('[data-lchange="group"]','Front Wash');[d.click('[data-lact="record"]') for _ in range(4)];status(d,'success')
    start(d,'youtube-event');d.click('[data-lact="studio"]');d.select_option('[data-lchange="obs"]','Upcoming service · Dec 27');d.click('[data-lact="verify"]');d.click('[data-lact="start"]');status(d,'success')
    d.click('[data-lact="back"]')
    text=d.locator('#lab-list .lab-countline').inner_text()
    assert '11 of 11 labs completed' in text,text
    print('Regression tests: 11 of 11 completed')
    for width in [390,320]:
        m=browser.new_page(viewport={"width":width,"height":800});m.on('pageerror',lambda e:errors.append(str(e)))
        load(m);start(m,'tv-transmitter');m.screenshot(path=str(Path('/tmp') / f'ucity_v11_tv_mobile_{width}.png'),full_page=True)
        metrics=m.evaluate('({window:innerWidth,doc:document.documentElement.scrollWidth})')
        print('Mobile',width,metrics)
        assert metrics['doc']<=metrics['window']+1,metrics
        m.close()
    d.screenshot(path=str(Path('/tmp') / 'ucity_v11_dashboard.png'),full_page=True)
    assert not errors,errors
    print('No JS errors:',errors)
    browser.close()
