# THE LAST VOTE — Stickman Wardrobe Reference

**Status:** Phase 2B visual-development reference  
**Target branch:** `the-last-vote-preproduction`  
**Source continuity:** Existing character definitions inspected on `phase-1-foundation`  
**Scope:** Story-specific character design and wardrobe guidance only; no application, animation, or render-pipeline changes.

## 1. Character continuity rules

The existing cast is built from painted 2D stickman-style sprites rendered on camera-facing cards in the 3D scene. The redesign must evolve those characters for this story without replacing the underlying stickman art language.

### Preserve the original stickman identity

- Keep the recognizable stickman construction: simplified head, minimal body structure, readable limbs, and the established stylized silhouette.
- Preserve the established painted fill, ink outline, shading, and sprite-based animation language.
- Keep each source character recognizably related to its original design, even when its story-specific appearance changes.
- Do not convert the cast into realistic human models, detailed 3D people, or an unrelated cartoon style.

### Allowed story-specific changes

These attributes may change when the approved story calls for them:

- **Face and expression:** Adjust facial features, hair, moustache, and expressions to communicate a character's role, personality, or emotional state. Keep the face simple and compatible with the stickman style.
- **Apparent age:** Make a character read as a child, young adult, middle-aged adult, or older adult through restrained facial, hair, and styling cues.
- **Height and proportions:** Adjust height and body proportions to distinguish ages and roles. Changes must remain within the recognizable stickman construction rather than becoming realistic anatomy.
- **Wardrobe:** Redesign shirts, jackets, trousers, skirts, shoes, hats, and other accessories to fit contemporary Philippine settings and the character's story role.
- **Color and accessories:** Use story-specific palettes and simple props that remain readable at vertical-video scale.

### Do not

- Replace the stickman character style or basic construction with a different visual language.
- Treat every character as having an immutable face, age, or height; these may be adapted for the story.
- Retain the Bridge of Hope military uniforms as default costumes.
- Add weapons, military insignia, real political-party logos, or invented institutional seals.
- Change shared Bridge of Hope outfit constants or overwrite original character source.
- Make fictional stickmen appear to be actual witnesses, lawmakers, court officials, or participants in historical events.

All redesigns must be implemented as separate story-specific variants/configurations. The Bridge of Hope source remains unchanged.

## 2. Wardrobe palette and material language

Use a restrained contemporary palette that feels grounded without turning every character into a uniform.

| Use | Suggested palette | Material cue |
|---|---|---|
| Citizens | muted blue, olive, cream, rust, charcoal | cotton shirts, simple denim, light outerwear |
| Journalists | charcoal, navy, muted gray, off-white | practical shirts, jackets, shoulder bags |
| Legislative / government staff | navy, charcoal, warm gray, cream | barong-inspired formal shirt shapes, office attire |
| Formal public proceedings | ivory, white, navy, dark trousers | clean formal fabrics; understated details |
| Recurring narrator / observer | deep teal, slate, warm neutral accent | consistent, simple signature outfit |

Colors are design guidance, not party identifiers. Avoid using a color combination as an implied endorsement or accusation.

## 3. Wardrobe archetypes

These are costume archetypes, not final assignments to named characters. Final character mapping must follow a full review of the film's approved scenes and the actual on-screen cast.

### A. Citizen / public observer

- Simple short-sleeve shirt, polo, or modest blouse.
- Neutral trousers or skirt; everyday shoes or sandals.
- Optional light jacket or small shoulder bag.
- Varied muted colors so the crowd feels like a cross-section of ordinary people.
- No protest signs or slogans unless the exact wording and context are independently verified and approved.

### B. Journalist / camera crew

- Practical collared shirt or lightweight jacket in charcoal, navy, or gray.
- Simple press lanyard or blank/generic press ID with no real outlet name or logo.
- Optional shoulder bag, notebook, or camera accessory where the scene requires it.
- Keep accessories legible and restrained; avoid implying affiliation with a real news organization.

### C. Legislative / government staff

- Barong-inspired formal shirt silhouette or conservative office attire.
- Muted ivory, pale gray, navy, or charcoal.
- Simple slacks and formal shoes.
- No invented government seals, official badges, or agency insignia.

### D. Public-proceeding observer / narrator ensemble

- A consistent, understated outfit that distinguishes the recurring character from background citizens.
- Deep teal, slate, or another neutral signature color.
- No official insignia or costume details that suggest the character holds public office.
- The character may frame transitions or observe public events, but must not be depicted as a real participant.

### E. Family / everyday civilian pair

- Contemporary casual clothing in complementary but non-matching colors.
- Keep the original parent/child identity cues where these characters are selected.
- Use only if the storyboard genuinely needs a family perspective; do not add them as emotional props.

