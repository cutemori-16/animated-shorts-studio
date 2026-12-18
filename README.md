# Animated Shorts Studio

Remotion-based animation project for **The Bridge of Hope**.

## Project structure

- `src/index.ts` — Remotion entry point
- `src/Root.tsx` — registered compositions
- `src/videos/bridge/` — permanent Three.js / Remotion animation source
- `render-test-props.json` — render configuration used by the current workflow
- `.github/workflows/render.yml` — segmented GitHub Actions render pipeline

## Requirements

- Node.js 22
- npm
- FFmpeg (required by the GitHub Actions render pipeline)

## Install

```bash
npm ci
```

## Preview

```bash
npm run studio
```

## Render

```bash
npm run render:bridge
```

The GitHub Actions workflow remains available for the existing segmented render process. The current composition is 1080×1920 at 30 FPS. Keep changes on `phase-1-foundation` until Phase 1 verification and review are complete.
