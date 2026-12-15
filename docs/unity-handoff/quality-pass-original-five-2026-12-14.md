# Skin and eye quality pass for the original five (2026-12-14)

The workshop avatars (Harold, Jayden, Maya, Tyler and the five NPCs) got the full skin and face pass on 2026-11-28
([head-repack-all-2026-11-28.md](head-repack-all-2026-11-28.md), [HANDOVER-2026-11-28.md](HANDOVER-2026-11-28.md)).
**Megan, Kevin, Camila, Carter and the bald man never did.** This delivery brings those five to the same standard, with
the same recipe and the same file layout as the workshop avatars. Owner request, 2026-12-14.

| Avatar | Unity folder |
|---|---|
| Megan | `Avatars\Megan` |
| Kevin | `Avatars\Kevin` |
| Camila | `Avatars\Camila` |
| Carter | `Avatars\CarterV2` |
| Bald man | `Avatars\BaldGuy` |

## What changed

**1. Head re-pack.** This is Tyler's recipe.
- The skin atlas is still one 2048 texture, but the head islands now get about 3.2x the pixels.
- The fine detail comes from each avatar's pre-Game-Base head texture.
- The rest of the body keeps its island size; those islands only move out of the head's way.

**2. Four new skin maps**, as on the workshop avatars:
- `Roughness`: by age; Carter's is set for an old adult.
- `Cavity`
- `Transmission`
- `PoreMask`