## 4. Source character families and redesign notes

The inspected source defines these reusable character families and variants:

| Existing source family | Existing visual identity cues | Story wardrobe direction |
|---|---|---|
| `townsfolk(0–5)` | Six distinct coat/color variants, varied headwear and body styling | Primary source pool for citizen crowd wardrobe variants; remove period-style hats unless a new scene specifically justifies headwear |
| `soldier(0–3)` | Four skin/head variations, some moustache variants; currently inherits rifleman uniform details | Reuse only as underlying stickman identity variations; replace the entire military outfit with civilian, press, or staff clothing; remove rifle, shako, military belt, and military insignia |
| `OFFICER` | Distinct stout build, moustache, prominent headwear in original costume | Do not retain the military officer costume. If selected, redesign as a generic formal staff/background character with no invented authority or insignia |
| `KID` | Smaller child build, cap and distinctive face proportions | Keep the stickman construction; apparent age and height may be tuned to the scene; use ordinary contemporary casual clothing only if the approved storyboard requires a child observer |
| `PARENT` | Distinctive hair and adult proportions | Keep the stickman construction; face, apparent age, and height may be tuned; use everyday contemporary civilian clothing only if required by the storyboard |

The family labels above describe source-code presets, not fixed story roles. A source preset may be used to create multiple separate story-specific variants while retaining its recognizable stickman construction.

## 5. Role-to-costume detail checklist

### Citizen
- [ ] Contemporary top with simple collar / sleeve shapes.
- [ ] Everyday lower garment and footwear.
- [ ] No military equipment or period costume pieces.
- [ ] Distinct palette from adjacent crowd characters.
- [ ] Face, apparent age, and height fit the intended fictional role.

### Journalist
- [ ] Practical jacket or collared shirt.
- [ ] Generic press ID with no real-world branding.
- [ ] Camera, notebook, or shoulder bag only where needed.
- [ ] No fabricated news logos or outlet names.
- [ ] Face and age cues remain within the stickman design language.

### Government / legislative staff
- [ ] Barong-inspired or conservative formal silhouette.
- [ ] Formal trousers and shoes.
- [ ] No invented seals, medals, or official badges.
- [ ] Avoid assigning a specific government title visually unless the script supports it.
- [ ] Height and age variations remain stylized, not realistic.

### Recurring observer
- [ ] Consistent signature color across scenes.
- [ ] Clearly civilian clothing.
- [ ] Recognizable stickman construction remains intact.
- [ ] Face, age, and height remain consistent between scenes unless the script explicitly requires a change.
- [ ] Never staged as a real witness or decision-maker.

## 6. Rendering and asset implementation notes

- Add new wardrobe presets in a story-specific module or configuration namespace for **The Last Vote**.
- Do not edit `src/videos/bridge/toon.ts` or `src/videos/bridge/cast.ts` for this film.
- Reuse the existing sprite drawing approach and supported outfit fields where practical.
- If the existing outfit schema cannot represent a needed garment or story-specific face/age/height adjustment, propose the smallest isolated extension in the new story-specific implementation; do not expand shared code without separate approval.
- Keep accessories minimal because characters may be rendered at several distance tiers.
- Verify front and side views, mirrored views, and expressions before approving each design.
- Test the new designs against neutral government interiors and outdoor Manila scenes so the palette remains readable.
- No design is approved for final animation until reviewed in a character lineup at intended output resolution.

## 7. Next visual-development deliverable

Create a concept lineup sheet specification for:
1. Three to five citizen variants with clearly different everyday outfits, faces, apparent ages, and heights.
2. Two journalist variants with generic press IDs and distinct but simple facial styling.
3. Two formal staff variants with barong-inspired / office attire and differentiated age/height cues.
4. One recurring observer outfit, if a suitable existing character is selected; keep that character's face, age, height, and signature outfit consistent across scenes.
5. Optional parent/child civilian variants only if the storyboard uses them.

The lineup should show front and side views, neutral expression, and a small palette swatch for each outfit. Each design must clearly read as part of the same original stickman character universe. Changes to face, apparent age, height, and clothing are permitted; replacement of the stickman art style is not.

This is a concept-design deliverable for review, not a final in-project asset.

## 8. Approval boundary

This document records the updated character-design and wardrobe direction only. It does not authorize:
- Editing or replacing the original Bridge of Hope assets.
- Changing shared outfit definitions or animation code.
- Assigning fictional characters to impersonate real public figures.
- Producing final in-project character assets or modifying the render pipeline.

The concept lineup must be reviewed before any implementation work. Code, shared assets, and rendering changes require separate approval.
