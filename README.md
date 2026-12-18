# Animated Shorts Studio — The Last Vote

Remotion-based cinematic animation project for **THE LAST VOTE: ANG HULING BOTO**.

The completed *Bridge of Hope* short is the predecessor project. Its reusable animation technology is being transferred into the story-specific module; its bridge narrative and environments are not part of the new film.

## Current architecture

- `src/index.ts` — Remotion entry point
- `src/Root.tsx` — registers the 90-second `TheLastVote` composition
- `src/videos/the-last-vote/` — new story timeline, cast, and transferred engine
- `src/videos/the-last-vote/engine/` — stickman renderer, painterly textures, shading, ink, depth of field, color grading, and lighting
- `docs/the-last-vote/` — production bible and implementation notes

## Transfer strategy

Reuse the proven rendering techniques and character language. Replace bridge-specific story physics, geometry, staging, and shots with Philippine institutional and civic environments. The new film will remain vertical 9:16, 1080×1920, 30 FPS, with a duration of 90 seconds (2,700 frames).

## Requirements

- Node.js 22
- npm
- FFmpeg for rendering

## Current status

- The Remotion root registers `TheLastVote` (90 seconds / 2,700 frames, 30 FPS, 1080×1920).
- A first 3D institutional-scene prototype and original painted stickman character cards are in place.
- Reusable renderer modules have been copied into `src/videos/the-last-vote/engine/`.
- The audio-enabled GitHub Actions workflow renders three 30-second segments and combines the 90-second film with AAC audio.
- The environment and scene choreography are still prototype-level; the institutional environments and character integration are being refined against the Bridge of Hope rendering benchmark; approved narration and audio remain unchanged.

The Bridge-specific source folder, original template ZIP, and old render props have been removed from this active branch. The completed Bridge version remains recoverable from the preserved `phase-1-foundation` branch and Git history. The active composition and render workflow now target The Last Vote.
