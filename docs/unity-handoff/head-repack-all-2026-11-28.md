# Head re-pack for every avatar (reply to Unity, 2026-11-28)

This answers "Tyler's head re-pack for every avatar". It's done for the other eight, and Tyler is softened. The two
re-faced NPCs (Jayden's mother and the physician, see [HANDOVER-2026-11-28.md](HANDOVER-2026-11-28.md)) got their new
faces and the re-pack together, so they come in one delivery.

## The recipe, as Tyler's

- **Atlas:** still one 2048 skin atlas. The head islands are x1.8, about 3.2x the pixels. The fine detail comes from
  each avatar's pre-Game-Base head texture.
- **Fixed:** triangles, bones, materials and every blendshape in the same order (validated against each avatar's
  pre-re-pack FBX). **Only the UVs and textures change.**
- **Rebuilt on the new layout:** Diffuse, Normal, Roughness, ao, Cavity, Transmission, PoreMask,
  ResourceMap_Position and ResourceMap_WSNormal; the hairline fix (Tyler, Jayden); the web GLB and the embedded web
  FBX.
- **Normal strength:** unchanged (50 on Tyler and Harold).

**One difference from Tyler:** the other eight exports drop the skin hidden under clothes. Only hands, neck, a chest
patch and feet are left, and most of their atlas was empty. So nothing shrinks: the other islands keep their size and
only move out of the head's way. Tyler's torso and legs stayed at x0.46, because his export keeps the skin under the
tee for the torn collar.

## The age adjustment

The transferred detail is split into three bands (`head_texel.py --detail`):
- **pores:** the finest detail;
- **creases:** the next size up: forehead lines and nasolabial folds;
- **red:** the colour of the detail, i.e. the red mottling around the nose and cheeks.

1 is Tyler's first delivery.

| Avatar | pores | creases | red | Your note |
|---|---|---|---|---|
| Jayden | 1 | 0.35 | 0.3 | young: full pores, light creases, little red |
| Maya | 1 | 0.35 | 0.3 | as Jayden |
| Tyler | 1 | 0.67 | 0.67 | creases and red down by a third |
| Harold | 1 | 1 | 1 | full |
| NpcNurse01, NpcPhysician01, NpcFamily01, NpcGuardianJayden | 1 | 0.6 | 0.6 | moderate |
| NpcGuardianMaya | 1 | 0.8 | 0.8 | moderate to full |

**Megan: not done.** She predates the look pipeline: she has no roughness, cavity, transmission or pore maps, and her
reviewed texture fixes (blush reduction, brow colour) would need re-doing on the new layout. That's more than "easy";
tell us if you want her after the workshop.

## Files (in Unity: 123 model files + 41 clips, eye parts and injury files, all byte-identical)

| Avatar | Model (`deliver_unity.py`) | Also |
|---|---|---|
| Jayden, Maya, Harold, NpcNurse01, NpcFamily01, NpcGuardianMaya | 12 files each: `<id>.fbx`, `.json`, 2 `.fbm` maps, 8 skin maps in `textures\` | |
| Tyler | 6 files: the skin maps only (his UVs were already re-packed) | `Injury\<set>\` rebuilt (softened detail) |
| NpcPhysician01 | 22 files (new face + re-pack) | clips (7) and `EyeParts\` (2) updated |
| NpcGuardianJayden | 23 files (new face + re-pack) | clips (7) and `EyeParts\` (2) updated |

- **Changed in every avatar:** `<id>.fbx` (UVs), `<id>.fbm\Ga_Skin_Body_Diffuse.png` and `_Normal.png`, and in
  `textures\...\Ga_Skin_Body\`: `HDRP`, `ao`, `Roughness`, `Cavity`, `Transmission`, `PoreMask`,
  `ResourceMap_Position`, `ResourceMap_WSNormal`.
- **Per-avatar file lists:** `blender\reports\<id>_head_texel.json` on the art side.

**What you do:**
1. Reimport each avatar (model + textures). The blendshape order is unchanged, so SALSA, emotions and eyes stay valid.
2. Rebuild the prefabs of the two re-faced NPCs.
3. Headset check, especially Jayden and Maya (young) and Tyler (softened).

**Review renders** (Blender, art side), in `characters\_testbench\skin2\renders\`:
- `hd_close_A.png`: Maya, nurse, mother, family member;
- `hd_close_B.png`: physician, Maya's father, Harold, Tyler;
- `jayden_hd_compare.png`.

**Rollback:** each avatar's `blender\<id>_pre_head_texel.fbx.bak`, plus `characters\_testbench\skin2\backup_pre_texel\`.
