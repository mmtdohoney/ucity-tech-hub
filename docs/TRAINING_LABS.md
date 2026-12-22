# UCity Tech — Interactive training lab playbook

## Purpose

Teach volunteers how systems relate **before** they change a real production system. Each lab should be based on either an observed UCity issue or a documented equipment workflow. Leave unverified local routing unverified.

## Current lab roster

1. `lower-thirds`: Mac BMD HDMI mirroring → Extended; ProPresenter Screen Configuration output; ATEM HDMI 4 and KEY 1 overlay.
2. `pastor-camera`: Video signal available on camera LCD, input 2 black; input 5 workaround confirmed; testing in Preview avoids Program interruption.
3. `propresenter`: Show/Edit/Reflow differences; Group boundaries and Arrangements; font, size, copy and paste.
4. `stream-audio`: Aux-specific simulation, **not a claim UCity routes the stream through an Aux**. Keep FOH separate from broadcast.
5. `vocal-dynamics`: Conceptual dBFS meter and compressor math; **not a real sound model** and not a recommended vocal preset.
6. `lighting`: AXION room light presets versus HedgeHog stage fixtures; save safe fictional service cues. **Not a Hog OS emulator.**
7. `youtube-event`: OBS-to-YouTube scheduled broadcast verification using sample dates. **Does not connect to accounts or broadcast.**
8. `tv-transmitter`: follow source HDMI TX CAT cable RX TV and restore a deliberately loose HDMI connection. **The real UCity transmitter fault is OPEN.**
9. `headset-crackle`: observe receiver RF/audio behavior and simulate swapping a damaged headset lead. **The real UCity mic fault is OPEN.**
10. `stream-echo`: compare one intended dLive audio path with extra camera audio and excessive FX. **The real UCity echo source is OPEN.**

## Technical structure

- `index.html`: page containers and navigation.
- `assets/app.js`: existing knowledge base and equipment/resources navigation, plus links from incidents into practice labs.
- `assets/labs.js`: scenario definitions, starting states, simulated display components, evaluation, hint progression, controls and completion markers.
- `assets/labs.css`: responsive design and console mockup styling.
- `assets/images`: **UCity-owned photos provided by the operator**, shown in equipment cards and training cards.
- No dependencies, no bundler, no credentials, no fetching private data, and no commands to equipment.

A new lab can be added by adding an item to `labs`, an initial state to `defaults`, an `evaluate()` condition, a renderer function, and action/change handlers. Include a corresponding documented incident when applicable. Keep user-input text escaped via `esc()` before generating HTML. Never treat a clicked button as affecting actual equipment.

## Success criteria for training

Each lab must:

- start with the real symptom or a clearly labeled fictional practice state;
- offer at least one safe wrong choice whose simulated consequences are visible;
- be recoverable through Reset, without a refresh;
- provide clear hints and a nonjudgmental explanation of each failure;
- have an achievable success state, confirmed by automated tests;
- link to an actual documented UCity incident if one exists;
- be usable with mouse, touch and keyboard on a narrow screen;
- never perform network calls that control live gear, contact users, or publish YouTube events;
- distinguish an on-site confirmed fix from a mock assumption or workaround;
- avoid redistributing manufacturer photos, copyrighted manuals or third-party source code without permission.

## QA performed for v1.1.1

A headless Chromium test exercised all ten success paths and checked both 390px and 320px mobile viewports with no horizontal overflow. No page JavaScript errors were detected. Tests used an injected local page due to browser policy blocking direct local file and localhost navigation in the test environment; the delivered site itself remains standard static HTML/CSS/JS.

## Reference material

- [Allen & Heath dLive Processing Screen](https://support.allen-heath.com/hc/en-gb/articles/39790636807825-Processing-Screen)
- [Blackmagic ATEM Mini training](https://www.blackmagicdesign.com/products/atemmini/gettingstarted)
- [Renewed Vision Groups & Arrangements](https://support.renewedvision.com/hc/en-us/articles/360041809973-Using-Groups-and-Arrangements-for-Presentation-Organization)
- [ETC Hog 4 recording a cue](https://www.etcconnect.com/webdocs/Controls/HOG/HTML/en/sect-rec_cue.htm)
- [YouTube live encoder setup](https://support.google.com/youtube/answer/2907883?hl=en)

## Publishing and privacy

Do not publish UCity internal pictures or exact booth maps to public GitHub Pages without a review. Private GitHub repos do **not** automatically mean the deployed Pages site is access-restricted. Use authorized secure hosting for internal training if necessary. Browsers save progress locally; multiple volunteers cannot see each other’s progress in this version.

## v1.2 ProPresenter Looks lab

`screen-looks` teaches that Projector and Lower Thirds are independent screen outputs. A student chooses the output to edit, selects its Theme, switches the Slide and Media layers, assigns the physical Lower Thirds output to BMD HDMI, and verifies both previews. Changing projector formatting creates a recoverable danger state. This is a conceptual ProPresenter Looks model, not a pixel-exact UI or live control surface.

## Safe website publishing

See `docs/PRIVATE_HOSTING.md`. Source code may be private on GitHub while a deployment is still publicly reachable. `scripts/build_site.py` defaults to a non-sensitive holding page. The full site is opt-in via `UCITY_SITE_RELEASE=full` **only after** the production and preview URLs are protected by an authentication layer.
