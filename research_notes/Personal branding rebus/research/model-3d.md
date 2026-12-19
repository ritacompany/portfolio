# 3D pipeline for the rebus objects: image-to-3D models (as of 2026-12-17)

## 1. Verdict
Include, for one job: turning approved 2D concepts into meshes, then re-rendering them in mirror chrome under one fixed lighting rig and one camera. Recommended model: **Hyper3D Rodin Gen-2.5** (fal API or hyper3d.ai) in Quad mesh mode, geometry only. In-canvas fallback: **Meshy 7.1** or **Hunyuan 3D V3** inside Figma Weave. 3D is the strongest consistency guarantee for chrome because every object reflects the same environment instead of each image inventing its own. The cost is a second toolchain (Blender or Three.js), mesh cleanup and an extra approval step. Discard every model's textures and apply one shared chrome material.

## 2. Identity and versions
| Family | Latest as of 2026-12 | Release date | Notes |
|---|---|---|---|
| Hyper3D Rodin (Deemos) | Gen-2.5 | May 2026 (CGWorld reports 2026-05-19) | Gen-2 listed 2025-10-01 (Runware). Tiers Minimum to Extreme-High; Quad or Triangle meshes. |
| Meshy | meshy-7.5 (API `latest` since 2026-12-04); meshy-t3-preview (2026-12-07, quads by default) | Meshy 7: 2026-08-12; 7.1: 2026-09-18 | meshy-7 retires as a 3D model 2026-12-31; meshy-6 retires 2027-01-28. |
| Tripo | P2.0 (native quad claim) | 2026-09-21 (PR Newswire via mirror); preview late Aug 2026 | H3.1 from March 2026 is what Weave exposes. |
| Tencent Hunyuan 3D | Hy3D 3.6 (cloud) | 2026-11-30 | 3.0 launched 2025-09-16. Open weights found only up to 2.1 (2025-06-13); 3.x appears cloud only (INFERENCE from absence of a 3.x repo). |
| Microsoft TRELLIS | TRELLIS.2-4B | Paper 2025-12-16; weights Dec 2025 | Single image in; GLB with PBR out; open weights. |
| Hi3D (Hitem3D) | v3.0 multi-view | Not found in primary sources | Exposed in Weave. |

**What Figma Weave exposes** (catalog queried via Figma MCP 2026-12-17; approximate credits per run): Hunyuan 3D V3 (~106 cr; front plus optional left, right and back views; PBR; 40K to 1.5M faces; quads only in LowPoly mode), Hunyuan 3D V2.1 (~33 cr), Hunyuan 3D V2.0 multiview (~18 cr), Tripo H3.1 multiview-to-3D (~53 cr; PBR; quad option; seed; face limit 1K to 2M), Meshy 7.1 (~92 cr), Meshy 7.1 Multi-Image (~109 cr), Meshy V6 (~96 cr) and Hi3D v3.0 multi-view (~177 cr). Rodin did not appear in the query. Weave's latest Hunyuan (V3) trails Tencent's own Hy3D 3.6.

**What FLORA exposes:** fal's case study (undated; data window to 2026-10-19) says FLORA runs "more than 140 image, video, 3D and audio models" and can turn a concept "into a 3D asset without leaving the canvas", but names no 3D model. Specific FLORA 3D models: not found in primary sources.

## 3. Access and cost
- **Rodin Gen-2.5 (fal):** $0.40 per generation, and the HighPack add-on costs another $0.80 ($1.20 total). It is also on the Krea API ($0.40 per request) and on hyper3d.ai with credits (paid tiers include the API). I did not fetch the licence text, so check the commercial terms on hyper3d.ai.
- **Meshy API:** Image to 3D costs 20 credits for mesh only, 30 with 2K or 4K textures and 35 with 8K (meshy-7.5 and 7.1). meshy-t3-preview costs 10 for mesh only, and Ultra geometry adds 5. The API needs Pro or higher. Plans are Free ($0), Pro ($20/mo) and Studio ($60/mo). Free-plan outputs are CC BY 4.0; paid plans include commercial rights.
- **Tripo:** the API bills in credits at 1 credit = ¥0.07 (from 2026-12-01). I did not get the per-model API table because the pricing pages returned 403. Secondary sources: P2.0 costs 100 Studio credits per generation, and free-plan outputs are not licensed for commercial use (Digital Production, 2026-09-29).
- **Hunyuan 3D:** available through the Tencent Cloud TokenHub API. The Creation Engine gives 5 free generations per day, and new API users get 100 trial credits (Unite.ai, 2026-11-30). The open-weight 2.1 licence excludes the EU, UK and South Korea, caps use at 1M MAU and forbids using outputs to improve other AI models. Weave's V2.1 node may run under that licence (INFERENCE); prefer V3.
- **TRELLIS.2:** MIT weights, free. It needs 24 GB+ VRAM (tested on A100 and H100). Its rendering dependencies, nvdiffrast and nvdiffrec, carry NVIDIA licences that CGWorld reads as research or evaluation only, so get a legal review before commercial use.

