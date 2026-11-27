# CXRP-918 / 938: Tyler, with injury and intoxication states (handoff to the Unity agent)

Tyler is a man of about 34 (181.5 cm), built through the same pipeline as Harold, Jayden and Maya. He is the
paramedic / ED patient for **assault, intoxication and falls**, so one avatar carries several states:
- injury severity: **none / mild / moderate / severe**;
- two toggles: **older bruise** (about a week old) and **intoxicated**.

He is for the MHC workshop (Nov 30). New avatar: fresh import, fresh prefab, new folder `Tyler`.

## 1. Model (copy it yourself)

| From | To |
|---|---|
| `D:\Business\Code\art\characters\tyler\blender\` | `Assets\_CraftXR\Art\Models\Avatars\Tyler\` (new folder) |

Copy `tyler.fbx`, `tyler.json`, `tyler.fbm\` and `textures\tyler\`. **Always import the FBX and the JSON together**
(CCiC). Skip `tyler_pre_injury_shapes.fbx.bak`: it's a local backup.

- **45,688 triangles, 16 material slots, 263 blendshapes.**
  - S4 validate PASS. The injury shapes and the collar tear were added after S4 on purpose.
  - The export **keeps the skin under his clothes** (needed so the chest shows through the torn collar). It's pulled in
    under the tee (3 cm), jeans (3 cm) and boots (1 cm), except a 7 cm sphere behind the tear, which keeps its true
    surface.
- **Meshes:**
  - `CC_Game_Body` (head subdivided once), `CC_Base_Eye`, `CC_Base_Teeth`, `CC_Game_Tongue`, `Male_Brow_2`;
  - `All_around_Buzz_Cut`;
  - `Basic_T_shirts` (heather grey): **split along the neckband seam on his left front** (6 duplicated vertices,
    weights copied), with its own BlendShape `Injury_CollarTorn`;
  - `Rocker_Jeans` (charcoal), `Boots_Black`.
- **Clothes in motion** (Stand Talk + Sit Talk, 2 influences): single vertices only (one at the sleeve, one at a boot
  top, one at the waistband).
- **Smoothness:** tee and jeans 0.85, boots 0.65, hair 0.55 (hair normal at half). Skin normal `Strength` 50: he reads
  mid-30s with it.
- **Floor:** heel joint 7.00 cm, ball 2.78 cm.
- **Web:** `characters\tyler\blender\web\tyler.glb` (5.8 MB, uninjured) is for the owner's web upload.

## 2. Injury and intoxication states

### Textures

The sets are in `D:\Business\Code\art\characters\tyler\injury\sets\<set>\`. Each set replaces only the textures it
contains; everything else stays the base texture from `tyler.fbm`.

| Set | Contains | When |
|---|---|---|
| (base) | `tyler.fbm` textures | uninjured, sober |
| `mild` | skin diffuse + normal, tee | small cheek bruise, brow cut with steri-strips, a few blood drops |
| `moderate` | skin diffuse + normal, left eye, tee, jeans | black eye, cheek + jaw bruises, split lip, brow cut, knuckle abrasions, subconjunctival haemorrhage (left eye), blood drops + collar smear, dusty knee, grime on the back |
| `severe` | as moderate | everything darker / larger, forearm defensive bruise + abrasion, heavier blood on the chest, both knees |
| `none_intox` | skin diffuse, both eyes | intoxicated, uninjured: flushed cheeks and nose, bloodshot eyes |
| `moderate_intox`, `severe_intox` | as the level + intox | assault while drunk |
| `moderate_older`, `severe_older` | as the level + older bruise | + a ~1-week bruise on the left upper arm (yellow-green edge, brown centre): repeated violence |

File names match the base textures:
- `Ga_Skin_Body_Diffuse.png`, `Ga_Skin_Body_Normal.png`;
- `Std_Eye_L_Diffuse.jpg`, `Std_Eye_R_Diffuse.jpg`;
- `Basic_T_shirts_Diffuse.jpg`, `Basic_T_shirts_Normal.png` (moderate+: frayed edges of the tear), `Rocker_Jeans_Diffuse.jpg`.

Plus **`Ga_Skin_Body_WetMask.png`** (moderate and up): white where the blood is still fresh and wet (the line in the
lip split and the brow cut), black elsewhere. It's not a CCiC texture: use it for the skin smoothness upgrade below.

**Suggested Unity set-up:** one material variant per set (or swap the texture references at scenario start), driven
by the scenario's injury level and toggles. It's all baked into the existing maps, so there are no extra materials,
draw calls or texture slots on LOD0.

### Swelling blendshapes (set with the level)

| Shape | Meshes | none | mild | moderate | severe |
|---|---|---|---|---|---|
| `Injury_EyeSwell_L` | `CC_Game_Body`, `Male_Brow_2` (set both) | 0 | 0 | 0.5 | 1.0 |
| `Injury_CheekSwell_L` | `CC_Game_Body` | 0 | 0 | 0.6 | 1.0 |
| `Injury_LipSwell` | `CC_Game_Body` | 0 | 0.3 | 0.7 | 1.0 |
| `Injury_CollarTorn` | `Basic_T_shirts` | 0 | 0 | 0.6 | 1.0 |

- `Injury_EyeSwell_L` includes 70 % of his own `Eye_Blink_L`, so at 1.0 the left eye is nearly shut.
- **Blink while swollen:** SALSA/EyeAnimator blinks add on top. At swelling ≥ 0.5, clamp `Eye_Blink_L` to
  `1 − 0.7 × swelling` so the lid doesn't over-close. Please check this in the headset.
- `Injury_CollarTorn` opens the real split: the shirt body drops ~3.6 cm (at 1.0) away from the neckband, showing the
  chest. At 0 the split is closed and invisible.
- These are static per scenario; don't animate them.

## 3. Clip library (copy it yourself)

| From | Files |
|---|---|
| `D:\Business\Code\art\characters\tyler\exports\library_v0\unity\` | `Tyler_<clip>.fbx` × 28 + `library_v0_manifest.json` |

It's the same set and fix rounds as every body. `Posture_Sitting` stays retired.

- **Hips:** ×1.121.
- **Standing clips:** `floor_at_0: true`. Planted foot slide is 0.07–2.1 cm/s.
- **Seated (`seat_contact_cm`):** Sitting_Idle 44.2, SittingAva 44.3, StandToSit / SitToStand 44.0.

## 4. Face words

`tyler_vocab.json`:
- 18 words; **guarded** drops `Eyelid_Outer_Down_L/R`, as on every Kevin-base avatar.
- Face library: `tyler_face_library.json` (39 poses).
- Review sheet: `tyler_vocab_review_head.png`.

The tongue has no `Jaw_Open`, as on Kevin's base.

## 5. Prefab

The usual new-avatar set-up:
- CCiC import;
- SALSA OneClick;
- the CraftXR components, TwistDriver, skin quality and the BlendShapeFollower;
- a stance override controller: StandIdle = HumanIdleBreathing, StandTalk = chat_anim_1, SitIdle / SitTalk = Sitting_Idle;
- the addressable and the catalog row;
- **plus** the injury-level / intox / older-bruise switch above.

## Upgrades we'd like from Unity (after the workshop)

1. **Wet versus dried blood shine:** `Ga_Skin_Body_WetMask.png` is ready in each moderate/severe set. The skin shader
   needs to read it (smoothness up to ~0.75 where white); today CCiC sets one smoothness for the whole skin.
2. **Runtime mask instead of texture sets:** one injury mask blended in the skin shader would replace the 8 sets. The
   baked sets are its source.

## Please report back

1. Each level in the headset at 0.5 m and 1.5 m:
   - the black eye reads as bruising, not make-up;
   - the eye haemorrhage shows at moderate (the left eye, outer side);
   - the steri-strips read as tape.
2. Swelling 0.5 and 1.0 with blink and talk: no lid poke-through, and the brow follows.
3. The intoxicated layer reads (flush, bloodshot) without looking sunburnt.
4. The torn collar at moderate and severe: the gap shows chest skin (not a hole into the body), and the frayed edges
   read as cotton.
5. The Quest check: **this is the acceptance test.**
