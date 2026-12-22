# UCity Tech Hub — training roadmap

## Implemented (v1.1)

- 10 self-contained interactive simulations: Lower Thirds, Pastor camera, ProPresenter editing, Stream Aux balancing, vocal compressor, stage lighting, YouTube event scheduling, TV transmitter signal, wireless headset crackle, duplicate-stream-audio echo.
- Read-only crosslinks from real UCity incident articles to their training scenes.
- Per-browser local progress, hints, Reset, mobile support.

## Next priorities

1. **ProPresenter Groups & Arrangements, part 2.** Practice ungrouping, repeated Chorus reuse, single-slide edits versus Master edits, and the distinction between fonts and alternate Looks.
2. **Audio: feedback and squeals.** Simulate mic direction, stage wedge/PA position, gain staging and controlled EQ, with a warning against notching blindly.
3. **ATEM video routing map.** Build signal-path editor with cable labels, Preview/Program and 3.5mm line input versus HDMI audio routes.
4. **Physical gear replica controls.** Add diagrammatic but unmistakably simulated views of dLive, AXION and HedgeHog; use user's photos with permission, not copied vendor UI assets.
5. **Training curriculum.** Beginner, operator, and lead-tech checkouts; track progress per volunteer only after agreeing on secure authentication and privacy handling.
6. **Verified wiring inventory.** Carefully label physical adapters, power supplies and ports during downtime. Keep all unconfirmed paths labeled unverified.

## Engineering requirements

- No external API calls to production devices, no token storage, and no simulated function that can change livestreams or lights in the real church.
- A scenario must include a symptom, one plausible wrong action, corrective logic, Hint, Reset and a completion condition.
- Every training diagnosis must distinguish planted simulation causes from confirmed UCity equipment repairs.
- Automated smoke tests for every successful completion path plus critical wrong paths; 320px mobile support.

### Next: public launch and improved simulator realism

- [x] Publish source and photos to private GitHub.
- [x] Safe holding page for first Cloudflare Pages deployment.
- [x] Separate ProPresenter projector and Lower Thirds Looks simulator.
- [x] Prepare GitHub Pages launch instructions and a public credential-pattern scan.
- [ ] Repository administrator: enable GitHub Pages for main / (root); change repo visibility to Public only if required by account plan.
- [ ] Verify the public URL, each interactive training lab, and all photographs on mobile.
- [ ] Share the read-only website with UCity volunteers.
- [ ] Add actual console screenshots with permission and mark interactive controls clearly simulated.
- [ ] Add more structured ProPresenter Groups/Arrangements/Reflow exercises and service lighting GO/Release practice.
