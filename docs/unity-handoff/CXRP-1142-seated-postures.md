# CXRP-1142 follow-up: seated postures (variety for every seated scene)

Until now each body had one seated posture: every seated loop and every `_Seated` clip sat on the same base
(upright, hands on the thighs). With many seated clips in a scenario, patients looked alike and repetitive.

This delivery gives every avatar **five seated postures**, with idle, listening, talking and emotion versions of each.
They all sit on the same 45 cm seat as the existing seated library, so a crossfade between any two of them is a
natural shift in the chair.

## What's new

Each avatar gets an `Animations\Postures\` folder: 239 clips in all (65 Idle, 65 Listen, 40 Talk, 40 Worried, 29 Sad) plus a `postures_manifest.json` per avatar. Nothing in
`Loops\` or `LibraryV1\` changes.

### Postures

| Posture | Reads as | Body |
|---|---|---|
| `Upright` | Neutral: today's seated pose | the delivered base, hands on the thighs |
| `LeanIn` | Engaged or worried: leaning toward the speaker | chest about 30° forward, hands toward the knees |
| `SitBack` | Settled, at ease | about 14° back, hands further up the thighs |
| `HandsInLap` | Contained, waiting | hands resting together over the lap, knees closer |
| `KneesTogether` (women) / `KneesWide` (men) | Closed and modest / open, forearms toward the knees | knees 10 cm or 34 cm apart |

Women: Camila, Carter, Maya, NpcFamily01, NpcGuardianJayden, NpcNurse01. Men: Kevin, BaldGuy, Harold, Jayden, Tyler,
NpcGuardianMaya, NpcPhysician01.

### Versions of each posture

| Version | Source | Length |
|---|---|---|
| `Idle` | The body's StandIdle loop seated on the posture: posture shifts, glances, breathing. **Jayden and Maya** fidget, as in their `SitIdle`. | 15–29 s |
| `Listen` | The calm idle (calm for the teens too), gaze held toward the speaker and small nods, as `SitListen` | 15–23 s |
| `Talk` | The body's StandTalk gestures, seated on the posture | 25–32 s |
| `Worried` | The body's `AD_emotion_worried`, seated on the posture | 29 s |
| `Sad` | The body's `AD_emotion_sad_stand`, seated on the posture | 28 s |

NPCs get `Idle` and `Listen` only: they have no talk or emotion sources.

### Naming

`<Name>_Sit<Posture>_<Version>.fbx`, for example `Kevin_SitLeanIn_Worried.fbx` and `NpcNurse01_SitHandsInLap_Listen.fbx`.
Patients use their name and NPCs their folder name, as in `Loops\`.

### Strength: your layer-weight idea, baked in

Each version is the source clip laid onto the posture at a **strength** between 0 and 1: how much of the source's
chest, head and arm motion goes on. Every clip was tried from a natural strength downward (Talk 0.8, Worried 0.7,
Sad 0.8, Idle 0.8) until the arms stayed clear of the legs and torso. The manifest records the strength used. A lower
number means a calmer version: the motion was toned down to fit the seated body, not dropped.

These are baked clips, not runtime layers. Play one per seated state, exactly as `Loops\`.

### Manifest (`postures_manifest.json`, one per avatar)

One entry per delivered clip:
- `file`, `posture`, `layer` (the version), `strength`;
- `arm_overlap_cm` (the deepest an arm goes into the legs or torso), `seconds_over_2_5cm`, `leg_overlap_cm`,
  `loop_gap_cm`.

Use it to build the Animator states, or to let the director pick a posture by emotion (suggested: worried → LeanIn,
guarded or waiting → HandsInLap or KneesTogether, calm or relieved → SitBack, neutral → Upright).

## Not delivered: 11 Sad versions

On some bodies the sad clip drops the hands into the thighs. Even at strength 0.3 they went more than 2.5 cm in for
over half a second, and below 0.3 the clip no longer reads as sad. They are not in the folder:

| Avatar | Missing Sad versions |
|---|---|
| Kevin | Upright, SitBack |
| Carter | Upright, SitBack, KneesTogether |
| BaldGuy | Upright, SitBack |
| Harold | Upright, KneesWide |
| Tyler | Upright, SitBack |

For sad in those postures, use LeanIn or HandsInLap Sad, or the existing `AD_emotion_sad_stand_Seated`.

## Checked against your rules (all 239 clips)

| Rule | Result |
|---|---|
| Seamless | hands gap 0.00 cm on every clip; the largest one-frame jump is ≤ 2.4 cm (a gesture) |
| Pelvis on the seat | hips move ≤ 0.5 cm, on the same 45 cm seat as the rest of the seated library |
| Feet don't slide | ≤ 0.1 cm |
| Arms within ~45 cm of the body | widest hand or elbow 42 cm from the midline (Tyler_SitKneesWide_Worried); idles ≤ 31 cm |
| Hands and elbows clear of the legs and body | ≤ 2.5 cm, or ≤ 3 cm for at most 0.5 s (a hand settling on the thigh) |
| Clothes | at most 14 skin vertices under a garment (Npc-physician-01 LeanIn, 2.9 cm); Carter's 16–17 under the hidden canvas shoes, as in her loops |

## Character fit
- Talk and Idle come from each body's delivered stand loops, so **Harold's** slower pace (1.3x) and calmer motion
  (75%) and **Tyler's** guarded left arm carry over.
- Worried and Sad come from LibraryV1, without that styling (as the `_Seated` library clips).

## Format (as `Loops\`)
- FBX on the avatar's own CC4 skeleton, Reset Bone Scale, 30 fps, one clip per file.
- **Play from frame 0** (no T-pose frame). The last frame meets frame 0. Loop Time on.
- No face or blendshape curves. The face stays with your face system.
- Import: Humanoid with the avatar's own Avatar, as the loops.
- Posture to posture: a 0.4–0.6 s crossfade. The pelvis is on the same seat in every posture; the hands and chest move.

## Please check on the Quest
1. Kevin and Camila: one scene cycling Upright → LeanIn → SitBack → HandsInLap (Idle) with 0.5 s crossfades. Do the
   shifts read as natural?
2. LeanIn Talk and HandsInLap Listen: the two most likely defaults for an anxious patient.
3. Harold's and Carter's SitBack: the recline is mild (no backrest contact is modelled). Tell us if your chair needs
   more lean, or if a back touches the chair.
4. NPC background idles: five postures each. Does a waiting room feel less cloned?

The source of the clips, the strength search and the checks are in `blender-pipeline` (`tools/spikes/postures_1210.py`,
`tools/seat_pose.py`, `tools/seated_variant.py`).
