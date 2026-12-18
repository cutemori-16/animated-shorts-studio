import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Cue = { start: number; end: number; text: string };

// Timings conformed to HeyGen's word-level timestamps for the approved 79.3-second narration.
// Frame numbers are 30 fps. The remaining final seconds are reserved for the visual/music outro.
const CUES: Cue[] = [
  { start: 9, end: 114, text: "Noong ikalima ng Pebrero, 2025," },
  { start: 114, end: 288, text: "ipinadala sa Senado ang unang mga artikulo\nng impeachment laban kay Bise Presidente Sara Duterte." },
  { start: 297, end: 390, text: "Ito ang simula ng isang prosesong susubok\nsa bigat ng mga alegasyon" },
  { start: 390, end: 489, text: "at sa pananagutan ng mga nasa kapangyarihan." },
  { start: 505, end: 684, text: "Noong Hulyo ng taong iyon, idineklara ng Korte\nSuprema na labag sa Konstitusyon ang proseso." },
  { start: 701, end: 857, text: "Noong Enero 2026, tuluyan nitong tinanggihan\nang mosyon para muling pag-isipan ang pasya." },
  { start: 885, end: 1046, text: "Noong Mayo 2026, muling naghain ng mga artikulo\nng impeachment ang Kamara." },
  { start: 1048, end: 1217, text: "Pinagtibay ang resolusyon sa botong 257 pabor,\n25 tutol, at siyam na abstensiyon." },
  { start: 1235, end: 1290, text: "Nagsimula ang paglilitis sa Senado." },
  { start: 1304, end: 1400, text: "Kalaunan, binawi ng prosekusyon\nang tatlong artikulo." },
  { start: 1415, end: 1481, text: "Kaya Artikulo II na lamang ang nanatili." },
  { start: 1507, end: 1587, text: "Itinanggi ni Duterte ang mga paratang\nsa kaniyang testimonya." },
  { start: 1604, end: 1630, text: "Dumating ang botohan." },
  { start: 1645, end: 1761, text: "Sa Artikulo II, si Mark Villar ang ika-labintatlong\nbumoto ng guilty." },
  { start: 1781, end: 1813, text: "Maikli ang kaniyang pahayag:" },
  { start: 1832, end: 1862, text: "“My vote is guilty.”" },
  { start: 1876, end: 2033, text: "Sa botong 15–4–1, hinatulan ng impeachment court\nsi Sara Duterte at iniutos ang pagtanggal sa puwesto" },
  { start: 2039, end: 2192, text: "at diskwalipikasyon sa paghawak\nng pampublikong tungkulin." },
  { start: 2208, end: 2242, text: "Isang makasaysayang pasya—" },
  { start: 2268, end: 2364, text: "paalala na ang kapangyarihan ay may kaakibat\nna pananagutan." },
];

export const TagalogSubtitles: React.FC<{ frame?: number }> = ({ frame: suppliedFrame }) => {
  const currentFrame = useCurrentFrame();
  const frame = suppliedFrame ?? currentFrame;
  const cue = CUES.find((item) => frame >= item.start && frame < item.end);
  if (!cue) return null;

  return (
    <AbsoluteFill
      style={{
        zIndex: 30,
        justifyContent: "flex-end",
        alignItems: "center",
        // Safe area between the Mark Villar identification panel and persistent beat title.
        padding: "0 76px 300px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 920,
          width: "100%",
          padding: "13px 22px 15px",
          borderRadius: 12,
          background: "rgba(4, 8, 13, 0.9)",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          fontSize: 29,
          lineHeight: 1.24,
          fontWeight: 800,
          textAlign: "center",
          whiteSpace: "pre-line",
          textShadow: "0 2px 4px rgba(0,0,0,0.95)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.32)",
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