## 4. Prompt grammar (adapted: conditioning image-to-3D)
For image-to-3D the concept image is the prompt. These rules are UNTESTED and come from the model docs plus general practice (INFERENCE):
- Show one object, centred, fully in frame and not cropped, on a plain light or mid-grey background. Rodin's `use_original_alpha` accepts a pre-cut PNG.
- **Render the concept in matte grey clay or soft white vinyl, not chrome.** Mirror reflections in the input get read as surface detail and spoil the geometry. Chrome goes on later.
- Use a 3/4 view from about 15 degrees above, so the model gets depth cues from the front and one side.
- Rodin's optional `prompt` field auto-fills from the image if left empty. A short shape description biases it toward smooth surfaces.
- Negative prompts: not offered by any endpoint reviewed (fal, Meshy, Weave contracts).

## 5. Reference images (adapted: multi-view input)
- Rodin Gen-2.5: up to 5 images (`image_urls`).
- Meshy 7.1/7.5 Multi-Image: 1 to 4 views; meshy-7.5 accepts top and bottom views (2026-12-09).
- Hunyuan 3D V3: front required; left, right and back optional. V2.0 multiview is the cheap multi-view test (~18 cr). Tencent's API also lists eight-view-to-3D.
- Tripo: P2.0 takes 1 image or up to 4 views; H3.1 (Weave) takes multiple views.
- Hi3D v3.0: front, back, left and right.
- TRELLIS.2: single image only.

Plan: make the front 3/4 view in the chosen image model, then use multi-turn edit in the same model to get a back 3/4 and a side view of the same object. Feed 2 or 3 views. Views that disagree produce lumpy geometry, and chrome magnifies lumps.

## 6. Consistency: why 3D re-rendering wins, and the pipeline
**Why.** Chrome has no colour of its own: it shows a mirror image of the environment, bent by the surface's curvature. A 2D generator invents a new studio for every image, so highlight positions, the horizon line and where the cobalt and red fall drift from object to object, even with a style reference. In 3D you fix one HDRI, two coloured area lights, one camera and one material, so every object reflects literally the same world. The only thing that differs between objects is shape, which is exactly what a rebus should vary. Once the meshes exist, turnarounds, matching angles and a live Three.js hero come almost free. D5 becomes trivial: one mesh with its material swapped.

**Costs.**
1. A second toolchain.
2. Mesh cleanup, because mirror chrome shows every dent.
3. About 30 to 60 minutes per object (INFERENCE).
4. $0.40 to $1.20 per Rodin attempt, often 1 to 3 attempts per object.
5. Web weight: a GLB plus an HDRI is far heavier than a PNG.
6. Glass and rhinestone skins need Cycles refraction and look cheaper in real time.

**Recommended pipeline (one route).**
1. **2D concept:** make it in the chosen image model (Nano Banana family via FLORA or Weave) as a matte clay render, plus 1 or 2 extra views.
2. **Image-to-3D:** run Rodin Gen-2.5 in Quad mode with geometry only.
3. **Blender cleanup:** import the GLB and delete its textures. Add Smooth by Angle and Subdivision Surface at level 1 or 2. Normalise scale to a 1-unit bounding sphere and put the origin at bottom centre.
4. **Material:** link one chrome material from a library .blend, so one edit updates every object.
5. **Lighting rig:** save one template scene with a fixed HDRI, a cobalt key, a red rim, a shadow-catcher floor and transparent film. Never edit it per object.
6. **Camera:** use one camera in that template (85mm, 15 degrees elevation, 35 degrees yaw, object at about 70% of frame) and render every object from it.
7. **Keycaps (section 7):** model them, don't generate them.
8. **Optional interactive hero:** export the same meshes as Draco GLB and recreate the material and rig in Three.js with the same values.

## 7. Text rendering (adapted: keycaps)
None of these models is built to produce crisp, legible words, so don't put keycap words through image-to-3D. Build one keycap mesh, either modelled or a blank keycap from Rodin. Add each word with Blender's Text object, extruded 0.2 mm or inset, or as an emissive decal. Real fonts give exact spelling and the brand typeface. This is the cleanest answer to D2.

## 8. Backgrounds
- **Blender:** use Film > Transparent (PNG or EXR with alpha) and a Shadow Catcher floor for the contact shadow.
- **Three.js:** create the renderer with `alpha: true` and call `setClearColor(0x000000, 0)` so objects sit directly on the cobalt aura background (D3).
- **Pure black that still has reflections:** show black to camera rays while reflections still see the HDRI (section 10C).

