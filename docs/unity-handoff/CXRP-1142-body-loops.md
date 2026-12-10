# CXRP-1142: fitted body loops for every avatar: reply to Unity's 6 Dec handoff

## Ask 2 first: the head re-pack is already in your project

You committed it on 2026-11-29 as `d34a7ca3` ("reimport + rebuild all nine on CC4's head re-pack"), from our
2026-11-28 delivery (`head-repack-all-2026-11-28.md`). A dry run of our delivery against your `Avatars/` today shows
every model and texture file byte-identical to ours: Jayden, Maya, Harold, Tyler and the five NPCs. If a headset
build doesn't show it, check that branch is merged. **Megan is still not re-packed**, as that note said.

## Ask 1: delivered

`Assets/_CraftXR/Art/Models/Avatars/<Avatar>/Animations/Loops/`, 66 files:

| Avatar (folder) | Loops |
|---|---|
| Kevin, Camila, Bald man (`BaldGuy`), Carter (`CarterV2`), Harold, Jayden, Maya, Tyler | `<Name>_StandIdle`, `_StandTalk`, `_SitIdle`, `_SitListen`, `_SitTalk`, plus `_SitGuarded` and `_SitAngry` |
| NpcNurse01, NpcPhysician01, NpcFamily01, NpcGuardianJayden, NpcGuardianMaya | `<Folder>_StandIdle`, `<Folder>_SitIdle` |

The bald man's files are named `Bald_…`. All the others use the avatar's name (NPCs: the folder name).

### What each loop is

| Loop | Length | Source (owned CC4 mocap, fitted to each body) |
|---|---|---|
| StandIdle | 15–23 s | men: *Relax* (weight shifts, looks around); women: *Idle_2* (includes a small step) |
| StandTalk | 25–32 s | men: *Talk Serious* (arms folded, then gestures, a hand on the hip); women: *Stand Talk* (Megan's source) |
| SitTalk | 20–32 s | StandTalk, seated (below). Camila: *Female Sit Talk*, real seated mocap with legs crossed, as Megan_SitTalk. |
| SitIdle | 15–29 s | StandIdle seated: breathing, posture shifts, small hand shifts on the thighs, glances. **Jayden and Maya:** from *Fidget Stand*: teen fidgeting, hands busy in the lap. |
| SitListen | 15–23 s | As SitIdle (calm for the teens too), with the gaze held toward the speaker (head yaw ≤ 15°) and 3–5 small nods (chin down ~7°, some double). |
| SitGuarded | 15–29 s | Arms folded (each body's fitted *CrossingArms* pose), chest turned ~12° away, head down and away: little eye contact. |
| SitAngry | 20–26 s | Angry / frustrated: SitTalk 1.25x faster (sharper), leaning in ~8°, gestures a little bigger (not on Carter and Camila, where bigger gestures went into the body). |

**Why most seated loops are built, not recorded:** CC4's male seated mocap (*Sit Talk*, *Relax_Sit*) drapes an arm
over a chair back or sofa and puts an ankle on the knee. On your 45 cm exam chair the arm would hang in the air. So
the seated loops use our seated-variant step, the same one as the `_Seated` library:
- legs and pelvis come from the body's own 45 cm chair sit (`Posture_Sitting_Idle`): feet planted, knees over the feet;
- the upper body comes from the standing clip;
- a resting hand stays on the thigh until the clip lifts it.

**Character fit:**
- **Harold:** every loop 1.3x slower, and his upper-body and arm motion is 75% of the source's.
- **Tyler:** his injuries are to the face and the **left arm** (defensive bruises on the forearm and upper arm), not the
  ribs, so the guarding is on the left arm. It moves at 45%, and the upper body at 70%.
- **Jayden and Maya:** fidgeting SitIdle (above).

### Format (as Megan's)
- FBX on the avatar's own CC4 skeleton, Reset Bone Scale, 30 fps, one clip per file.
- **No T-pose frame: play from frame 0.** The last frame meets frame 0.
- No face or blendshape curves. The face stays with your face system.
- Import: Humanoid with the avatar's own Avatar ("Copy From Other Avatar"), Loop Time on, root baked as for your other
  stance clips.
- Seated clips sit on the 45 cm seat, as the rest of the seated library. For Harold's 61 cm stool, raise him by 16 cm;
  the legs are posed for 45 cm.

## Checked against your rules

Tools: `blender-pipeline/tools/loop_qc.py` (new), `anim_check.py`, `cloth_check.py` (Quest's 2 bone weights),
`foot_slide.py`.

| Rule | Result, all 66 clips |
|---|---|
| Seamless | hands gap 0.00 cm on every clip; the largest one-frame jump is ≤ 2.5 cm (a real gesture) |
| Seated: pelvis on the seat, no hip drift | the hips move ≤ 0.3 cm (Camila_SitTalk 6 cm: she crosses her legs) |
| Seated: feet don't slide | ≤ 0.1 cm (Camila_SitTalk 2.4 cm, the crossed foot; Megan_SitTalk has 4.4 cm) |
| Standing feet | mean planted slide 0.4–0.8 cm/s (your target ≤ 1.5). The women's idles include a real step. |
| Arms within ~45 cm of the body | widest hand or elbow 43 cm from the body midline (Maya_SitAngry); most ≤ 40 |
| Hands and elbows clear of the thighs and the body | ≤ 3 cm and only at touch points, except three brief moments where a moving hand lands on the thigh: Jayden_SitIdle and Maya_SitIdle 4.3 cm for 0.1 s, Camila_SitAngry 4.4 cm for 0.2 s |
| Clothes | (cloth_check, see below) |

## Seated emotions you already have (CXRP-774 library)

Kevin, Camila, Carter and the bald man also have these in `Animations/LibraryV1/`. Harold, Jayden, Maya and Tyler
get the priority set now: worried, sad, awkward, timid, depressed (+ fidget for the teens), each standing and `_Seated`.

| Feeling | Seated clips |
|---|---|
| guarded | **`<Name>_SitGuarded`** (new); `AD_emotion_timid_stand_Seated` |
| worried / anxious | `AD_emotion_worried_Seated`, `AD_unwell_fidget_stand_Seated`, `AD_unwell_fidgeting_stand_Seated`, `AD_unwell_its_too_hot_sweating_Seated`, `AD_unwell_pity_stand_Seated` |
| sad | `AD_emotion_sad_stand_Seated`, `AD_emotion_depressed_Seated`, `AD_emotion_disappointed_stand_Seated`, `AD_emotion_crying_contained_Seated` |
| angry / frustrated | **`<Name>_SitAngry`** (new) |
| awkward / embarrassed | `AD_emotion_awkward_stand_Seated`, `AD_emotion_bashful_stand_Seated`, `AD_emotion_ashamed_Seated` |

## Please check on the Quest
1. Kevin and Camila first: SitTalk, SitListen and SitIdle against Megan.
2. The nods in SitListen: they should read as listening, not bobbing. Tell us if they need to be fewer or smaller.
3. Harold's pace, Tyler's guarded left arm, and the teens' fidgeting.
4. SitGuarded and SitAngry in a scene where the director uses them.
