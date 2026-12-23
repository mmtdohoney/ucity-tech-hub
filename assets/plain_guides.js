// Plain-language first steps. Original procedures, safety warnings and sources
// remain available; these are not a replacement for the full verified guide.
window.UCITY_PLAIN_GUIDES = {
 'AUD-006': {
  title: 'Keys player can’t hear the singers in their in-ears',
  summary: 'Other musicians can hear the singers, but the keyboard player is missing two voices.',
  steps: [
   'Check whether the missing voices work in another musician’s in-ears. If they do, start at the Keys ME-1, not the main soundboard.',
   'Turn down Master Level and Local Mic. Select the numbered button for the missing singer and check its name.',
   'Hold Shift and press Group. Open Key Setup / Source with the large knob. Choose the correct numbered button and microphone source using a verified channel list. Press Group to exit.',
   'Select the singer’s button. Check Mute is off. Turn Level/Pan slowly to adjust that singer; press and turn the knob to center the sound. Check individual group members if needed.',
   'Use both earphones at a low, comfortable level. Turn competing instruments down before raising the overall volume. Blend a little Local Mic for room sound if needed.',
   'Ask the player to confirm both singers are audible. Check the house mix is unchanged. Use the full instructions for further checks and saving a preset.'
  ]},
 'AUD-108': {
  title:'One musician can’t hear someone in their in-ears',
  summary:'Find out whether the missing sound affects one musician or everyone on stage.',
  steps:[
   'Ask another musician whether they can hear the missing instrument or voice. Leave the house mix alone.',
   'On an ME-1, turn Master Level down. Check the correct numbered button, source, group members, Mute, Level and Pan.',
   'Compare with a working ME-1. If everyone is missing the same source, ask the lead tech to check the shared ME output routing.',
   'If the monitor is controlled from the soundboard instead, select that musician’s exact monitor mix (Aux) and check the source’s send and assignment. Do not select Main/LR.',
   'Check both earpieces and confirm at a comfortable volume.'
  ]},
 'AUD-117': {
  title:'Nothing plays in an ME-1 in-ear mixer',
  summary:'Find out if the mixer is receiving audio or if the problem is the earphones.',
  steps:[
   'Turn down Master Level and Local Mic. Are other ME-1 stations working?',
   'Check the mixer display, power and cable connection. Select a known working source, check Mute and Solo, and look for a moving meter.',
   'Meter moves but no sound? At low volume, check the stereo headphone plug, try known-good earphones or the other headphone socket.',
   'No meter activity? Check the incoming ME cable and power. Do not unplug a shared feed.',
   'If all stations are affected, ask the lead tech to trace the ME feed from the dLive.'
  ]},
 'AUD-118': {
  title:'In-ears are too loud or one side is silent',
  summary:'Check whether the issue is the mix balance, the earphones, or the volume.',
  steps:[
   'Turn down Master Level and Local Mic. Ask whether one earphone failed or was intentionally removed.',
   'Wear both well-fitting earphones. Select the voice, press and turn Level/Pan toward the center, and listen at low volume.',
   'If one ear stays silent, try a known-good stereo headset or the other headphone socket at low volume.',
   'For room awareness, blend in the Local Mic gradually. Lower louder instruments in the mix instead of turning everything up.',
   'If it is still too loud or difficult to hear, stop and ask for help checking the fit, routing and limiter.'
  ]},
 'AUD-120': {
  title:'In-ears sound distorted or too quiet',
  summary:'Find out whether one source or the whole personal mix is causing the problem.',
  steps:[
   'Lower Master Level. Use both earphones and check at rehearsal.',
   'Select the problem source and watch its meter. Use Solo only briefly at low volume; turn Solo off afterward.',
   'If all sources sound clear separately but distort together, lower the individual sources or use Shift + the large knob (Trim All).',
   'If that source sounds distorted elsewhere too, ask the lead tech to check its input signal.',
   'Check the stereo plug, earphone fit, Master EQ and limiter. Do not turn up the mix to overpower distortion.'
  ]},
 'AUD-121': {
  title:'Can’t hear a singer or instrument in the house speakers',
  summary:'The audience cannot hear one source, but other sounds are working.',
  steps:[
   'Confirm the missing sound is in the house speakers, not in-ears or livestream. Ask the musician to play or sing.',
   'On the dLive S5000, select Main/LR (the house mix) and the correct channel. For stereo keys, check both sides. Look for a moving input meter and listen with PAFL at a safe headphone level.',
   'No meter or sound? Check the instrument or mic, its power/mute, cable, DI box, stage socket and selected input. Do not crank Gain.',
   'Meter moves? Check channel Mute, fader, gate and any group/DCA mutes or levels. A DCA controls levels; an audio group carries sound.',
   'Check that the channel reaches Main/LR through its intended route, directly or through the correct audio group. Do not turn on both paths blindly.',
   'Restore a modest level, listen to the house, clear PAFL and check the stream and in-ears still work.'
  ]},
 'AUD-122': {
  title:'A singer or instrument is missing on the livestream',
  summary:'The audience in the room hears the source, but people online cannot.',
  steps:[
   'Listen to the actual stream using headphones. Compare it with the house mix and the input meter.',
   'Find the soundboard mix feeding the stream. Check its meter and the missing source’s send, mute and routing (see full steps for the different mix types).',
   'If the sound is in that mix, follow the existing feed to the ATEM or encoder. Check its audio meter, mute and selected input.',
   'Fix only the missing source’s stream path. If the whole stream is silent, trace the stream feed instead.',
   'Listen to the stream again and confirm the house and in-ears are unchanged.'
  ]},
 'AUD-123': {
  title:'No sound from any house speakers',
  summary:'The whole room is silent, so check the shared sound path rather than each channel.',
  steps:[
   'Ask for one quiet, known-good sound. Check its input meter and PAFL (headphone listen).',
   'Select Main/LR. Check the main meter, mute and fader, then the shared groups and DCAs.',
   'If Main/LR has signal, check the actual house output or matrix meter, mute and system status.',
   'If you find a power, fault or protection warning, contact the lead tech. Do not open equipment or bypass protection.',
   'Before restoring audio, turn levels down, warn the team and bring sound back gradually. Check both sides of the room.'
  ]},
 'AUD-101': {
  title:'Mic is silent even though its fader is up',
  summary:'Check whether sound is reaching the channel before turning anything up.',
  steps:[
   'Check the mic or transmitter is on and not muted.',
   'Find the correct channel. Look for a moving input meter and check the selected input.',
   'Check the channel Mute and group/DCA mutes.',
   'Use PAFL to listen in headphones. If the input works, check where it is sent (house or monitor mix).',
   'At rehearsal, swap one cable or mic at a time with a known-good one.'
  ]},
 'AUD-001': {
  title:'Only one singer can be heard on the livestream',
  summary:'The stream is missing singers. First check whether the room sounds normal.',
  steps:[
   'Listen to the real stream and compare with the house speakers.',
   'Find the exact mix that feeds the stream (Aux, Matrix, Group or Main/LR).',
   'If it is an Aux, select that mix and check each singer’s send and assignment.',
   'At the ATEM, check its audio inputs for an unintended camera mic, duplicate audio or a missing stereo side.',
   'Check the real stream after each change.'
  ]},
 'AUD-002': {
  title:'Singer cuts out or distorts on loud notes',
  summary:'The singer sounds fine until singing loudly.',
  steps:[
   'Find the correct channel. Watch the input meter during a loud chorus.',
   'If wireless, check the transmitter, receiver and RF signal.',
   'Check whether the gate is closing on the voice.',
   'Watch how much the compressor turns down the loud notes and check its output gain.',
   'During rehearsal, compare one processing change at a time.'
  ]},
 'AUD-003': {
  title:'Pastor’s headset crackles when they move',
  summary:'Crackling follows movement of the head or body.',
  steps:[
   'During rehearsal, listen while gently moving the headset and cable.',
   'Check the connector and the cable where it bends.',
   'Try a known-good microphone or transmitter, one at a time.',
   'Write down which swap fixes the crackle.'
  ]},
 'AUD-004': {
  title:'Voices echo or sound too roomy on the livestream',
  summary:'Check whether the stream is getting two copies of the sound or too much reverb.',
  steps:[
   'Listen to the real stream and compare with the house.',
   'Check that the ATEM is receiving just the intended audio feed.',
   'Check the amount of vocal reverb sent to the stream mix.',
   'Adjust only the source of the problem. Listen to the stream again.'
  ]},
 'AUD-005': {
  title:'A microphone rings or squeals during worship',
  summary:'Find the microphone causing feedback before changing the whole mix.',
  steps:[
   'Identify the mic and where the feedback starts.',
   'Check its direction and how close it is to speakers or monitors.',
   'Check input gain and monitor levels.',
   'Once isolated, use PAFL/RTA (headphone listening and frequency display) to identify the problem frequency and adjust EQ carefully.'
  ]},
 'SLD-115': {
  title:'Stage confidence screen shows the background instead of lyrics',
  summary:'The stage screen shows the projector view after adding an intro or background slide.',
  steps:[
   'In Show view, right-click the background or intro slide itself.',
   'Choose Add Action → Stage. If the slide already has a Stage action, choose Edit Action: Stage instead.',
   'Under Stage Layouts, find Confidence. Select Lyrics, not Projector or No Change. Leave other screens alone.',
   'When safe, click that slide and then the first lyric slide. Ask someone on stage to confirm the lyrics appear.',
   'Check the projector and livestream still look right. Test the next song too; another slide may change the layout again.',
   'If the screen is blank, shows the desktop or Lyrics is missing, open the related confidence-screen guide (SLD-110).'
  ]},
 'SLD-110': {
  title:'Stage confidence screen is blank or shows the wrong thing',
  summary:'The screen facing the musicians is not showing the expected content.',
  steps:[
   'If the screen shows the projector after a background slide, start with the related guide SLD-115.',
   'If it is blank, has no signal or shows the desktop, check the physical connection and Screens → Configure Screens → Stage/Confidence output.',
   'If that assignment is right, check the Lyrics layout under Screens → Edit Layouts. Do not delete or change a working layout without a backup.',
   'Check the actual stage screen, projector and stream separately.'
  ]},
 'SLD-104': {
  title:'Projector is black but slides look normal on the Mac',
  summary:'The slide preview works, but the audience screen is blank.',
  steps:[
   'Check the projector input and cable.',
   'On the Mac, check Displays and identify the correct extended screen.',
   'In ProPresenter, open Screens → Configure Screens and check the Projector hardware output.',
   'Try a safe test slide and check the audience screen. Leave the working stream output alone.'
  ]},
 'VID-001': {
  title:'Lyrics aren’t showing over the livestream camera',
  summary:'The camera works but the words at the bottom of the live video are missing.',
  steps:[
   'On the Mac, open System Settings → Displays. Set BMD HDMI to Extended Display.',
   'In ProPresenter, open Screens → Configure Screens → Lower Thirds → Hardware. Set Output to BMD HDMI, 1920 × 1080, Output Target Full.',
   'Check Lower Thirds Screen Color is green. In Screens → Edit Looks, enable Slide, disable Media, and choose the Lower Thirds theme.',
   'Click a lyric slide. ATEM input 4 should show green with words near the bottom.',
   'Keep a working camera on Program (the live output). Press KEY 1 ON to put the words over it.',
   'Check the live output. Turn KEY 1 OFF if it covers the camera. See the full steps if BMD HDMI is missing.'
  ]},
 'VID-002': {
  title:'Pastor camera is black on the ATEM',
  summary:'The close-up camera is missing; keep the wide-stage camera live while checking.',
  steps:[
   'Keep the working stage camera on Program (the live output).',
   'Check the pastor camera and trace its HDMI cable.',
   'Try the cable in an available, known-good ATEM input. Input 5 worked in our previous test.',
   'Check the picture in Preview before switching it live.',
   'Later, test input 2 separately with a known-good camera and cable.'
  ]},
 'VID-003': {
  title:'Turn on livestream lyrics without the iPad',
  summary:'Use the buttons on the ATEM itself to switch the existing lyric overlay on or off.',
  steps:[
   'Keep the intended camera on Program (the live output).',
   'Find KEY 1 near the upper-right of the ATEM Mini Extreme ISO.',
   'Press KEY 1 ON and check the live picture.',
   'Press KEY 1 OFF if the overlay blocks the camera or does not work.'
  ]},
 'VID-004': {
  title:'TV says “Check TX’s input signal”',
  summary:'The device sending video to the TV may not be receiving a picture.',
  steps:[
   'Check the source is showing a picture before unplugging anything.',
   'Trace the transmitter (TX) and receiver (RX). Check their power and link lights.',
   'Check the relevant HDMI plug is seated. Note which socket you checked.',
   'During downtime, test each cable and the extender pair separately.'
  ]},
 'LGT-001': {
  title:'A back-wall light flickers or makes noise',
  summary:'Isolate the troublesome light without shutting down the rest of the stage.',
  steps:[
   'Find the physical light that flickers or makes noise.',
   'Use its existing group or saved control to turn off the affected zone.',
   'Later, test fixtures one at a time with the lead tech and note the fixture ID.',
   'Arrange inspection if the noise or flicker returns.'
  ]},
 'LGT-002': {
  title:'Stage lights make the projector hard to see',
  summary:'Light spilling onto the projector screen washes out the words.',
  steps:[
   'Find which light is hitting the screen.',
   'Check whether it belongs to the house, pillar, wash or moving-light group.',
   'Turn down only that group or light. Watch the screen as you adjust.',
   'Note the fixture or group that worked. Keep walkways and house lighting safe.'
  ]},
 'VID-201': {
  title:'Start OBS on the correct YouTube service',
  summary:'Make sure OBS is connected to the right scheduled Sunday service.',
  steps:[
   'In YouTube Studio → Create → Go Live → Manage, find the correct title, date, time zone and visibility.',
   'In OBS, choose Manage Broadcast → Select Existing Broadcast. Pick the exact same service.',
   'Check the camera preview and audio meters; test before going live when possible.',
   'Verify the public watch page. If already live, coordinate corrections so the shared link is not lost.'
  ]},
 'VID-204': {
  title:'OBS shows audio levels but the livestream is silent',
  summary:'Audio may reach OBS without being sent to viewers.',
  steps:[
   'Listen to the actual YouTube stream on another device with headphones.',
   'In the OBS Audio Mixer, check the intended source and whether it is muted.',
   'Open Advanced Audio Properties and check the audio track selected for streaming.',
   'Compare OBS monitoring with YouTube playback to find where the sound stops.'
  ]},
 'VID-207': {
  title:'OBS is streaming but YouTube still says waiting',
  summary:'OBS may be sending video before YouTube has started the public broadcast.',
  steps:[
   'Confirm OBS is connected to the correct scheduled event or stream key.',
   'Open YouTube Live Control Room. Check the preview and connection.',
   'If auto-start is off, choose Go Live on the correct event when ready.',
   'Verify the public watch page and visibility on another device.'
  ]}
};
