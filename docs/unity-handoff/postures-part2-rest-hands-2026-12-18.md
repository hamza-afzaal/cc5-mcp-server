# Seated postures, part 2: rest hands and arm clipping (2026-12-18)

This is the answer to Unity's request "Seated postures, part 2: rest hands and arm clipping" (2026-12-17).

Same file names, folders and manifest format as [postures-megan-male-talk-2026-12-14.md](postures-megan-male-talk-2026-12-14.md).
All 14 avatars are covered; LegsCrossed is held (see §3).

**Status: staged, not copied.** The copy needs the owner's go-ahead. A dry run shows 573 files:
- 559 clips: 555 replace existing files, 4 are new;
- 14 `postures_manifest.json`;
- about 2.9 GB in all.

## 1. What changed in every clip

- **Rest hands.** In every Idle and Listen, and in Talk between gestures, both hands rest open and palm-down, each on
  its own mid-thigh, with relaxed fingers. No crossing, clasping or stacking. HandsInLap was rebuilt this way.
- **Clothed arm overlap ≤ 1 cm.** Each clip is now checked against the delivered clothed model with 4-bone skinning
  (Unity's Quest limit), every 4th frame at 60 fps.
  - "Clothed model" means jeans, sweaters and cardigans, plus skin where it shows.
  - Worst accepted clip per avatar: 0.71–0.99 cm.
  - Each clip's value is in the manifest as `clothed_arm_overlap_cm`, with the worst body parts in `clothed_pairs`.
- **One rest pose per posture.** Idle, Listen and every Talk layer start and end on that posture's base pose, so loops
  and layer switches meet on the same rest pose. The drift is listed per clip as `rest_drift_cm`.
- **The teens' Idle (Jayden, Maya)** is now the calm idle, the same source as their Listen, instead of the earlier
  fidget. The fidget kept the hands moving, which a resting Idle can't do.
- **Carter** rests his hands on top of his cardigan where it lies over his thighs. The cardigan panels are skinned to
  the spine, so a hand resting on the bare thigh line sank into them as he swayed.

## 2. Per avatar

| Avatar | Unity folder | Clips delivered | Worst overlap |
|---|---|---|---|
| Megan | `Megan` | 54 | 0.95 cm |
| Kevin | `Kevin` | 55 | 0.97 cm |
| Camila | `Camila` | 56 | 0.99 cm |
| Carter | `CarterV2` | 56 | 0.94 cm |
| Bald man | `BaldGuy` | 53 | 0.99 cm |
| Harold | `Harold` | 55 | 0.99 cm |
| Jayden | `Jayden` | 56 | 0.86 cm |
| Maya | `Maya` | 55 | 0.99 cm |
| Tyler | `Tyler` | 52 | 0.99 cm |
| 5 NPCs | `NpcFamily01`, `NpcGuardianJayden`, `NpcGuardianMaya`, `NpcNurse01`, `NpcPhysician01` | 14 each | 0.71–0.90 cm |

**Back in the set (new files, 4):**
- `Kevin_SitHandsInLap_Talk3.fbx` and `Bald_SitHandsInLap_Talk3.fbx`, removed on 12-14, pass now.
- `Jayden_SitKneesTogether_Idle.fbx` and `Maya_SitKneesWide_Idle.fbx`.

**Not delivered.** Their old files are still in Unity with the old rest pose, so **please delete these 14 files and
their `.meta`**:

| File | Why | Use instead |
|---|---|---|
| `Megan_SitAnklesCrossed_Sad.fbx`, `Megan_SitKneesTogether_Sad.fbx` | fits only at 15% strength | Worried |
| `Kevin_SitSitBack_Sad.fbx` | 1.01 cm | Worried |
| `Bald_SitAnklesCrossed_Sad.fbx`, `Bald_SitUpright_Sad.fbx` | 1.03 / 1.05 cm | Worried |
| `Bald_SitHandsInLap_Sad.fbx` | fits only at 15% strength | Worried |
| `Harold_SitSitBack_Sad.fbx` | 1.33 cm | Worried |
| `Jayden_SitHandsInLap_Sad.fbx` | 1.04 cm | Worried |
| `Maya_SitHandsInLap_Sad.fbx`, `Maya_SitKneesTogether_Sad.fbx` | 1.11 / 1.17 cm | Worried |
| `Tyler_SitAnklesCrossed_Sad.fbx`, `Tyler_SitUpright_Sad.fbx` | 1.07 / 1.14 cm | Worried |
| `Tyler_SitHandsInLap_Sad.fbx` | fits only at 20% strength | Worried |
| `Tyler_SitHandsInLap_Talk3.fbx` | fits only at 20% strength | Talk2 or Talk4 |

All of these were already at the gentlest strength that still reads as the emotion. The manifest lists every clip,
with `rejected_because` filled in on the ones not delivered.

## 3. LegsCrossed: held

Not part of this delivery.
- **Why:** with the crossed knee raised enough to clear the other thigh (18–32 cm depending on the body), there's no
  room for two separately resting hands. They end up together on the knee, which reads as clasped.
- **The fix:** re-do the leg cross itself, with the top thigh draped lower and further across, then the hand rest.
  That's a follow-up.
- **What's in Unity now:** the LegsCrossed clips there are still the 12-14 ones, with the old rest pose (8 per patient,
  2 per NPC). Please **don't use LegsCrossed** with the new postures until the follow-up delivery: its rest pose won't
  match the others.

## 4. Unity steps

1. Re-import the changed clips. Import settings are unchanged.
2. Delete the 14 files in §2 (and their `.meta`), and switch those states to the fallback shown.
3. Wire in the 4 new clips.
4. Turn off LegsCrossed until it's redelivered.
5. On the Quest, spot-check a few Idle loops per avatar: the hands should rest still on the thighs and not sink in.
