# Eyes and teeth, part 1: right-eye flag fix + close-up checklist (2026-12-15)

## 1. Right eye marked as a left eye (11 avatars): fixed, JSON only

**Copied to Unity 2026-12-15** (all 11 files; each folder re-checked byte-identical afterwards).

CC4 exports `"Is Left Eye": 1.0` on **both** corneas for the male and workshop bases. CCiC's importer reads this
value for the eye shader's `_IsLeftEye`, so on these avatars the **right** eye's corner darkening and shadow are
mirrored (on the wrong side of the eye).

| Avatar | Folder | File |
|---|---|---|
| Kevin | `Avatars\Kevin\` | `kevin.json` |
| Bald man | `Avatars\BaldGuy\` | `bald.json` |
| Harold | `Avatars\Harold\` | `harold.json` |
| Jayden | `Avatars\Jayden\` | `jayden.json` |
| Maya | `Avatars\Maya\` | `maya.json` |
| Tyler | `Avatars\Tyler\` | `tyler.json` |
| NPC nurse | `Avatars\NpcNurse01\` | `npc-nurse-01.json` |
| NPC physician | `Avatars\NpcPhysician01\` | `npc-physician-01.json` |
| NPC family | `Avatars\NpcFamily01\` | `npc-family-01.json` |
| NPC guardian (Jayden) | `Avatars\NpcGuardianJayden\` | `npc-guardian-jayden.json` |
| NPC guardian (Maya) | `Avatars\NpcGuardianMaya\` | `npc-guardian-maya.json` |

- **What changed:** one value per file: `Std_Cornea_R` → `"Is Left Eye": 0.0`. Nothing else in the JSONs, no FBX or
  texture changes.
- **Not affected:** Megan, Camila, Carter (already correct).
- **Unity side:** rebuild the eye materials so CCiC picks the value up (re-run the CCiC build/import for these
  avatars), or set `_IsLeftEye = 0` on each avatar's **right** cornea material (`Std_Cornea_R`) by hand. Check: the
  darker corner shading of each eye should sit on the same side (inner corner) on both eyes.
- Every future art build fixes this automatically (S4 step `fix_eye_sides`).

## 2. Please send close-ups (no changes yet)

Screenshots in the headset or the Game view at about 0.5–1 m, mouth open (a talk frame or the `V_Open` viseme), of
**Megan and Kevin side by side** at least; all five originals if it's quick. What I'm checking:

1. **Teeth and gums brightness, men vs women.** CC4 exports very different settings for the two families, and CCiC
   applies them as they are:

   | | Megan, Camila, Carter, Maya | Kevin, bald, Harold, Jayden, Tyler |
   |---|---|---|
   | `_TeethBrightness` | 0.6 | **2.3** |
   | `_GumsBrightness` | 0.7 | **2.9** |
   | `_FrontAO` | 1.0 | 0.4 |

   With the textures, that puts the men's teeth at about 3× the women's brightness; I expect them to look glowing
   white. If they do, I'll bring the men to the women's level (about 0.7 / 1.6).
2. **Sclera shine on the men.** Their sclera roughness comes out of CC4 as **−0.58**, so `_ScleraSmoothness`
   becomes 1.58 (above 1). Do the whites of their eyes look wet or have hard, blown-out highlights? The women's
   sclera is at 0.8.
3. **Iris colour.** Megan, Camila and Carter share the same brown iris texture. Kevin, the bald man, Harold and Tyler
   share the same blue-grey one. Fine from a distance? (Picking different eye colours is the owner's call.)
