# The Last Vote — reusable animation engine

Transferred from the completed Bridge of Hope implementation and isolated under this story module.

## Transferred modules

- `toon.ts` — painted stickman sprite construction, facial expressions, outfit rendering, and character poses.
- `paint.ts` — procedural painted texture generation.
- `shade.ts` and `cardshade.ts` — two-tone world and character-card shading.
- `ink.ts` — screen-space ink outline pass.
- `lensblur.ts` — depth-of-field blur and optional film grain.
- `grade.ts` — cinematic color grading.
- `lights.ts` — day and golden-hour lighting/look presets.

These files are story-local copies. They can now evolve for The Last Vote without coupling the new story to Bridge source paths.

## Not transferred as-is

Bridge-specific scene physics, bridge geometry, marching/collapse story timing, swing sequence, bridge cast staging, and Bridge composition registration are not reusable story content. Those systems must be replaced by Manila/institutional environments, new scene choreography, and a new composition while retaining the reusable rendering techniques above.

## Integrity rule

Keep this engine self-contained. New story modules must import from this directory, not from `src/videos/bridge/`.
