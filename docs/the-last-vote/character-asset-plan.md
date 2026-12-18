# THE LAST VOTE — Character Asset Plan

**Status:** Story-specific implementation authorized; initial cast and timeline data layer committed  
**Target branch:** `the-last-vote-preproduction`  
**Reference source:** `phase-1-foundation` Bridge character renderer  
**Scope:** Story-specific character asset planning only. No source-code, shared-asset, animation, or render-pipeline changes are authorized by this document.

## 1. Source review findings

The original Bridge cast is not a generic vector stick figure and should not be redrawn as a different cartoon style. It is a deliberately constructed painted 2D character system:

- Characters are drawn into canvas sprites and displayed on camera-facing cards in the 3D scene.
- The design uses a superellipse-like head, a compact bean-shaped torso, single-stroke limbs, ink-dot hands, thick-thin plum outlines, painted shading, and restrained facial features.
- The character design space is 600 × 1000 units, with the feet near the bottom of the canvas.
- The renderer supports front and side sprite drawings, mirroring, expression changes, and resolution tiers based on camera distance.
- Existing source outfit data includes jacket, pants, boots, hat, belt, buttons, rifle, sash, sword, moustache, skin, head, cap, hair, dress, and a coarse build value (`adult`, `stout`, `kid`).
- The actor placement layer already accepts a per-character scale, and the existing child character is placed at a smaller scale than adults.

These details are the continuity anchors. The new cast must remain visibly part of this same stickman universe.

## 2. Design decision: preserve construction, adapt the person

The film may change a character's face, apparent age, height, body proportions, and clothing to suit the story. Those changes are allowed only within the original stickman construction.

### Non-negotiable visual language

- Simplified stickman anatomy and readable head / torso / limb construction.
- Painted 2D sprite appearance, not realistic human anatomy or fully modeled 3D people.
- The existing ink-outline and painted-fill language.
- Similar visual simplification and facial-detail density to the Bridge source.
- Front and side views must read as the same character.

### Story-specific variation

- **Face:** Change hair, moustache, eye/brow/mouth expression, and restrained facial details as needed. Keep features graphic and legible.
- **Age:** Communicate age through a combination of facial styling, hair, posture, and proportions; do not rely on labels alone.
- **Height:** Use deliberate relative height tiers. Keep the feet, head, and body readable in the existing sprite frame.
- **Build:** Use modest stylized variation. Do not introduce realistic anatomy or extreme caricature.
- **Clothing:** Replace period/military costumes with contemporary Filipino civilian, journalist, and formal-staff attire.
- **Accessories:** Use only a few silhouette-readable items such as a bag, notebook, camera, or generic press ID.

## 3. Review of the initial concept lineup

The generated lineup is a useful role-and-palette exploration, but it is not yet a production-ready match to the source renderer.

### Keep from the concept

- Distinct citizen, journalist, staff, and recurring-observer groups.
- Muted civilian palette: navy, muted blue, olive, cream, rust, charcoal, and deep teal.
- Clear front and side turnaround views.
- Simple generic press identifiers with no real outlet branding.
- Different face, age, and height cues across the cast.

### Refine before approval

- Bring head shape, torso construction, limb strokes, hands, outlines, and painted shading closer to the original Bridge sprite language.
- Reduce clothing seams, fabric texture, and small details that would not survive the renderer's distance tiers.
- Avoid blush, eye catchlights, or highly expressive glossy cartoon faces; the source design uses restrained facial treatment.
- Ensure every side view preserves the corresponding front-view face, hair, age, height, and costume identity.
- Keep all props separate from the character silhouette unless the prop is essential to the role.
- Do not use the generated concept sheet as a replacement sprite atlas or final production asset.

## 4. Proposed story-specific lineup

These are fictional composite characters for scene composition and narration support. They are not depictions of real witnesses, lawmakers, court officials, or participants.

