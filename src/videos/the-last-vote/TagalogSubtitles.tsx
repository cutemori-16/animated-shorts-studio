import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Cue = { start: number; end: number; text: string };

// Draft editorial cues. Conform frame boundaries to the approved voice recording before final render.
const CUES: Cue[] = [
  { start: 0, end: 150, text: "Noong ika-lima ng Pebrero, 2025," },
  { start: 150, end: 300, text: "ipinadala sa Senado ang unang mga artikulo\nng impeachment laban kay Bise Presidente Sara Duterte." },
  { start: 300, end: 450, text: "Noong Hulyo 2025, idineklara ng Korte Suprema\nna labag sa Konstitusyon ang proseso." },
  { start: 450, end: 600, text: "Noong Enero 2026, tinanggihan ang mosyon\npara muling pag-isipan ang pasya." },
  { start: 600, end: 750, text: "Noong Mayo 2026, muling naghain ng mga artikulo\nng impeachment ang Kamara." },
  { start: 750, end: 900, text: "Pinagtibay ang resolusyon sa botong\n257 pabor, 25 tutol, at siyam na abstensiyon." },
  { start: 900, end: 1050, text: "Nagsimula ang paglilitis sa Senado." },
  { start: 1050, end: 1200, text: "Binawi ng prosekusyon ang tatlong artikulo;\nArtikulo II na lamang ang nanatili." },
  { start: 1200, end: 1350, text: "Itinanggi ni Duterte ang mga paratang\nsa kaniyang testimonya." },
  { start: 1350, end: 1500, text: "Sa botohan sa Artikulo II, si Mark Villar\nang ika-labintatlong bumoto ng guilty." },
  { start: 1500, end: 1650, text: "Maikli ang kaniyang pahayag:" },
  { start: 1650, end: 1800, text: "“My vote is guilty.”" },
  { start: 1800, end: 1950, text: "Sa botong 15–4–1, hinatulan ng impeachment court\nsi Sara Duterte sa Artikulo II." },
  { start: 1950, end: 2100, text: "Iniutos ang pagtanggal sa puwesto\nat diskwalipikasyon sa pampublikong tungkulin." },
  { start: 2100, end: 2250, text: "Isang makasaysayang pasya—\npaalala na may kaakibat na pananagutan ang kapangyarihan." },
  { start: 2250, end: 2400, text: " " },
  { start: 2400, end: 2550, text: " " },
  { start: 2550, end: 2700, text: " " },
];

export const TagalogSubtitles: React.FC<{ frame?: number }> = ({ frame: suppliedFrame }) => {
  const currentFrame = useCurrentFrame();
  const frame = suppliedFrame ?? currentFrame;
  const cue = CUES.find((item) => frame >= item.start && frame < item.end && item.text.trim());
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
