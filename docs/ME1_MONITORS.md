# UCity stage monitoring — Allen & Heath ME-1

## Confirmed equipment and incident

**December 22, 2026 — Keys station (AUD-006).** The keyboard player's ME-1 reproduced drums, bass and one singer, but two vocalists were missing. Other musicians could hear Keys. Assigning the correct microphone sources and changing levels/pan made the vocalists audible. The player deliberately wore only the right earpiece to hear the room through the other ear; rightward panning and higher levels were a temporary workaround, not evidence of an earphone failure or a recommended monitoring arrangement. Final levels, the limiter, the exact input/ME output patch and complete key map have not been verified.

![Keys ME-1 at UCity](../assets/images/me1-keys.webp)

## What the controls do

| Control | What to check |
| --- | --- |
| Numbered keys 1–16 | Select a locally assigned source or group, from the incoming channels. Check the displayed name against the verified source list. |
| Level/Pan rotary | Rotate for the selected source's level; press while turning for mono pan or stereo balance. Group member pans are adjusted within the group, not on its group master. |
| Mute / Solo / Group | Mute only affects this personal mixer; Solo isolates a selection for diagnosis; Group lets the musician inspect member levels. If a source also belongs to a group, check the group master. |
| Master Level knob | Program mix listening volume; not the separate ambient mic. The displayed meter is before this physical knob. |
| Local Mic knob | Adds nearby room/stage sound only to the local stereo output. Independent of Master Level and not shown on its meter. Start at minimum; it is not intercom or a substitute for hearing protection. |
| Master button | Access the master EQ and limiter. |
| Shift + rotary | Trim multiple mix levels. Carefully reduce a hot mix; relative balance can change if a level reaches its limit. |
| Shift + Group | Enter setup. Key Setup lets an authorized operator assign a key's source/name/preset mode. Group exits setup; Master goes back a menu. |
| Shift + Recall | Store mode. Select an authorized slot, inspect the name, then confirm with that key only if it is intended to be overwritten. A protected or occupied slot should not be overwritten. |

## First checks

1. Ask whether the source is missing from one player or the whole band. Protect the working house and stream mixes.
2. Turn **Master Level and Local Mic down** before source changes, plug swaps, Solo or preset recalls. Do not test with a high master.
3. On the player's ME-1 select the relevant source, verify its name, assignment, mute, meter and group master, then adjust the source with the rotary. If the source is absent, confirm the actual key assignment in Setup. Use known-good channel identification; names are not proof of the right socket.
4. Prefer two well-fitting earpieces. Center mono vocals initially; check true stereo sources and use tasteful pan to separate sources once both ears work. Add a small amount of Local Mic if room awareness is needed.
5. If a source is already present and too quiet, reduce competing levels before increasing overall listening volume. If the pre-master meter warns **PK!** (near clipping), reduce source levels or Trim All; a louder Master Level does not fix an overloaded digital mix. Keep volume conservative; ear-level exposure cannot be determined from this meter.
6. If all ME-1s miss the same input, check the actual dLive ME feed/patch and distribution with the authorized tech after rehearsal. The ME-1 is a local mixer, not necessarily a dLive Aux. Only use Aux send instructions for a verified console-fed monitor mix.
7. Verify the musician's actual listening result; return to the working FOH mix if any console inspection was needed.

## Prevent recurrence

- At quiet rehearsal, identify the exact physical microphone sources and make a verified key map for each station. Record the intended role, actual source channel/name, key number and group membership. Do not assume the keyboard station has the same assignments as other players.
- Label keys consistently; use fixed sources for critical vocals where appropriate. Document any Auto Mode keys; assignments can refresh after reconnection.
- Save an agreed starting mix in a designated preset slot. Presets retain source/name assignments, group membership and channel level/pan/mutes; **Master Level, Local Mic, master EQ, limiter and Solo state are not recalled.** Keep a separate configuration backup when authorized.
- Involve the musician in balancing their mix at soundcheck. A limiter can help prevent unexpected peaks but does not establish safe in-ear sound pressure; consider professional exposure measurement and hearing assessment.
- Do not factory-reset, bulk recall, rotate shared patches, or increase preamps to compensate for one person's monitor.

## Related guides

- [AUD-006 — Keys vocal incident](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-006)
- [AUD-108 — Missing monitor channel](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-108)
- [AUD-117 — ME-1 silent](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-117)
- [AUD-118 — One ear or excessive volume](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-118)
- [AUD-119 — Assignments and presets](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-119)
- [AUD-120 — Clipping or quiet mix](https://mmtdohoney.github.io/ucity-tech-hub/#guide/AUD-120)

Official references: [ME-1 setup and operation](https://support.allen-heath.com/hc/en-gb/articles/40901208174481-ME-1-Getting-Started-Guide), [ME-1 manual PDF](https://www.allen-heath.com/content/uploads/2023/06/ME-1-User-Guide-AP8997_3.pdf), [Shure on using both ears](https://help.shure.com/en-US/insights/fact-vs-fiction-tim-vear-explodes-audio-myths-2), [CDC/NIOSH hearing conservation](https://www.cdc.gov/niosh/bulletin/2015/musicians-hearing-loss.html).
