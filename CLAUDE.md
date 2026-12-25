# CC4 MCP Bridge: project context

An MCP server that lets Claude drive **Character Creator 4.70** for the CraftXR character pipeline, stages S0–S3 of the design: allowlisted content → recipe authoring → optimization on saved copies → Unity FBX export for Quest 3. It's a fork of the CC5 bridge by macka (mackatwentytsuru/cc5-mcp-server), ported and hardened.

```
Claude ⇄ stdio ⇄ src/ (Node/TS MCP server) ⇄ HTTP 127.0.0.1:5101 ⇄ cc4-plugin/ (Python 3.8 inside CC4) ⇄ RLPy ⇄ CC4
```

**New avatar? Follow [the end-to-end checklist](docs/new-avatar-checklist.md).**

**What we own and what it's for:** [content inventory](docs/content-inventory.md). A SessionStart hook runs `tools/content_scan.py --hook`. When it reports library changes, catalog them in the inventory and run `python tools/content_scan.py --write` (see the inventory's "Keeping this in sync").

**Design docs:** [pipeline design v0.3](docs/craftxr-character-pipeline-design.md) · [color & realism spec](docs/craftxr-character-color-realism-spec.md) · [kickoff v2](docs/cc4-bridge-kickoff-v2.md) · [Phase 0 plan + decisions](docs/phase0-plan.md) · [spike results](docs/spikes.md) · [Phase 3 report](docs/phase3-report.md) · [CC4 RLPy reference](docs/rlpy-api-reference.md) · [facial inventory](docs/facial-inventory.json)

## Hard rule: nothing goes on the C drive (owner, 2026-12-24)

