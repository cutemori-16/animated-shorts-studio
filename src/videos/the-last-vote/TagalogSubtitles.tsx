import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Cue = { start: number; end: number; text: string };

const CUES: Cue[] = [
  { start: 0, end: 92, text: "Noong ika-lima ng Pebrero, 2025,\nipinadala sa Senado ang unang mga artikulo ng impeachment." },
  { start: 92, end: 178, text: "Laban ito kay Bise Presidente\nSara Duterte." },
  { start: 180, end: 274, text: "Noong Hulyo 2025, idineklara ng Korte Suprema\nna labag sa Konstitusyon ang proseso." },
  { start: 274, end: 358, text: "Noong Enero 2026, tinanggihan nito\nang tuluyan ang mosyon para muling pag-isipan ang pasya." },
  { start: 360, end: 452, text: "Noong Mayo 2026, muling naghain\nng mga artikulo ng impeachment ang Kamara." },
  { start: 452, end: 538, text: "Pinagtibay ang resolusyon sa botong\n257 pabor, 25 tutol, at siyam na abstensiyon." },
  { start: 540, end: 632, text: "Nagsimula ang paglilitis sa Senado.\nKalaunan, binawi ng prosekusyon ang tatlong artikulo." },
  { start: 632, end: 718, text: "Artikulo II na lamang ang nanatili.\nItinanggi ni Duterte ang mga paratang." },
  { start: 720, end: 812, text: "Sa botohan sa Artikulo II,\nsi Mark Villar ang ika-labintatlong bumoto ng guilty." },
  { start: 812, end: 898, text: "Maikli ang kaniyang pahayag:\n“My vote is guilty.”" },
  { start: 900, end: 992, text: "Sa botong 15–4–1, hinatulan ng impeachment court\nsi Sara Duterte sa Artikulo II." },
  { start: 992, end: 1080, text: "Iniutos ang pagtanggal sa puwesto\nat diskwalipikasyon sa paghawak ng pampublikong tungkulin." },
  { start: 1080, end: 1172, text: "Isang makasaysayang pasya—\nat paalala na may kaakibat na pananagutan ang kapangyarihan." },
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
        padding: "0 76px 132px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 920,
          width: "100%",
          padding: "14px 22px 16px",
          borderRadius: 12,
          background: "rgba(4, 8, 13, 0.82)",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          fontSize: 31,
          lineHeight: 1.22,
          fontWeight: 800,
          textAlign: "center",
          whiteSpace: "pre-line",
          textShadow: "0 2px 4px rgba(0,0,0,0.95)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.28)",
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
