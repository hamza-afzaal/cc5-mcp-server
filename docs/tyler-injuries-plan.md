# Tyler's injuries (CXRP-938): plan

Goal (owner, 2026-11-27): our finest character work, realistic within Quest 3 limits, good enough to show at the MHC
workshop. Only Tyler gets injuries.

## What makes it read as real

Forensic and emergency-medicine detail, not "red paint":

| Injury | Real-world look (hours after an assault) | How we build it |
|---|---|---|
| **Black eye (left), periorbital haematoma** | Upper and lower lid swollen, eye partly closed; deep violet to near-black on Fitzpatrick III–IV (red-blue on light skin), darkest at the lid crease, fading diffusely onto the cheekbone; skin taut and slightly shiny | Swelling blendshape (`Injury_EyeSwell_L`) + diffuse, normal and roughness painted on the head |
| **Subconjunctival haemorrhage** (same eye) | Bright red patch on the white of the eye, sharp edged, flat | Sclera texture edit on the left eye |
| **Cheekbone and jaw bruises** | Dark purple-brown, irregular, soft edges; a jaw bruise can show a knuckle-shaped pattern | Painted layers: dark core + diffuse halo, slight swelling in the normal map |
| **Split lower lip** | Short vertical split, swollen lip, dried blood brown-black and matte, a thin line of fresher red in the split | Lip swelling shape + texture; dried blood rougher than lip, fresh line glossier |
| **Cut above right eyebrow** | 1.5–2 cm laceration at the brow ridge (the classic punch split), edges dark red, closed with 2–3 steri-strips; dried blood trail toward the temple | Texture + normal; steri-strips painted as off-white strips with a faint edge shadow |
| **Knuckles (right hand)** | Abraded skin over the 2nd–3rd knuckles, pink-red raw centre with a dry brown crust, slightly swollen | Hand texture + normal (the learner looks at hands from 30 cm) |
| **Forearm (left, ulnar side)** | Defensive injuries: linear abrasion, oval bruises | Body texture |
| **Clothing** | Torn T-shirt collar, a few blood drops on the chest (dried brown, not red) | The torn T-shirt garment (separate task) + a cloth texture edit |

Colour rules (character-color-calibration spec):
- On Tyler's skin tone a fresh bruise is **dark purple to near-black**, not red-blue.
- Blood is never one red: fresh is bright red, venous is darker, dried is brown.
- Albedo stays inside 50–240 sRGB even in the darkest bruise core.
- Shadow detail stays above the Quest display floor (13/255).

## Severity levels

One JSON (`injury_presets.json`) drives everything:

| Level | Contents |
|---|---|
| none | Tyler as now |
| mild | Faint cheek bruise, small brow cut with steri-strips, slight lip swelling |
| moderate | Black eye (swelling 0.5, eye half open), cheek and jaw bruises, split lip, brow cut, knuckle abrasions |
| severe | Swelling 1.0 (eye nearly shut), subconjunctival haemorrhage, all bruises darker and larger, forearm defensive injuries, blood on the shirt |

## Technical route (Quest-safe)

- **Baked into Tyler's existing skin textures**, so there is no new material, draw call or texture slot.
  - A new S4 op, `injury`, paints each injury from a 3D anchor point on the body (as `paint_region` does) into the
    diffuse, normal and roughness maps.
  - Physically layered: a dark core, a diffuse halo, edge noise, and a roughness change (fresh blood glossy, crust
    matte).
- **One texture set per severity** (moderate and severe first). Unity swaps sets per scenario. A runtime mask in the
  skin shader can come later if Unity wants it; the baked maps are its source either way.
- **Swelling is a blendshape** added in S4, sculpted in Blender as a soft displacement around the eye and lip. Blink and
  visemes are checked at swelling 0.5 and 1.0 so the lids don't poke through.
- **Checks:**
  - renders at 0.5 m and 1 m;
  - the colour checks above;
  - CC4 / Blender preview;
  - the headset (the acceptance test).

## Order of work

1. Tyler's base must be right first: skin tone (spec says Fitzpatrick III–IV; his current skin is light) and the torn
   T-shirt.
2. Moderate severity on the face (black eye, cheek, lip, brow cut): the workshop showcase.
3. Hands, forearm and the severe level.
4. The mild level, Unity handoff and the headset review.

## Owner decisions (2026-11-27)

1. **Story: both.** The fresh injuries above, plus an **older bruise** (about a week old: yellow-green edges, brownish
   centre) on the upper arm or ribs. It's a separate toggle (`older_bruise`), so a scenario can use it for repeated
   violence or leave it off.
2. **Skin tone: whatever fits his use; the ticket text can be overridden.**
   - He is for paramedic and ED scenarios (intoxicated patients, assaults, falls) and isn't a one-trick avatar.
   - **Kept his current lighter skin.** Tying intoxication and violence to a minority ethnicity would build a stereotype
     into a teaching tool, and Jayden already covers a dark-skinned young male. On lighter skin the dating colours of
     bruises (red-purple fresh, yellow-green old) read clearly, which helps learners.
   - The colour rules still hold: the bruise values are tuned for his skin, and darker skin needs its own tuning.
3. **Workshop:** asked whether to show Tyler as a preview at the Nov 30 workshop (open).

## Intoxication layer (separate from the injuries)

So scenarios can combine states (drunk and uninjured, assaulted and sober, or both):
- flushed cheeks and nose (alcohol flush);
- conjunctival injection (bloodshot sclera);
- a slight sweat sheen (roughness);
- dishevelled hair.

Same route: baked texture sets plus a `intoxicated` flag in `injury_presets.json`.
