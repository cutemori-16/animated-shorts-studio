# THE LAST VOTE: ANG HULING BOTO
## Pre-production visual bible and storyboard specification

**Status:** Pre-production draft — for review  
**Branch:** `the-last-vote-preproduction`  
**Target runtime:** 4 minutes 30 seconds (270 seconds)  
**Format:** 9:16 vertical, 1080 × 1920, 30 FPS  
**Language:** Filipino narration and dialogue  
**Genre:** Serious historical documentary / dramatized reconstruction

## 1. Production objective

Create a standalone historical short about the impeachment and removal of Philippine Vice President Sara Duterte. The film must distinguish verified procedural events from allegations, arguments, commentary, and dramatized visuals.

The tone is restrained and documentary-like: measured narration, deliberate camera movement, realistic government interiors, restrained orchestral score, and no comic caricatures or partisan celebration.

## 2. Continuity and asset policy

- Preserve **The Bridge of Hope** composition and its source assets unchanged.
- Reuse the existing stickman cast as fictional observers or a recurring narrator ensemble, if their designs suit the story. They must not be presented as real witnesses or participants in historical events.
- **Keep the recognizable original stickman characters, but redesign their outfits for this story.** Their identity should remain recognizable through their established head/face design, silhouette, proportions, and visual traits; their original clothing is not required to remain.
- Create story-specific wardrobe variants and assets. Do not destructively overwrite shared Bridge of Hope character or outfit definitions.
- Do not repurpose a Bridge of Hope stickman as Sara Duterte, a senator, a prosecutor, a judge, or another identifiable real person.
- Create separate, clearly labeled representations for public figures who appear. Keep appearance respectful and non-caricatured.
- Do not imitate a real person's voice. Use a neutral narrator and clearly labeled dramatized dialogue only where necessary.
- Do not fabricate quotations, private conversations, documents, evidence, or archival footage.
- Any reconstructed scene must be visually distinguishable from genuine archival material.

## 2A. Existing cast implementation — inspection finding

Inspection of `src/videos/bridge/cast.ts` and `src/videos/bridge/toon.ts` on `phase-1-foundation` shows that the current Bridge cast is drawn as painted 2D character sprites on camera-facing cards inside a 3D scene. The existing library includes reusable outfit definitions such as `KID`, `PARENT`, `OFFICER`, `soldier()`, and `townsfolk()`.

**Continuity decision:** retain this established stickman/painted-sprite visual language for returning fictional observer characters. Do not describe or convert these assets as full 3D character models. Their story-specific wardrobe should be redesigned independently of the original Bridge outfits. If realistic public-figure representations are used, they must be separate assets and should be designed to coexist with the existing stylized cast without changing the Bridge characters. The exact observer characters must be selected only after reviewing the full Bridge composition and its actual on-screen cast.

## 3. Verified historical spine

Use this sequence as the factual backbone:

1. **February 5, 2025:** The House transmitted Articles of Impeachment against Vice President Sara Duterte to the Senate.
2. **July 25, 2025:** The Supreme Court declared those Articles unconstitutional, citing the one-year bar and due-process concerns.
3. **January 29, 2026:** The Supreme Court denied the House's motion for reconsideration with finality.
4. **May 11, 2026:** The House adopted House Resolution No. 989 containing four Articles of Impeachment, by 257 votes to 25, with nine abstentions.
5. **May 18, 2026:** The Senate convened as an impeachment court.
6. **July 6, 2026:** The trial proper began.
7. **October 13, 2026:** The House prosecution withdrew three articles; Article II, concerning alleged unexplained wealth and related financial-disclosure/business-interest issues, remained for judgment.
8. **December 4, 2026:** Duterte gave voluntary testimony during the trial and disputed the allegations.
9. **December 17, 2026:** The Senate impeachment court convicted Duterte under Article II by a 15–4–1 vote and imposed removal from office and disqualification from holding public office.

**Critical framing:** The allegations must be described as allegations made in the Articles of Impeachment and contested by Duterte. The film may state the court's final conviction and penalty as the outcome. Do not imply that the Senate adjudicated all four original articles: the final judgment concerned Article II after the prosecution withdrew three articles.

## 4. Runtime and sequence plan

| Scene | Timecode | Duration | Purpose |
|---|---:|---:|---|
| 01 — Ang Bansa | 00:00–00:25 | 25s | Establish national setting and stakes |
| 02 — Ang Alyansa at Hidwaan | 00:25–00:55 | 30s | Introduce the 2022 political alliance and later rupture |
| 03 — Ang Unang Impeachment | 00:55–01:20 | 25s | February 2025 process and Supreme Court ruling |
| 04 — Ang Ikalawang Impeachment | 01:20–01:50 | 30s | May 11, 2026 House action |
| 05 — Ang Paglilitis | 01:50–02:35 | 45s | Senate trial; explain allegations and defense fairly |
| 06 — Ang Natitirang Artikulo | 02:35–03:10 | 35s | October withdrawal of three articles; Article II remains |
| 07 — Ang Huling Boto | 03:10–03:50 | 40s | December 17 vote, 15–4–1 |
| 08 — Ang Hatol | 03:50–04:10 | 20s | Removal and disqualification as ordered by the court |
| 09 — Ang Tanong sa Bayan | 04:10–04:30 | 20s | Reflective, non-partisan conclusion |

## 5. Visual direction

### Color and lighting
- Government interiors: neutral stone, wood, muted navy, and restrained warm practical lighting.
- Manila establishing shots: natural dusk or overcast daylight; avoid overly dramatic disaster imagery.
- Trial scenes: balanced exposure and realistic institutional lighting.
- Verdict sequence: tension through framing, pacing, and sound—not misleading visual effects.

