# Changelog

## v1.1 — December 21, 2026

- Added **TV transmitter no-input signal** simulator (source → HDMI → TX → CAT → RX → TV).
- Added **pastor headset movement crackle** simulator distinguishing RF from microphone cable problems.
- Added **livestream echo** simulator using a hypothetical duplicate camera audio route.
- Connected VID-004, AUD-003 and AUD-004 incident pages to their corresponding labs.
- Expanded QA to 10 scenarios and verified both 390px and 320px mobile layouts.
- Added GitHub publishing guidance, repository privacy warning and training roadmap.

## v1.0 — December 21, 2026

- Seven browser-only interactive practice labs built from real UCity troubleshooting sessions.
- Searchable incident guides, device inventory, official references, photos, checklists and local notes.

## v1.2 — December 22, 2026

- Added eleventh interactive lab: **ProPresenter Looks**, independent Projector/Lower Thirds slide themes, media layers, BMD HDMI routing, and preview verification. Includes a safe projector regression scenario.
- Added safe-by-default Cloudflare Pages build: placeholder-only until Access production and preview policies are verified and `UCITY_SITE_RELEASE=full` is explicitly enabled.
- Added `docs/PRIVATE_HOSTING.md` with Cloudflare Access deployment steps and verification checklist.
- Added GitHub Actions validation and standard-library static site structure tests.

## v1.3 — December 22, 2026

- Adopted a public, read-only GitHub Pages deployment path with explicit opt-in by the repository administrator. No Cloudflare account required.
- Added `.nojekyll` to support direct branch hosting of the current static site.
- Added `docs/PUBLISH_GITHUB_PAGES.md` with phone-friendly setup, repository visibility caveats, expected URL and smoke checks.
- Added a heuristic public content/credential scan and hooked it into GitHub Actions validation.
- Retained optional Cloudflare Access/private hosting documentation and its holding-page build for anyone who prefers it.

## v1.3.1 — December 22, 2026

- Improved small-screen navigation with visible names beneath all six navigation icons, addressing feedback from a real phone screenshot of the deployed UCity GitHub Pages site.
- Added a prominent Practice labs button on the Knowledge Base home screen, using the existing on-page navigation system.
- Kept the full website static and entirely separate from any production device controls.

## v1.4 — December 22, 2026

- Added 50 manufacturer-informed general reference articles, all tagged Reference rather than Confirmed.
- Added 17 distinct reference links to existing 26-item library (43 total), plus per-article direct official/manual links and source attribution.
- Added one-tap common problem searches and 4-way dashboard stats to clearly separate local UCity case records from general advice.
- Linked appropriate general questions to the existing interactive training labs; 11 labs unchanged.
- Reviewed the new cases for duplicate IDs, missing steps, categories and non-HTTPS outbound links.

## v1.5 — December 22, 2026

- Build Sunday interactive practice environment, library-first / MultiTracks fallback song search, reorderable simulated service flow.
- 23 additional ProPresenter and OBS troubleshooting guides, step-by-step manufacturer links.
- Offline typo-tolerant symptom ranking in knowledge base and reference search; related-issue suggestions.
- GitHub Actions structural and synonym-search regression tests.

## v1.6 — December 22, 2026

- Added search-first, friendly UCity Tech landing page with category cards and contextual search suggestions.
- Added separate Home navigation entry and mobile menu; existing Knowledge Base, 86 articles, 11 labs, Sunday builder, and equipment references preserved.
- Warm and inviting light home page with four color-coded technical categories, six task shortcuts, and report-issue entry.
- Browser-tested search suggestions, direct article navigation, category filters, menu behavior, and phone-width overflow at 320px and 390px.
- Added automated homepage structure checks in GitHub Actions.

## v1.7 — December 22, 2026

- Unified the welcoming light palette across every technical section; added a persistent, accessible dark-mode option.
- Introduced subtle shared cards, buttons, typography, category colors, and navigation, leaving simulated physical-console screens intentionally dark.
- Added search access throughout the app, including '/' and Ctrl/⌘+K shortcuts.
- Replaced home card emojis with simple consistent inline SVG icons.
- Added progressive browsing (12 guides, then Show more) rather than rendering all 86 articles immediately.
- Added design system documentation and automated theme/browsing checks.

## v1.8 — December 22, 2026

