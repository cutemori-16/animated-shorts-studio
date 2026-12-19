import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const ink = "#30343a";
const paper = "#e9dfc9";
const gold = "#b58d55";
const blue = "#687987";

const OpeningPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const paperY = interpolate(frame, [0, 14, 55, 78], [520, 90, 90, -900], { extrapolateRight: "clamp" });
  const paperScale = interpolate(frame, [0, 18, 58], [0.82, 1, 1.04], { extrapolateRight: "clamp" });
  const stamp = interpolate(frame, [24, 31, 40], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cityOpacity = interpolate(frame, [70, 94, 180], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cityScale = interpolate(frame, [90, 180], [1.12, 1], { extrapolateLeft: "clamp" });
  const cityDrift = interpolate(frame, [90, 180], [-18, 16], { extrapolateLeft: "clamp" });
  const flash = interpolate(frame, [27, 30, 34], [0, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const headlineOpacity = interpolate(frame, [38, 48, 83], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const paperOpacity = interpolate(frame, [72, 88], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#b9b2a4", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <pattern id="papergrain" width="42" height="42" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="8" r="1.3" fill="#7d725f" opacity=".18" />
            <circle cx="27" cy="29" r="1" fill="#7d725f" opacity=".13" />
            <path d="M0 18 L42 16 M8 39 L34 37" stroke="#fff8e8" strokeWidth="1" opacity=".2" />
          </pattern>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b9aa3" />
            <stop offset="1" stopColor="#d5cbb6" />
          </linearGradient>
          <linearGradient id="paperShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4ecd9" />
            <stop offset="1" stopColor="#d7c9ad" />
          </linearGradient>
        </defs>

        {/* First shot: hand-inked impeachment dossier on a wooden desk. */}
        <g opacity={paperOpacity}>
          <rect width="1080" height="1920" fill="#77746d" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M0 ${1250 + i * 86} Q540 ${1210 + i * 86} 1080 ${1250 + i * 86}`} stroke="#4c4944" strokeWidth="5" opacity=".5" fill="none" />
          ))}
          <g transform={`translate(540 ${paperY}) rotate(-4) scale(${paperScale}) translate(-540 -500)`}>
            <rect x="95" y="90" width="890" height="1230" rx="8" fill="#252a30" opacity=".25" transform="translate(18 24)" />
            <rect x="95" y="90" width="890" height="1230" rx="8" fill="url(#paperShade)" stroke={ink} strokeWidth="12" />
            <rect x="95" y="90" width="890" height="1230" fill="url(#papergrain)" opacity=".75" />
            <path d="M150 190 H930" stroke={ink} strokeWidth="5" />
            <text x="540" y="260" textAnchor="middle" fill={ink} fontSize="37" fontWeight="900" letterSpacing="4">DOKUMENTONG PAMBATAS</text>
            <text x="540" y="330" textAnchor="middle" fill="#6c6254" fontSize="26" fontWeight="700" letterSpacing="3">REPUBLIKA NG PILIPINAS</text>
            <path d="M220 395 H860 M220 430 H860" stroke="#8e8370" strokeWidth="5" opacity=".65" />
            <text x="220" y="520" fill={ink} fontSize="35" fontWeight="900">MGA ARTIKULO NG</text>
            <text x="220" y="575" fill={ink} fontSize="35" fontWeight="900">IMPEACHMENT</text>
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M220 ${660 + i * 52} H${850 - (i % 3) * 85}`} stroke="#8b8375" strokeWidth="8" strokeLinecap="round" opacity=".72" />
            ))}
            <g transform={`translate(740 1040) rotate(-13) scale(${stamp})`}>
              <circle r="132" fill="#a24c43" fillOpacity=".1" stroke="#a24c43" strokeWidth="15" />
              <circle r="111" fill="none" stroke="#a24c43" strokeWidth="5" strokeDasharray="8 10" />
              <text y="-8" textAnchor="middle" fill="#a24c43" fontSize="34" fontWeight="900" letterSpacing="2">ISINUMITE</text>
              <text y="39" textAnchor="middle" fill="#a24c43" fontSize="22" fontWeight="800">SENADO</text>
            </g>
          </g>
          {/* fast impact rays, kept graphic rather than photorealistic */}
          <g opacity={flash}>
            {Array.from({ length: 16 }, (_, i) => {
              const a = (Math.PI * 2 * i) / 16;
              const x1 = 540 + Math.cos(a) * 180;
              const y1 = 850 + Math.sin(a) * 180;
              const x2 = 540 + Math.cos(a) * 430;
              const y2 = 850 + Math.sin(a) * 430;
              return <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#f4d99e" strokeWidth="9" strokeLinecap="round" />;
            })}
          </g>
        </g>

        {/* Second shot: illustrated Manila / Senate exterior with layered depth. */}
        <g opacity={cityOpacity} transform={`translate(${540 + cityDrift} 960) scale(${cityScale}) translate(-540 -960)`}>
          <rect width="1080" height="1920" fill="url(#sky)" />
          <path d="M0 1190 Q240 1120 470 1185 T1080 1150 V1920 H0Z" fill="#77796d" />
          <path d="M0 1310 Q280 1240 540 1300 T1080 1260 V1920 H0Z" fill="#a79b81" />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(${i * 120 - 20} 0)`}>
              <rect x="0" y={690 + (i % 3) * 65} width="105" height={480 - (i % 3) * 65} fill={i % 2 ? "#66747a" : "#7c817c"} stroke={ink} strokeWidth="8" />
              {Array.from({ length: 4 }, (_, j) => (
                <rect key={j} x="15" y={730 + (i % 3) * 65 + j * 78} width="22" height="34" fill="#d7c49e" stroke={ink} strokeWidth="3" />
              ))}
              {Array.from({ length: 4 }, (_, j) => (
                <rect key={j} x="60" y={730 + (i % 3) * 65 + j * 78} width="22" height="34" fill="#d7c49e" stroke={ink} strokeWidth="3" />
              ))}
            </g>
          ))}
          {/* Senate-inspired institutional facade, intentionally illustrative. */}
          <rect x="125" y="1060" width="830" height="470" fill="#c5b99f" stroke={ink} strokeWidth="14" />
          <rect x="105" y="1010" width="870" height="85" fill="#d8c9aa" stroke={ink} strokeWidth="14" />
          <path d="M115 1005 L540 760 L965 1005Z" fill="#b6a98d" stroke={ink} strokeWidth="14" strokeLinejoin="round" />
          <rect x="165" y="1085" width="750" height="55" fill="#a08d6d" stroke={ink} strokeWidth="8" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={`translate(${205 + i * 112} 0)`}>
              <rect x="0" y="1150" width="58" height="300" fill="#e0d2b5" stroke={ink} strokeWidth="9" />
              <path d="M-8 1150 Q29 1115 66 1150" fill="#e0d2b5" stroke={ink} strokeWidth="8" />
              <rect x="-9" y="1440" width="76" height="22" fill="#9d8b70" stroke={ink} strokeWidth="6" />
            </g>
          ))}
          <rect x="365" y="1370" width="350" height="160" fill="#5d6c73" stroke={ink} strokeWidth="10" />
          <path d="M0 1540 Q540 1460 1080 1540 V1920 H0Z" fill="#6f776b" stroke={ink} strokeWidth="8" />
          <path d="M0 1680 H1080" stroke="#d6c49f" strokeWidth="10" opacity=".75" />
          {/* Continuous rain: three depth layers move at different speeds every frame. */}
          <g>
            {Array.from({ length: 76 }, (_, i) => {
              const x = (i * 173 + 41) % 1160 - 40;
              const baseY = (i * 97 + 23) % 2050;
              const y = (baseY + frame * 19 + 2050) % 2050 - 60;
              return (
                <path key={`far-rain-${i}`} d={`M${x} ${y} l-10 34`} stroke="#f5f0e6" strokeWidth="2.2" opacity=".22" strokeLinecap="round" />
              );
            })}
            {Array.from({ length: 54 }, (_, i) => {
              const x = (i * 211 + 97) % 1180 - 50;
              const baseY = (i * 139 + 71) % 2100;
              const y = (baseY + frame * 31 + 2100) % 2100 - 80;
              return (
                <path key={`mid-rain-${i}`} d={`M${x} ${y} l-17 61`} stroke="#e8edf0" strokeWidth="3.5" opacity=".34" strokeLinecap="round" />
              );
            })}
            {Array.from({ length: 28 }, (_, i) => {
              const x = (i * 307 + 53) % 1200 - 60;
              const baseY = (i * 181 + 113) % 2150;
              const y = (baseY + frame * 43 + 2150) % 2150 - 100;
              return (
                <path key={`near-rain-${i}`} d={`M${x} ${y} l-24 86`} stroke="#f8f4eb" strokeWidth="5" opacity=".42" strokeLinecap="round" />
              );
            })}
          </g>
          {/* Animated impact rings on the wet foreground ground plane. */}
          {Array.from({ length: 9 }, (_, i) => {
            const phase = (frame * 2.8 + i * 23) % 54;
            const radius = 5 + phase * 0.72;
            const opacity = Math.max(0, 0.3 * (1 - phase / 54));
            const x = 95 + ((i * 127) % 900);
            const y = 1600 + ((i * 47) % 230);
            return <ellipse key={`puddle-${i}`} cx={x} cy={y} rx={radius * 1.8} ry={radius * 0.42} fill="none" stroke="#e8e0d0" strokeWidth="3" opacity={opacity} />;
          })}
        </g>
      </svg>

      {/* Editorial hook, not subtitles. */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 70px", opacity: headlineOpacity, pointerEvents: "none" }}>
        <div style={{ textAlign: "center", transform: `translateY(${interpolate(frame, [38, 52, 83], [70, 0, -20], { extrapolateRight: "clamp" })}px) scale(${interpolate(frame, [38, 52], [0.88, 1], { extrapolateRight: "clamp" })})` }}>
          <div style={{ color: "#e7d4ac", fontSize: 25, fontWeight: 900, letterSpacing: 8, textShadow: "0 4px 12px #222" }}>ISANG PROSESONG</div>
          <div style={{ color: "#fff8e9", fontSize: 76, lineHeight: 1.02, fontWeight: 1000, letterSpacing: 1, textShadow: "0 7px 22px rgba(0,0,0,.7)", marginTop: 18 }}>YAYANIG SA</div>
          <div style={{ color: "#fff8e9", fontSize: 76, lineHeight: 1.02, fontWeight: 1000, letterSpacing: 1, textShadow: "0 7px 22px rgba(0,0,0,.7)" }}>KAPANGYARIHAN.</div>
          <div style={{ width: 170, height: 7, background: gold, margin: "30px auto 0", boxShadow: "0 0 20px #d5b77a" }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 58px 92px", opacity: cityOpacity, pointerEvents: "none" }}>
        <div style={{ color: "#f5ead4", fontSize: 24, fontWeight: 900, letterSpacing: 7, textShadow: "0 4px 14px #20252b" }}>THE LAST VOTE</div>
        <div style={{ color: "#f5ead4", fontSize: 18, fontWeight: 700, letterSpacing: 4, marginTop: 12, textShadow: "0 4px 12px #20252b" }}>ANG HULING BOTO</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(24,31,38,.14), transparent 34%, rgba(25,27,26,.24))", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: "rgba(40,43,44,.24)" }} />
    </AbsoluteFill>
  );
};

export default OpeningPreview;
