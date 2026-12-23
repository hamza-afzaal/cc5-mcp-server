# Animation tools research (2026-12-23)

Goal (owner): see and shape body and face animation better, for more expressive avatars in the three.js and Unity versions.
Nothing here has been installed or tested yet. "Unverified" means the source page didn't settle it.

## The gap today

Our review tools render still frames (`clip_sheet.py`: 5 per clip by default; `cloth_render.py`: one frame). The numeric checks cover seams, clipping and sliding. Nothing shows timing, easing, or body and face together.

## Shortlist

| Tool | What it would add | Cost / licence | Limits |
|---|---|---|---|
| Own motion review page (three.js, on `<id>_sim.glb`) | real playback, scrubbing, dense frame strips, hand paths, speed curves, A/B, body + face together | ours | has to be built |
| [Unity CLI](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli) (`unity mcp`) | drive the running Unity Editor; Unity 6.0+ | free | replaces the deprecated in-Editor MCP server; animation and screenshot tools unverified |
| [MCP for Unity](https://github.com/CoplayDev/unity-mcp) | 6-angle and orbit screenshots, Animator and clip creation, tests, console | MIT | includes `execute_code` (arbitrary C#); no documented off switch found |
| [threejs-devtools-mcp](https://github.com/DmitriyGolub/threejs-devtools-mcp) | mixer state, scrub to time, morph targets, bones, frame capture in the live web app | MIT | includes `run_js`; Glama marks it stale |
| [Kimodo](https://github.com/nv-tlabs/kimodo) (NVIDIA) | new body motion from text + key poses + hand/foot targets | code Apache-2.0; SOMA weights NVIDIA Open Model License, [card](https://huggingface.co/nvidia/Kimodo-SOMA-RP-v1.2) says commercial OK | 10 s max; ~17 GB VRAM; gated Llama 3 text encoder; foot skating; not aware of objects; seated and fingers unverified; needs retargeting. Never use the SMPL-X weights (R&D licence) |
| [Audio2Face-3D](https://github.com/NVIDIA/Audio2Face-3D) (NVIDIA) | face motion from speech audio with an emotion label | SDK MIT; [weights](https://huggingface.co/nvidia/Audio2Face-3D-v3.0) commercial OK | needs an NVIDIA GPU, so offline or server only; no Unity or web plugin found; mapping to CC4Extended shapes is our work |
| [AccuFACE 2](https://www.reallusion.com/iclone/motion-capture/accuface.html) | a person's acted performance (webcam/video) to face animation | $199 | needs iClone 8.74+; tuned for CC5 HD; CC4 support unverified |

## Not now

- HY-Motion: licence reportedly excludes the EU, UK and South Korea, including generated motion.
- GVHMR / WHAM: reported non-commercial.
- SAM 3D Body: single images; commercial terms need a legal read.
- Cascadeur: paid plan needed for FBX and commercial use; no MCP found.
- iClone MCP servers: community only, many tools untested by their author.

## Order

1. Motion review page, tried on one avatar.
2. Unity link (official CLI first).
3. Kimodo and Audio2Face trials, judged in the review page against our current clips.

## Added later the same day

**Built:** the motion review page, `blender-pipeline/tools/motion_review/` (serve `D:/Business/Code`, launch entry `webview`, open
`/art/blender-pipeline/tools/motion_review/index.html`), with `seated_hands.js`, the web version of Unity's `SeatedHandIK.cs`.

**Kimodo on this laptop (RTX 5090 Laptop, 24 GB, driver 616.56):** fits on paper. ~17 GB fully on the GPU, or <3 GB with the text encoder on the
CPU. WSL Ubuntu and Docker are there. Needs a Hugging Face account with Meta's Llama 3 access approved. Not installed.

**DLSS 5 (neural rendering):**
- Shipped September 2026 for RTX 50 cards, laptops included; reported frame-rate cost 50-60%.
- NVIDIA's [Streamline changelog](https://github.com/NVIDIA-RTX/Streamline/blob/main/changelog.txt) lists an `sl.dlss_nr` plugin (2.14.0), but its docs folder has no guide for it. No Unity or
  browser route found.
- The browser port, [three-dlss-nr](https://github.com/bhouston/three-dlss-nr/), ships no weights and says extracting NVIDIA's would likely breach its licence. Not real time
  (659 ms per 720p frame on an RTX 3060 Ti). Don't ship it.
- Realistic route: ask NVIDIA for access, for a Windows build or a cloud-streamed one.

**Clothing generators (none tested):**
- [GarmentCode](https://github.com/maria-korosteleva/GarmentCode): code MIT, makes sewing patterns and drapes them. Clean licence, best first trial.
- [SwiftTailor](https://github.com/Qualcomm-AI-research/garment-gen): text or image to garment mesh. Code BSD-3-Clause-Clear, weights licence not stated; Linux; tested on data-centre GPUs.
- [ChatGarment](https://github.com/biansy000/ChatGarment): code Apache-2.0, weights licence not stated; its text pipeline uses GPT-4o.
- [TRELLIS.2](https://github.com/microsoft/TRELLIS.2): image to textured GLB, MIT code and weights, handles open surfaces, needs at least 24 GB (exactly our limit) and
  Linux. Its nvdiffrast / nvdiffrec dependencies have their own licences: check before commercial use.
- Every one still needs retopology, fitting and skin weights through our garment intake.
