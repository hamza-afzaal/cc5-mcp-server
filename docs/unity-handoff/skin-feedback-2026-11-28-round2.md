# Reply, round 2: skin maps, hair, brows, hairline (Unity follow-up 2026-11-28)

This answers Unity's follow-up list after the roughness maps from
[skin-feedback-2026-11-27-reply.md](skin-feedback-2026-11-27-reply.md). It covers all nine workshop avatars.
- **Made by:** a new S4 step, `blender-pipeline\tools\look_tex.py`.
- **How it runs:** `run_s4.py` reads it from the `"look"` block in each `params\<id>.json`, so a rebuild reproduces it.
- **Files:** they reach Unity with `python blender-pipeline\tools\deliver_workshop.py --update-textures --apply`
  (dry run: 36 new files and 36 updated, 94 MB, no FBX touched).

| # | Ask | Status |
|---|---|---|
| 1 | Cavity, thickness and pore-detail maps | **Done** (three new maps per avatar plus a shared pore tile) |
| 2 | Buzz-cut stubble (Tyler, Jayden) | **Done** (new diffuse and opacity) |
| 3 | Tyler's hairline band | **Done** (skin diffuse, including his 8 injury sets); Jayden too |
| 4 | Black hair with no colour | **Done** (Maya, the nurse, Jayden's mother) |
| 5 | Brow colour per character | **Done** (both brow maps, all nine) |
| 6 | More face texture for Tyler | **Needs CC4**: waiting for it to be opened |
| 7 | Tearline and eye-occlusion meshes | **Needs CC4**: waiting for it to be opened |
| – | CC4 side-by-sides against Kevin | **Needs CC4**: waiting for it to be opened |
| – | Kevin's and Camila's skin presets | Answered below |

## 1. Skin maps

All of these are linear (Non-Color), on the same UVs as `Ga_Skin_Body_Diffuse`.
- **Where:** in the same folder as `Ga_Skin_Body_HDRP.png` and the roughness map. That's `...\CC_Game_Body\Ga_Skin_Body\`
  for most avatars, and `...\CC_Game_Tongue\Ga_Skin_Body\` for Jayden, the physician, the family member and Jayden's
  mother.

| File | Convention | What it is |
|---|---|---|
| `Ga_Skin_Body_Cavity.png` | white = flat, darker = cavity | Pores, creases and wrinkles, from the concavity of CC4's own skin normal map plus the AO's local darkening. Multiply it into albedo and specular occlusion. Mean 0.95–0.97, darkest 5 % about 0.80. |
| `Ga_Skin_Body_Transmission.png` | **WHITE = THIN** (light passes) | Measured, not guessed: a ray is cast through the skin along the inward normal of CC4's own export mesh, and transmission = exp(−thickness / 1 cm). Lit areas: ears, nostril wings, lips, finger webs and tips, toes. Eyelids are added (0.55), because the eyeballs aren't in the body mesh. Invert it if your shader wants thickness. |
| `Ga_Skin_Body_PoreMask.png` | 0..1 | Where to apply the pore detail: face 1, body 0.6, lips 0.2, scalp 0. |
| `Skin_PoreDetail_Normal.png` | OpenGL tangent normal, 512 px, tileable | A procedural pore and fine-grain tile, the same for all nine. Suggested tiling: about 25 over the UV square (one tile ≈ 2 cm on the face). Use it as a detail normal at low strength, masked by the pore mask. |

**Unity's note** said light through thin skin "waits for CC4's thickness map". CC4 has no thickness map for Game Base,
so the transmission map above is measured from CC4's own geometry instead.

## 2. Buzz cut (Tyler, Jayden)

Two files changed:
- **`All_around_Buzz_Cut_Transparency_Diffuse.jpg`** was pure black (0, 0, 0). It's now dark brown for Tyler (44, 33, 26)
  and soft black for Jayden (30, 24, 21). The strand variation is rebuilt from the hair's own AO and normal maps,
  which CC4 exported intact.
- **`All_around_Buzz_Cut_Transparency_Opacity.jpg`** was one smooth cap shape. It's now:
  - about 87 % inside the cap, with strands at full opacity and skin showing between them;
  - towards the edge, only the strands, thinning out over about 3 % of the texture;
  - an irregular hairline.

## 3. Hairline (Tyler, and Jayden)

**What the band was:** CC4's scalp paint (the SkinGen scalp layer) reaches about 1 cm below the buzz cut's front edge.
That light, orange-brown paint, between the dark hair and the forehead, was the pale ragged band.

**How `Ga_Skin_Body_Diffuse.png` is fixed:** the hair mesh now decides, not the paint.
- Skin near the hair edge that the hair doesn't cover becomes forehead skin, with the fine detail kept.
- Skin under the hair is tinted toward the hair colour, as roots shade a shaved scalp.
- The paint's hard, boxy edge is feathered.

**Tyler's injury sets:** each set's `Ga_Skin_Body_Diffuse.png` got the same change. A note next to the sets records
this, so a rebuild doesn't apply it twice.

## 4. Black hair

The cause was on our side. Our recipes darkened these hair textures strongly (brightness −55 to −60). CC4 bakes that
adjustment into the texture on save, which clipped them to pure black (0, 0, 0). So there was no strand variation for
any shader to show.

The diffuse is rebuilt from each hair's own normal and AO maps, in these colours (sRGB, the mean over the hair):

| Avatar | Hair | Colour |
|---|---|---|
| Maya | Tucked_Long_Stright_Hair | dark brown (52, 38, 30) |
| Nurse | Low_Twists_Ponytail | soft black (30, 24, 21) |
| Jayden's mother | High_Tied_Dreads | soft black-brown (36, 28, 24) |

**Jayden's mother's JSON:** its CC4 diffuse tint (56, 43, 38) is set to white, because the colour is now in the
texture. Otherwise it would darken twice. This is the only JSON change in this round.

## 5. Brows

CC4 exported the same light-brown brows (73, 59, 44) on every avatar, because the brow colour lives in CC4's hair
shader. Both brow maps are now tinted per character. That's the strands (`*_Brow_Transparency_Diffuse.png`) and the
painted base (`*_Brow_Base_Transparency_Diffuse.png`, kept lighter than the strands as before). Their light and dark
detail is kept.

| Avatar | Brow strands (sRGB) |
|---|---|
| Tyler | 52, 38, 29 |
| Jayden | 34, 27, 23 |
| Maya | 58, 43, 34 |
| Harold | 120, 110, 102 (grey) |
| Nurse | 36, 28, 24 |
| Physician | 84, 80, 76 (grey) |
| Family member | 58, 42, 34 |
| Jayden's mother | 40, 31, 26 |
| Maya's father | 92, 68, 54 |

You can drop your hair-matched tint; the texture now carries the colour. Unity's note said the true brow colour waits
for CC4. There is no CC4 brow colour to export: the brow textures CC4 writes are the same file on every avatar.

## 6, 7 and the side-by-sides: need CC4 open

All three are ready to run as soon as Character Creator is open. Every avatar's converted Game Base project is saved,
so none of them needs a new conversion.
- **Tearline and eye occlusion:** we remove these on purpose. Our export setting (`RemoveTearLineAndOcclusion`) cut
  triangles for Quest. They'll be re-exported from each saved Game Base project with that setting off.
  - **Your choice:** a small separate FBX per avatar holding only those meshes, skinned to the same bones by name, or a
    full model re-delivery. Tell us which.
- **Tyler's face texture:** the head gets about a quarter of his 2048 skin texture. Making it bigger without new pixels
  would only blur it. The plan is to take the real detail from CC4:
  - export his head at 4096 (`tyler_v5_gate1` is pre-Game-Base, with its own head texture);
  - re-pack his skin UVs so the face gets about twice the pixels, still in one 2048 texture;
  - rebuild every skin map and injury set on the new layout.
  
  It changes his UVs, so his model gets re-delivered.
- **Side-by-sides against Kevin:** done in CC4 once it's open.

## Kevin's and Camila's skin presets

Neither used a SkinGen preset or skin layers. Both are CC4's stock template characters (`cc4_kevin`, `cc4_camila`)
with their built-in skins. The workshop avatars use the Human Anatomy skins (`rhs_base_*`) with SkinGen layers on top.
That's one reason they read differently.

## Review renders

`characters\_testbench\skin2\renders\`:
- `<id>_look_front.png` / `_look_top.png`: Blender, with the opacity maps wired;
- `tyler_nohair_top.png`: the scalp with the hair hidden.

These renders aren't committed. Unity's own comparison sheet is the one that counts.