- Use authentic UCity Church supplied mark in the site header, favicon and home-screen shortcut icon.
- Whole logo + Tech Hub name becomes a Home navigation button across pages, with keyboard focus and mobile menu behavior.
- Preserve original logo artwork in both site-wide light and dark themes.

## v1.9 — December 22, 2026

- Made one search bar persist across all app sections, sticky below the phone header.
- Search submission and predefined prompt taps open the highest-ranked guide; zero matches fall back to full results and typed suggestions still offer alternatives.
- Removed homepage marketing introduction and duplicate search button; left topic cards and training shortcuts intact.
- Simplified Knowledge Base intro and eliminated duplicate library search field, preserving a hidden query filter for result navigation.
- Added search routing regression tests, kept keyboard navigation and light/dark theming.


## v1.10 — December 22, 2026

- Replaced the scroll-locking troubleshooting modal with a regular guide page, accessible from search results, suggested problems and common prompts.
- Kept shared search, UCity Home logo, mobile menu and all main navigation available while reading any guide; added clear Back to help guides and Home exits.
- Added browser Back and Forward routing with restoration of guide and library state, plus directly linkable guides.
- Retained bookmarks, per-device notes, copy guide, training links, content and both appearance modes.

## v1.11 — December 22, 2026

- Documented the Keys station Allen & Heath ME-1 personal mixer using the supplied UCity photo. Added official operating, patching and hearing-conservation references.
- Added local incident AUD-006 (two absent vocalists; source assignment and mix adjustments restored audio, safe listening verification pending). Do not conflate a one-ear listening choice with failed hardware.
- Added four reference guides for total signal loss, one-sided/too loud audio, preset/source assignment, and clipping/weak mixes. Revised AUD-108 to distinguish a local ME-1 from a console-fed Aux.
- Made missing in-ear vocals a quick search on Home and Help, with natural-language search coverage and a new personal-monitor check appended to the service checklist.
- 91 guides, 68 resource entries, 11 existing labs; no change to live equipment or shared patching.
- Added locally adaptive common-problem suggestions on Home and Help. Repeated guide opens in the last 30 days replace less-used default prompts; no raw search text or shared telemetry is collected. Browser history and reload do not inflate counts.

## v1.12 — December 22, 2026

- Context-first house/monitor/stream/input troubleshooting and output-aware video search. Fixes the actual query “Can't hear keys in house” being matched to the ME-1 incident.
- Clarify ambiguous audio searches; show results rather than opening weak or near-tied free-text matches.
- Added 3 audio reference guides (AUD-121–123), curated related-guide navigation, and contextual official tutorials.
- Prominent live-site link in README. 94 guides and 71 resources.

## v1.13 — December 22, 2026

- Permanent URL with a visible current-release status, no-cache published release checks on load/return/interval, and a manual check.
- Notify volunteers when a newer release is detected; one-tap fresh reload preserves the current route and never disrupts active troubleshooting automatically.
- Version all local scripts and stylesheets together, and enforce manifest/HTML consistency in validation. Network failures and older CDN responses are not reported as current.

## v1.14 — December 22, 2026

- Added SLD-115: UCity volunteer's confidence-lyrics Stage Layout fix with two original UCity photos; reference procedure rather than an independently confirmed output test.
- Confidence-screen context search, related SLD-110 output diagnosis, official Stage Screen documentation, and rehearsal checklist.
- 95 troubleshooting guides and 72 resources.

## v1.15 — December 23, 2026

- All 95 help guides put the safety note and action steps first. Detailed causes, symptoms and manuals remain available in expandable sections.
- Added plain-language summaries and quick steps to 26 high-use troubleshooting guides, while preserving their complete original procedures.
- Added direct symptom shortcuts on Home for sound and display destinations.
- Redesigned the Sunday practice workspace with a service playlist, library search, illustrative presentation preview and sample slide thumbnails.
- Touch hold-and-drag and mouse/trackpad playlist reordering with drop indicators and scrolling; move arrows remain available. No connection to live equipment.

## v1.16 — December 23, 2026

- Added 125 inline glossary entries for audio, video, ProPresenter and lighting. Definitions explain the term and where to look for it, with installation-specific routing caveats.
- Tap/click an underlined term to reveal, then tap/click the same term to collapse. Native button keyboard support, expanded state and Escape-to-close; no modal, route change, or scrolling lock.
- Applied to all 95 guides and the instructional portions of practice labs and the Sunday workshop. Actual simulator controls and source links remain unchanged.

