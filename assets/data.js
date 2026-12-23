window.UCITY_CASES = [
  {
    "id": "VID-001",
    "title": "Lower Thirds missing from camera feed",
    "category": "Video",
    "equipment": [
      "ProPresenter",
      "ATEM Mini Extreme ISO",
      "Mac display routing"
    ],
    "status": "confirmed",
    "date": "2026-12-17",
    "summary": "ProPresenter preview looked right, but ATEM HDMI 4 showed mirrored lyrics or desktop wallpaper.",
    "symptoms": [
      "Lower Thirds preview is green, but ATEM input 4 shows full-screen slides.",
      "After disabling mirroring, ATEM input 4 shows the macOS wallpaper.",
      "Camera Program has no lyrics overlay."
    ],
    "diagnosis": "BMD HDMI was configured as a mirrored display, and ProPresenter Lower Thirds was assigned to Disconnected: Display 3.",
    "steps": [
      "On the Mac, open System Settings → Displays; select BMD HDMI and set Use as → Extended Display.",
      "In ProPresenter, open Screens → Configure Screens → Lower Thirds → Hardware.",
      "Set Output to BMD HDMI at 1920 × 1080, Output Target Full. If BMD HDMI does not appear, save and restart ProPresenter.",
      "Make sure Lower Thirds Screen Color is green; in Screens → Edit Looks, enable Slide, disable Media, and use a Lower Thirds alternate theme.",
      "Select a lyric slide. Confirm ATEM input 4 shows green background with the lyric near the bottom.",
      "Leave a working camera on ATEM Program (input 1 in the observed test). Turn KEY 1 ON to overlay the chroma-keyed lyrics.",
      "Verify the actual Program and TV/stream output. Turn KEY 1 OFF if the image is obscured."
    ],
    "safety": "Do not route input 4 directly to Program as a substitute for keying; preserve the live camera and avoid changing projector routing during service.",
    "images": [
      "disconnected",
      "desktop",
      "preview",
      "flow"
    ]
  },
  {
    "id": "VID-002",
    "title": "Pastor camera black on ATEM HDMI 2",
    "category": "Video",
    "equipment": [
      "Sony camera",
      "ATEM Mini Extreme ISO",
      "HDMI"
    ],
    "status": "workaround",
    "date": "2026-12-13",
    "summary": "Camera LCD showed a normal picture while ATEM input 2 was black; moved camera to an available input.",
    "symptoms": [
      "Local camera LCD displays a picture.",
      "ATEM multiview input 2 remains black, even after reseating the HDMI connection."
    ],
    "diagnosis": "Exact fault at original input/cabling remains unconfirmed. Camera and cable delivered video on another known-working ATEM input.",
    "steps": [
      "Keep the working full-stage camera on Program while troubleshooting.",
      "Check the pastor camera locally and identify the correct physical HDMI cable.",
      "Test the pastor camera cable on an available, known-working ATEM HDMI input.",
      "In the observed test, input 5 received a working picture. Select that input in Preview before switching it to Program.",
      "During downtime, separately test input 2 with a different source and a short known-good HDMI cable."
    ],
    "safety": "ATEM multiview labels do not automatically follow physical cable moves. Do not assume input 2 is permanently defective.",
    "images": [
      "atem"
    ]
  },
  {
    "id": "VID-003",
    "title": "Use physical ATEM controls when iPad unavailable",
    "category": "Video",
    "equipment": [
      "ATEM Mini Extreme ISO"
    ],
    "status": "confirmed",
    "date": "2026-12-13",
    "summary": "You can enable the existing lyric overlay on the hardware itself without unlocking the control iPad.",
    "symptoms": [
      "ATEM control iPad is locked or cannot be accessed.",
      "Need to toggle preconfigured upstream key for lyrics."
    ],
    "diagnosis": "The physical switcher exposes separate source-selection and key controls.",
    "steps": [
      "Keep the desired stage or pastor camera selected on Program.",
      "Find the hardware section labeled KEY 1 near the upper-right of the ATEM Mini Extreme ISO.",
      "Press KEY 1 ON to enable the preconfigured upstream lyric overlay; watch Program.",
      "Press KEY 1 OFF if the fill covers the camera or produces no useful image."
    ],
    "safety": "This only toggles the key. It does not repair wrong chroma settings or ProPresenter routing. Never select Lower Thirds HDMI 4 as the camera background.",
    "images": [
      "atem"
    ]
  },
  {
    "id": "VID-004",
    "title": "TV reports “Check TX’s input signal”",
    "category": "Video",
    "equipment": [
      "HDMI extender",
      "TV receiver",
      "Computer"
    ],
    "status": "open",
    "date": "2026-11-15",
    "summary": "Video briefly returned after an HDMI reconnect near the computer, then dropped again.",
    "symptoms": [
      "TVs show Check TX’s input signal.",
      "Reseating one HDMI cable temporarily restores the picture."
    ],
    "diagnosis": "Intermittent signal along the source → HDMI → transmitter → cable → receiver → TV route is suspected, not proven.",
    "steps": [
      "Check source output before moving cables.",
      "Trace and label both transmitter and receiver devices.",
      "Check power and link indicators.",
      "Reseat the relevant HDMI connector; document the exact port.",
      "During downtime, test source HDMI, extender pair, and cable segments independently."
    ],
    "safety": "Avoid unplugging the known-working livestream feed while people are watching."
  },
  {
    "id": "LGT-001",
    "title": "Flickering, noisy back-wall lighting zone",
    "category": "Lighting",
    "equipment": [
      "HedgeHog 4",
      "Stage back wall"
    ],
    "status": "workaround",
    "date": "2026-11-29",
    "summary": "The distracting back-wall lighting was switched off to stop the flickering.",
    "symptoms": [
      "Back-wall fixture or zone flickers and makes an audible noise."
    ],
    "diagnosis": "The affected zone was isolated operationally, but its faulty fixture or electrical/control cause is not identified.",
    "steps": [
      "Locate the physical light producing the flicker and noise.",
      "Use an existing group or saved control to disable the affected zone during service.",
      "Schedule downtime to enable fixtures individually, recording the fixture ID and DMX/circuit.",
      "Arrange hardware inspection if noise or flicker recurs."
    ],
    "safety": "Do not repeatedly energize a suspect noisy fixture during service."
  },
  {
    "id": "LGT-002",
    "title": "Lighting washes out projector screen",
    "category": "Lighting",
    "equipment": [
      "HedgeHog 4",
      "House lighting",
      "Projector"
    ],
    "status": "open",
    "date": "2026-11-29",
    "summary": "Brightness was spilling onto the screen; the suspected source was house/pillar lighting rather than moving fixtures.",
    "symptoms": [
      "Projector image looks washed out by nearby lighting."
    ],
    "diagnosis": "Likely light spill from a non-moving zone; exact group/control is not yet documented.",
    "steps": [
      "Observe the physical fixture spilling light onto the projector screen.",
      "Determine whether it belongs to house, pillar, wash, or moving-light group.",
      "Reduce only the offending zone and watch the projected image.",
      "Record the exact fixture/group/scene after verification."
    ],
    "safety": "Preserve necessary walkway and house lighting."
  },
  {
    "id": "LGT-003",
    "title": "Build a simple HedgeHog service sequence",
    "category": "Lighting",
    "equipment": [
      "HedgeHog 4"
    ],
    "status": "open",
    "date": "2026-12-13",
    "summary": "Desired order: Worship → Community Break → Sermon → Closing Worship. Group selection was located; cue recording not verified.",
    "symptoms": [
      "Need a service-level cuelist rather than a song-by-song sequence.",
      "Choosing a fader does not automatically select fixtures."
    ],
    "diagnosis": "Master/fader selection and fixture selection are separate operations.",
    "steps": [
      "Pick the intended free playback/master using its Choose button.",
      "Open Group Directory with OPEN + GROUP.",
      "Select a fixture group and adjust its intensity, color, or position in the Programmer.",
      "Confirm the actual stage look before recording any cue.",
      "Document the final master number, cue numbers, fade times, and playback behavior when the sequence is verified."
    ],
    "safety": "Do not assume a running look is stored to a playback simply because the fader was selected.",
    "images": [
      "hog"
    ]
  },
  {
    "id": "SLD-001",
    "title": "Disabling one slide disables other occurrences",
    "category": "ProPresenter",
    "equipment": [
      "ProPresenter"
    ],
    "status": "open",
    "date": "2026-12-13",
    "summary": "Disabling an apparent single verse/slide affected a larger group or repeated arrangement section.",
    "symptoms": [
      "An edit to one slide changes a whole group of slides or repeated occurrences."
    ],
    "diagnosis": "Reusable slides, group membership, and arrangements may be involved; exact behavior not established.",
    "steps": [
      "Inspect the song Arrangement and associated Groups.",
      "Identify whether the change affects the whole group or repeated copies of a single slide.",
      "As a safe service workaround, leave source material alone and manually skip the slide.",
      "For independent edits, create a separate slide or song copy and re-test."
    ],
    "safety": "Do not globally delete reused slides during a live service."
  },
  {
    "id": "AUD-001",
    "title": "Only one vocalist audible on livestream",
    "category": "Audio",
    "equipment": [
      "Allen & Heath dLive S5000",
      "ATEM Mini Extreme ISO"
    ],
    "status": "open",
    "date": "2026-12-13",
    "summary": "FOH and stream mixes may be different; check route and each singer’s send before changing FOH faders.",
    "symptoms": [
      "One singer dominates the livestream; others are faint or absent."
    ],
    "diagnosis": "Stream bus structure and ATEM audio routing have not yet been verified.",
    "steps": [
      "Compare actual livestream sound with sanctuary FOH.",
      "Identify whether the stream feed is a separate Aux, Matrix, Group, or stereo main mix.",
      "If it is an Aux, select its MIX and inspect vocal sends and channel assignments.",
      "Inspect ATEM audio inputs for unintended camera microphone, duplicated path, or missing stereo side.",
      "Re-check the real livestream after each change."
    ],
    "safety": "Do not raise FOH vocal faders merely to compensate for a separate stream problem."
  },
  {
    "id": "AUD-002",
    "title": "Vocalist disappears or glitches on belted notes",
    "category": "Audio",
    "equipment": [
      "Allen & Heath dLive S5000",
      "Wireless microphones"
    ],
    "status": "open",
    "date": "2026-12-17",
    "summary": "Strong dynamics may reveal preamp overload, wireless dropout, or overly aggressive dynamics processing.",
    "symptoms": [
      "Soft phrases are very quiet, then high notes suddenly break up or vanish."
    ],
    "diagnosis": "Cause not confirmed. A different vocalist’s gate was already bypassed; compressor settings vary by channel.",
    "steps": [
      "Identify the exact vocalist/channel and check incoming preamp levels during a loud chorus.",
      "Watch receiver/transmitter status and RF if wireless.",
      "Inspect gate/expander status for the affected channel.",
      "Review compression gain reduction and any makeup gain while listening.",
      "Compare EQ and compression by bypassing one processor at a time when rehearsing."
    ],
    "safety": "Lowering a channel fader cannot repair clipping that occurs before the fader.",
    "images": [
      "audio"
    ]
  },
  {
    "id": "AUD-003",
    "title": "Pastor headset microphone crackles with movement",
    "category": "Audio",
    "equipment": [
      "Pastor microphone",
      "Wireless bodypack",
      "dLive S5000"
    ],
    "status": "open",
    "date": "2026-11-15",
    "summary": "Movement-related crackling suggests a physical microphone cable, connector, or bodypack fault.",
    "symptoms": [
      "Crackles like a vinyl record when the pastor moves head or body."
    ],
    "diagnosis": "Possible cable/connector issue; unconfirmed.",
    "steps": [
      "Monitor during gentle cable and headset movement at rehearsal.",
      "Inspect connector and cable strain relief.",
      "Swap to a known-good microphone or transmitter, one component at a time.",
      "Record the replacement that resolves the symptom."
    ],
    "safety": "Do not try to EQ away mechanical crackling."
  },
  {
    "id": "AUD-004",
    "title": "Livestream vocals echo or have too much reverb",
    "category": "Audio",
    "equipment": [
      "dLive S5000",
      "ATEM Mini Extreme ISO"
    ],
    "status": "open",
    "date": "2026-11-15",
    "summary": "Viewers reported echoey vocals on stream; the audio-path origin was not established.",
    "symptoms": [
      "Stream vocals sound more reverberant or doubled than FOH."
    ],
    "diagnosis": "Potential duplicated/delayed paths or excessive FX return in the stream bus.",
    "steps": [
      "Listen to the actual stream and compare with FOH.",
      "Confirm exactly one intended audio path into the ATEM.",
      "Inspect vocal FX sends and reverb returns in the stream mix.",
      "Disable or adjust only the confirmed offending path, then re-check."
    ],
    "safety": "Avoid globally removing sanctuary effects until their relationship to the stream is known."
  },
  {
    "id": "AUD-005",
    "title": "Vocal microphone feedback during worship",
    "category": "Audio",
    "equipment": [
      "dLive S5000",
      "Vocal microphones",
      "Monitor system"
    ],
    "status": "open",
    "date": "2026-11-29",
    "summary": "A mic was ringing; placement, handling, and monitoring were possible contributors.",
    "symptoms": [
      "Ringing tone is triggered during singing or when a vocalist moves."
    ],
    "diagnosis": "Offending mic and resonant frequency not documented.",
    "steps": [
      "Identify microphone and triggering position.",
      "Check orientation and proximity to speakers/monitors.",
      "Check gain structure and monitor levels.",
      "Use PAFL/RTA and targeted EQ only after the source is isolated."
    ],
    "safety": "Avoid drastic global EQ changes that hurt all vocalists."
  },
  {
    "id": "AUD-006",
    "title": "Keyboard player cannot hear two vocalists in in-ears",
    "category": "Audio",
    "equipment": [
      "Allen & Heath ME-1",
      "Personal monitor / IEM",
      "dLive S5000"
    ],
    "status": "workaround",
    "date": "2026-12-22",
    "summary": "At UCity, Keys could hear bass, drums and one vocalist, but two voices were missing from the ME-1 personal monitor. Correct source assignment and level/pan changes restored audibility.",
    "symptoms": [
      "Only the keyboard player's in-ear mix was reported to be affected; bass, drums and one vocalist were audible.",
      "Other musicians could hear the keyboard player.",
      "The player deliberately wore the right earpiece only to hear the house with the other ear.",
      "The correct sources were assigned and the vocals were panned right; high channel/master settings were needed to hear them."
    ],
    "diagnosis": "The missing microphones required correct ME-1 key/source assignment. The rightward pan was intentional, not proof of failed headphones. Audibility was restored, but safe listening level, channel map, upstream patch and whether both ears work have not yet been verified.",
    "steps": [
      "Confirm who is affected and which sources are missing. If only one ME-1 lacks the sources while the others receive them, start at that player's unit; do not change house faders or preamps.",
      "Lower the ME-1 Master Level and Local Mic before changing source assignments, rewiring or recalling a preset. Check the selected numbered key and its display name.",
      "Hold Shift and press Group to enter Setup; choose Key Setup / Source with the rotary, select the intended numbered key, then choose the correct incoming microphone source. Check against a known-good player or verified channel map; do not guess from the label alone. Exit using Group.",
      "Choose the repaired vocal key. Confirm Mute is off, listen and turn the Level/Pan rotary to adjust that source gradually. Press and turn the rotary to adjust pan; prefer both earphones and centered vocals. If a group is selected, inspect its member sources and levels too.",
      "Rebalance competing instruments before increasing the entire mix. Use two well-fitting earpieces at low comfortable level and cautiously blend stage ambience with Local Mic instead of leaving an ear uncovered. Master Level changes the entire program mix, not just the missing vocal; Local Mic has its own level and is not shown on the program meter.",
      "Verify the actual keyboard player's mix and the FOH mix. During a quiet rehearsal, check both headphone outputs/earpieces if needed, review peaks and limiter, and store an agreed starting preset without overwriting someone else's mix."
    ],
    "safety": "The observed right-ear/high-volume workaround restored audio but is NOT a recommended normal listening arrangement. One uncovered ear can encourage excessive monitor volume. Lower Master before testing; keep both ears protected, avoid clipping and use the lowest useful level. A limiter or meter does not certify safe sound pressure at the ear. Never raise preamps or repatch shared ME outputs merely to fix one player.",
    "sources": [
      {
        "label": "Allen & Heath ME-1 operating and setup guide",
        "url": "https://support.allen-heath.com/hc/en-gb/articles/40901208174481-ME-1-Getting-Started-Guide"
      },
      {
        "label": "Allen & Heath ME-1 PDF user guide",
        "url": "https://www.allen-heath.com/content/uploads/2023/06/ME-1-User-Guide-AP8997_3.pdf"
      },
      {
        "label": "Shure: why both in-ear monitors should be worn",
        "url": "https://help.shure.com/en-US/insights/fact-vs-fiction-tim-vear-explodes-audio-myths-2"
      },
      {
        "label": "CDC/NIOSH: hearing conservation for musicians",
        "url": "https://www.cdc.gov/niosh/bulletin/2015/musicians-hearing-loss.html"
      },
      {
        "label": "Allen & Heath: ME-1 ambient microphone",
        "url": "https://support.allen-heath.com/hc/en-gb/articles/4403298301457-ME-1-Can-I-talk-directly-to-the-other-performers"
      }
    ],
    "images": [
      "me1-keys"
    ],
    "tags": [
      "keys keyboard singer vocalists missing singers missing vocals in ears iem personal mixer me1 me-1 mic assignment channels only one"
    ],
    "priority": "high"
  }
];

