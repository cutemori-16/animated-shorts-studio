/**
 * THE LAST VOTE — condensed 90-second editorial timeline.
 * 30 fps; six 15-second story beats; render segments remain 30 seconds each.
 */
export const LAST_VOTE_FPS = 30;
export const LAST_VOTE_DURATION_SECONDS = 90;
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
    id: "01", title: "Ang Unang Hakbang", startSeconds: 0, endSeconds: 15,
    factualFocus: "February 5, 2025 transmission of the first Articles of Impeachment against Vice President Sara Duterte.",
    visualDirection: "Cinematic Manila establishing shot, then a dramatic institutional approach; clearly label any reconstruction.",
    narrationCue: "Noong Pebrero 5, 2025, ipinadala sa Senado ang unang mga Artikulo ng Impeachment laban kay Bise Presidente Sara Duterte.",
  },
  {
    id: "02", title: "Ang Pasya ng Korte", startSeconds: 15, endSeconds: 30,
    factualFocus: "July 25, 2025 Supreme Court ruling and January 29, 2026 denial of reconsideration with finality.",
    visualDirection: "Court exterior, close-up of a dated public-record timeline, restrained legal-document imagery.",
    narrationCue: "Ngunit noong Hulyo 2025, idineklara ng Korte Suprema na labag sa Konstitusyon ang proseso. Naging pinal ang pasya noong Enero 2026.",
  },
  {
    id: "03", title: "Muling Paghahain", startSeconds: 30, endSeconds: 45,
    factualFocus: "May 11, 2026 adoption of House Resolution No. 989: 257 in favor, 25 against, nine abstentions.",
    visualDirection: "House plenary reconstruction, cinematic wide-to-close camera move, verified vote tally presented as clean editorial graphics.",
    narrationCue: "Noong Mayo 2026, muling kumilos ang Kamara. Pinagtibay ang bagong resolusyon sa botong 257 pabor, 25 tutol, at siyam na abstensiyon.",
  },
  {
    id: "04", title: "Sa Harap ng Senado", startSeconds: 45, endSeconds: 60,
    factualFocus: "Senate impeachment court convened May 18, trial proper began July 6; three articles withdrawn October 13; Article II remained. Duterte disputed the allegations in her December 4 testimony.",
    visualDirection: "Senate chamber reconstruction, balanced prosecution/defense framing, then four article cards with three withdrawn and Article II retained.",
    narrationCue: "Nagsimula ang paglilitis sa Senado. Kalaunan, binawi ng prosekusyon ang tatlong artikulo. Artikulo II na lamang ang nanatili, habang itinanggi ni Duterte ang mga paratang.",
  },
  {
    id: "05", title: "Ang Huling Boto", startSeconds: 60, endSeconds: 75,
    factualFocus: "December 17, 2026 Senate impeachment court vote on Article II. Senator-judge Mark Villar cast the 13th guilty vote and said only, \"My vote is guilty,\" without giving a further explanation. The final tally was 15 guilty, 4 not guilty, and 1 abstention among the 20 senator-judges eligible to vote.",
    visualDirection: "Build tension with a neutral chamber wide shot. Clearly identify Senator-judge Mark Villar with a name caption. Reconstruct his brief walk to the rostrum and display the exact attributed quote, \"My vote is guilty.\" Hold for a beat, then cut to a clean 15–4–1 tally graphic. Keep the tone lightly paced but respectful; do not fabricate dialogue, reactions, or archival footage.",
    narrationCue: "Sa botohan sa Artikulo II, si Mark Villar ang ika-labintatlong bumoto ng guilty. Maikli ang kaniyang pahayag: \"My vote is guilty.\"",
  },
  {
    id: "06", title: "Ang Hatol at Pananagutan", startSeconds: 75, endSeconds: 90,
    factualFocus: "The Senate impeachment court ordered removal from office and disqualification from public office; close with nonpartisan reflection.",
    visualDirection: "A cinematic dusk-to-dawn transition over an institutional exterior; camera cranes upward as warm gold light spreads, animated gold particles sweep through frame, and the final title lands with a confident celebratory resolve. Keep the celebration focused on the historic accountability decision, not on humiliating any individual; disclose all reconstructed scenes.",
    narrationCue: "Ipinataw ng Senado ang pagtanggal sa puwesto at diskwalipikasyon sa paghawak ng pampublikong tungkulin. Sa huli, nananatili ang tanong: paano pinangangalagaan ang pananagutan at tiwala ng bayan?",
  },
];

export const LAST_VOTE_BEATS: HistoricalBeat[] = beats.map((beat) => ({
  ...beat,
  startFrame: beat.startSeconds * LAST_VOTE_FPS,
  endFrame: beat.endSeconds * LAST_VOTE_FPS,
}));

export const lastVoteBeatAt = (frame: number): HistoricalBeat | undefined =>
  LAST_VOTE_BEATS.find((beat) => frame >= beat.startFrame && frame < beat.endFrame);
