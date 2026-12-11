# CXRP-1142 follow-up: seated postures (variety for every seated scene)

Until now each body had one seated posture: every seated loop and every `_Seated` clip sat on the same base
(upright, hands on the thighs). With many seated clips in a scenario, patients looked alike and repetitive.

This delivery gives every avatar **eight seated postures**, with idle, listening, four talking and two emotion versions
of each. They all sit on the same 45 cm seat as the existing seated library, so a crossfade between any two of them is
a natural shift in the chair.

## What's new

Each avatar gets an `Animations\Postures\` folder: **579 clips in all** plus a `postures_manifest.json` per avatar.

| Version | Clips |
|---|---|
| Idle | 104 |
| Listen | 104 |
| Talk, Talk2, Talk3, Talk4 | 64 each |
| Worried | 64 |
| Sad | 51 |

- **Patients:** up to 64 clips each.
- **NPCs:** 16 each.
- Nothing in `Loops\` or `LibraryV1\` changes.

### Postures

| Posture | Reads as | Body |
|---|---|---|
| `Upright` | Neutral: today's seated pose | the delivered base, hands on the thighs |
| `LeanIn` | Engaged or worried: leaning toward the speaker | chest about 30° forward, hands toward the knees |
| `SitBack` | Settled, at ease | about 14° back, hands further up the thighs |
| `HandsInLap` | Contained, waiting | hands resting together over the lap, knees closer |
| `KneesTogether` (women) / `KneesWide` (men) | Closed and modest / open, forearms toward the knees | knees 10 cm or 34 cm apart |
| `Slouch` | Disengaged, bored, slumped | pelvis rolled back 12° and slid 4 cm forward, legs further out, head kept level. Best for the teens. |
| `AnklesCrossed` | Polite, composed | the left ankle crossed in front of the right, both feet down |
| `LegsCrossed` | Relaxed, or guarded with crossed legs | right thigh over the left knee, right foot hanging, hands on the knee. Crossed higher on the heavier men (Kevin, Tyler) so the legs don't pass through each other. |

Women: Camila, Carter, Maya, NpcFamily01, NpcGuardianJayden, NpcNurse01. Men: Kevin, BaldGuy, Harold, Jayden, Tyler,
NpcGuardianMaya, NpcPhysician01.

### Versions of each posture

| Version | Source | Length |
|---|---|---|
| `Idle` | The body's StandIdle loop seated on the posture: posture shifts, glances, breathing. **Jayden and Maya** fidget, as in their `SitIdle`. | 15–29 s |
| `Listen` | The calm idle (calm for the teens too), gaze held toward the speaker and small nods, as `SitListen` | 15–23 s |
| `Talk` | The body's StandTalk gestures, seated on the posture | 25–32 s |
| `Talk2`, `Talk3`, `Talk4` | **New gesture styles:** three different conversation segments of BEAT motion capture (natural conversational gestures), fitted to each body and seated on the posture. Rotate them so a long consultation doesn't loop one talk clip. | 20 s (Harold 26 s) |
| `Worried` | The body's `AD_emotion_worried`, seated on the posture | 29 s |
| `Sad` | The body's `AD_emotion_sad_stand`, seated on the posture | 28 s |

NPCs get `Idle` and `Listen` only: they have no talk or emotion sources.

### Naming

`<Name>_Sit<Posture>_<Version>.fbx`, for example `Kevin_SitLeanIn_Worried.fbx`, `Maya_SitSlouch_Talk3.fbx` and
`NpcNurse01_SitLegsCrossed_Listen.fbx`. Patients use their name and NPCs their folder name, as in `Loops\`.

### Strength: your layer-weight idea, baked in

Each version is the source clip laid onto the posture at a **strength** between 0 and 1: how much of the source's
chest, head and arm motion goes on. Every clip was tried from a natural strength downward (talk 0.8, worried 0.7,
sad 0.8, idle 0.8) until the arms and legs stayed clear of the body. The manifest records the strength used. A lower
number means a calmer version: the motion was toned down to fit the seated body, not dropped.

These are baked clips, not runtime layers. Play one per seated state, exactly as `Loops\`.

### Manifest (`postures_manifest.json`, one per avatar)

One entry per delivered clip:
- `file`, `posture`, `layer` (the version), `strength`;
- `arm_overlap_cm` (the deepest an arm goes into the legs or torso), `seconds_over_2_5cm`, `leg_overlap_cm`,
  `loop_gap_cm`.

Use it to build the Animator states, or to let the director pick a posture by emotion. Suggested:

| Emotion | Postures |
|---|---|
| worried | LeanIn, HandsInLap |
| guarded or waiting | HandsInLap, KneesTogether, LegsCrossed |
| calm or relieved | SitBack, LegsCrossed |
| neutral | Upright, AnklesCrossed |
| disengaged | Slouch |
| engaged | LeanIn, KneesWide |

## Not delivered: 13 Sad versions

On some bodies the sad clip drops the hands into the thighs. Even at strength 0.3 they went more than 2.5 cm in for
over half a second, and below 0.3 the clip no longer reads as sad. They are not in the folder:

| Avatar | Missing Sad versions |
|---|---|
| Kevin | Upright, SitBack |
| Carter | Upright, SitBack, KneesTogether |
| BaldGuy | Upright, SitBack |
| Harold | Upright, KneesWide, Slouch, AnklesCrossed |
| Tyler | Upright, SitBack |

For sad in those postures, use the LeanIn, HandsInLap or LegsCrossed Sad versions, or the existing
`AD_emotion_sad_stand_Seated`.

## Checked against your rules (all 579 clips)

| Rule | Result |
|---|---|
| Seamless | hands gap 0.00 cm on every clip; the largest one-frame jump is ≤ 2.4 cm (a gesture) |
| Pelvis on the seat | hips move ≤ 0.5 cm, on the same 45 cm seat as the rest of the seated library |
| Feet don't slide | ≤ 0.1 cm (LegsCrossed: the hanging foot moves with the leg, as it should) |
| Arms within ~45 cm of the body | widest hand or elbow 42 cm from the midline (Tyler_SitKneesWide_Worried) |
| Hands and elbows clear of the legs and body | ≤ 2.5 cm, or ≤ 3 cm for at most 0.5 s (a hand settling on the thigh) |
| Legs clear of each other (crossed legs) | ≤ 3 cm (thigh resting on knee) |
| Clothes | at most 14 skin vertices under a garment, ≤ 2.9 cm; Carter's 16–17 under the hidden canvas shoes, as in her loops |

## Character fit
- Talk, Talk2–4 and Idle come from each body's delivered stand loops or carry the same styling: **Harold's** slower pace
  (1.3x) and calmer motion (75%), and **Tyler's** guarded left arm.
- Worried and Sad come from LibraryV1, without that styling (as the `_Seated` library clips).

## Format (as `Loops\`)
- FBX on the avatar's own CC4 skeleton, Reset Bone Scale, 30 fps, one clip per file.
- **Play from frame 0** (no T-pose frame). The last frame meets frame 0. Loop Time on.
- No face or blendshape curves. The face stays with your face system.
- Import: Humanoid with the avatar's own Avatar, as the loops.
- **Posture to posture:** a 0.4–0.6 s crossfade. The pelvis is on the same seat in every posture; the hands and chest
  move.
- **Into or out of the crossed-leg postures:** use a longer 0.8–1.0 s crossfade, because a leg has to lift. Check this
  one for legs passing through each other mid-blend.

## Please check on the Quest
1. Kevin and Camila: one scene cycling Upright → LeanIn → SitBack → HandsInLap → LegsCrossed (Idle). Do the shifts read
   as natural?
2. LeanIn Talk and HandsInLap Listen: the two most likely defaults for an anxious patient. Talk2–4 against Talk: are
   the new gesture styles better or worse?
3. Slouch on Jayden and Maya. SitBack and Slouch on Harold and Carter: no backrest contact is modelled. Tell us if a
   back goes into your chair.
4. NPC background idles: eight postures each. Does a waiting room feel less cloned?

The source of the clips, the strength search and the checks are in `blender-pipeline`:
`tools/spikes/postures_1210.py`, `tools/seat_pose.py`, `tools/seated_variant.py` and `tools/spikes/beat_talk_1210.py`.
