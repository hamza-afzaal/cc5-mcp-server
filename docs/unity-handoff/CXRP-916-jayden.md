# CXRP-916: Jayden (handoff to the Unity agent)

Jayden is a 15-year-old Black Canadian boy (**169.5 cm**), built end to end through the same pipeline as Harold (CXRP-941). He is for the MHC workshop (Nov 30) alongside Harold, Maya and Tyler.

- **Look:** Kevin's base reshaped to teen proportions (169.5 cm, younger face, Head HA Baby 0.5). **Rebuilt 2026-11-27 at the right height:** the first cut was 176 cm (Character Height works backwards); any earlier copy is superseded.
  - Skin: realistic African male skin with light acne. The **head normal map is at 0.2**: the adult skin scan gave a
    15-year-old deep brow and forehead creases (owner-approved, 2026-11-27).
  - Eyes: CC4's Human Anatomy **Male African** eyes (brown).
  - Hair: buzz cut on a heavy scalp layer.
  - Outfit: navy Kevin hoodie (gold "45", stripes: the owner keeps it), navy joggers with gold side stripes,
    white/black sneakers.
- **Pipeline:** Game Base (Single Material), then S4 **PASS**, then 28 clips fitted to his body, then the face vocabulary.

He is a **new avatar**: fresh import, fresh prefab, new folder `Jayden`.

## 1. Model (copy it yourself)

| From | To |
|---|---|
| `D:\Business\Code\art\characters\jayden\blender\` | `Assets\_CraftXR\Art\Models\Avatars\Jayden\` (new folder) |

Copy `jayden.fbx`, `jayden.json`, `jayden.fbm\` and `textures\jayden\`. **Always import the FBX and the JSON together**
(CCiC).

- **51,766 triangles, 16 material slots, 251 blendshapes.** Validate PASS.
  - The slots are over the ≤ 8 LOD0 budget: the same open M2 item as every avatar.
- **Meshes:**
  - `CC_Game_Body` (head subdivided once), `CC_Base_Eye`, `CC_Base_Teeth`, `CC_Game_Tongue`, `Male_Brow_2`;
  - `All_around_Buzz_Cut`;
  - `Kevin_Hoodie_Blue`, `Kevin_Joggers_Blue`, `Kevin_Sneakers_White_Black`. They are the **navy** colourways; the
    pack names them "Blue".
- **Decimation:**
  - Sneakers 37k → 17k triangles; joggers 0.8; teeth 0.45.
  - The hoodie is kept full (hero profile).
- **Smoothness:**
  - `Roughness_Value`: hoodie and joggers 0.85, sneakers 0.7, hair 0.55.
  - Hair normal at half strength.
  - **Skin normal `Strength` 20.** Single Material merged head and body, so CC4 warned that "all normals adopt the
    first strength". The body's normal is 20 too; it's mostly under clothes.
- **Floor:** heel joint 6.68 cm, ball 2.75 cm.
- **Clothes in motion** (`cloth_check`, 2 bone influences, Stand Talk + Sit Talk):
  - Standing: one arm vertex comes through the hoodie for one sampled frame (2.5 cm).
  - Seated: the joggers' waistband comes up to 1.3 cm into the hoodie hem (11 vertices).
  - Please look in the headset.
- **Web:** `characters\jayden\blender\web\jayden.glb` (5.3 MB) is for the owner's web upload, not Unity.

## 2. Clip library (copy it yourself)

| From | Files |
|---|---|
| `D:\Business\Code\art\characters\jayden\exports\library_v0\unity\` | `Jayden_<clip>.fbx` × 28 + `library_v0_manifest.json` |

It's the same set and fix rounds as Harold and the other five bodies:
- library v0;
- StandToSit / SitToStand;
- WalkRelaxed;
- the 687 catch-up;
- the 774 seams and pops;
- the seated action variants;
- the round-4 phone whip and fast hands.

`Posture_Sitting` stays retired.

- **Hips:** ×1.049. **Standing clips:** `floor_at_0: true`, no per-clip floor offsets. Planted foot slide is 0.07–2.15 cm/s.
- **Seated (`seat_contact_cm`):** Sitting_Idle 44.1, SittingAva 44.1, StandToSit / SitToStand 44.2.

## 3. Face words

`D:\Business\Code\art\characters\jayden\face\jayden_vocab.json`:
- Megan's v1.3 vocabulary, 18 words, with `shape_meshes` rebuilt for his meshes.
- **guarded** drops `Eyelid_Outer_Down_L/R`, as on Kevin's base.
- Review sheet: `jayden_vocab_review_head.png`.
- Face pose library: `jayden_face_library.json` (39 poses, nothing missing).

## 4. Prefab (the usual new-avatar set-up)

- CCiC import, no hand fixes.
- Fresh SALSA OneClick, the CraftXR components, TwistDriver, skin quality and the BlendShapeFollower.
- A per-avatar stance override controller:
  - StandIdle = HumanIdleBreathing;
  - StandTalk = chat_anim_1;
  - SitIdle / SitTalk = Sitting_Idle.
- The addressable `avatar_<backendId>` and the catalog row.

## Please report back

1. **Face at conversation distance:** smooth teen skin, no deep brow creases. If the skin reads too flat or plastic,
   tell us: the normal strength can go back up.
2. The hairline: light-brown patches at the temples showed in CC4 after Game Base.
3. The hoodie hem over the joggers when seated.
4. The Quest check, seated and standing: **this is the acceptance test.**
