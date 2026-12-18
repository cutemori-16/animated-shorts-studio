/**
 * The Last Vote — timing and factual-beat data for the 4:30 vertical short.
 * 30 fps; frame ranges are half-open [startFrame, endFrame).
 *
 * This file contains editorial structure only. It does not register or alter
 * the Bridge composition, renderer, assets, or render pipeline.
 */
export const LAST_VOTE_FPS = 30;
export const LAST_VOTE_DURATION_SECONDS = 270;
export const LAST_VOTE_TOTAL_FRAMES = LAST_VOTE_FPS * LAST_VOTE_DURATION_SECONDS;
export const LAST_VOTE_FORMAT = {
  width: 1080,
  height: 1920,
  fps: LAST_VOTE_FPS,
  aspect: "9:16",
} as const;

export type HistoricalBeat = {
  id: string;
  title: string;
  startSeconds: number;
  endSeconds: number;
  startFrame: number;
  endFrame: number;
  factualFocus: string;
  visualDirection: string;
  narrationCue: string;
};

const beats: Omit<HistoricalBeat, "startFrame" | "endFrame">[] = [
  {
    id: "01", title: "Ang Bansa", startSeconds: 0, endSeconds: 25,
    factualFocus: "Establish the Philippine national setting and the constitutional role of impeachment.",
    visualDirection: "Manila establishing shot; neutral institutional imagery; fictional citizens appear only as observers.",
    narrationCue: "Ipakilala ang tungkulin ng impeachment bilang prosesong konstitusyonal, hindi palabas o paghihiganti.",
  },
  {
    id: "02", title: "Ang Alyansa at Hidwaan", startSeconds: 25, endSeconds: 55,
    factualFocus: "Contextualize the 2022 political alliance and the later public rupture using attributed public statements.",
    visualDirection: "Dated public-event montage and neutral split compositions; do not invent private meetings.",
    narrationCue: "Ilarawan ang dating alyansa at ang hayagang pagkasira nito sa pamamagitan ng beripikadong pampublikong pahayag.",
  },
  {
    id: "03", title: "Ang Unang Impeachment", startSeconds: 55, endSeconds: 80,
    factualFocus: "February 5, 2025 transmission and July 25, 2025 Supreme Court ruling; January 29, 2026 final denial.",
    visualDirection: "Dramatized institutional exteriors and a dated procedural timeline; label reconstructions.",
    narrationCue: "Ihiwalay ang unang proseso at ang naging pasya ng Korte Suprema tungkol sa mga Artikulo.",
  },
  {
    id: "04", title: "Ang Ikalawang Impeachment", startSeconds: 80, endSeconds: 110,
    factualFocus: "May 11, 2026 adoption of House Resolution No. 989 by 257–25, with nine abstentions.",
    visualDirection: "Neutral House plenary reconstruction; display the verified vote tally as a factual graphic.",
    narrationCue: "Ilatag ang muling paghahain at ang naging boto sa Kamara.",
  },
  {
    id: "05", title: "Ang Paglilitis", startSeconds: 110, endSeconds: 155,
    factualFocus: "Senate impeachment court convened May 18, 2026; trial proper began July 6, 2026; present allegations and defense fairly.",
    visualDirection: "Senate hall reconstruction, public-record inserts only, balanced framing of prosecution and defense.",
    narrationCue: "Ipaliwanag kung ano ang mga paratang at kung paano ito pinasinungalingan o tinutulan ni Duterte.",
  },
  {
    id: "06", title: "Ang Natitirang Artikulo", startSeconds: 155, endSeconds: 190,
    factualFocus: "October 13, 2026 withdrawal of three articles; Article II remained for judgment.",
    visualDirection: "Four neutral article cards; three marked withdrawn, Article II retained. No invented evidence graphics.",
    narrationCue: "Linawin na tatlo ang binawi ng prosekusyon at Artikulo II lamang ang nanatili para sa hatol.",
  },
  {
    id: "07", title: "Ang Huling Boto", startSeconds: 190, endSeconds: 230,
    factualFocus: "December 17, 2026 Senate impeachment court vote: 15–4–1 on Article II.",
    visualDirection: "Restrained vote-count graphic; avoid partisan celebration, crowd spectacle, or fabricated chamber audio.",
    narrationCue: "Ipakita nang malinaw ang opisyal na bilang ng boto at ang saklaw ng naging pasya.",
  },
  {
    id: "08", title: "Ang Hatol", startSeconds: 230, endSeconds: 250,
    factualFocus: "Removal from office and disqualification from holding public office as ordered by the impeachment court.",
    visualDirection: "Neutral institutional exterior and concise text of the judgment; no celebratory or punitive imagery.",
    narrationCue: "Ilarawan ang naging kaparusahan bilang hatol ng impeachment court.",
  },
  {
    id: "09", title: "Ang Tanong sa Bayan", startSeconds: 250, endSeconds: 270,
    factualFocus: "Non-partisan reflection on accountability, due process, and public trust.",
    visualDirection: "Quiet Manila wide shot; fade to title and historical-reconstruction disclosure.",
    narrationCue: "Magtapos sa tanong tungkol sa pananagutan at tiwala ng publiko, hindi sa panawagang pampartido.",
  },
];

export const LAST_VOTE_BEATS: HistoricalBeat[] = beats.map((beat) => ({
  ...beat,
  startFrame: beat.startSeconds * LAST_VOTE_FPS,
  endFrame: beat.endSeconds * LAST_VOTE_FPS,
}));

export const lastVoteBeatAt = (frame: number): HistoricalBeat | undefined =>
  LAST_VOTE_BEATS.find((beat) => frame >= beat.startFrame && frame < beat.endFrame);