| Design ID | Fictional role | Visual direction | Relative height |
|---|---|---|---|
| CIT-01 | Student / young citizen | Youthful face and hair; muted blue casual top; simple trousers | Short |
| CIT-02 | Working adult | Mature face; cream or neutral top; shoulder bag optional | Average |
| CIT-03 | Farmer / provincial resident | Older adult cues; olive top; simple hat only if scene-appropriate | Average |
| CIT-04 | Household adult | Adult face and hair; rust or muted warm top; simple lower garment | Average |
| CIT-05 | Senior citizen | Older face and hair cues; neutral clothing; restrained posture | Short-average |
| JRN-01 | Field reporter | Adult face; charcoal/navy jacket; generic press ID | Average-tall |
| JRN-02 | Reporter / camera crew | Distinct hair and face; dark practical clothing; optional camera or bag | Average |
| STF-01 | Formal staff composite | Barong-inspired ivory shirt; mature face; no official insignia | Average-tall |
| STF-02 | Office staff composite | Muted blue/gray office clothing; distinct face and hair | Average |
| OBS-01 | Recurring civilian observer | Deep teal signature top; simple silhouette; stable face and styling | Average |

Optional parent/child designs should be added only if the approved storyboard requires a family viewpoint. Do not expand the cast just to fill a lineup.

## 5. Implementation architecture recommendation

No implementation is performed in this phase. When separately approved, use a story-specific namespace/module for **The Last Vote** and leave the Bridge source intact.

### Prefer existing renderer capabilities

- Reuse the existing `Outfit` shape for supported clothing and appearance fields.
- Reuse the existing front/side drawing and expression system.
- Use actor placement scale for planned height tiers, with explicit per-character values rather than changing shared geometry.
- Use separate stable character IDs and drawing keys so different story variants do not accidentally share the wrong cached sprite.
- Keep outfit presets immutable and local to the new film.

### Known schema limits to resolve only after design approval

The current outfit schema exposes only coarse build values (`adult`, `stout`, `kid`) and does not define a general age or height property. Height can already be varied at placement level through scale. Face and hair variation must be checked against the existing drawing options and supported outfit fields.

If the approved designs need additional face, age, or body-shape controls that the renderer cannot express, first propose a small isolated extension. Do not modify shared `toon.ts`, `cast.ts`, or common renderer behavior without a separate explicit approval.

## 6. Asset production and review checklist

For each approved design:

- [ ] Unique story-specific character ID and role description.
- [ ] Front view and side view with matching identity cues.
- [ ] Neutral expression plus only the expressions required by the storyboard.
- [ ] Face, apparent age, and relative height recorded.
- [ ] Outfit palette and accessory list recorded.
- [ ] Silhouette readable at close, medium, and wide camera distances.
- [ ] No real-world outlet branding, party symbols, invented government seals, or misleading official insignia.
- [ ] No military uniform remnants or weapons.
- [ ] Confirmed visual match to the original Bridge stickman construction.
- [ ] Approved before sprite implementation.

## 7. Approval boundary and implementation status

The user authorized story-specific implementation on December 18, 2026. The first isolated data layer has been added:

- `src/videos/the-last-vote/cast.ts` — ten fictional observer/composite cast entries with fresh wardrobe objects, modest relative scales, and supported expressions.
- `src/videos/the-last-vote/story.ts` — nine-scene timing map and frame ranges for the 270-second, 30 FPS film.
- `src/videos/the-last-vote/index.ts` — story-local exports.

The generated character sheets remain visual exploration only; they are not production sprite atlases. The cast module derives its base stickman outfit variation from the existing `townsfolk()` renderer helper and creates new local outfit objects. It does not write to or mutate the shared Bridge cast.

**Next implementation gate:** build a story-specific visual preview and scene composition, then validate the output against the original painted stickman style. The Remotion root and render workflow have not yet been changed, and no final render has been triggered.

The active `the-last-vote-preproduction` branch has been repurposed: Bridge-specific story, world, cast, composition, template bundle, and render props were retired from this branch after transferring reusable rendering modules. The original completed Bridge implementation remains preserved on `phase-1-foundation` and in Git history. No destructive history rewrite or force-push was performed.
