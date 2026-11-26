# CXRP-941: Harold, seated cut for the MHC workshop (handoff to the Unity agent)

Harold is a frail man of about 82, built end to end through the same pipeline as Carter, Kevin and the bald man. He is
needed **seated** for the MHC workshop on **Nov 30**; the full avatar (CXRP-915) continues after it.

- **Look:** Kevin's base with Human Anatomy Male Old (head 1, body 0.5) and thin, aged limbs and hands. Aged skin
  with heavy wrinkles and freckles; Lite Hair Plus *Receding Hairline* (grey); navy relaxed shirt (untucked), black
  relaxed trousers, brown boots.
  - Body HA Male Old A is at **0.5, not 1**. At 1 it shortened his legs by 10 % and lengthened his torso; owner
    review, 2026-11-27.
- **Pipeline:** Game Base (Single Material), then S4 **PASS**, then 28 clips fitted to his body, then the face vocabulary.

He is a **new avatar**: fresh import, fresh prefab, new folder `Harold`.

## 1. Model (copy it yourself)

| From | To |
|---|---|
| `D:\Business\Code\art\characters\harold\blender\` | `Assets\_CraftXR\Art\Models\Avatars\Harold\` (new folder) |

Copy `harold.fbx`, `harold.json`, `harold.fbm\` and `textures\harold\`: 79 files, all new (`deliver_unity.py`'s dry
run lists them). **Always import the FBX and the JSON together** (CCiC).

- **55,950 triangles, 16 material slots, 258 blendshapes.** Validate PASS.
  - The slots are over the ≤ 8 LOD0 budget: the same open M2 item as every avatar.
- **Meshes:**
  - `CC_Game_Body` (head subdivided once, CXRP-621), `CC_Base_Eye`, `CC_Base_Teeth`, `CC_Game_Tongue`, `Male_Brow_2`;
  - `Receding_Hairline` (plain PBR hair, as Lite Hair Plus is);
  - `Shirt_Untucked_Navy`, `Pants_Relaxed_Fit_Black`, `Boots_Brown`.
- **Decimation:**
  - Boots 31k → 14k triangles (0.45), trousers 0.6, teeth 0.45.
  - The shirt is kept full, as in the hero profile.
- **Smoothness:**
  - `Roughness_Value`: shirt and trousers 0.85, boots 0.7, hair 0.55.
  - Hair and skin normal maps at half strength (`Strength` 50). That's the same fix as Carter's wrinkles and
    Kevin/Camila's hair.
- **Floor:** heel joint 6.99 cm, ball 3.21 cm (his CC4 idle).
- **Clothes in motion** (`cloth_check`, 2 bone influences, Stand Talk + Sit Talk):
  - No skin comes through the clothes (worst: 1 vertex, 2 mm).
  - The check counts up to 17 boot vertices "through" the trouser hem at the ankle. Close-ups
    (`characters\harold\renders\cloth\boots_*`) show the trouser hem resting on the boot, which is fine.
- **Web:** `characters\harold\blender\web\harold.glb` (5.9 MB) is for the owner's web upload, not Unity.

## 2. Clip library (copy it yourself)

| From | Files |
|---|---|
| `D:\Business\Code\art\characters\harold\exports\library_v0\unity\` | `Harold_<clip>.fbx` × 28 + `library_v0_manifest.json` |

It's the same set and the same rules as the other five bodies:
- library v0;
- StandToSit / SitToStand;
- WalkRelaxed start, loop and end;
- the CXRP-687 catch-up (floor on every standing clip, elbows);
- the CXRP-774 loop seams and pops;
- the seated HandingAppointmentCard / PointingAtPhone variants;
- the round-4 phone whip and fast-hand slow-downs.

`Posture_Sitting` stays retired: use StandToSit / SitToStand.

- **Hips:** ×1.078.
- **Standing clips:** all have `floor_at_0: true`, so there are **no per-clip floor offsets**. Planted foot slide is
  0.08–2.06 cm/s.
- **Seated on the 45 cm standard seat (`seat_contact_cm`):**

  | Clip | cm |
  |---|---|
  | Sitting_Idle | 44.2 |
  | SittingAva | 44.1 |
  | StandToSit | 44.4 |
  | SitToStand | 44.4 |

  Sitting_Idle is the upright chair sit with both hands on the thighs. SittingAva is legs crossed, hands on the knee.
- **Seated HandingAppointmentCard:** the right hand comes up to 3.7 cm into the torso for about 0.4 s while handing
  over the card. The other bodies' seated variants are in the same range.

## 3. Face words

`D:\Business\Code\art\characters\harold\face\harold_vocab.json`:
- Megan's v1.3 vocabulary: 18 words, with `shape_meshes` rebuilt for his meshes (brows on `Male_Brow_2`).
- **guarded** drops `Eyelid_Outer_Down_L/R`, which Kevin's base doesn't have. It's the same as Kevin's and the bald
  man's vocab.
- Review sheet: `harold_vocab_review_head.png`.
- The face pose library is `harold_face_library.json`: 39 poses, nothing missing.

## 4. Prefab (the usual new-avatar set-up)

- CCiC import, no hand fixes.
- Fresh SALSA OneClick, the CraftXR components, TwistDriver, skin quality and the BlendShapeFollower (brows follow
  expressions).
- A per-avatar stance override controller with the fitted clips:
  - StandIdle = HumanIdleBreathing;
  - StandTalk = chat_anim_1;
  - **SitIdle / SitTalk = Sitting_Idle** (upright, hands on thighs; suits a frail man in a clinic chair), or SittingAva
    if the owner prefers.
- The addressable `avatar_<backendId>` and the catalog row.

## Please report back

1. **Seated, on a 45 cm chair, for the workshop:**
   - Sitting_Idle;
   - the StandToSit seam into it;
   - the shirt hem and trousers when seated.
2. Skin and hair shine: the wrinkle normal is at half strength; tell us if the skin still reads wet.
3. Talking and blinking with the face words: cough, warm, worried, sad.
4. The Quest check, seated and standing: **this is the acceptance test.**
