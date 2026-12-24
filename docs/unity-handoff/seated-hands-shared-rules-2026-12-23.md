# Seated hands: one set of rules for Unity and the web (2026-12-23)

Status: **proposal, nothing copied to Unity.** Owner's goal: Unity and the web treat the hands the same way.

Unity's `SeatedHandIK.cs` was ported to three.js: `blender-pipeline/tools/motion_review/seated_hands_unity.js` (exact port; it measures Megan's
thigh, belly and half-width the same as `MeganPrefab`). `seated_hands.js` next to it has the improvements below.

## Result

Every seated clip in the web packs (the 12-14 clips, not re-baked), 14 avatars. "Over 1 cm" = at some sampled moment (2 a second) a hand vertex is
more than 1 cm inside the clothed thigh.

| Clips over 1 cm | Main set (613 clips) | Crossed legs (82 clips) |
|---|---|---|
| As animated | 368 | 37 |
| Unity's current rules (exact port) | 244 | not run on all |
| Improved rules | 18 | 39 |

Left over in the main set: npc-family-01 (all 15, up to 2.1 cm at the coat's loose edges; looks fine by eye), bald (2, 1.03 cm), Tyler (1, 1.13 cm).

## Changes to bring into SeatedHandIK.cs

1. **Real leg surface, not one radius.** 10 bins along the thigh x 16 around it, 85th percentile of the clothed surface. Take the larger of two
   measurements: the bind pose, and a scan in the current pose (redone when the thigh turns more than 8 degrees, eased over 0.15 s).
   The hand also tilts with the slope.
2. **Each avatar's own hand thickness** (palm and thumb base) instead of 1.8 cm for everyone, and its own fingertip thickness.
3. **Thumbs are kept out of the leg too.** They were excluded, and were the deepest part on most avatars. Both thighs are tested.
4. **Relaxed fingers:** the bind pose fans the fingers and sticks the thumb out. 65% of the fan is removed and the thumb comes in 16 degrees.
5. **The finger lift is eased** (0.07 s) so fingers don't snap during blends.
6. **Elbow drop (new, affects Unity now):** the `Worried` clips have a hand-to-collar gesture that leaves the elbow stuck out at shoulder height, for up
   to a third of the loop (Upright, SitBack and Slouch are the worst; seen on all four avatars checked: Megan, Kevin, Camila, Tyler). When the elbow rises to
   within 9-17 cm of shoulder height, the arm swivels about the shoulder-hand line until the elbow hangs; the hand stays where the clip put it.
7. **The whole correction fades** over 0.35 s when the avatar stands up or sits down.

## The conversation layer

`performer.js` follows `EmotionBodyPlayer`, `EmotionFacePlayer` and `AvatarPosture` (timings, `<id>_vocab.json`, listening nods), so both platforms read the
same events the same way. Differences to agree on:

- It holds a small head pose per mood (sad: head and eyes drop; worried: a slight tilt). Unity does that only for `embarrassed`.
- It may change posture at a turn change (35% chance, at most every 20 s). Unity keeps the authored posture.
- Seated `worried` and `sad` lines alternate between the posture's own mood loop and its talk gestures.

## Still open on both platforms

- **Keep LegsCrossed off.** Hands still go into the raised knee on 10 of 14 avatars.
- The old `SitTalk` (crossed leg) puts Megan's hand 6 cm into the knee. Use the posture packs' Talk clips instead.
- npc-family-01: skin shows through the sweater at the belly when seated (art fix, ours).
- Is the 573-file delivery (`postures-part2-rest-hands-2026-12-18.md`) still wanted? The existing clips are enough with these rules, so our advice is to skip it.

## Update, evening of 2026-12-23 (CXRP-1374)

Three rules were added to the web version (`blender-pipeline/tools/motion_review/seated_hands.js`). Unity needs them too:

1. **Fingers are kept out of either leg for any hand near a leg**, not only for a hand resting on its own thigh. In crossed-leg clips the other hand lies on the raised knee; its own-thigh rest weight is 0, so nothing touched its fingers.
2. **Knuckles count too.** Index base, little-finger base and thumb joint are pushed out of the legs with 13 mm clearance, after the palm and wrist.
3. **Hands stay apart.** Each hand is four lines, wrist to fingertips. If two lines come closer than 34 mm, both hands give way half each, pulled toward their own side; up to 6 small passes a frame, eased over 0.06 s. This runs after the rest pose and before the legs push out.

Measured on all 14 avatars, every seated clip (704), 2 samples a second:

| | As animated | With the rules |
|---|---|---|
| Hand more than 1 cm inside a leg, LegsCrossed (82 clips) | 37 | 4 (worst 1.19 cm) |
| Same, all other clips (622) | 376 | 23 (worst 1.73 cm) |
| Hands touching or passing through each other for over 10% of the clip | 424 | 22 |

Hands-touching means bone lines closer than 2.5 cm. Cost: about 0.2 ms a frame.

Left: npc-family-01's thick coat (15 clips, up to 1.66 cm, looks fine by eye); Harold's hands still lie on top of each other in LegsCrossed_Talk3.

**LegsCrossed** stays off until the owner has looked at it again.

**npc-family-01 has a new build, not copied to Unity:** the S4 step deleted trouser faces under her open coat. Fixed with `open_outer` and `skin_inset` in her params.

## Update, night of 2026-12-23: arms, crossed legs, folded arms, no shake

Found with the new exact check (real clothed mesh, every moment; `blender-pipeline/tools/motion_review/README.md`). All in the web version;
**nothing copied to Unity yet**. The method for each is in `seated_hands.js` under the function name given.

1. **Arms stay out of the body, seated and standing** (`refreshTorso`, `bestSwing`, `bestSlide`). The clothed torso is scanned live into a
   14 x 28 grid. An elbow whose upper arm or forearm would sit in it swings about the shoulder-hand line, so the hand stays put. If the arm is too
   straight for that, the hand slides up to 6 cm out and 12 cm back.
2. **Crossed legs lie on each other** (`uncrossLegs`). Thigh, shin and shoe have a measured thickness; the upper (or front) leg's ankle moves up to
   14 cm and its knee swings, by the smallest change that clears. The foot keeps its direction.
3. **Folded arms are solved together** (`foldArms`). Clearing one contact at a time made the next one worse, so both wrists and both elbows are solved
   as one small problem, 10 times a second, eased. This replaces the earlier hand-off-forearm rule.
4. **Hands also stay out of the shins**, not only the thighs (`pushOut`).
5. **No sudden starts or stops.** The rest blend is now a critically damped spring (`spring`); the old straight ramp could turn round at full speed in one
   frame when a gesture skimmed the leg, which showed as a twitch. Every push is eased twice (`glide`). Unity has the same ramp, so it should have the same twitch.

LegsCrossed: the legs are fixed by rule 2, so the reason to keep it off is now only the owner's decision.

6. **No finger bends backwards** (`straighten`). Recorded gestures bend them up to 50 degrees past straight (little finger 38 degrees in `SitHandsInLap_Talk4`; found by the
   owner). Knuckles stop at 14 degrees back, the other joints at 4, eased. The clips themselves still have it, so Unity shows it too.
7. **Folded arms:** each hand lies along its own forearm (at most 18 degrees of bend), and moving a wrist outward costs more, so the forearms stay overlapped.

**Gaze (web `lib/avatars/gaze.ts`, to change before the posture packs go into the web app):** the head could lift only 20 degrees from the chest. Seated chests lean forward, so the
head stayed 13 to 20 degrees low and the eyes rolled up, white showing under the iris. `HEAD_PITCH_UP = 42` degrees fixes it (down stays 20); see `gaze.js` in `motion_review`.
Unity: please check whether its gaze has the same limit.

8. **The elbow is a hinge.** After placing the elbow, roll the upper arm so the forearm folds the way it did in the clip (`twoBone`). Without it the
   two-bone IK bent elbows up to 34 degrees sideways. Unity's hand IK probably needs the same; please check.
9. **Sitting down / getting up:** no resting pose there, but hands, forearms and fingers still stay out of the thighs once these are bent.

**Clip faults (to be fixed in the clips by the art side, not in Unity):** `StandToSit` ends by crossing the legs (good until 2.6 s) and `SitToStand` starts
from crossed legs (good from 3.15 s); `Talk4` and `Sad` flick the hands in the last second before the loop point.

10. **Blending a hand to its resting pose** (`turnHand`): blend the forearm twist as an angle through neutral, not with a plain slerp. A slerp can take the short way
    round through 180 degrees, which no wrist can reach (165 to 173 degrees on Megan and Carter in `SitAngry` / `SitTalk`). Unity's blend may do the same; please check.

## Update, 2026-12-24: wrist limits, new talking clips (nothing copied to Unity yet)

11. **Wrist and forearm stay in the human range** (`withinWrist`, applied last, in `place` and also on hands the fix otherwise leaves alone). Split the hand's
    rotation against its forearm into twist, bend and sideways tilt; ease each into its range over the last 10 degrees: twist +-92, bend -72 (back) to 80 (palm side),
    sideways -27 (thumb side) to 37. Rebuild it with a rotation that has **no twist of its own** (`bendOnly`); the shortest rotation adds twist and the limits leak by up to 12 degrees.
    If that turned the hand back, push palm, knuckles and fingertips out of the legs again. The recordings themselves break these limits, so Unity shows it too.

**Clips:** the cut transitions and the smoothed `Talk4` / `Sad` ends are now written into the web packs (`tools/glb_clip_edit.py`). Old `SitTalk` (worst overlaps of all clips, jerky) is replaced there by a
26 s talk made with Kimodo, plus two more, `SitTalk2` and `SitTalk3`. Each starts and ends on the resting hands of SitUpright. Unity still has the old ones; FBX versions exist and are not delivered.

## Update, afternoon of 2026-12-24: the owner's first review (nothing copied to Unity yet)

The owner judged 70 clips on Megan. Three faults, fixed on the review page and waiting for a second look; wait for that before building them in.

12. **Arms held crossed have their own settings** (`foldArms`, replaces rule 7 for them). Clearing every overlap pulled the arms apart until it was no cross any more.
    Held crossed = the wrists are swapped by more than 2 cm along the line between the elbows, and move slower than 6 cm/s against each other; blended in over 0.6 s.
    Then a wrist moves at most 1.5 cm, sleeves and arms may press in 2 cm, each palm turns about its own forearm (at most 100 degrees) toward the arm it holds, and the fingers
    curl round it (30, 34, 18 degrees on top of the relaxed hand). Keeping the hands apart (`separate`) is off meanwhile. The condition matters: without it, hands that are only
    near each other in a talking clip were pushed into the thighs and belly.
13. **Fingers live** (`live`). Clips made without fingers (all Kimodo clips, all idles) get slow play of about 8 degrees, each finger on its own waves; the hand opens up to 20 degrees
    as it sweeps and closes up to 12 as it stops, little finger first. On a resting hand fingers only lift. Off when the clip has its own finger motion (over 14 degrees/s) and
    while arms are held crossed. Take that speed from the difference of the quaternions, not from an acos of their dot product: compressed rotations are not exactly unit length,
    so a still hand reads as moving.

**Clip fault, trembling fingers:** `*_Talk`, `_Talk2` to `_Talk4` and `StandTalk` have recorded fingers that shake up to 30 times more than a clean clip. Smoothed with a Gaussian
(fingers 0.13 s, hand and forearm 0.06 s, run round the loop's end). Web packs are prepared, not swapped in; the FBX clips Unity uses still need the same step on the art side.
