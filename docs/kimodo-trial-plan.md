# Kimodo trial: new animations from text (prepared 2026-12-23, not installed)

[Kimodo](https://github.com/nv-tlabs/kimodo) makes 3D body motion from a sentence. Goal: fill the gaps in our animation set without buying packs.
It runs on this laptop (RTX 5090, 24 GB): about 17 GB of GPU memory, or under 3 GB with the text part on the CPU.

## What the owner does

1. Open the [Llama 3 8B page](https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct) signed in to Hugging Face. If it doesn't say access is granted,
   request it. Meta reviews requests by hand, so it isn't instant. WSL already has a Hugging Face login saved.
2. OK the download: Kimodo 1.1 GB + Llama 3 about 16 GB + smaller packages. PyTorch is already cached from the vLLM environment.

**Where it goes:** one WSL folder, `~/craftxr-ai` (`\\wsl.localhost\Ubuntu\home\hamza\craftxr-ai` in Explorer), with the program in `kimodo/` and the models in
`models/`. Motions are saved to `characters\_testbench\kimodo`. `~/vllm` stays untouched: Kimodo pins transformers 5.1.0, which vLLM 0.23 refuses.

Then Claude runs `blender-pipeline/tools/kimodo_setup.sh`.

## Is it any good for us? (decide after the first test)

- **Seated:** the published notes don't mention seated motion. We pin the hips and feet with keyframes from our own SitIdle.
- **Length:** 10 seconds per sentence at most. Loops need joining; we have tools for that.
- **Fingers and face:** not expected to be usable. Our hand fix and face layer cover them.
- **Skeleton:** exports BVH; needs a retarget to our rig in Blender (new work).
- **Licence:** use the SOMA models (NVIDIA Open Model licence). Never the SMPL-X one: research only.

Pass = 3 of the first 6 look natural on Megan and Kevin after retargeting. Otherwise stop.

## First clips to try

What our set lacks today, by group. Each starts "A person sitting on a chair ..."

| Gap | Motion |
|---|---|
| Pain | holds their stomach and leans forward · rubs their lower back · rubs their temple with one hand |
| Unwell | is short of breath, with a hand on the chest · slumps, tired, and slowly straightens up |
| Reactions | shakes their head slowly, no · shrugs with both hands open · leans back, surprised |
| Thinking | looks up and touches their chin, thinking |
| Showing | points to their own knee · holds up fingers, counting a list |
| Restless | bounces one leg nervously · checks the clock and shifts in the seat |

## State, evening of 2026-12-23

- Installed in `~/craftxr-ai` (6 GB, plus the 1.1 GB motion model). `~/vllm` untouched. Start with `. ~/craftxr-ai/env.sh`.
- **Waiting for Meta:** the text model needs access to Llama **3** 8B Instruct (requested by the owner). The account has 3.1 and 3.3, but Kimodo was trained on Llama 3's text embeddings, so another version can't stand in.
- **Speed, motion model on the RTX 5090 laptop GPU (99% busy):** about 3.3 s for an 8 s motion at full precision, 1.7 s with `--fast`; joints differ by at most 0.26 cm. Batching doesn't help. Quantizing isn't needed: motion model 1.2 GB + text model about 16 GB should fit in 24 GB (to confirm once it's in).
- `tools/kimodo_batch.py` makes many motions, `tools/motion_preview.py` puts them on our avatars. Checked with Kimodo's own samples: bone directions match within about 0.02.

## Results, rounds 1 to 3 (2026-12-23, evening)

Meta approved Llama 3 the same evening. Everything runs on the GPU: 16.8 of 24 GB, 1.6 to 1.7 s per motion with `--fast`. Loading takes about 20 s once downloaded. The "MISSING lora" warnings at load are harmless: layer 5 of the loaded model was compared with both adapter files and matches.

**Pass rule (3 of the first 6 natural):** 2 of 6 in round 1 (stomach pain, thinking), so not passed as written. With reworded prompts and automatic scoring, 11 of 92 motions were worth keeping, covering 7 kinds: thinking, stomach pain, anxious hands, unwell with a hand to the face, shrug, explaining, chest pain. Judged from still frames, not yet by the owner or in motion.

What we learned about prompts:

- Say **"A person sitting on a chair ..."**. "A seated person" sits on the floor.
- Standing gestures follow the prompt much better than seated ones; big actions better than small ones. Nods, head shakes and seated shrugs mostly fail.
- `--text-weight` 3 to 3.5 instead of 2 gives clearly bigger motion.
- Make 3 to 4 takes and drop the still ones with the scores in `summary.json`.

Next step was a standing upper body on our seated lower body: done, see below. Files: `characters/_testbench/kimodo/` (`picks/`, `<id>_picks.glb`).

## Seated talking: the way that works (2026-12-23, night)

Kimodo is a general human motion model (700 h of mocap; NVIDIA lists locomotion, gestures, everyday activities, combat, dancing), not robots only.
Its documentation lists no seated conversation. It can be pinned to a seated pose (`kimodo_batch.py --seat "<prompt>"`), and then the hips stay at chair
height, but the arms go quiet. Same 8 requests, 7 s each, 5 ways of pinning:

| | Hand travel, talking and listening prompts |
|---|---|
| Seated, however pinned | 0.1 to 0.5 m |
| Standing | 1.6 to 3.1 m |

So: **let it gesture standing, and put that upper body on our own seated pose.** `blender-pipeline/tools/kimodo_seated.py <id> <out.glb> <motions.bvh>`
does it in about 30 s for 8 motions, with the tool our BEAT talk clips already use; every clip starts and ends on the resting hands. On Megan with the live
fix: worst contact 1.4 to 3.1 cm (raw seated Kimodo motions: up to 12.4), as smooth as the source. Drafts, not yet judged by the owner.

Other models checked (licences read on their pages): Seamless Interaction, Audio2Photoreal and GENMO are non-commercial; Audio2Gesture is reported discontinued;
EMAGE and GestureLSM show no seated evidence and depend on SMPL-X/SMPL body files with their own licence. If the drafts aren't good enough: film ourselves seated
and run NVIDIA GEM-X (card says commercial use is fine; seated quality untested), or buy a seated mocap pack (XM3 Sitting Talking #01, 20 clips with fingers,
41.65 CAD on Fab; read its licence first).
