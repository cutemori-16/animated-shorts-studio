import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Cue = { start: number; end: number; text: string };

const CUES: Cue[] = [
  { start: 0, end: 150, text: "Noong ika-lima ng Pebrero, 2025," },
  { start: 150, end: 300, text: "ipinadala sa Senado ang unang mga artikulo" },
  { start: 300, end: 450, text: "ng impeachment laban kay Bise Presidente Sara Duterte." },
  { start: 450, end: 600, text: "Noong Hulyo 2025, idineklara ng Korte Suprema" },
  { start: 600, end: 750, text: "na labag sa Konstitusyon ang proseso." },
  { start: 750, end: 900, text: "Noong Enero 2026, tinanggihan ang mosyon para muling pag-isipan ang pasya." },
  { start: 900, end: 1050, text: "Noong Mayo 2026, muling naghain ng mga artikulo ng impeachment ang Kamara." },
  { start: 1050, end: 1200, text: "Pinagtibay ang resolusyon sa botong 257 pabor, 25 tutol, at siyam na abstensiyon." },
  { start: 1200, end: 1350, text: "Nagsimula ang paglilitis sa Senado." },
  { start: 1350, end: 1500, text: "Binawi ng prosekusyon ang tatlong artikulo;" },
  { start: 1500, end: 1650, text: "Artikulo II na lamang ang nanatili. Itinanggi ni Duterte ang mga paratang." },
  { start: 1650, end: 1800, text: "Sa botohan sa Artikulo II, si Mark Villar ang ika-labintatlong bumoto ng guilty." },
  { start: 1800, end: 1950, text: "Maikli ang kaniyang pahayag:" },
  { start: 1950, end: 2100, text: "“My vote is guilty.”" },
  { start: 2100, end: 2250, text: "Sa botong 15–4–1, hinatulan ng impeachment court si Sara Duterte sa Artikulo II." },
  { start: 2250, end: 2400, text: "Iniutos ang pagtanggal sa puwesto" },
  { start: 2400, end: 2550, text: "at diskwalipikasyon sa paghawak ng pampublikong tungkulin." },
  { start: 2550, end: 2700, text: "Isang makasaysayang pasya—paalala na may kaakibat na pananagutan ang kapangyarihan." },
];

export const TagalogSubtitles: React.FC<{ frame?: number }> = ({ frame: suppliedFrame }) => {
  const currentFrame = useCurrentFrame();
  const frame = suppliedFrame ?? currentFrame;
  const cue = CUES.find((item) => frame >= item.start && frame < item.end);
  if (!cue) return null;

  return (
    <AbsoluteFill style={{ zIndex: 30, justifyContent: "flex-end", alignItems: "center", padding: "0 76px 132px", pointerEvents: "none" }}>
      <div style={{
        maxWidth: 920, width: "100%", padding: "14px 22px 16px", borderRadius: 12,
        background: "rgba(4, 8, 13, 0.82)", color: "#ffffff",
        fontFamily: "Arial, sans-serif", fontSize: 31, lineHeight: 1.22, fontWeight: 800,
        textAlign: "center", textShadow: "0 2px 4px rgba(0,0,0,0.95)",
        boxShadow: "0 6px 24px rgba(0,0,0,0.28)",
      }}>
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
