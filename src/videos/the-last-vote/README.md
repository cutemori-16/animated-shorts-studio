# The Last Vote — story module

A 90-second vertical documentary short, built around six 15-second editorial beats and three 30-second render segments.

## Format
- 1080 × 1920, 9:16
- 30 FPS
- 90 seconds / 2,700 frames
- Three render segments, 900 frames each
- Remotion concurrency 2; GitHub Actions max-parallel 3

## Visual direction
Preserve the original painted stickman construction and recognizable silhouette from Bridge of Hope. Improve cinematic quality through more expressive character faces, controlled character motion, stronger shot composition, atmospheric lighting, deeper institutional environments, editorial timeline graphics, and deliberate camera choreography. Do not replace the stickman art style with realistic humans or conventional cartoon people.

## Editorial structure
1. The first impeachment and transmission to the Senate.
2. Supreme Court ruling and final denial of reconsideration.
3. The second House impeachment vote.
4. Senate trial, withdrawal of three articles, and the remaining Article II.
5. The December 17 Senate vote.
6. Judgment and nonpartisan reflection.

All reconstructions must be clearly identified. Separate verified events, allegations, and the subject's denials. Fictional cast members are composite observers, not actual participants.

## Render workflow
`.github/workflows/render.yml` renders three 900-frame segments and combines them into `the-last-vote-90s.mp4`. This branch's workflow does not modify `main`.

## Revised first 30 seconds

The opening uses an illustrated, frame-animated montage while preserving the approved narration:
- 00:00–00:07: rain-soaked Senate exterior and animated title/hook.
- 00:07–00:15: impeachment dossier enters frame and receives the Senate filing stamp.
- 00:15–00:21: Supreme Court exterior and the July 2025 ruling.
- 00:21–00:30: legal timeline from the July ruling to the January 2026 denial of reconsideration.

The main title remains fully readable for 1.5 seconds before fading over the following 0.7 seconds. The separate `TheLastVoteOpening30s` composition is a visual-only review render; the final 90-second composition retains the existing narration and music tracks.