## 9. Resolution and limits
- **Rodin Gen-2.5:** quad options 4K, 8K, 18K, 50K, 100K and 200K faces; triangles up to 2M. Formats GLB, USDZ, FBX, OBJ and STL. Seed 0 to 65535.
- **Meshy 7.1/7.5:** polycount 100 to 300,000 with a quad option. Geometry resolution up to 4K for single-image runs. t3-preview makes 100 to 15,000 quads.
- **Hunyuan 3D V3 (Weave):** 40K to 1.5M faces.
- **Tripo P2.0:** 500 to 50,000 triangles or 500 to 25,000 quads. **Tripo H3.1 (Weave):** face limit 1K to 2M.
- **TRELLIS.2:** voxel resolution 512 to 1536 cubed; outputs GLB with WebP textures.
- **Web budget (INFERENCE):** under about 50K triangles per mesh, Draco GLB under about 1 MB, HDRI at 1K to 2K.

## 10. Settings and material spec (all UNTESTED)

**A. Rodin Gen-2.5 via fal (`fal-ai/hyper3d/rodin/v2.5`)**
```json
{
  "image_urls": ["<front_3q.png>", "<back_3q.png>", "<side.png>"],
  "prompt": "smooth inflated soft vinyl toy [OBJECT], rounded puffy edges, clean continuous surfaces, no engraved detail",
  "use_original_alpha": true,
  "tier": "Gen-2.5-High",
  "quality_mesh_option": "50K Quad",
  "material": "None",
  "geometry_file_format": "glb",
  "seed": 4242
}
```
- Check the exact enum string for the quad option in the fal schema before running.
- Keep the seed fixed across the whole set.
- If a result is lumpy, try Gen-2.5-Medium with 18K Quad (fewer faces subdivide smoother) before adding HighPack.

Filled examples for [OBJECT]:
- **Padlock:** front plus side view. Check that the shackle hole is clean, closed geometry.
- **Lightbulb:** front plus top view. If the screw thread comes out mushy, replace it with a Blender Screw modifier.

**B. Weave fallbacks**
- **Meshy 7.1 Multi-Image:** `topology: quad`, `target_polycount: 30000`, `should_texture: false`, `should_remesh: true`, `geometry_resolution: 2k`. Set `symmetry_mode: on` for symmetric objects.
- **Hunyuan 3D V3:** front plus left, right and back views, `generate_type: Geometry`, `face_count: 200000`, then decimate and smooth in Blender.
- **Tripo H3.1:** `quad: true`, `texture: false`, `geometry_quality: detailed`, fixed seed.

**C. Blender mirror chrome (Principled BSDF, Cycles)**

Material:
- Base Color #E8EAEE, Metallic 1.0, Roughness 0.05, Specular IOR Level 0.5.
- Coat 0. For a lacquered-toy variant use Coat 0.3 with Coat Roughness 0.02.

World:
- Neutral studio softbox HDRI (for example a CC0 Poly Haven studio HDRI) at strength 0.6, rotation 0.
- To make the background black for the camera but not for reflections: World = Mix Shader(HDRI Background, black Background), with Fac from Light Path > Is Camera Ray.

Lights (all visible to glossy rays, so they show up as shapes in the reflection):
| Light | Shape and size | Colour | Power | Position |
|---|---|---|---|---|
| Cobalt key | Area, 2 m x 0.5 m | #1E3CFF | 400 W | (-2.5, -1.5, 1.2) m, aimed at object |
| Red rim | Area strip, 0.15 m x 2 m | #FF2A2A | 250 W | (2.2, 1.0, 1.0) m, behind right |
| Top fill | Area, 3 m x 3 m | White | 150 W | z = 3 m |

Render:
- Shadow Catcher floor and Film > Transparent.
- AgX view transform, Medium High Contrast look.
- 512 samples with denoise.
- Camera: 85 mm, yaw 35 degrees, pitch 15 degrees, object filling 70% of a 2048 x 2048 frame.

**D. Three.js equivalent**
```js
const chrome = new THREE.MeshPhysicalMaterial({
  color: 0xe8eaee, metalness: 1.0, roughness: 0.05, clearcoat: 0.0, envMapIntensity: 1.0
});
// scene.environment = PMREM-filtered studio HDRI; scene.background = null (transparent canvas)
RectAreaLightUniformsLib.init();
const cobalt = new THREE.RectAreaLight(0x1e3cff, 8, 2, 0.5);
cobalt.position.set(-2.5, 1.2, 1.5); cobalt.lookAt(0, 0.4, 0);
const red = new THREE.RectAreaLight(0xff2a2a, 10, 0.15, 2);
red.position.set(2.2, 1.0, -1.0); red.lookAt(0, 0.4, 0);
renderer.toneMapping = THREE.AgXToneMapping;
const camera = new THREE.PerspectiveCamera(17, 1, 0.1, 50); // about 85mm equivalent
```
- RectAreaLight works only with Standard and Physical materials and needs `RectAreaLightUniformsLib.init()`.
- It casts no shadows, so bake the contact shadow or use drei ContactShadows.
- Real-time mirrors don't show analytic lights as shapes. To get visible cobalt and red streaks, bake them into the environment, either by editing the HDRI or with drei `<Environment>` and cobalt and red `<Lightformer>` cards. This matches the Blender stills most closely.