- **Never create, copy or save anything on `C:`**: no folders, renders, reports, caches, temp files or downloads. That includes the C root, the user profile, `%TEMP%`, `/tmp` and Program Files.
- Everything we store goes under **`D:\Business\Code\art`**. Any other place needs the owner's yes first, for that place. Owner: "C is windows and software install only, D is where all my work lives". **The Linux (WSL) disk is physically on C**, so no data there either: AI models and datasets go in `D:\models` (owner's one home for all models, 2026-12-24; index in its `README.md`; `/mnt/d/models` from Linux). Only installed software stays on C: the Python environments and code in `~/craftxr-ai`, and the CC4 plugin link in Program Files.
- Scratch files go in `D:\Business\Code\art\characters\_testbench\`, never in a system temp folder. Point `TEMP`/`TMP` at `characters\_testbench\blender-tmp` for Blender.
- **Always give full `D:/...` output paths.** Blender resolves a relative `render.filepath` from the drive root: that is how `C:\characters` and `C:\_testbench` appeared. Wrap every output path in `os.path.abspath`.
- After running a new or changed script that writes files, check that nothing new appeared in `C:\`. If it did, tell the owner straight away; the owner decides about deleting.

## Where things live

Everything stays under `D:\Business\Code\art`:

| Path | What | In git |
|---|---|---|
| `cc5-mcp-server\` | this repo: bridge code, tests, docs, `assets\allowlist.json` | yes (`main`) |
| `cc4-recepies\` | recipes, `recipes\<id>.json` (git@github.com:CraftXR/cc4-recepies.git) | yes, small JSON only |
| `blender-pipeline\` | S4 refinement stage: edits the CC4 export in place (decimate clothing/teeth, prune unused shapes), with its own `CLAUDE.md`; output in `characters\<id>\blender\` (git@github.com:CraftXR/blender-pipeline.git, private) | yes (`main`) |
| `characters\<recipe id>\` | `recipe.applied.json`, `projects\`, `exports\`, `renders\`, `reports\` | **no** |
| `characters\_testbench\` | spikes (`phase1b-spikes\`), E2E transcripts, smoke tests, scratch | **no** |
| `C:\Program Files\…\Character Creator 4\Bin64\OpenPlugin\CC4_MCP_Bridge` | a **junction** to `cc4-plugin\`, nothing else | — |
| `D:\Business\Reallusion\Reallusion Templates\` | CC4's own content library (read-only for us) | — |

The bridge **refuses to write outside `characters\`** (`CC4_WORKSPACE`). Never write to the user profile, `%TEMP%` or Program Files. Don't touch Unity from here; ask the user for Unity-side status.

## Verified environment (spikes, 2026-09-23)

| Item | Value |
|---|---|
| Character Creator | 4.70.5323, embedded Python 3.8.8, PySide2 |
| Plugin loading | `rl_plugin_info = {"ap": "iClone", "ap_version": "8.0"}` + `initialize_plugin()` auto-load; bridge up 8–20 s after launch |
| Unity (downstream, not this repo) | 6000.3.15f1, URP 17.3.0, Quest 3, Meta XR SDK, SALSA, CCiC Unity Tools |
| Test character | CC4 Camila template: CC4Extended facial profile, 15 visemes (+None), 164 expression sliders / 17 categories, 102 skin bones (101 in FBX), 21 materials bare / 24 clothed |

### What works from Python (verified at runtime)

- Morphs: 123 categories / 2,778 IDs; set/read by ID; one `BeginAction` batch = one undo step.
- Content: `RFileIO.LoadFile` for `.ccAvatar` (replaces the scene avatar, ~4 s), `.ccCloth`/`.ccShoes` (~2 s); `RScene.RemoveObject`.
- `RFileIO.SaveProject(path)`: 0.35 s, ~119 MB, and the **current project switches to the copy** (the save-as guard relies on this). `LoadProject` works.
- Export: `ExportFbxFile(avatar, path, RExportFbxSetting)` 4–7 s; `ExportJson` writes the `.json` sidecar; `SetTextureSize` caps textures; `RemoveHiddenMesh` + `RemoveTearLineAndOcclusion` cut −22% triangles; `SetIncludeMotionPath` + `RemoveAllMesh` gives a motion-only FBX.
- Jobs: `/health` and job status stay responsive during exports (the GIL is not held).
- Renders: `SetCameraLocation(Front/Face)` + `RenderImage` at any size. Presets frame the **selected** object, so select the avatar first. The Preview Camera has no Transform control, so three-quarter views turn the avatar and restore it.
- `RIAvatar.ConvertTo(ActorBuild | LOD1 | LOD2, bakeExpression, bakeTexture, pose)` works on copies, but **shows two modal OK dialogs** (semi-automatic). `bakeTexture=False` has no observable effect.
- **`ConvertTo(ActorBuild)` is not the hero route.** It can't set Single Material, separate eyelash or texture size, and it ignores the UI dialog's last-used settings: the body comes out with 6 materials instead of 1 (tested 2026-09-30). **Convert to Game Base stays a manual UI step.**
- `RFileIO.LoadProject` works (`open_project` tool): re-export a saved conversion under a new name without converting again. An opened project is not a saved copy (irreversible steps still need `save_project_as`).
- `RIMaterialComponent.MergeMaterialUV(meshes, size, Png, 2)`: shared atlas, no dialog, ~40 s; reduces materials, not draw calls.
- `RFileIO.CheckExportFbxHasLicense(obj) -> bool` (`check_export_license`) **does catch unowned content**. AC Fiona 8K (an After Choices character that sits in the template folder but isn't owned) returned NOT exportable, and CC4 showed "DRM Missing" for her head and body sliders. Being in the template folder doesn't mean you own it. **Load and run `check_export_license` before marking any new allowlist item `verified`.**

### Traps (each one bit us)

- **Never iterate SWIG `FloatPair`** (e.g. `GetShapingMorphMinMax`): `__getitem__` never raises `IndexError`, so `list(pair)` hangs CC4 (it reached 35 GB). Use `.first/.second`.
- **Morph catalog not ready:** an avatar loaded right after CC4 starts shows only 3 "Actor Parts" categories and its sliders read 0. Reload the avatar (`apply_recipe` does this automatically). The bridge caches the catalog per avatar. It no longer caches a near-empty catalog (fewer than 100 sliders), but slider packs downloaded mid-session still only show up after the next `load_item` of the base.
- `GetShapingMorphMinMax` is only the UI default range and **isn't enforced**; it also differed between sessions. Clamp to ±1 and warn instead.
- ActorBUILD renames `CC_Base_Body` → `CC_Game_Body` (SALSA OneClick binds by mesh name). LOD1/LOD2 are remeshed into one mesh with **no facial blendshapes**.
- `GetMotionBones` and `RScene.SetHDSubdivisionLevel` don't exist in CC4. Facial blendshapes aren't mesh morphs before export; use the facial profile/viseme components.
- The `InstaLodPreset` export flag does nothing from Python.
- Every `export_fbx` option must also be forwarded in `_export_fbx_action` (a hand-written list); `reset_bone_scale` was once silently dropped there. `tests/bridge/test_server.py` now fails on any missing one.
- Purchased Lite Hair Plus styles use plain **PBR** in CC4 (only diffuse/normal/opacity/AO maps; no flow/ID/root), so no RLHair shader is exported for them; that's by design, not an export bug.
- **SkinGen and make-up presets work from Python, with one extra step.**
  - Apply them with `load_item` (type `makeup`, or `skin` for a `.ccSkinGenPreset` skin base); the bridge calls `RFileIO.LoadFile(path, True, avatar)`.
  - CC4 then **stays in SkinGen mode**, with hair, brows and clothes hidden in the viewport and renders. `RScene.Show` doesn't bring them back, and there's no API to leave the mode. **`save_project_as` a copy, then `open_project` it.** That leaves the mode, and the make-up is kept: Megan, 2026-09-30. `apply_recipe` does this itself after `skin.preset` / `skin.layers` (copy `<id>_recipe_<timestamp>`).
  - A second preset of a kind already on the avatar opens an **Add / Replace** dialog. `load_item` wraps SkinGen presets in `RGlobal.SetSilentMode(True)`, which answers **Add** (tested: a second Blush Round stacked, 2026-10-02). Without it the dialog waits for the owner.
  - The Human Anatomy brow presets point to a texture in a CC3 template folder (`C:\Users\Public\Documents\Reallusion\Template\Character Creator 3 Template\...\Makeup\1_S*.png`) that isn't installed. A "texture failed to load" dialog then waits for OK. **Run `python tools/preset_refs.py <preset or folder>` before applying a preset**: it lists missing textures. Presets downloaded one at a time miss their pack's textures. Install **whole packs** through CC4's Content Manager; since 2026-10-01, 696 of 697 presets pass (`docs/content-inventory.md`).
  - Base characters with 3D brow meshes (Camila's `Camila_Brow`) keep those brows; a SkinGen brow layer only paints the skin.
- **The first render after a material or texture change is stale.** It catches the texture half rebuilt: the same hair state rendered once as a flat, pale blonde shell, then as natural brown on the next render (2026-10-01).
  - `capture_views` now does a throwaway warm-up render first.
  - On 2026-09-30 I wrongly blamed `set_color` for "flattening" hair because of this.
- **Recolour textured items (hair, brows, clothing) with `set_texture_color`.**
  - It wraps CC4's texture HSBC/CMY colour adjustment (`RIMaterialComponent.SetImageColor`): 7 values, −100..100, 0 = unchanged, read back with `diagnostics image_color "mesh|material"`.
  - On Megan: near-black Lite Hair, brightness +30 → natural medium brown. Brows (`Female_Brow`, both materials), brightness +15 and yellow +20 → warm brown matching the hair.
  - Saturation +45 or more brings out a green undertone in that hair texture.
  - `set_color` / `set_diffuse_color` set a diffuse tint instead.
  - **Saving bakes the adjustment into the texture**: after a reopen the values read 0 but the colour stays (2026-10-02). `export_recipe` can only read unsaved adjustments, so recipes carry `texture_colors`.
- **Human Anatomy sliders (`Body HA …` / `Head HA …`) leave a dark crescent above the upper lids**, plus a line across the irises, in CC4's viewport (already visible at 0.1). **Fix: `fix_eye_element`** (CC4's *Fix Eye Element*, `RIAvatarShapingComponent.FixEyeElement()`: no dialog, one undo step). `apply_recipe` runs it after the morphs; after manual `set_morphs`, call it yourself. Eyelid, lash, eyeball and occlusion sliders don't fix it. The exported mesh was clean even before the fix. Details: `../blender-pipeline/docs/body-proportions.md` (Megan, 2026-10-01).
- **Motions and poses:** `apply_motion` (allowlisted `motion` items; `RFileIO.LoadMotion` at time 0) works, and capture_views then renders the pose. **CC4 ignores `RGlobal.SetTime` from Python**: even Play+Pause and a 1-tick nudge leave the timeline at frame 0, so `set_time` reports failure. For seated checks use `.rlPose` poses, or a motion whose frame 0 is the wanted pose (Female Sit Talk is seated at frame 0). Frame-by-frame motion checks belong in Blender on `export_motions` clips (2026-10-01).
- **Facial clips (`.iTalk`) and the face pose library (CXRP-553, 2026-10-02):**
  - CC4 refuses an `.iTalk` both as an export include file and in `LoadMotion`. `apply_motion` loads it with `RFileIO.LoadFile(path, True, avatar, time 0)` instead.
  - A clip made for another facial profile opens a **Traditional / ExPlus** dialog. Silent mode picks Traditional, which loses the mouth and most of the brows (Happy Hi: smile 0 instead of 0.40). **ExPlus needs the owner's click.** `tools/face_capture.mjs` runs that way, one click per clip, resumable.
  - **Read face weights directly:** `diagnostics face_weights` returns `RIFaceComponent.GetExpressionWeights` sampled over the facial clip (no export, no timeline scrubbing); arg `groups` lists the expression names.
  - The library: `python ..\blender-pipeline\tools\face_poses.py library-samples` writes `characters\<id>\face\<id>_face_library.json`. Poses are keyed by shape name; the mouth (visemes, tongue) and "life" (blink, gaze, head) layers are split off; values above 1 are clamped.
- **Custom morph sliders from Python need the `.ObjKey`.** `export_obj` writes a bind-pose body OBJ plus an `.ObjKey` checksum (the `GenerateDrmProtectedFile` option). Reshape the OBJ in Blender, keeping the vertex order, then run `create_morph_slider` with that checksum. Without the checksum, `CreateSlider` returns Success and does nothing; the UI asks for it instead (2026-10-29). **Adjust Bones to Fit Morph rolled the bald man's eyes down**, pupils behind the lower lid, so it's off by default. The bald man's head (CXRP-721) uses `characters\bald\tools\head_wrap.py`.
- **Garment intake works from Python (2026-10-29):**
  - Export a CC4 FBX with **Reset Bone Scale on**. Without it, Blender's bind pose is wrong and the garment lands rotated and 4.6x too big.
  - Take the garment and the armature into Blender, edit it, and export mesh + armature.
  - Load it with `load_garment_fbx` (`RFileIO.LoadClotheFromFbx`): a round trip is exact to 0.01 mm. CC4 returns a failure status even when the garment loads.
  - **Keep CC4's own skin weights.** Copy them from the nearest vertex of a CC garment; a full data-transfer from the body made CC4 drop the thigh faces.
  - A Blender garment has **no CC4 hide-body mask**, so keep it 4–8 mm off the body, and run a body-side pass for bumps (nipples). Never push collars or cuffs: they are layered fabric and blow out.
  - Tools: `characters\bald\tools\garment_from_fbx.py` (+ `edits\*.py`) and `fit_accessories.py` (CXRP-721).
- **Human Anatomy `.ccAvatar` bases (Female Old etc.) use the Traditional facial profile**, not CC4Extended. Our face vocabulary, face library and SALSA set-up need CC4Extended. Use Camila's base with the matching `Head/Body HA …` sliders at 1 instead (Carter, CXRP-720, 2026-10-29).
- **Strand hair (Hair Builder `.rlhair`, e.g. Chic bun medium) takes its colour from the Digital Human Hair shader** (`RootColor`, `TipColor`, `_1st Dye Strength`), so `set_texture_color` barely changes it. Set the colour with `set_shader_parameter`; recipes record these in `shader_params` and drop unwanted hair pieces with `remove_items`.
- **Exporting a Game Base avatar at subdivision level 1 (`SetExportLevel(1)`) crashes CC4 4.70** (Megan, 2026-10-31; level 0 is fine). For a denser head use the S4 step `head_subdiv` (`..\blender-pipeline\tools\head_subdiv.py`, CXRP-621) instead.
- **Character Height works backwards: positive makes the avatar shorter.** −0.4 / −0.5 made the teens 176 / 173 cm. Maya (Camila base) at **+0.7 = 159 cm**. Always measure with `body_measure.py` on a whole-body export (`remove_hidden_mesh: false`) before Gate 1 (2026-11-27).
- **Eye presets (`.ccEye`, allowlist type `eye`, recipe `eyes`):** the Human Anatomy eyes (`Actor\Eye\Human Anatomy\`) match the realistic skins; `colors.eyes` barely tints an iris. CC4 asks **Replace / Material Only / Cancel**; `load_item` answers it in silent mode (Replace). Jayden, 2026-11-27.
- **Texture channel strength (`set_texture_weight`, recipe `texture_weights`, 0..1):** the head normal map at 0.2 softens the deep brow creases that the adult African skin scans give a teen. A weight set **in SkinGen mode is lost** on the save and reopen, so `apply_recipe` sets it after the SkinGen exit; set after that, it survives save and reopen. `GetTextureWeights` doesn't list the normal channel, so check with a render.
- A SWIG call with a wrong argument type can crash CC4. Check signatures in CC4's `RLPy.py` / `docs/rlpy-api-reference.md` first.

### UI-only (manual checklist steps)

InstaLOD *Merge Materials by type* (export dialog) · Optimize & Decimate **Custom** (templates are saved as `.ini` in `%LOCALAPPDATA%\Reallusion\Character Creator\4.0\4.0\CCBasics\LODTemplates`; Expression Morphs are greyed out whenever Polygon Reduction is on, so it's for background characters only) · **Convert to Game Base → Single Material** (the **hero route**: ~32k tris / 17 draw calls on clothed Camila, all face blendshapes kept, tongue stays separate) · clicking OK on `ConvertTo` dialogs.

**Hero route (decided 2026-09-23):** apply recipe → save copy → Convert to Game Base (Single Material, separate eyelash, 2048) in the UI → export. Clothing reduction and clipping fixes happen in the Blender stage (S4): `python ..\blender-pipeline\tools\run_s4.py ..\blender-pipeline\params\<id>.json` reads `characters\<id>\exports\` and writes `characters\<id>\blender\` (see `..\blender-pipeline\CLAUDE.md`). Details of the decimation test: `docs/spikes.md`.

## Tools (56) and the S1–S3 flow

`apply_recipe` → `capture_views` (Gate 1) → `save_project_as` → optional `convert_lod` / `merge_materials` → `start_export_fbx` (+ `lod_label`) → `get_export_status` (FBX counts + design §4 budget check) → `export_motions`. Plus `open_project`, `search_morphs`, `set_morphs`, `fix_eye_element`, `export_obj` / `create_morph_slider` (custom head/body shape from Blender), `set_face_pose` (key a face pose at time 0 for review renders), `apply_motion` / `set_time` (seated and pose renders), `list_items`, `get_inventory`, `load_item` (allowlisted only), `remove_item`, `load_garment_fbx` (garment intake), `set_color`, `set_texture_color`, `set_texture_weight` (channel strength, e.g. a softer head normal map), `load_texture` (workspace image into a material channel), `set_character`, `export_recipe`, `check_export_license`, `diagnostics` (read-only allowlist), `undo`/`redo`, and the kept look-dev tools (lights, camera, materials/shader, expression info). There's no code-execution tool.

## Unity export profile (working)

`start_export_fbx` sets this; it matches what `get_export_status` validated.

| Setting | Value |
|---|---|
| Preset | `EExportFbxOptions2_UnityPreset \| YUp \| ResetBoneScale` (flags2 = 33570818) |
| Options | `AutoSkinRigidMesh \| TPoseOnMotionFirstFrame \| RemoveHiddenMesh \| RemoveTearLineAndOcclusion \| ExportPbrTextureAsImageInFormatDirectory` (flags = 17072392) |
| Bone scales | **Reset Bone Scale on** (`reset_bone_scale`, default true): bakes body-proportion bone scales into the mesh, so every bone exports at scale 1 with InheritType 0 (like Ava). Without it CC4 writes non-uniform scales with segment scale compensation, which Unity ignores (Camila's head 0.62×, Kevin's hands 2.3×). |
| Textures | **`textures/<name>/<mesh>/<mesh>/<material>/`** (`pbr_texture_layout: format_directory`, default): the per-material folder with the custom-shader maps (RLEye, RLTeethGum, RLHair). Without it the JSON's shader image paths are empty and eyes, teeth, brows and lashes need hand fixes in Unity. |
| File name | hero LOD0 exports keep a plain name (no `_LOD0` suffix): CCiC flags `*_LOD0` files as LOD-group members (`isLOD=true`) |
| JSON sidecar | `EExportFbxOptions3_ExportJson` (flags3 = 1), required by CCiC Unity Tools |
| Subdivision | `SetExportLevel(0)` (base mesh) |
| Motion | `EnableExportMotion(false)` for LOD meshes ("mesh only") |
| Texture cap | 2048 LOD0 · 1024 LOD1 · 512 LOD2 (`SetTextureSize`) |
| Not used | `EmbedTexture`, `InstaLodPreset` (no effect), `RemoveUnusedMorph` (risky for SALSA) |
| Motion clips | separate FBX per clip: `SetIncludeMotionPath(clip)` + `RemoveAllMesh`, 30 fps (`export_motions`) |

Measured on clothed Camila: authored LOD0 42.2k tris / 19 material slots; ActorBUILD 29.7k / 19; LOD1 7.0k / 1 (54 bones); LOD2 800 / 1 (22 bones). Material slots vs the ≤ 8 LOD0 budget is open for M2.

## Morph recipes

Verified display names per archetype, filled in during M1/M2 from real CC4 data. Morphs are matched by **id** when given, else by **display name** (plus `category` if ambiguous); an unknown name fails the whole `set_morphs` batch. The Headshot pack repeats many display names ("Nose Width" under `Actor/Head` and `Actor/Headshot`), so `export_recipe` writes ids too.

| Archetype | Display names (value range used) | Notes |
|---|---|---|
| older adult (M) | | |
| older adult (F) | | |
| middle-aged adult (M) | | |
| middle-aged adult (F) | | |
| young adult | | |
| bystander template | | |

## Manual steps

1. **Install / repair the plugin link** (Administrator PowerShell, CC4 closed): `powershell -ExecutionPolicy Bypass -File install-plugin.ps1` (`-Uninstall` removes the junction only).
2. **Launch CC4.** For hot reload, the owner runs `powershell -ExecutionPolicy Bypass -File D:\Business\Code\art\cc5-mcp-server\scripts\start-cc4-dev.ps1`, which sets `CC4_DEV_MODE=1` and `CC4_RELOAD_SECRET` (read from `characters\_testbench\.cc4_reload_secret`). Plain launches run with dev mode off.
3. **Click OK** on CC4's two dialogs whenever `convert_lod` runs, then poll `get_export_status`.
4. **Allowlist upkeep:** add owned Standard-license items to `assets/allowlist.json` (type, path, license, `exportable`, `scene_names`) and set `verified: true` once the license is confirmed. Hair templates are `.rlHair`.
5. **Unity side (M2):** CCiC import, SALSA OneClick, validator. Ask the user; nothing in this repo touches Unity.

## Development

- Build/test: `npm run build` · `npm test` (vitest, coverage gate 80%) · `npm run test:py` (offline bridge tests with stub RLPy; checks Python 3.8 syntax).
- Live checks (CC4 running): `powershell -ExecutionPolicy Bypass -File scripts\smoke-test.ps1` (every endpoint) · `node tools\replay_check.mjs ..\cc4-recepies\recipes\<id>.json` (recipe replays identically) · `node tools\mcp_call.mjs <tool> '<json>'` (call tools through a real MCP client) · `python tools\fbx_stats.py <file.fbx>`.
- **Hot reload** (`cc4_api.py` only, dev mode): `curl -X POST -H "Content-Type: application/json" -H "X-Reload-Token: %CC4_RELOAD_SECRET%" -d "{}" http://127.0.0.1:5101/reload`. Changes to `server.py`, `main.py` or `bridge_state.py` need a CC4 restart; the junction means no reinstall.
- Health: `curl -s http://127.0.0.1:5101/health`; routes: `curl -s http://127.0.0.1:5101/api`.
- Adding an action: see `.claude/rules/cc4-dev.md` (registry in `cc4_api.py`, TS client → tool → tests; the route-agreement test catches drift).
- Registered with Claude Code as `cc4` (user scope): `claude mcp add --scope user --transport stdio cc4 -- node D:\Business\Code\art\cc5-mcp-server\build\index.js`.

## Never commit

Exported FBX/JSON/textures, `.ccProject` copies, renders, or anything from `characters\`. Recipes go to `cc4-recepies`, not this repo.
