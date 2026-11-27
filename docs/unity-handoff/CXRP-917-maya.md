# CXRP-917: Maya (handoff to the Unity agent)

Maya is a 14-year-old Filipino-Canadian girl (**159 cm**), built end to end through the same pipeline as Harold and
Jayden. She's for the MHC workshop (Nov 30) alongside them.

- **Look:** Camila's base reshaped to teen proportions (159 cm, Character Height +0.7, younger face).
  - Skin: CC4's realistic **Female Athletic** skin (olive, warmer: closer to Filipino than the pale Female Asian
    scans) with light acne.
  - Eyes: CC4's Human Anatomy **Female Asian** eyes (dark brown).
  - Hair: tucked long straight hair, darkened.
  - Outfit: Kevin hoodie recoloured **charcoal**. The original black had a bright knit grid that would shimmer on
    Quest; its contrast is now −70. Purple joggers, white/purple sneakers.
- **Pipeline:** Game Base (Single Material), then S4 **PASS**, then 28 clips fitted to her body, then the face vocabulary.

She is a **new avatar**: fresh import, fresh prefab, new folder `Maya`.

## 1. Model (copy it yourself)

| From | To |
|---|---|
| `D:\Business\Code\art\characters\maya\blender\` | `Assets\_CraftXR\Art\Models\Avatars\Maya\` (new folder) |

Copy `maya.fbx`, `maya.json`, `maya.fbm\` and `textures\maya\`. **Always import the FBX and the JSON together** (CCiC).

- **51,399 triangles, 16 material slots, 241 blendshapes.** Validate PASS.
  - The slots are over the ≤ 8 LOD0 budget: the same open M2 item as every avatar.
- **Meshes:**
  - `CC_Game_Body` (head subdivided once), `CC_Base_Eye`, `CC_Base_Teeth`, `CC_Game_Tongue`, `Camila_Brow` (3D brows);
  - `Tucked_Long_Stright_Hair` (Lite Hair, PBR);
  - `Kevin_Hoodie_Black` (charcoal now; the pack names it Black), `Kevin_Joggers_Purple`, `Kevin_Sneakers_White_Purple`.
- **Decimation:** sneakers 37k → 17k triangles. The hoodie is kept full (hero profile).
- **Smoothness:** `Roughness_Value` hoodie 0.9 (knit), joggers 0.85, sneakers 0.7, hair 0.55 (hair normal at half).
- **Floor:** heel joint 6.28 cm, ball 2.59 cm.
- **Clothes in motion** (`cloth_check`, 2 bone influences, Stand Talk + Sit Talk): single vertices only.
  - Standing: one skin vertex comes through the hoodie for one sampled frame (3 cm).
  - Seated: 3 jogger vertices sit up to 1.3 cm into the hoodie hem.
- **Web:** `characters\maya\blender\web\maya.glb` (5.3 MB) is for the owner's web upload, not Unity.

## 2. Clip library (copy it yourself)

| From | Files |
|---|---|
| `D:\Business\Code\art\characters\maya\exports\library_v0\unity\` | `Maya_<clip>.fbx` × 28 + `library_v0_manifest.json` |

It's the same set and fix rounds as Harold, Jayden and the other five bodies. `Posture_Sitting` stays retired.

- **Hips:** ×0.996.
- **Standing clips:** `floor_at_0: true`, no per-clip floor offsets. Planted foot slide is 0.06–2.13 cm/s.
- **Seated (`seat_contact_cm`):** Sitting_Idle 44.1, SittingAva 43.9, StandToSit / SitToStand 44.1.

## 3. Face words

`D:\Business\Code\art\characters\maya\face\maya_vocab.json`:
- Megan's v1.3 vocabulary, 18 words, nothing dropped (Camila's base has every shape).
- Face pose library: `maya_face_library.json` (39 poses, nothing missing).

## 4. Prefab (the usual new-avatar set-up)

- CCiC import, no hand fixes.
- Fresh SALSA OneClick, the CraftXR components, TwistDriver, skin quality and the BlendShapeFollower (brows follow
  expressions).
- A per-avatar stance override controller:
  - StandIdle = HumanIdleBreathing;
  - StandTalk = chat_anim_1;
  - SitIdle / SitTalk = Sitting_Idle.
- The addressable `avatar_<backendId>` and the catalog row.

## Please report back

1. Skin tone and the charcoal hoodie at conversation distance: no shimmer on the knit.
2. Her height next to Harold and Jayden (159 vs 170 cm).
3. The Quest check, seated and standing: **this is the acceptance test.**
