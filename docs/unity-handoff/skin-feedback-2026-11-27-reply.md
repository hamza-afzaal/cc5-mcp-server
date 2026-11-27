# Reply: skin too shiny on the workshop avatars (Unity feedback 2026-11-27)

Answers `craftxr-web-sim\build\exports\cc4-skin-feedback-2026-11-27\README.md`. Covers Harold, Jayden, Maya, Tyler and
the 5 NPCs (CXRP-870/916/917/918/941).

## 1. Skin roughness map per avatar: done

`Ga_Skin_Body_Roughness.png` for all nine, made by a new S4 step (`blender-pipeline\tools\skin_roughness.py`, run by
`run_s4.py` from `"skin_roughness"` in each params file):
- linear (Non-Color), 2048 px, the same UVs as `Ga_Skin_Body_Diffuse`, **CC4 convention (white = matte)**: please
  invert it into the gloss channel.
- It sits **next to the skin's other maps**, in the folder that already holds `Ga_Skin_Body_HDRP.png`. That's
  `textures\<id>\<id>\CC_Game_Body\Ga_Skin_Body\` for most avatars, and **`...\CC_Game_Tongue\Ga_Skin_Body\`** for Jayden,
  the physician, the family member and Jayden's mother (CCiC files the shared skin material under the tongue there).

| Region | Roughness (adult) | Roughness (older) | Unity smoothness |
|---|---|---|---|
| arms, hands, neck, cheeks, scalp | 0.58 | 0.64 | 0.42 / 0.36 |
| T-zone: forehead, nose bridge and nose, chin | 0.48 | 0.54 | 0.52 / 0.46 |
| lips | 0.42 | 0.46 | 0.58 / 0.54 |

- **Older:** Harold, the physician, the family member.
- **Regions** are placed in 3D from the eye and teeth bones and have soft edges.
- **Detail on top:** CC4's own per-pixel roughness (high-passed from the HDRP alpha) and cavity from the AO map. Pores,
  creases and wrinkles come out a little rougher.

Mean smoothness over the skin: **0.42** (adults), **0.36** (older), against today's flat 0.625.

## 2. Skin normal strength: kept on purpose, with reasons

| Avatar | Normal | Why |
|---|---|---|
| Tyler | 50 | The owner reviewed his age at 50 (v4, 2026-11-27): at 100 the adult skin scan's creases made him read older than mid-30s. Game Base merged head and body, so the body is at 50 too. The injury layers bake their own relief into the normal map. |
| Harold | 50 | The same as Carter (Unity review 2026-10-31): the aged-wrinkle normal at full strength gave wet highlights and flickering wrinkles on Quest. |
| Jayden | **20** | The owner approved this in CC4: the adult African skin scan gave a 15-year-old deep brow creases. **Your note says Jayden imports at 1.0.** His JSON carries `Normal Strength 20`, so please check whether the import dropped it. |
| the rest | 100 | |

Our read is that the shine comes mainly from the flat 0.625. With the roughness map, the highlights should break up
even at 50.
- If Tyler still looks like smooth sheets after the map is in, **send that render** and we'll try 75 on his face.
- **Micro-normal:** Game Base Single Material carries no micro-normal (only the Standard skin's `MicroNMask` has one).
  Baking a tiled pore normal into `Ga_Skin_Body_Normal` won't happen before Nov 30.

## 3. Target look against the originals

CC4 wasn't running this session, so there are no CC4 side-by-sides yet.
- Kevin, Camila and Carter were built the same way: Game Base, no roughness map, CCiC's flat skin smoothness. The
  roughness map is the difference that's in our hands.
- After your reimport, the comparison sheet you planned (new avatar vs Kevin, same Unity scene) is the one the owner
  approves.
- If the owner still prefers the originals, we'll do the CC4 renders with the source skins next.

## 4. Tyler

- **Injury sets:** every set in `Tyler\Injury\<set>\` now has `Ga_Skin_Body_Roughness.png`. It's the dry-skin base map,
  as you asked; fresh wounds stay on your WetMask path.
- **Injured sclera:** `Std_Cornea_L_Sclera.png` (and `_R` where the set changes that eye) in each set:
  - left: moderate, severe, the two intox sets and the two older-bruise sets;
  - right: the three intox sets;
  - `none_intox` has both.
  
  These are the base sclera map plus the set's change to the eye diffuse. Both textures share the same polar layout
  (iris at the centre), so the haemorrhage lands on the same side. Made by `tools\injury_sclera.py`.
- **Web model:** `characters\tyler\blender\web\tyler.glb` (6.0 MB) now has `Injury_LipSwell`, `Injury_CheekSwell_L`,
  `Injury_EyeSwell_L` (body and brows) and `Injury_CollarTorn` (tee).

## 5. NPC web models: done

`characters\<id>\blender\web\<id>.glb` + `<id>.web.json` for the five NPCs (4.6–5.3 MB): talk and blink shapes, clips
StandIdle / StandTalk / SitIdle / StandToSit / SitToStand + the Talk and Blink overlays. They're the same as the heroes'.

## Files that reach Unity

`python blender-pipeline\tools\deliver_workshop.py --apply` copies **27 new files** and changes nothing else:
- 9 skin roughness maps;
- 8 per-set roughness maps and 10 sclera maps in `Tyler\Injury\`.

Then run `CraftXR/Avatars/Workshop avatars: import + build all` and re-render the comparison sheets.
