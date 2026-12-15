# Seated postures: Megan's set + male talk gestures for the men (2026-12-14)

Follows [CXRP-1142-seated-postures.md](CXRP-1142-seated-postures.md) (8 postures × Idle, Listen, Talk, Talk2–4,
Worried, Sad) and [quality-pass-original-five-2026-12-14.md](quality-pass-original-five-2026-12-14.md) ("Still to
come"). Same file names, same folders, same manifest format as the earlier posture delivery.

**Copied to Unity on 2026-12-14** (owner's go-ahead): 184 files, byte-identical; a re-run of the dry run shows 0 left.

| Avatar | Unity folder | Files | What |
|---|---|---|---|
| Megan | `Avatars\Megan\Animations\Postures\` | 61 new | 60 posture clips + `postures_manifest.json` (305 MB); now 64, see the last two sections |
| Kevin | `Avatars\Kevin\Animations\Postures\` | 24 replaced | Talk2–4 in every posture + manifest |
| Bald man | `Avatars\BaldGuy\Animations\Postures\` | 24 replaced | Talk2–4 in every posture + manifest |
| Harold | `Avatars\Harold\Animations\Postures\` | 25 replaced | Talk2–4 in every posture + manifest |
| Jayden | `Avatars\Jayden\Animations\Postures\` | 25 replaced | Talk2–4 in every posture + manifest |
| Tyler | `Avatars\Tyler\Animations\Postures\` | 25 replaced | Talk2–4 in every posture + manifest |

Clip names: `<Name>_Sit<Posture>_<Layer>.fbx`, e.g. `Megan_SitKneesTogether_Talk2.fbx`. Postures: Upright, SitBack,
KneesTogether, KneesWide, HandsInLap, Slouch, AnklesCrossed, LegsCrossed.

## 1. Megan's seated postures (new)

60 of her 64 clips are accepted. They use the same rig and import settings as her loops.

**Not delivered (fall back as shown):**

| Posture | Missing layer | Why | Use instead |
|---|---|---|---|
| AnklesCrossed | Talk | her own standing-talk gestures sink the arms into her body | Talk2 |
| HandsInLap | Talk | same | Talk2 |
| KneesTogether | Talk | same | Talk2 |
| Upright | Sad | the slumped arms stay inside her for too long | Worried |

**How they are built:**
- Idle and Listen come from a new 15.3 s idle (her delivered StandIdle is only 5.7 s). Her standing pair in Unity is
  unchanged.
- Talk2–4 use the female BEAT speakers (as Camila, Carter and Maya).
- Sad uses the slumped `AD_emotion_depressed` (as the 12 Sad gap-fill clips).
- Her fuller build means her upper arms rest against her sides. Arm-against-side contact up to 4 cm is accepted as
  contact; arm-into-leg and leg limits are unchanged (≤ 3 cm).

**Checks:** loop QC 60/60 (pop ≤ 2.18 cm, reach ≤ 40.1 cm, 15.3–29 s); clothing check 60/60 (worst: 12 vertices at
3.05 cm into the sweater, not visible).

**Unity:** wire them into her posture state machine exactly as on Kevin. The manifest lists every delivered clip.

## 2. Men's Talk2–4: now from male speakers

Before, Talk2–4 for every avatar came from female BEAT speakers. The men now get three male speakers (Wayne, Scott,
Lawrence), so their gestures read as male. Same clip names, so this is a **reimport only**.

- **Avatars:** Kevin, the bald man, Harold, Jayden, Tyler; all 8 postures.
- **Checks:** loop QC and the clothing check pass on all 120 new clips. Two speaker windows were re-cut from calmer
  stretches, and 8 clips were rebuilt at lower strength to keep the hands out of the body.
- **Manifests:** each clip's `source` field now names the take (`beat_talk/BEAT_talk_ma|mb|mc`).

**One clip each is gone for Kevin and the bald man:** `Kevin_SitHandsInLap_Talk3.fbx` and
`Bald_SitHandsInLap_Talk3.fbx`. The male version only fits at 20% strength, so it was rejected. The **old
female-speaker files are still in Unity** but are no longer in the manifest. **Please delete these two files (and
their `.meta`)**, and use Talk2 or Talk4 in HandsInLap for those two avatars.

## Unity to-do

1. Reimport the five men's `Animations\Postures\` folders (Talk2–4 replaced; nothing to rewire).
2. Delete `Kevin_SitHandsInLap_Talk3.fbx` and `Bald_SitHandsInLap_Talk3.fbx` (+ `.meta`).
3. Import Megan's `Animations\Postures\` and wire it like Kevin's, with the four fallbacks above.
4. Headset check: a seated conversation for Megan (any two postures) and one male avatar on Talk2–4.

## Web (frontend, not Unity)

The web posture packs are rebuilt for Megan, Kevin, the bald man, Harold, Jayden and Tyler (Megan's: 0.79–1.08 MB per
posture).

## Added after the first copy: Upright Sad for Megan and Carter (copied 2026-12-14)

The two Upright Sad clips that fell back to Worried are now built: `Megan_SitUpright_Sad.fbx` and
`Carter_SitUpright_Sad.fbx`.
- **Why they failed before:** in Upright the hands rest on the thighs a little into them (~2.5 cm), and the slumped
  sad layer held them there, so they read as clipping at every strength.
- **Fix:** a new wrist clearance (`postures_1210.py --wrist-clear 1.5`) lifts a dipping wrist just above that resting
  height. Strength 0.3; arms 2.07 cm (Megan) and 2.49 cm (Carter), 0 s over 2.5 cm.
- **Checks:** loop QC (seam 0, pop ≤ 0.37 cm, feet ≤ 0.09 cm) and the clothing check pass; renders read as a slumped,
  head-down sit with the hands on the thighs.
- **Manifests:** both updated; Carter is now 64/64, Megan 61/64. Copied with the clips (4 files, 0 left on re-check).
- **Unity:** drop the Upright Sad → Worried fallback for these two.

## Megan's last three Talk clips (copied 2026-12-14)

`Megan_SitAnklesCrossed_Talk.fbx`, `Megan_SitHandsInLap_Talk.fbx` and `Megan_SitKneesTogether_Talk.fbx` are now built,
so **Megan has all 64 posture clips**; drop the Talk → Talk2 fallback in those three postures.
- **Why they failed before:** her own standing-talk loop keeps the arms close to the body, so in these closed postures
  the arms sank into her at every strength (3–8 cm).
- **Source now:** a calm 20 s stretch of the same female BEAT speaker as her Talk2–4 (Catherine, conversation 2 at
  500 s: about the speaker's median arm energy, low peaks), cut as `BEAT_talk_d`. It differs from Talk2–4, so the four
  talk clips still vary. Her other five postures keep their Talk from her own standing talk.
- **Fit:** strength 0.8 / 0.6 / 0.8; arms 1.8 cm or less into the body, 0 s over 2.5 cm.
- **Checks:** loop QC (seam 0, pop ≤ 1.64 cm, feet ≤ 0.09 cm, reach OK) and the clothing check pass; renders show
  her gesturing in front of her, clear of her body and legs.
- **Manifest:** each clip's `source` is `beat_talk/BEAT_talk_d`; 64/64 accepted. Copied with the clips (4 files, 0 left on re-check).