### Camera language
- Establishing shots: slow, stable dolly or crane movement.
- Public buildings: symmetrical wide shots and measured push-ins.
- Proceedings: medium-wide coverage, respectful close-ups, inserts of public documents only when verified.
- Vote reveal: static, legible graphic with the exact 15–4–1 tally.
- Closing: calm wide shot and gradual fade to black.

### Sound
- Original, restrained orchestral underscore.
- Low-level room tone and city ambience.
- No fabricated crowd chants or fake news audio presented as authentic.
- Narration must remain clear above music.

## 6. Environment design requirements

Prepare separate reusable sets for:
1. Manila skyline / national establishing shots.
2. House of Representatives plenary hall.
3. Supreme Court exterior and neutral courtroom-style interior.
4. Senate session hall / impeachment court.
5. Neutral press and public-reaction locations.

All sets are dramatized recreations unless sourced archival footage is explicitly licensed and labeled.

## 7. Character and wardrobe design requirements

### Existing stickman cast — wardrobe redesign approved

- Keep the existing stickman characters as the recognizable base cast. Preserve their established head/face design, silhouette, proportions, and other identifying visual traits.
- **Redesign their outfits to suit their assigned roles in this political documentary.** Do not keep the original Bridge of Hope outfits merely for continuity.
- Make clothing more grounded and story-appropriate while retaining the established stickman art direction. Use clear garment shapes, believable layering, restrained fabric/material cues, and accessories that read well at vertical-video scale.
- Possible wardrobe categories, to be assigned only after reviewing the actual cast and script roles:
  - **Citizens / observers:** contemporary everyday Filipino clothing, such as simple shirts, trousers, skirts, or light outerwear.
  - **Journalists:** practical press attire with clearly fictional, generic press identification; no invented real-media branding.
  - **Government or legislative staff in background scenes:** understated office attire.
  - **Narrator / recurring observer characters:** distinctive but restrained outfits that remain visually consistent across scenes.
- Do not assign a stickman to a role that implies they personally witnessed or participated in a real historical event. They remain fictional framing characters.
- Create separate story-specific wardrobe variants/configurations rather than editing shared Bridge of Hope outfit definitions. The Bridge of Hope source and its original look must remain intact.
- Final character-to-role assignments and individual wardrobe sheets must wait until the full Bridge cast and the film's scene requirements have been inspected.

### Public figures
- Create separate likeness references for only those figures required by the approved script.
- Use neutral expressions and historically appropriate public attire.
- Avoid caricature, invented gestures that imply misconduct, or fabricated private behavior.
- Do not create voice clones or present synthetic dialogue as a real quotation.

### Narrator
- One neutral Filipino narrator.
- Calm, serious delivery; no partisan framing.

## 8. On-screen text and evidence rules

- Every date, vote count, title, and institutional action must be checked against a cited source before final render.
- Label allegations as allegations.
- Identify the defense position and denials accurately.
- Do not display invented financial records, bank statements, legal filings, or purported evidence.
- If a visual document is not an authentic public record, mark it clearly as a generic illustrative prop.
- Include a closing disclosure: **“Isang dramatized historical reconstruction. Ang mga alegasyon ay inilalahad bilang mga paratang na tinalakay sa paglilitis; ang mga pangyayari ay batay sa mga pampublikong rekord at ulat.”**

## 9. Production acceptance criteria

- [ ] Script and all factual dates checked against primary or reputable sources.
- [ ] Each allegation clearly distinguished from the court's finding.
- [ ] Existing Bridge of Hope assets remain unchanged.
- [ ] Returning stickman characters remain recognizable while using newly designed, story-specific outfits.
- [ ] Story-specific wardrobe variants do not overwrite shared Bridge of Hope assets.
- [ ] Existing characters are not misrepresented as real participants.
- [ ] Public-figure models and any dialogue reviewed for accuracy and fairness.
- [ ] All nine scenes have approved visual references and camera instructions.
- [ ] Narration timing fits the 270-second runtime.
- [ ] Final title card and historical-reconstruction disclosure included.

## 10. Research references

- Philippine News Agency, **“At a glance: VP Sara’s impeachment trial”** (December 14, 2026): https://www.pna.gov.ph/article/at-a-glance-vp-saras-impeachment-trial
- Philippine News Agency, **“Senate court convicts VP Sara, bars her from public office”** (December 17, 2026): https://www.pna.gov.ph/article/senate-court-convicts-vp-sara-bars-her-from-public-office
- GMA News, **“Road to verdict: A timeline of Sara Duterte's impeachment”** (December 17, 2026): https://www.gmanetwork.com/news/topstories/nation/1012762/road-to-verdict-a-timeline-of-sara-duterte-s-impeachment/story/
- Supreme Court of the Philippines, **Press Briefer — January 29, 2026**: https://sc.judiciary.gov.ph/press-briefer-january-29-2026/
- Supreme Court of the Philippines, **July 25, 2025 decision press brief**: https://sc.judiciary.gov.ph/sc-house-impeachment-complaint-vs-vp-duterte-barred-by-1-year-rule-due-process-or-fairness-applies-during-all-stages-of-impeachment-process/

---

**Implementation status (December 18, 2026):** Story-specific cast and scene-timing data modules have now been added under `src/videos/the-last-vote/`. They reuse the existing Bridge stickman drawing language without changing the Bridge renderer or cast. The film is not yet registered as a Remotion composition; the next stage is a story-specific visual preview and scene build. The active branch now targets The Last Vote. The old Bridge-specific source and render workflow were retired from this branch after reusable renderer modules were transferred. The original completed Bridge implementation remains preserved on `phase-1-foundation` and in Git history.
