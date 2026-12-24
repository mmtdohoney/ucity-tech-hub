/* Curated task collections: names describe what a volunteer is trying to do,
 * not just the device. A guide can appear in more than one collection. */
window.UCITY_GUIDE_PATHS=[
 {id:'audio-room',category:'Audio',label:'Sound in the room',ids:'AUD-121 AUD-123 AUD-101 AUD-124 AUD-125 AUD-126 AUD-128 AUD-113 AUD-114'},
 {id:'audio-monitor',category:'Audio',label:'In-ears & monitors',ids:'AUD-006 AUD-108 AUD-117 AUD-118 AUD-119 AUD-120 AUD-127'},
 {id:'audio-mics',category:'Audio',label:'Microphones & wireless',ids:'AUD-003 AUD-005 AUD-101 AUD-102 AUD-103 AUD-104 AUD-105 AUD-106 AUD-107 AUD-115 AUD-116'},
 {id:'audio-processing',category:'Audio',label:'Mixing & sound quality',ids:'AUD-002 AUD-109 AUD-111 AUD-112 AUD-122 AUD-001 AUD-004 AUD-110 AUD-125 AUD-127'},
 {id:'audio-dlive',category:'Audio',label:'Learn the dLive console',ids:'AUD-129 AUD-130 AUD-131 AUD-132 AUD-133 AUD-126 AUD-125 AUD-136 AUD-138 AUD-137 AUD-147'},
 {id:'audio-routing',category:'Audio',label:'Mixes, sends & routing',ids:'AUD-135 AUD-134 AUD-125 AUD-127 AUD-124 AUD-121 AUD-122 AUD-108 AUD-143 AUD-144'},
 {id:'audio-maintenance',category:'Audio',label:'Save settings & tech lead reference',ids:'AUD-139 AUD-140 AUD-141 AUD-148 AUD-142 AUD-143 AUD-144 AUD-145 AUD-146 AUD-147'},
 {id:'slides-sunday',category:'ProPresenter',label:'Build a Sunday playlist',ids:'SLD-201 SLD-202 SLD-203 SLD-204 SLD-205 SLD-208 SLD-211 SLD-212 SLD-215'},
 {id:'slides-edit',category:'ProPresenter',label:'Edit lyrics & slides',ids:'SLD-001 SLD-102 SLD-107 SLD-108 SLD-111 SLD-112 SLD-206 SLD-207 SLD-209 SLD-210 SLD-218'},
 {id:'slides-screens',category:'ProPresenter',label:'Projector & confidence screens',ids:'SLD-103 SLD-104 SLD-110 SLD-113 SLD-114 SLD-115 SLD-214 SLD-216 SLD-217'},
 {id:'slides-media',category:'ProPresenter',label:'Backgrounds, videos & timers',ids:'SLD-101 SLD-105 SLD-106 SLD-109 SLD-213 SLD-216'},
 {id:'video-camera',category:'Video',label:'Cameras & switcher',ids:'VID-002 VID-003 VID-101 VID-102 VID-104 VID-105 VID-108 VID-211'},
 {id:'video-lyrics',category:'Video',label:'Lyrics, TV & projector',ids:'VID-001 VID-003 VID-004 VID-103 VID-108 VID-213'},
 {id:'video-stream',category:'Video',label:'Livestream & OBS',ids:'VID-106 VID-107 VID-109 VID-110 VID-111 VID-112 VID-201 VID-202 VID-203 VID-204 VID-205 VID-206 VID-207 VID-208 VID-209 VID-210'},
 {id:'video-record',category:'Video',label:'Record & verify service',ids:'VID-209 VID-210 VID-211 VID-212'},
 {id:'lights-cues',category:'Lighting',label:'Create & run cues',ids:'LGT-003 LGT-103 LGT-104 LGT-105 LGT-110'},
 {id:'lights-fixtures',category:'Lighting',label:'Colors, positions & fixtures',ids:'LGT-101 LGT-102 LGT-106 LGT-108'},
 {id:'lights-room',category:'Lighting',label:'House lights & projector',ids:'LGT-002 LGT-107 LGT-108'},
 {id:'lights-faults',category:'Lighting',label:'Flickering or dark lights',ids:'LGT-001 LGT-101 LGT-104 LGT-106 LGT-109 LGT-110'}
].map(p=>({...p,ids:p.ids.split(' ')}));
