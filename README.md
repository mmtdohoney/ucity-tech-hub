# UCity Tech Hub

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

Version **1.2** adds a ProPresenter Looks training scenario and safe-by-default Cloudflare Pages builds, with a private-hosting launch guide. All 11 successful paths, representative incorrect actions, Reset functionality, and 390px/320px responsive layouts passed automated headless browser tests. The test runner is in [`tests/smoke.py`](tests/smoke.py).

See [`CHANGELOG.md`](CHANGELOG.md) for release history and [`docs/ROADMAP.md`](docs/ROADMAP.md) for upcoming experiments.

## Important limits

- The code is published to the **private** [GitHub repository](https://github.com/mmtdohoney/ucity-tech-hub). The volunteer website is **not hosted online** yet; see [private hosting guide](docs/PRIVATE_HOSTING.md).
- Notes, bookmarks, and checklist ticks are stored **only in that browser's localStorage**. They do not sync to GitHub, the Google Doc, or other volunteers.
- The report tool generates copyable text but does **not** automatically submit a GitHub issue.
- Photos, equipment layouts, and troubleshooting details can be sensitive to a church. **Do not publish this unreviewed to a public repository or public Pages site.** Use a private team repository or a site with real access control for internal material.
- A private GitHub repository alone does **not** necessarily make a GitHub Pages site private. Site access controls need to be evaluated before publishing.

## Next deployment steps

1. Create a Cloudflare Pages project from the existing private GitHub repository using the instructions in [docs/PRIVATE_HOSTING.md](docs/PRIVATE_HOSTING.md). The default build publishes **only a safe holding page**.
2. Secure **production and preview** URLs with Cloudflare Access; test sign-in and incognito denial before enabling full content.
3. Set the build variable `UCITY_SITE_RELEASE=full` and redeploy after access protection is verified.
4. Test mobile layouts, images, all practice labs, and links behind authentication.
5. For shared report submissions, add GitHub Issues, PR review, and a secure back end or a vetted workflow; this static version is not multi-user.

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
