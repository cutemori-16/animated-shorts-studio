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
