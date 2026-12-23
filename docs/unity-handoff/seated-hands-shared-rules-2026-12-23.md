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