**3. Tearline and eye occlusion** (`EyeParts\`).
- Convert to Game Base drops these meshes. They come from each avatar's pre-Game-Base save, as they did for the
  workshop avatars.
- **Checked:** each eyeball sits within 0.01 cm of the delivered model's, so the eyelids line up.

**Fixed (validated against each avatar's pre-re-pack FBX):** triangles, materials, bones, max influences, and every
blendshape **in the same order**. Only the body UVs and the skin textures change. SALSA, the emotion set-up, the
body loops and the seated postures all stay valid.

| Avatar | Tris | Materials | Bones | Blendshapes |
|---|---|---|---|---|
| Megan | 39,693 | 16 | 73 | 248 |
| Carter | 59,449 | 22 | 73 | 242 |
| Kevin, Camila, Bald man | unchanged | unchanged | unchanged | unchanged |

### Per-avatar detail (`head_texel.py --detail`)

There are three bands; 1 = Tyler's first delivery:
- **pores:** the finest detail;
- **creases:** forehead lines and nasolabial folds;
- **red:** the red mottling.

| Avatar | pores | creases | red | Note |
|---|---|---|---|---|
| Megan | 1 | 0.5 | 0.5 | early 30s; **her blush reduction and brow colour (CXRP-550) are kept**: only detail is added, the base colour stays |
| Kevin | 1 | 0.5 | 0.5 | |
| Camila | 1 | 0.5 | 0.5 | |
| Bald man | 1 | 0.8 | 0.8 | |
| Carter | 1 | 0.45 | 0.4 | full creases (as Harold) doubled the dark crease shading already in his aged skin and read as smears round the eyes; halved |

## Files (dry run done; copied only after the owner's OK)

**Model**, through `deliver_unity.py` (it refuses any blendshape-order change, and none was found): 11–13 files per avatar.
- **Changed:**
  - `<id>.fbx` (UVs);
  - `<id>.fbm\Ga_Skin_Body_Diffuse.png` and `_Normal.png`;
  - in `textures\...\Ga_Skin_Body\`: `HDRP`, `ao`, `ResourceMap_Position`, `ResourceMap_WSNormal` (only where the
    avatar has them; Camila has no ResourceMaps).
- **New** in the same folder: `Ga_Skin_Body_Roughness.png`, `_Cavity.png`, `_Transmission.png`, `_PoreMask.png`.
- Kevin's, Camila's and Carter's `<id>.json` differ from Unity's copy only in line endings. The content is identical.

**Eye parts**, through `deliver_workshop.py --kinds eyes`: 59 new files, 10 MB.
- Path: `<Folder>\EyeParts\<id>_eyeparts.fbx` + `.json` + `.fbm\` + `textures\`.
- Same layout as Harold's `EyeParts\`.

## What you do

1. **Reimport** the five avatars (model + textures). The FBX is the same mesh with new UVs, so the prefabs keep
   their set-up.
2. **Skin material:** wire the four new maps on each avatar's `Ga_Skin_Body` material, as on Harold. If your import
   step builds `Ga_Skin_Body_DetailMask` / `_Gloss` / `_Occlusion` from our maps (Harold's folder has them), rebuild
   them for these five: the old ones would be on the old UV layout.
3. **Eye parts:** set them up as for the workshop avatars ([HANDOVER-2026-11-28.md](HANDOVER-2026-11-28.md), "Tearline +
   eye occlusion"):
   - bind both meshes to the avatar's `head` bone by name;
   - drive their blendshapes with the same weights as `CC_Game_Body`;
   - female base (Megan, Camila, Carter): 106 / 104 shapes; male base (Kevin, bald man): 155 / 137.
4. **Headset check** at conversation distance (0.5–1 m):
   - the face should read sharp, with visible pores, and no smearing round the eyes;
   - Carter: his creases should read as age, not dirt;
   - Megan: her cheeks shouldn't read flushed (the CXRP-550 fix).

## Review and rollback (art side)

- **Before/after:** `characters\_testbench\skin2\renders\five\five_front_compare.png`. The single shots are in
  `before\` and `after\`; Carter's tuning is in `carter_r2.png`.
- **Rollback:**
  - each avatar's `blender\<id>_pre_head_texel.fbx.bak`;
  - `characters\_testbench\skin2\backup_pre_texel\<id>\`;
  - `characters\_testbench\skin2\before_stage\<id>\` (the old FBX + maps, ready to copy).
- **Reports:** `blender\reports\<id>_head_texel.json`, `_head_texel_validate.json`, `_look_report.json`,
  `_skin_roughness.json`.

## Web (not Unity, for the frontend)

The web sim avatars of Kevin, Camila, Carter and the bald man (`<id>_sim.glb`, KTX2 + WebP fallback) are rebuilt with
the new skin.
- Sizes are unchanged: 10.1–12.5 MB KTX2.
- Clips and face shapes are as before.
- Megan isn't in the web sim set.

## Copied to Unity (2026-12-14, owner's go-ahead)

All files are byte-identical; re-running each dry run shows 0 files left.

| What | Files | Where |
|---|---|---|
| Models (this pass), 5 avatars | 61 | `<Folder>\` (FBX, `.fbm`, `textures\`); blendshape order checked unchanged |
| Eye parts | 59 | `<Folder>\EyeParts\` |
| Megan's loops | 7 | `Megan\Animations\Loops\` |
| Sad gap-fill + manifests | 12 + 5 | `<Folder>\Animations\Postures\` |

### Bald man: neck fix (in the model above)

- **Problem:** dark, sharp shards on the front of his neck and under the chin. His high closed collar made the S4
  "hide skin under clothes" step push visible neck skin 3 cm in, which folded the triangles.
- **Fix:** skin above 152 cm now keeps its place. Sharp neck folds went from 217 to 47 (Kevin has 57).
- **Checks:** same mesh counts and blendshapes. All 69 of his clips pass the clothing check, and no skin comes through
  the collar.
- **Unity:** this is a reimport only; nothing else to do.

### Megan: the four missing seated loops

`Megan_SitIdle`, `Megan_SitListen`, `Megan_SitGuarded` and `Megan_SitAngry` (15.3–22.5 s), the same set as every other
patient.
- **Loops folder:** `Animations\Loops\` also has her `StandIdle`, `StandTalk` and `SitTalk`. They are byte-identical to
  the ones already in `Animations\`.
- **Checks:** loop QC passes: seam 0, hips within 0.24 cm, feet within 0.09 cm, reach up to 43 cm.
- **Source:** her delivered StandIdle is a 5.7 s loop, so the seated loops are built from a new 15.3 s idle. Her
  standing pair in Unity is unchanged.
- **Unity:** wire the four into her state machine as on Kevin.

### Seated postures: 12 Sad clips filled

These clips were missing from the 2026-12-14 postures delivery. They are built from the slumped `AD_emotion_depressed`
instead of `sad_stand`, under the same clip names.
- **Avatars:** Kevin, the bald man and Tyler get Upright and SitBack; Carter gets SitBack and KneesTogether; Harold gets
  Upright, KneesWide, Slouch and AnklesCrossed.
- **Manifests:** `postures_manifest.json` is updated; each clip's `source` field says where it comes from.
- **Still missing:** Carter's Upright Sad (her arms stay > 2.5 cm in for 1.1 s); fall back to her Worried there.
- **Checks:** loop QC and the clothing check pass on all 12.

### Megan's seated postures: delivered

Copied 2026-12-14 with the men's new male-speaker Talk2–4: see
[postures-megan-male-talk-2026-12-14.md](postures-megan-male-talk-2026-12-14.md).

## Fix round after Unity's headset check (2026-12-14, evening): copied

Unity's answer on 4096 is noted: **skins stay at 2048** with the tiling pore detail.

**Copied to Unity 2026-12-14** (owner's go-ahead): 5 files, byte-identical; a re-run of the dry run shows 0 left.

### Kevin and Carter: Cavity crack and stray marks

- **Cause:** both avatars still had an old, pre-re-pack `Ga_Skin_Body_ao.png` from an earlier export under
  `textures\<id>\<id>\CC_Game_Body\Ga_Skin_Body\`. The live maps sit under `...\CC_Game_Tongue\Ga_Skin_Body\`. The
  Cavity bake read the stale AO, so the old layout's ears, mouth and a body-island edge were drawn onto the re-packed
  head: the mouth-to-chin crack, and the ear and brow marks on the side of the head. The Roughness map reads the same
  AO, at a lower weight.
- **Fix:** the texture lookup now prefers the live folder (the one holding the HDRP mask map). Cavity and Roughness
  are re-baked for both. Transmission comes out byte-identical. No other avatar had the stale copy.
- **Files:** `Ga_Skin_Body_Cavity.png` and `Ga_Skin_Body_Roughness.png` in `Kevin\textures\kevin\kevin\CC_Game_Tongue\Ga_Skin_Body\`
  and `CarterV2\textures\carter\carter\CC_Game_Tongue\Ga_Skin_Body\`.
- **Unity:** reimport only; same names, same slots. The stale `...\CC_Game_Body\Ga_Skin_Body\Ga_Skin_Body_ao.png` may
  also exist in Unity for these two; it is unused and can stay or go.

### Megan: rosy cheeks

- **Cause:** the head re-pack rebuilds the face from CC4's original texture, so October's half-blush edit (CXRP-550,
  applied before the re-pack) no longer reached the face. Her full Blush Round was back.
- **Fix:** the blush reduction is re-applied after the re-pack. It covers the whole blush patch, takes 80% of the cheek
  redness out, and measures it against her forehead skin. Only the red chroma changes; shading and pore detail stay.
- **File:** `Megan\megan.fbm\Ga_Skin_Body_Diffuse.png`.
- **Unity:** reimport only.

Mesh, materials, bones and blendshapes are untouched for all three. Megan's, Kevin's and Carter's web sim avatars are
rebuilt to match.
