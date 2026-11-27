# CXRP-870: five NPCs (handoff to the Unity agent)

These are background people for the MHC workshop scenarios (Nov 30). They talk, blink, stand, sit and walk, but they
don't act out emotions, so they're lighter than the hero avatars:
- **Face:** about 44 shapes (lip-sync visemes, smile, brows, cheeks, blink) instead of about 190.
- **Clothing:** reduced for viewing at 1–2.5 m.
- **Head:** no head subdivision.
- **Clips:** a 9-clip set instead of 28.

All five are **new avatars**: fresh import, fresh prefab, one new folder each.

| NPC | Role | Folder | Triangles | Slots | Shapes |
|---|---|---|---|---|---|
| `npc-nurse-01` | nurse, ~35, navy scrubs | `NpcNurse01` | 39.0k | 16 | 63 |
| `npc-physician-01` | senior doctor, ~60, green scrubs, stethoscope | `NpcPhysician01` | 30.4k | 22 | 61 |
| `npc-family-01` | patient's relative, ~60, taupe coat | `NpcFamily01` | 27.3k | 17 | 63 |
| `npc-guardian-jayden` | Jayden's mother, 40s, blue shirt, black jeans, long braids | `NpcGuardianJayden` | 38.2k | 16 | 63 |
| `npc-guardian-maya` | Maya's father, 40s, grey-blue shirt, jeans | `NpcGuardianMaya` | 32.1k | 16 | 61 |

All five pass S4 validate. The physician's 22 slots come from the stethoscope's 6 materials.

## 1. Models (copy them yourself)

For each NPC:

| From | To |
|---|---|
| `D:\Business\Code\art\characters\<id>\blender\` | `Assets\_CraftXR\Art\Models\Avatars\<Folder>\` (new folder) |

Copy `<id>.fbx`, `<id>.json`, `<id>.fbm\` and `textures\<id>\`. **Always import the FBX and the JSON together** (CCiC).

- **Face shapes kept** (bind by name; the lists are in `blender\reports\<id>_shapes.json`):
  - SALSA visemes, `Jaw_Open`, smile/dimple/mouth-down;
  - cheek puff/raise, brow raise/drop, eye squint;
  - nose sneer/flare/crease;
  - `Eye_Blink_L/R`;
  - the tongue's 6–7 viseme shapes.
  - The brows keep only the moving shapes that the body still has.
- **Smoothness** (in the JSON):
  - scrubs, shirts and denim 0.85; wool coat and knit 0.9;
  - shoes 0.65–0.75;
  - hair 0.55 with the hair normal at half, as on every avatar.
- **Clothing tints are baked in the materials:**
  - the guardians' shirts and the family member's coat use a diffuse colour or a baked texture colour;
  - the JSON carries the diffuse colour (for example the father's shirt `[107, 115, 92]`).
  - Please keep CCiC's material colour, so the father's shirt doesn't come out light blue like the mother's.
- **Jayden's mother's braids** are moved in front of her shirt (CC4 has no hair collision). They're 15.5k triangles in
  one hair material. Please check them in motion.
- **Clothes in motion** (`cloth_check`, 2 bone influences, Stand Talk + Sit Talk), after skin insets on the nurse
  (scrub top) and both guardians (shirt; the mother's jeans too):
  - nurse: 5 torso vertices up to 1 cm standing, 3 seated (one 3 cm sample);
  - Jayden's mother: 2–3 single arm vertices in the sleeves;
  - Maya's father: 2 single vertices; his sneaker tops touch the jeans hems (most < 0.4 cm, single vertices up to
    3 cm seated);
  - physician and family member: a few vertices, all under 0.5 cm except 2–4 scrub/sneaker hem vertices seated.
  This is the same level we accepted on the heroes.
- **No web GLBs** for the NPCs yet.

## 2. Clips (copy them yourself)

| From | Files |
|---|---|
| `D:\Business\Code\art\characters\<id>\exports\library_v0\unity\` | `<Id>_<clip>.fbx` × 9 + `library_v0_manifest.json` |

The file prefix is the id with a capital first letter, e.g. `Npc-nurse-01_Gesture_HumanIdleBreathing.fbx`.

The set:
- `Gesture_HumanIdleBreathing` (StandIdle), `Conversation_chat_anim_1` (StandTalk);
- `Posture_Sitting_Idle` (SitIdle / SitTalk), `Posture_SittingAva`;
- `Posture_Sitting_StandToSit`, `Posture_Sitting_SitToStand`;
- `Motion_WalkRelaxed_1Start / 2Loop / 3End`.

They're fitted to each body with the same fixes as the hero library (loops, pops, floor, arm roll).

| NPC | Hips | Floor (heel / ball cm) | Seat contact (cm) | Standing foot slide (cm/s) |
|---|---|---|---|---|
| nurse | ×1.042 | 7.79 / 3.98 | 44.0–44.2 | 0.2–1.0 |
| physician | ×1.114 | 8.24 / 3.97 | 44.2–44.4 | 0.13–0.22 |
| family member | ×1.040 | 6.57 / 2.74 | 43.9–44.1 | 0.2–1.0 |
| Jayden's mother | ×1.042 | 7.45 / 3.64 | 44.1–44.2 | 0.2–1.0 |
| Maya's father | ×1.082 | 6.55 / 2.37 | 44.1–44.2 | 0.13–0.21 |

Standing clips are `floor_at_0: true`. All seated clips are on the 44 cm chair.

## 3. Prefab

The usual new-avatar set-up:
- CCiC import, no hand fixes;
- SALSA OneClick (it binds the kept visemes by name);
- the CraftXR components, TwistDriver and skin quality;
- the BlendShapeFollower for the brows;
- a stance override controller: StandIdle = HumanIdleBreathing, StandTalk = chat_anim_1, SitIdle / SitTalk =
  Sitting_Idle;
- the addressable and the catalog row.

There's no face vocabulary: NPCs only lip-sync and blink. An emotion word sent to an NPC should fall back to neutral.

## Please report back

1. Each NPC at 1–2 m in the headset: clothing reads clean, with no faceting on the sneakers or boots, and the
   stethoscope tubing is round.
2. Jayden's mother's braids in StandTalk and Sitting_Idle: they shouldn't pass through the shirt.
3. The father's shirt is grey-blue, not the mother's light blue.
4. The Quest check (draw calls and frame time with several NPCs plus a hero in one room): **this is the acceptance test.**
