# The Last Vote — story module

This directory contains isolated, story-specific data for **THE LAST VOTE: ANG HULING BOTO**.

## Files

- `cast.ts` — fictional citizens, journalists, formal staff, and recurring observer variants.
- `story.ts` — nine-beat timeline, 270-second runtime, 30 FPS frame ranges, and editorial cues.
- `index.ts` — module exports.

## Character continuity

The cast uses the existing painted stickman renderer's `townsfolk()` outfit variation as a read-only base. Each entry receives a fresh story-local outfit object. The shared Bridge cast and renderer are not modified.

All named entries are fictional composite observers. They must not be staged or described as actual witnesses, lawmakers, court officials, or historical participants. Public figures, if needed by the final storyboard, require separate and respectful representations.

## Current limitations

This is the first data layer, not a finished Remotion composition. The existing `src/Root.tsx` still registers only `BridgeShort`. No scene environments, public-figure assets, animation sequences, audio, or final render have been added yet.

The existing GitHub render workflow is Bridge-specific and reconstructs Bridge source from the template bundle. It must not be used as a Last Vote render path without a separately designed and validated workflow.

## Validation

The repository's TypeScript configuration targets ES2020 and includes `src`. Run `npx tsc --noEmit` in a complete local checkout before integrating this module into a composition. No claim of a successful typecheck or render is made by this commit.
