# UCity Tech Hub

**[Open the live UCity Tech Hub website](https://mmtdohoney.github.io/ucity-tech-hub/)** — use this link in a web browser (including from GitHub Mobile). No GitHub account required to read the public site.

A mobile-friendly, offline-viewable starter for UCity Church worship-production support, inspired by the user's interactive Bible-study library concept.

## What's here

- Searchable knowledge base of actual UCity troubleshooting cases, labeled **Confirmed / Workaround / Open**.
- Videos, slides, livestream audio, camera, and lighting case studies.
- Photos from the actual troubleshooting sessions.
- Photographic inventory of 13 booth, lighting, audio, and video equipment categories.
- 26 verified official manuals, training videos, quickstarts, and manufacturer photo galleries.
- Pre-service checklist.
- Local-device bookmarks and personal notes.
- Copyable incident report for future additions.
- **Eleven interactive practice labs**, accessible from the new Practice labs navigation item and matching real incident articles. Realistic but deliberately simplified video, ProPresenter, audio, lighting and scheduling exercises.
- Per-browser completion markers, progressive hints, reset buttons and safe simulated feedback. No hardware-control endpoints exist.

**Use:** Open `index.html` in a modern web browser. No build tools, accounts, third-party scripts, or hosting required. It also works on any ordinary static web host.

## Interactive training labs (v1.2, December 2026)

Open the **Practice labs** tab in the website. Each exercise begins in a broken or incomplete state. Change virtual controls and watch both the preview and the explanation change. Get a hint, reset, or read the corresponding real UCity incident.

| Training lab | Based on | What you do |
|---|---|---|
| Lower Thirds | Mirrored BMD HDMI and disconnected ProPresenter output | Extend the display, assign output, keep camera on Program, enable KEY 1. |
| Pastor camera | HDMI 2 black; successful temporary workaround on HDMI 5 | Check camera LCD, move to alternate input, view in Preview while maintaining a working Program. |
| ProPresenter song | Groups/Arrangements and changing fonts or copying slides | Label chorus and bridge, enter Edit mode, change typography, copy/paste formatted slide, return to Show. |
| Separate Lower Thirds Look | Sanctuary lyrics are fine but livestream format is wrong | Choose the Lower Thirds screen, apply the correct Theme and layers, route to BMD HDMI and verify both outputs. |
| Livestream vocals | Only one vocalist present on stream | Select a **simulated** Stream Aux and adjust a missing vocalist send, without altering house faders. Actual UCity stream routing is unverified. |
| Vocal dynamics | Gate, compression and makeup gain confusion | Compare a soft phrase and belting, observe gain reduction, change makeup gain and note simulated clipping. This is not an audio processor or preset. |
| Stage lighting | HedgeHog group/fader confusion and AXION back-wall flicker | Distinguish house from stage lighting, disable the mock flickering fixture and record four imaginary service cues. |
| YouTube broadcast | OBS connected to incorrect dated service | Verify upcoming event in a simulated Studio, select correct event in a simulated OBS and start a **fake** broadcast. |
| TV transmitter lost signal | TVs showed “Check TX's input signal” intermittently | Check source → HDMI → TX → CAT → RX → TV. Repair a **hypothetical** loose HDMI fault; real UCity cause remains OPEN. |
| Pastor headset crackling | Movement-related crackle from the pastor's microphone | Check RF and audio indicators, perform gentle movement test, swap a **simulated** faulty lead. Actual cause is still OPEN. |
| Livestream echo | Vocals reportedly too reverberant on the stream | Observe two **simulated** delayed audio paths; disable unintended camera audio, verify dLive feed. This is not a proven cause at UCity. |

**The simulations are entirely self-contained JavaScript and CSS.** They do not communicate with YouTube, OBS, ProPresenter, dLive, HedgeHog, AXION, ATEM, GitHub, or local network equipment. They include no API keys, credentials or account access. Completion progress is stored in the current browser only, and can be cleared with browser site data.

The simulation controls are educational abstractions, **not** interchangeable with the real console's command sequence, units, physical controls or signal routing. Rehearse with an authorized team lead on the real equipment before taking responsibility for Sunday changes.

See [`docs/TRAINING_LABS.md`](docs/TRAINING_LABS.md) for design notes, test requirements, and how to add another scenario.

## Current release and QA

Version **1.3** keeps all 11 practice labs and adds a straightforward, public, read-only GitHub Pages launch path plus an automated credential-pattern scan. The private Cloudflare/Access instructions remain available as an optional alternative. All 11 successful paths, representative incorrect actions, Reset functionality, and 390px/320px responsive layouts passed automated headless browser tests. The test runner is in [`tests/smoke.py`](tests/smoke.py).

See [`CHANGELOG.md`](CHANGELOG.md) for release history and [`docs/ROADMAP.md`](docs/ROADMAP.md) for upcoming experiments.

## Important limits

- Source code is maintained in the [GitHub repository](https://github.com/mmtdohoney/ucity-tech-hub). **A public website is not live until GitHub Pages is enabled by a repository administrator.** Start with the [public launch instructions](docs/PUBLISH_GITHUB_PAGES.md).
- Notes, bookmarks, and checklist ticks are stored **only in that browser's localStorage**. They do not sync to GitHub, the Google Doc, or other volunteers.
- The report tool generates copyable text but does **not** automatically submit a GitHub issue.
- UCity's operator has approved a publicly viewable training website. **Do not upload passwords, wireless/network admin credentials, livestream stream keys, private URLs with tokens, account recovery information, or staff personal data.**
- Visitors to the public site can view and use simulations; they **cannot edit GitHub files or control the real equipment** unless separately granted privileged access. Simulator state lives entirely in their browser.
- The repository includes a heuristic credential scanner (`python tests/public_content_check.py`). It catches common secret formats but cannot replace human review.

## Publish the website (recommended: GitHub Pages)

See **[Publish UCity Tech Hub](docs/PUBLISH_GITHUB_PAGES.md)** for the exact two GitHub settings to change.

1. Open **Repository Settings → Pages**. If GitHub permits Pages with your current private repository plan, keep the code private and publish the website normally.
2. If Pages is unavailable for a private repo, change the repository visibility to **Public** in **Settings → General → Danger Zone → Change repository visibility**. Review the photos and text first; there are no known credentials in the current text files.
3. In **Settings → Pages**, select **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
4. Verify the real site and all labs at `https://mmtdohoney.github.io/ucity-tech-hub/`. That address is **an expected URL, not a claim the site is live**.
5. GitHub hosts the website read-only to visitors; only users with GitHub write privileges can change its files. Every new commit to `main` updates the published site.

**Alternative:** Cloudflare Pages from a private repository is also supported; see [optional access-controlled instructions](docs/PRIVATE_HOSTING.md). Cloudflare's legacy deployment build intentionally defaults to a holding page.

Local QA: `python tests/structure_check.py`, `python tests/public_content_check.py`, and browser tests in `tests/smoke.py` where Playwright/Chromium is available.

## Add and update an article

Open `assets/data.js`. Each case is a JSON object in `window.UCITY_CASES` with the fields:

```json
{
  "id": "VID-005",
  "title": "Short descriptive title",
  "category": "Video",
  "equipment": ["Device"],
  "status": "open",
  "date": "2026-12-21",
  "summary": "One sentence",
  "symptoms": ["What you notice"],
  "diagnosis": "What is confirmed versus suspected",
  "steps": ["Check one thing", "Verify the result"],
  "safety": "Avoid interrupting live production"
}
```

Valid status values: `confirmed`, `workaround`, `open`. Use names in `images` matching existing JPG filenames in `assets/images/` (without extension) to attach photos. Update a status to confirmed **only after someone verifies the fix**.

## Existing shared reference

The UCity Google Doc is maintained separately at:
https://docs.google.com/document/d/1KtJIplYoLapMphvUACzoCZfeL9IqHzxYaZRRClpVs8M/edit

Future work should establish one source of truth and automate publication/sync rather than quietly maintaining two divergent copies.

## Resource library (December 2026)

Click **Guides & videos** in the Tech Hub or **Browse references** on any equipment card. Resources are external original manufacturer sources; no copyrighted manuals or press images have been redistributed in the starter. UCity photos in the inventory were supplied by the operator.

When documenting another device, require a visible model label before adding model-specific firmware, reset or lamp instructions. Original reference materials can change, so recheck manufacturer pages before major updates.


## v1.4 — expanded common troubleshooting library

- The searchable Knowledge Base now contains **63 total articles**: **13 real UCity incident records** (confirmed fixes, workarounds and open cases) plus **50 general reference guides** based on common production problems. General guides carry a separate **Reference** status and should NOT be represented as locally verified repairs.
- New cases span **Audio (16), Video / OBS / YouTube (12), Lighting / Hog / AXION (8), and ProPresenter (14)**. Each includes symptoms, plausible causes, safe first checks, a caution and links to manufacturer or support resources.
- The **Guides & videos** page now has **43 curated resources**. Additional reference links are shown directly inside applicable articles.
- Homepage offers common-search shortcuts and a separate **General references** filter. Some new issues link to an existing safe interactive simulator when one is relevant.
- See [docs/COMMON_ISSUES.md](docs/COMMON_ISSUES.md) for the full new topic index and all source links.


## v1.5 — Sunday service builder and smarter troubleshooting search

- Added an independent **Build Sunday** training page: editable running order (announcement loop, countdown, worship, announcements, community break, sermon, closing worship and benediction), sample-library search, MultiTracks import *simulation*, add/remove/reorder items, checklist and local save/copy. Sample songs do not sync with UCity's actual MultiTracks or ProPresenter accounts.
- The recommended real-world workflow is **search existing prepared ProPresenter Libraries first** (⌘ F → Libraries → choose/drag into the Sunday Playlist). Then use the **MultiTracks** Quick Search source to import a song only when absent. MultiTracks permissions/lyric import depend on the church's connected account.
- Added **23 in-depth general help references** (13 ProPresenter, 10 OBS/YouTube) with official documentation and safe step-by-step checks. New total: **86 help articles** (13 real UCity incidents + 73 general references).
- Main Knowledge Base and Guides & Videos searches now rank symptoms, related terms and common typos instead of relying on exact JSON substring matching. Troubleshooting search uses a lightweight offline keyword/synonym ranker, not AI or an external API.
- Simulators remain isolated from actual production equipment. All user-entered practice playlist details stay in that device's browser local storage.
- Training material: [Sunday service and OBS reference index](docs/SERVICE_AND_OBS_GUIDES.md).


## v1.6 — Search-first volunteer homepage

- The site now opens on a new, friendly **Home** screen instead of a long wall of technical cases. A large search box suggests relevant existing guides as you type; choosing a suggestion opens the specific issue, while pressing **Find help** takes the query to the full ranked Knowledge Base.
- Four large topic cards: **ProPresenter, Sound & microphones, Video & livestream, Lighting**. They open the existing Knowledge Base with the correct category filter already selected.
- Six immediate tools: **Build Sunday, Practice labs, Before service, Equipment, Guides & videos, All help articles**. Separate **Log a problem** action. No content was removed or replaced.
- Mobile navigation is now a compact, accessible **Menu** rather than a wall of small icons. Refreshed homepage uses readable light backgrounds, warm accent colors, strong contrast, and responsive cards; detailed production pages keep their familiar dark visual style.
- The homepage uses the existing local offline search index; no server-side AI, account sign-in, or connection to real church equipment is introduced.
- Inspired by search-and-category patterns from [Apple Support](https://support.apple.com/), [iFixit](https://www.ifixit.com/), and [Renewed Vision Support](https://support.renewedvision.com/hc/en-us). See [docs/HOME_DESIGN.md](docs/HOME_DESIGN.md) for design notes.


## v1.7 — Unified interface with light and dark themes

- Applied the same design language to **all sections**: homepage, knowledge base, service builder, training labs, equipment, resources, checklist, and incident detail views. Hardware simulation screens retain dark console visuals where useful.
- Added a persistent **Dark / Light mode** switch in the navigation; preference is saved on the visitor's device. The default is light, matching the welcoming homepage.
- Added **search from anywhere** in the sidebar or mobile header, plus **/** and **Ctrl/⌘+K** keyboard shortcuts.
- Redesigned 10 homepage icons as consistent inline outline artwork, without third-party libraries or decorative emoji.
- Split navigation into clear **Get started** and **Resources** sections, with accessible labels and focus states.
- The Knowledge Base now shows 12 articles at a time with **Show more guides**, avoiding a massive initial scroll while preserving full-text search across every record.
- Reference patterns came from [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui), [Notion](https://www.notion.com/help/navigate-with-the-sidebar), and [Apple's Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/design-principles); implementation and visual identity are UCity-specific.
- See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for shared tokens, accessibility guidance, and design notes.


## v1.8 — real UCity branding and one-tap home navigation

- Replaced the temporary letter-'U' brand mark with UCity Church's user-provided circular black-and-white script logo, displayed beside the **Tech Hub** name.
- The logo and name now form a proper keyboard-accessible **Home** button everywhere in the website. Tapping it returns to the landing page and dismisses the mobile menu.
- Added the supplied mark as the website favicon and mobile home-screen icon, using size-optimized copies without recoloring or redesigning the artwork.
- Added regression checks for branding assets, accessible home navigation, and lightweight compatible image formats.


## v1.9 — Sticky search and direct answers

- Replaced the oversized Home introduction with a **single compact search box**, visible at the top of every page, including the labs, Sunday builder, equipment and checklists.
- Entering a question or tapping an existing common prompt now opens the **highest-ranked matching help article directly**. Typing continues to show multiple suggested matches; visitors can choose another guide or use **See all matching guides** when needed.
- A question with no matches opens the full Knowledge Base filtered by that phrase instead of guessing.
- Kept four concise prompts underneath the search on Home; removed redundant explanatory text and the duplicate sidebar search button. Keyboard shortcuts **/** and **Ctrl/⌘+K** now focus the persistent search instead of moving the visitor to Home.
- Simplified the Knowledge Base heading and kept its filtering controls, with global search always accessible.
- Added a Node regression test exercising direct search and common prompt routing.


## v1.10 — Guide navigation repair

Help articles became ordinary navigable pages; Home, global search, library results and browser history remain accessible.

## v1.11 — ME-1 / in-ear monitor troubleshooting

- **AUD-006:** documented the real UCity Keys station recovery on December 22; workaround, not verified safe final gain setup.
- **AUD-108, AUD-117–120:** local personal mixer vs console-fed Aux routing; missing signals; stereo balance and hearing protection; preset safety; gain and clipping.
- Equipment inventory includes a UCity photo of Keys' ME-1 and links to its official manuals. The exact ME network/patch map is not yet confirmed.
- New quick search and service checklist step. **91 help articles** (14 local incidents + 77 general references), 68 resource entries and 11 labs. See [ME-1 stage monitoring notes](docs/ME1_MONITORS.md).
- Common-problem prompts adapt per device after two opens of a guide within 30 days; most-used guides take priority over curated defaults. This is localStorage-only, with no central analytics or raw search logging.

## v1.12 — Context-first troubleshooting

- Establish whether missing audio affects house PA, personal monitors, stream or upstream input, including contrasting phrases such as “heard in house but not in ears.” Distinguish black projector/TV/ATEM/OBS/stream outputs and lyrics/lighting issues.
- Free-text search opens a guide only when an explicit context or sufficiently strong lexical match supports it. Otherwise show choices; missing audio with no stated destination asks which signal path is affected. Curated shortcuts remain direct where unambiguous. This is an offline rules-and-ranking engine, not a language model or diagnosis of the equipment.
- Added AUD-121 (individual FOH source), AUD-122 (stream audio path), and AUD-123 (entire house PA). Reference guides, not confirmed UCity incidents.
- In-guide cross-links offer alternate signal paths and related issues; relevant manufacturer tutorial/manual links open separately. ME-1 official operation/setup videos and dLive Routing guide added to the resource library.
- 94 guides, 71 resources, 11 practice labs. Popularity remains separate from relevance.

## v1.13 — Published-version checks

The permanent live URL stays the same. The current release number appears beneath the main search bar, and the app checks the published release manifest without using the browser HTTP cache. Checks run at opening, when returning to a visible tab, periodically while visible, and on demand. If a newer release is found, **Load latest version** reloads with a fresh URL while retaining the current guide/page route. It never reloads automatically in the middle of troubleshooting or a report. Browser-local bookmarks and notes remain intact. Unreachable checks say verification is unavailable, rather than claiming the current copy is fresh.

**Release procedure:** bump the version in `assets/release.json`, the `data-release` attribute in `index.html`, and every first-party JS/CSS query version in that HTML in the same commit. CI tests enforce consistency. Wait for GitHub Pages to publish before announcing a new release. GitHub Pages/CDN propagation and a completely offline device can still delay updates, and clients cached before v1.13 need one refresh to receive the checker.

## v1.14 — Confidence screen / Stage Layouts

- New **SLD-115** UCity volunteer-documented procedure with both supplied photos: right-click background or intro slide → Add Action → Stage → Stage Layouts → Confidence → Lyrics. Edit the existing Stage action when present. Stage Layout selection is separate from Slide Destination, Audience Look and physical output mirroring.
- SLD-110 distinguishes actual Stage output/connection/desktop problems from a working confidence screen with the wrong layout. Search routes confidence-screen symptoms to the appropriate guide and links between them.
- Added a confidence-screen rehearsal check and one-tap confidence lyrics search. Linked Renewed Vision's official Stage Screen guide. 95 help guides, 72 references, 11 labs.

## v1.15 — Plain-language help and touch-friendly practice

Help guides put the safety note and practical steps first. 26 of the priority guides have a shorter plain-language version; open **Full step-by-step instructions** for the preserved detailed procedure. All 95 guides retain their original technical details, photos and links. The Home page includes direct symptom choices for common sound and screen destinations.

In **Build Sunday**, the original training workspace now includes a service playlist, library search and example slide preview (not live songs or a reproduction of the ProPresenter interface). Use the grip to reorder items: click and drag on a computer, or hold the grip then slide it to another row on touchscreens. The up/down arrows remain an accessible alternative. Select a sample slide thumbnail to change the preview. All practice is local, independent of live systems.

## v1.16 — Tap-to-explain glossary

Underlined technical terms in help guides, lab instructions and Sunday workshop reference steps are ordinary buttons: tap or click once to reveal a short explanation and location hint, and the same term again to close it. The glossary uses context-sensitive whole-word matching and prefers complete phrases; original guide text, safety notes, links, and search data are unchanged. No overlay or equipment command is involved.

## v1.17 — Personal monitor practice and term lookup

The **Fix missing vocals in the Keys in-ears** lab uses a fictional ME-1 source map informed by UCity's documented incident and the [manufacturer's Getting Started Guide](https://support.allen-heath.com/hc/en-gb/articles/40901208174481-ME-1-Getting-Started-Guide). Compare another musician's mix, turn down practice controls, assign the missing voice, check mute and pan, and verify both ear indicators without changing the house. Symbolic levels and indicators demonstrate signal flow, not safe exposure or exact hardware settings. No actual audio is played. There are now 12 labs, 95 guides, 72 resource entries and 125 glossary definitions.

Open **Guides & videos → Look up a technical term** to search the glossary separately from issue search. It shares its definitions with the inline terminology controls.

## v1.18 — Slide rehearsal and equipment-oriented practice

The Sunday workshop retains the local playlist builder and adds a dedicated slide rehearsal workspace. On mobile, use the three area buttons to switch between order, library search and slides/outputs. Select the first opening song and add sample content, then show its Intro and Verse 1. An intentionally wrong example Stage action changes Confidence to Projector; set the Intro action to Lyrics, show it again, and show the next slide to verify the correction. Actions persist into subsequent slides unless another action changes the layout. The real UCity screenshots and manufacturer's Stage Screen guide are available below the exercise. The practice playlist and actions are device-local; active outputs are only simulated in memory.

The ME-1 and dLive practice surfaces are more equipment-oriented: lit numbered keys, a status display, visual rotary controls, native vertical faders and actual equipment photo references. These are original simplified teaching interfaces, not exact copies or controls for the real devices. No account, audio feed, production data or hardware is connected.

## v1.19 — Interactive photo-derived controls

The dLive stream-audio trainer isolates an actual silver fader cap from the UCity console photograph using CSS, moving it along a separate original slot on mouse/touch drag or keyboard input. The live indicators show symbolic practice positions, not measurements, fader dB mapping or actual audio. The photo is a wide shot and has limited resolution at close-up. The ME-1 trainer similarly isolates the physical volume knob from the real Keys photo; swipe horizontally to change the symbolic position, or choose the accessible menu. Actual hardware is never connected.

Photo sources: existing UCity equipment photos (`assets/images/dlive.jpg`, `assets/images/me1-keys.webp`). Manufacturer photos and manuals are linked at [S5000 Resources](https://www.allen-heath.com/hardware/dlive-series/s5000/resources/); don't copy or alter these stock images for public distribution without permission. See the [manufacturer website terms](https://www.allen-heath.com/terms-and-conditions-of-use/).

## v1.20 — dLive channel-strip practice

The livestream audio lab uses the supplied fader close-up for its movable silver cap and button-face texture. Tap Mute, Sel, Mix or PAFL to change the simulated channel state. The Vocal DCA master Mute is separate from a channel's direct Mute and illuminates the small Muted indicator on both assigned channels. Main LR and Stream Aux master Mix keys switch the fader roles; input Mix adds the selected channel's Aux send. PAFL is visual headphone monitoring only. The exercise uses illustrative routing and values, not confirmed UCity bus assignments.

## v1.21 — Task-based help library

The homepage remains search-first, with high-use shortcuts and four departments. Department collections cover every guide and can be opened from related articles; filter/search state is preserved in browser history. Guide rows are fully tappable, the first three related guides stay visible, and videos/manuals/notes are expandable. 15 new articles are general references, not confirmed local incident fixes. All source links are manufacturer or official documentation.

## v1.22 — dLive learning library

Twenty concise audio guides from eight official Allen & Heath documents, with direct PDF links and page references. Audio now includes Learn the dLive console, Mixes, sends & routing, and Save settings & tech lead reference. The new guides distinguish booth PAFL from performer monitoring and safe inspection from configuration changes. 130 guides, 85 references and 19 task collections. Actual UCity routing, firmware, optional integrations and local button assignments remain to be verified.
