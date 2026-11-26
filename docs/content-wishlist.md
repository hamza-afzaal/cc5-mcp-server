# CC4 content wishlist: buy at the next sale

Content we've found and want, but haven't bought yet. Reallusion runs frequent sales (Black Friday, Year End Treat, seasonal), so this list is for buying at half price as the roadmap needs it. **When an item is bought, move it to [content-inventory.md](content-inventory.md)**: install the whole pack through CC4's Content Manager, run `check_export_license`, check triangles, materials and textures, then add it to `assets/allowlist.json`.

Prices are the list price, with the Black Friday 2026 price in brackets. Tracked on Huly CXRP-945; roadmap in CXRP-805.

## Bought at Black Friday 2026 (owner, 2026-11-26)

Move these to the inventory once installed and checked.

- Kevin Relaxed Pant & Shirt (Marketplace, 1,550 pts [775]): Harold; a shirt for Tyler.
- CC Knitwear Vol. 1 (Marketplace, 3,750 pts [900]): Harold's cardigan; Wei, Gloria.
- Lite Hair Plus Elder Vol. 1 ($59 [$29.50]): Harold, Wei, Gloria, Anne, the Elder (CXRP-944).
- Medical Combo ($65 [$32.50]): patient gowns, slippers, wristbands; male and female lab coats and surgeons for NPCs (CXRP-870).
- Kevin Hoodie & Jogger ($19.50 [$9.75]): Jayden, Remi; try on Maya first.
- Stylish Pants V1 – 6 Pack ($14 [$7]): women's trousers. **Use only styles 2, 3, 4 and 6**; styles 1 and 5 are ripped (see Quest notes).
- Maybe: Injury & Rescue, Lite Hair Afro Vol. 1 (owner's call; if not bought, they stay below).

## Wanted: buy when on sale and the avatar is next

| Pack | Store | List [BF 2026] | For | Needed by |
|---|---|---|---|---|
| [Injury & Rescue](https://www.reallusion.com/contentstore/iclone/pack/3d-animation-injury-and-rescue/default.html) (72 motions) | Content Store | $149 [$74.50] | lying on the ground, against a wall, crouching, limping, CPR, stretcher, helpers | CXRP-935, paramedic scenes |
| [Lite Hair Afro Vol. 1](https://www.reallusion.com/contentstore/pack/character-creator/3d-hair/lite-hair-afro-vol-1) | Content Store | $59 [$29.50] | textured hair; we own none | Remi (806), Gloria (807), wave 1 |
| [Hoodies & Joggers – F](https://www.reallusion.com/contentstore/pack/hoodies-and-joggers-f) | Content Store | $24.50 [$12.25] | only if the Kevin hoodie doesn't fit Maya | Maya (917) |
| [Camila Maternity](https://www.reallusion.com/contentstore/pack/character-creator/3d-cloth/camila-maternity) | Content Store | $19.50 [$9.75] | maternity jeans, tops, overalls, dress; fitted to Camila, CC 4.52+ | Amira (813), wave 2 |
| [Modern Islamic Dresses](https://www.reallusion.com/contentstore/pack/character-creator/3d-cloth/modern-islamic-dresses) | Content Store | $19.50 [$9.75] | 5 hijabs, long dresses; cultural review applies | Amira (813) |
| [Susan Casual Pants & Top](https://www.reallusion.com/contentstore/pack/character-creator/3d-cloth/susan-casual-pants-and-top) | Content Store | $19.50 [$9.75] | older women's casual; floral pants are busy (aliasing), recolour | Gloria / Anne |
| [Paramedics Teams](https://www.reallusion.com/contentstore/pack/character-creator/3d-cloth/paramedics-teams) | Content Store | $49 [$24.50] | 6 paramedic outfits, props, gloves; recolour to a Canadian service | NPC crew (870) |
| [Sit and Talk Combo](https://www.reallusion.com/contentstore/iclone/pack/3d-animation-sit-and-talk-combo/default.html) | Content Store | $149 [$74.50] | seated talking loops, male and female | NPC family / waiting room (870) |
| [Lite Hair Afro Vol. 2](https://www.reallusion.com/contentstore/pack/character-creator/3d-hair/lite-hair-afro-vol-2) | Content Store | $59 [$29.50] | more textured styles, once Vol. 1 is used up | later roster |
| [Character Design Lite Hair Kit](https://www.reallusion.com/contentstore/pack/character-creator/3d-character/character-design-lite-hair-kit) | Content Store | $472 [$149] | 8 Lite Hair packs; we own 2 of them. Only worth it if we need 4+ of the rest | later roster |

## Not yet checked (look at these at the next sale)

- [HairStudio Beard Styles Vol. 01](https://www.reallusion.com/contentstore/category/character-creator?keyword=beard) (ToKoMotion, $49 [$24.50]): Gurdeep's full beard. Check it's card-based (cheap on Quest), not strands.
- Wounds Decal Bundle (LookingGlassGraphics, $8 [$4]): a possible source for the injury layer (CXRP-938). It must be clinical, not gory.
- Ultimate Painful Mocap Collection (Uhana Mocap, $15 [$7.50]): pain motions; check quality.
- ActorCore motion store: its search didn't work on 2026-11-26; look there for lying, in-bed and seated-on-the-ground clips.
- Wheelchair prop (wave 3): not searched yet.

## Not available to buy: build or commission

- **Gurdeep's dastar** (812): the store only has costume turbans, which the CXRP-805 guardrails rule out. Build it in Blender or commission it, with cultural review.
- **Wei's hearing aid** (815): small, build it in Blender.
- **Realistic child (~8) base** (wave 3): the kid packs are stylised (ToKoMotion Kids Morph Collection) or After Choices characters (licence risk, see AC Fiona).
- **In-bed supine idles:** none found; derive from the Injury & Rescue lying clips in Blender (CXRP-935).

## Rejected, and why

- **Any "CC5 …" pack** (CC5 Hospital Patients, Realistic Medical Scrubs, Medical Professional Lab Coat, CC5 Traditional Indian Robes): needs CC 5.05 or 5.10; won't load in CC4 4.70.
- Patient Gowns: the Medical Combo contains it.
- Turban / Kurta / Saracen outfits: costume signifiers.
- Two Strap Slippers: boutique sandal; the Medical Combo has slippers.
- Grampa: iClone 6 legacy character.
- Stylish Pants V2 (8K textures): V1 does the job at 4K.
- Black Friday gift tiers (AI Points, HD Glamor Mixer, Ultra Head demo): nothing we use; don't pad orders to reach them.

## Quest notes for new clothing

- **Ripped or holed garments** use alpha cut-outs for the holes. On Quest that means extra overdraw and shimmering edges, and the body under the hole can't be hidden, so it costs triangles too. Avoid them for patients.
- **Fine, high-contrast patterns** (small checks, florals) shimmer at conversation distance. Pick plain or large, low-contrast variants, or turn down the contrast with `set_texture_color`.
- **Fit:** CC4 conforms any garment to the current body shape, including bariatric, frail, pregnant or teen bodies. Clothes made for one base (Kevin, Camila, CC3+ Neutral) carry over to others, so we don't need a pack per body or per gender. Extreme shapes can stretch textures or clip; that gets fixed in the S4 Blender stage.
