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