## v1.17 — December 23, 2026

- Added a twelfth interactive practice lab: missing singers in the Keys personal ME-1 mix. The example uses fictional key assignments and two distinct faults (unassigned source and muted/off-center source). Includes comparison with another musician, symbolic volume controls, source assignment, mute, pan, two-ear visual signal check, verification and reset.
- Linked applicable ME-1 guides to the new lab, using the actual UCity ME-1 photo on the practice card. No real audio or mixer changes; model levels are not hearing-exposure measurements. Linked the manufacturer's ME-1 Getting Started Guide.
- Added a searchable technical glossary inside Guides & videos, using the same 125 definitions as the inline tap-to-explain feature. Exact terms rank first, with related meanings searchable too.

## v1.18 — December 23, 2026

- Build Sunday now has distinct Playlist, Find content, and Slides & outputs areas on phones and tablets; the full work area is visible on larger screens. Existing mouse/hold-drag playlist ordering and arrow controls are preserved.
- Added a cue rehearsal: choose slide thumbnails, set a per-slide Confidence stage action, show slides, step forward and clear sample screens. Independently preview the Projector, Confidence and Lower Thirds feed. The first opening song has a fictional Intro action that mirrors the projector until the trainee fixes it and sends the following lyric slide.
- Embedded the two real UCity ProPresenter photos with the actual Stage → Confidence → Lyrics workflow and the official Stage Screen guide. Illustrations and output text are original, simplified examples, not connected to the real software.
- Redesigned the ME-1 practice faceplate and dLive mix exercise with physical cues (numbered illuminated keys, yellow status display, rotary markers, vertical faders and channel labels); all labs have an expandable equipment photo reference. Real controls/routing may differ, levels remain symbolic.

## v1.19 — December 23, 2026

- Replaced generic dLive sliders with a close-up virtual fader bank: the silver moving cap is a CSS-isolated section of the existing real UCity S5000 photograph. The fixed black track and tick markings are original training graphics. Native vertical range input, touch drag and keyboard support remain.
- Channel level, segmented indicators and both simulated output readouts now follow the fader as it moves; completion and feedback update when released. Both house faders must remain unchanged to complete the stream-only fault exercise.
- Added rotatable photo cutouts of the actual Keys ME-1 volume knob for Local Mic and Master Level, with simple dropdowns retained. The photo is from UCity, and the exercise uses symbolic volume values only.
- Linked the official S5000 images and documentation page without copying or modifying manufacturer stock photography. Existing UCity photos remain the image source for the manipulable parts.

## v1.20 — December 23, 2026

- Upgraded the dLive livestream exercise with the supplied close-up's silver fader cap and hardware-style Mute, Sel, Mix and PAFL keys.
- Added independent direct mute and Vocal DCA mute, channel-level group mute LEDs, input Mix send mode, channel selection and visual headphone solo.
- Added concise explanations, larger touch targets, live output feedback and a full close-up reference. The training routing and levels remain examples, not a live console connection.

## v1.21 — December 23, 2026

- Added 15 general troubleshooting guides (110 total) and five official external references (77 total). New topics include dLive group mute and mix selection, gain, channel layers, one-sided sound, Stage Only, confidence timers/next lyrics, Bible passages, ATEM recording and multiview, Mac displays, and Hog Grand Master/programming.
- Organized all guides into 16 task collections under four departments; added compact, fully tappable result rows, a Saved guides shortcut, expandable filters and concise related links.
- Kept search, navigation, safe steps, troubleshooting details, bookmarks, local notes and practice tools available. Added specific search intent for stage timers and next lyrics to avoid incorrectly presenting the mirroring repair.

## v1.21.1 — December 23, 2026

- Made the All help guides shortcut reset old filters, and paginated the official reference shelf so only 12 resources appear at once.

## v1.22 — December 24, 2026

- Added 20 dLive guides, 8 directly linked official PDFs, 3 curated Audio collections and 13 tap-to-explain terms.
- Added context-specific console task routes and search regression checks; preserved the existing home navigation and offline training.
- Marked firmware, show backup, multi-surface and remote integration material as tech lead or advanced reference. No live configuration, credentials or console show files are included.
