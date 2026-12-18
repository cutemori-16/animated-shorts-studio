# Animated Shorts Studio — The Last Vote

Remotion-based cinematic animation project for **THE LAST VOTE: ANG HULING BOTO**.

The completed *Bridge of Hope* short is the predecessor project. Its reusable animation technology is being transferred into the story-specific module; its bridge narrative and environments are not part of the new film.

## Current architecture

- `src/index.ts` — Remotion entry point
- `src/Root.tsx` — composition registration (migration pending)
- `src/videos/the-last-vote/` — new story timeline, cast, and transferred engine
- `src/videos/the-last-vote/engine/` — stickman renderer, painterly textures, shading, ink, depth of field, color grading, and lighting
- `docs/the-last-vote/` — production bible and implementation notes

## Transfer strategy

Reuse the proven rendering techniques and character language. Replace bridge-specific story physics, geometry, staging, and shots with Philippine institutional and civic environments. The new film will remain vertical 9:16, 1080×1920, 30 FPS, with a target duration of 4 minutes 30 seconds.

## Requirements

- Node.js 22
- npm
- FFmpeg for rendering

## Current status

The story-specific cast/timeline data and reusable rendering modules have been transferred. The new Manila world, shot choreography, Remotion composition, and Last Vote render workflow are still being implemented. Do not launch the old Bridge-specific workflow for the new story.