**E. Spline**
- An imported GLB with metallic-roughness maps gets a Physical lighting layer wired up automatically.
- Add an HDRI environment, or metal reads as flat grey.
- GLB export drops material layers and lighting, so build the rig in Spline only if Spline is the final runtime.

**D5, one object with many skins:** use one mesh and swap only the material. Clear acrylic: Transmission 1.0, Roughness 0.02, IOR 1.49. Rhinestone: geometry nodes instancing faceted gems with IOR 2.0. Fur: hair curves. Keep the same rig and camera.

**Two-style hero line:** render the chrome [OBJECT] and the [KEYCAP "WORD"] in the same scene and rig. Export them as one transparent strip, or as separate PNGs on identical canvases so baselines line up.

## 11. Sources
- fal, Rodin V2.5 Image to 3D: https://fal.ai/models/fal-ai/hyper3d/rodin/v2.5/llms.txt (undated, accessed 2026-12-17)
- CGWorld, Rodin Gen-2.5: https://cgworld.jp/flashnews/01-202606-RodinGen-2.5.html (reports 2026-05-19)
- Hyper3D Gen-2.5 press release: https://www.barchart.com/story/news/2134263/hyper3d-launches-rodin-gen-2-5-bringing-sculpt-level-detail-and-production-control-to-ai-3d-generation (undated, accessed 2026-12-17)
- Runware, Rodin Gen-2 schema: https://runware.ai/docs/models/hyper3d-rodin-gen-2/schema.json (lists 2025-10-01)
- Krea, Rodin 2.5 API: https://www.krea.ai/docs/api-reference/3d/rodin-v25.md (undated, accessed 2026-12-17)
- Meshy API changelog: https://docs.meshy.ai/en/api/changelog (entries to 2026-12-16)
- Meshy API pricing: https://docs.meshy.ai/en/api/pricing (undated, accessed 2026-12-17)
- Meshy plans: https://meshy.ai/pricing (undated, accessed 2026-12-17)
- Meshy 7 release (PR Newswire via AAP): https://www.aap.com.au/aapreleases/cision20260812ae24698/ (2026-08-12)
- Tripo P2.0 release (PR Newswire via Webull): https://www.webull.com/news/15619871280677888 (2026-09-21)
- Digital Production, Tripo P2.0 test: https://digitalproduction.com/2026/09/29/tripo-p2-0-put-quad-mesh-generation-to-the-test/ (2026-09-29)
- Tripo API billing: https://developers.tripo3d.com/en/docs/billing (change effective 2026-12-01)
- Unite.ai, Tencent Hy3D 3.6: https://www.unite.ai/?p=538295 (2026-11-30)
- CGWorld, Hunyuan3D 3.0: https://cgworld.jp/flashnews/01-202509-Hunyuan3D-30.html (2025-09-16)
- Hunyuan3D 2.1 repo: https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1 (2025-06-13)
- Hunyuan3D 2.1 licence: https://huggingface.co/tencent/Hunyuan3D-2.1/blob/main/LICENSE (2025-06-13)
- TRELLIS.2-4B model card: https://huggingface.co/microsoft/TRELLIS.2-4B (paper 2025-12-16)
- CGWorld, TRELLIS.2 licence caveat: https://cgworld.jp/flashnews/01-202601-TRELLIS2.html (January 2026)
- Figma Weave model catalog via Figma MCP `weave_find_model` (queried 2026-12-17) and coordinator file weave-live.md (2026-12-17)
- Figma, image to 3D page: https://www.figma.com/solutions/image-to-3d-model-ai/ (undated, accessed 2026-12-17)
- fal, FLORA case study: https://fal.ai/case-studies/flora (undated; data to 2026-10-19)
- three.js RectAreaLight docs: https://threejs.org/docs/#api/en/lights/RectAreaLight (undated, accessed 2026-12-17; fetch returned only the index, so the behaviour notes are INFERENCE)
- Spline GLB export: https://docs.spline.design/exporting-your-scene/files/exporting-as-gtlf-glb.md and PBR materials: https://docs.spline.design/materials-shading/basics/pbr-materials (undated, accessed 2026-12-17)
