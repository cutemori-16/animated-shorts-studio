import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate } from "remotion";

export const THE_LAST_VOTE_FRAMES = 45 * 30;
const ink = "#27313a";
const gold = "#c9a96f";
const cream = "#f2eadb";
const slate = "#596873";

const Character: React.FC<{x:number;y:number;s?:number;coat?:string;hair?:string;pose?:number;badge?:boolean;tie?:string;expression?: "neutral"|"stern"|"concerned"}> = ({
  x,y,s=1,coat="#e9e4d9",hair="#292b31",pose=0,badge=false,tie="#7b263b",expression="neutral"
}) => {
  const swing = Math.sin(pose) * 7;
  const brow = expression === "stern" ? -5 : expression === "concerned" ? 5 : 0;
  return <g transform={"translate("+x+" "+y+") scale("+s+")"} stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="0" cy="322" rx="58" ry="13" fill="#202a31" opacity=".18" stroke="none"/>
    <path d="M-27 235 L-35 302 L-58 307 M27 235 L35 302 L58 307" fill="none" strokeWidth="13"/>
    <path d="M-58 307 Q-76 307 -76 319 Q-54 326 -32 316 M58 307 Q76 307 76 319 Q54 326 32 316" fill="#34343a" strokeWidth="5"/>
    <path d="M-60 128 Q-73 122 -80 155 L-88 210 Q-87 230 -69 235 L69 235 Q87 230 88 210 L80 155 Q73 122 60 128 L37 112 L-37 112 Z" fill={coat}/>
    <path d={"M-62 145 Q-103 160 -83 "+(203+swing)+" Q-79 217 -65 215 M62 145 Q103 160 83 "+(203-swing)+" Q79 217 65 215"} fill="none" strokeWidth="15"/>
    <path d="M-76 211 l13 9 M76 211 l-13 9" fill="none" strokeWidth="7"/>
    <path d="M-27 113 L0 145 L27 113" fill="#fffaf0" strokeWidth="5"/>
    <path d="M-10 143 L0 158 L10 143 L7 205 L0 214 L-7 205 Z" fill={tie} strokeWidth="4"/>
    <path d="M-31 125 L-23 147 M31 125 L23 147" fill="none" stroke="#c9bda9" strokeWidth="4"/>
    {badge && <g><rect x="34" y="157" width="22" height="30" rx="4" fill={gold} strokeWidth="3"/><path d="M39 165 h12 M39 172 h12" stroke="#6d5a3d" strokeWidth="2"/></g>}
    <rect x="-14" y="88" width="28" height="32" rx="8" fill="#d7a78c"/>
    <path d="M-54 46 Q-58 -20 0 -18 Q58 -18 54 47 L48 72 Q36 19 15 13 Q-9 37 -50 30 Z" fill={hair}/>
    <circle cx="-57" cy="54" r="9" fill="#e5b99d" strokeWidth="4"/>
    <circle cx="57" cy="54" r="9" fill="#e5b99d" strokeWidth="4"/>
    <ellipse cx="0" cy="49" rx="57" ry="64" fill="#e5b99d"/>
    <path d="M-57 40 Q-65 -23 -2 -23 Q58 -22 58 38 Q35 9 17 7 Q-9 28 -57 19 Z" fill={hair}/>
    <path d={"M-30 38 l16 "+brow+" M14 "+(38-brow)+" l16 "+brow} fill="none" strokeWidth="5"/>
    <ellipse cx="-20" cy="55" rx="6" ry="9" fill={ink} stroke="none"/>
    <ellipse cx="20" cy="55" rx="6" ry="9" fill={ink} stroke="none"/>
    <circle cx="-22" cy="52" r="2" fill="#fff" stroke="none"/><circle cx="18" cy="52" r="2" fill="#fff" stroke="none"/>
    <path d={expression === "stern" ? "M-13 83 L13 83" : expression === "concerned" ? "M-13 87 Q0 76 13 87" : "M-14 80 Q0 92 14 80"} fill="none" strokeWidth="5"/>
    <path d="M-38 103 Q0 117 38 103" fill="none" stroke="#bd8f78" strokeWidth="3"/>
  </g>;
};

const Palm: React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1}) => <g transform={"translate("+x+" "+y+") scale("+s+")"} stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
  <path d="M0 0 Q-5 -130 8 -250" fill="none" stroke="#765c45" strokeWidth="24"/>
  {Array.from({length:7},(_,i)=><path key={i} d={"M8 -250 Q"+(-110+i*34)+" "+(-300-Math.abs(3-i)*12)+" "+(-150+i*50)+" "+(-355-Math.abs(3-i)*12)} fill="none" stroke="#456b58" strokeWidth="19"/>)}
  <circle cx="8" cy="-250" r="18" fill="#765c45"/>
</g>;

const Storefront: React.FC<{x:number;y:number;w:number;label:string;awning:string}> = ({x,y,w,label,awning}) => <g transform={"translate("+x+" "+y+")"} stroke={ink} strokeWidth="7" strokeLinejoin="round">
  <rect width={w} height="300" fill="#d9cbb4"/>
  <path d={"M-12 70 L"+(w/2)+" 0 L"+(w+12)+" 70 Z"} fill="#8b6a56"/>
  <rect x="8" y="68" width={w-16} height="48" fill={awning}/>
  {Array.from({length:5},(_,i)=><path key={i} d={"M"+(12+i*(w-24)/5)+" 68 v48"} stroke="#f4ead8" strokeWidth="5"/>)}
  <rect x="22" y="142" width={w*.43} height="112" fill="#82949a"/>
  <path d={"M"+(w*.52)+" 142 h"+(w*.38)+" v112 h-"+(w*.38)+" Z"} fill="#6e7b80"/>
  <path d={"M"+(w*.71)+" 142 v112 M"+(w*.52)+" 198 h"+(w*.38)} fill="none" stroke="#e8ddc8" strokeWidth="5"/>
  <rect x="18" y="15" width={w-36} height="42" rx="5" fill="#f3ead9"/>
  <text x={w/2} y="44" textAnchor="middle" fontSize="19" fontWeight="900" fill={ink} stroke="none" letterSpacing="1">{label}</text>
</g>;

const GrandBuilding: React.FC<{x:number;y:number;w:number;h:number;variant?:number}> = ({x,y,w,h,variant=0}) => {
  const colW = w/10;
  const wall = variant===1 ? "#c8c0b1" : "#c9bda8";
  return <g transform={"translate("+x+" "+y+")"} stroke={ink} strokeWidth="8" strokeLinejoin="round">
    <rect x="18" y="175" width={w-36} height={h-175} fill={wall}/>
    <path d={"M0 178 L"+(w/2)+" 0 L"+w+" 178 Z"} fill="#ded2bd"/>
    <path d={"M0 177 H"+w+" M18 205 H"+(w-18)+" M24 "+(h-28)+" H"+(w-24)} fill="none" strokeWidth="12"/>
    <rect x={w*.42} y={h*.47} width={w*.16} height={h*.43} fill="#4b5d66"/>
    <path d={"M"+(w*.42)+" "+(h*.47)+" h"+(w*.16)+" M"+(w*.5)+" "+(h*.47)+" v"+(h*.43)} fill="none" stroke="#d9c9ad" strokeWidth="6"/>
    {Array.from({length:7},(_,i)=><g key={i}>
      <rect x={colW*(i+1)+colW*.12} y="220" width={colW*.72} height={h-270} rx="24" fill="#eee4d2"/>
      <path d={"M"+(colW*(i+1)-3)+" 220 h"+(colW+6)+" M"+(colW*(i+1)-3)+" "+(h-42)+" h"+(colW+6)} fill="none" strokeWidth="10"/>
      <path d={"M"+(colW*(i+1)+colW*.36)+" 255 v"+(h-340)} stroke="#d4c7b2" strokeWidth="4" fill="none"/>
    </g>)}
    <path d={"M"+(w*.42)+" 70 h"+(w*.16)+" M"+(w*.45)+" 48 h"+(w*.10)} stroke="#a9997f" strokeWidth="6" fill="none"/>
    {Array.from({length:4},(_,i)=><rect key={i} x={-25+i*10} y={h+20+i*38} width={w+50-i*20} height="32" fill={i%2===0?"#b8aa93":"#d5c9b6"}/>)}
  </g>;
};

const SceneIllustration: React.FC<{scene:number;frame:number}> = ({scene,frame}) => {
  const drift = Math.sin(frame/42)*8;
  if (scene===0) return <g>
    <rect width="1080" height="1580" fill="#91a1a6"/>
    <circle cx="850" cy="260" r="100" fill="#e8d7b4" opacity=".55"/>
    <path d="M0 850 L0 650 L180 520 L370 680 L570 500 L780 690 L1080 560 L1080 1050 Z" fill="#62766e"/>
    <path d="M0 920 L220 780 L430 900 L660 760 L890 910 L1080 810 V1280 H0Z" fill="#78877c"/>
    <rect y="1180" width="1080" height="400" fill="#596267"/>
    <path d="M0 1300 Q540 1230 1080 1300 M0 1460 H1080" fill="none" stroke="#d4c6a9" strokeWidth="7" opacity=".65"/>
    <Storefront x={55} y={850} w={285} label="PUBLIC MARKET" awning="#9e5146"/>
    <Storefront x={395} y={810} w={290} label="COMMUNITY HALL" awning="#687d83"/>
    <Storefront x={740} y={870} w={285} label="LOCAL STORE" awning="#b18a4f"/>
    <Palm x={22} y={900} s={.9}/><Palm x={1035} y={890} s={.82}/>
    <g stroke={ink} strokeWidth="6" fill="none"><path d="M0 720 Q220 690 390 735 M700 700 Q900 670 1080 720"/><path d="M120 710 v-115 M950 700 v-140"/><path d="M120 595 l-30 35 M120 595 l30 35 M950 560 l-30 35 M950 560 l30 35"/></g>
    <g fill="#d8d0bf" stroke={ink} strokeWidth="6"><rect x="120" y="1370" width="840" height="18" rx="8"/><rect x="145" y="1410" width="790" height="14" rx="7"/></g>
    <Character x={340+drift} y={1115} s={.56} coat="#e9e5d8" pose={frame/18} expression="concerned"/>
    <Character x={755-drift} y={1125} s={.53} coat="#7d9192" tie="#a66b47" pose={frame/20}/>
  </g>;
  if (scene===1) return <g>
    <rect width="1080" height="1580" fill="#b8b4a9"/>
    <path d="M0 1220 H1080 V1580 H0Z" fill="#7c807c"/>
    <path d="M0 1300 Q540 1230 1080 1300" fill="none" stroke="#d8cbb7" strokeWidth="8"/>
    <GrandBuilding x={105} y={300} w={870} h={800} variant={1}/>
    <g stroke={ink} strokeWidth="8" fill="none"><path d="M140 290 H940 M210 260 H870"/><path d="M540 170 v95 M500 190 h80"/></g>
    <Character x={245} y={1190} s={.46} coat="#e9e1d3" pose={frame/22}/>
    <Character x={835} y={1190} s={.46} coat="#7a8991" pose={frame/20}/>
  </g>;
  if (scene===2) return <g>
    <rect width="1080" height="1580" fill="#c7c0b3"/>
    <rect y="1320" width="1080" height="260" fill="#77736d"/>
    <rect x="90" y="220" width="900" height="1120" rx="20" fill="#b5aa98" stroke={ink} strokeWidth="12"/>
    <path d="M120 460 H960 M120 500 H960 M120 1280 H960" stroke="#e3d6c1" strokeWidth="18"/>
    <path d="M160 420 Q540 210 920 420" fill="#d7cbb8" stroke={ink} strokeWidth="10"/>
    <path d="M190 450 H890" stroke="#8e8373" strokeWidth="7"/>
    {Array.from({length:4},(_,r)=>Array.from({length:6},(_,c)=><g key={r+"-"+c}>
      <rect x={155+c*132} y={570+r*155} width="96" height="88" rx="10" fill="#5c6d75" stroke={ink} strokeWidth="6"/>
      <rect x={166+c*132} y={582+r*155} width="74" height="45" rx="6" fill="#a9b6b5" stroke="none"/>
      <circle cx={203+c*132} cy={554+r*155} r="27" fill="#e2b69b" stroke={ink} strokeWidth="6"/>
      <path d={"M"+(184+c*132)+" "+(548+r*155)+" q19 -18 38 0"} fill="none" stroke="#292b31" strokeWidth="6"/>
    </g>))}
    <rect x="350" y="1280" width="380" height="75" rx="10" fill="#6c5848" stroke={ink} strokeWidth="8"/>
    <Character x={540} y={1090} s={.6} coat="#e7e1d5" pose={frame/18} expression="stern"/>
  </g>;
  if (scene===3) return <g>
    <rect width="1080" height="1580" fill="#7e898d"/>
    <rect x="65" y="180" width="950" height="1240" rx="28" fill="#c5b9a6" stroke={ink} strokeWidth="12"/>
    <path d="M110 390 Q540 150 970 390 V610 H110Z" fill="#ded2bd" stroke={ink} strokeWidth="9"/>
    <path d="M150 430 H930 M150 470 H930" stroke="#b3a58f" strokeWidth="8"/>
    {Array.from({length:4},(_,r)=><g key={r}>{Array.from({length:7},(_,c)=><g key={c}>
      <rect x={130+c*118} y={730+r*150} width="100" height="82" rx="10" fill="#5b5046" stroke={ink} strokeWidth="6"/>
      <rect x={140+c*118} y={740+r*150} width="80" height="26" rx="5" fill="#8a7865" stroke="none"/>
      <circle cx={180+c*118} cy={715+r*150} r="25" fill="#e2b69b" stroke={ink} strokeWidth="6"/>
      <path d={"M"+(164+c*118)+" "+(708+r*150)+" q16 -14 32 0"} stroke="#292b31" strokeWidth="5" fill="none"/>
    </g>)}</g>)}
    <rect x="220" y="1320" width="640" height="100" rx="14" fill="#6d5746" stroke={ink} strokeWidth="9"/>
    <path d="M250 1350 H830 M250 1380 H830" stroke="#a58b6b" strokeWidth="5"/>
    <Character x={540} y={1040} s={.57} coat="#e8e2d6" pose={frame/23}/>
  </g>;
  if (scene===4) return <g>
    <rect width="1080" height="1580" fill="#a9a69d"/>
    <path d="M0 1270 H1080 V1580 H0Z" fill="#626a6d"/>
    <path d="M95 1020 Q540 790 985 1020 V1270 H95Z" fill="#735c4b" stroke={ink} strokeWidth="12"/>
    <path d="M140 1050 Q540 870 940 1050 M140 1130 Q540 950 940 1130" fill="none" stroke="#a58b6b" strokeWidth="8"/>
    <rect x="160" y="1160" width="760" height="115" rx="14" fill="#4c4037" stroke={ink} strokeWidth="9"/>
    <path d="M210 1195 H870 M210 1230 H870" stroke="#9d8060" strokeWidth="6"/>
    <Character x={540+Math.sin(frame/30)*5} y={710} s={1.02} coat="#5b1730" tie="#c9a96f" pose={frame/16} badge expression="stern"/>
    <g stroke={gold} strokeWidth="5" fill="none"><path d="M465 1050 h150 M485 1070 h110"/></g>
  </g>;
  return <g>
    <rect width="1080" height="1580" fill="#414d56"/>
    <circle cx="835" cy="260" r="190" fill="#d9b77b" opacity=".18"/>
    <GrandBuilding x={120} y={250} w={840} h={760}/>
    <path d="M0 1250 Q540 1170 1080 1250 V1580 H0Z" fill="#354149"/>
    <g transform="translate(540 1300)" stroke={gold} strokeWidth="15" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -120 V105 M-145 -75 H145 M-145 -75 L-225 65 H-65 Z M145 -75 L65 65 H225 Z"/>
      <path d="M-75 135 H75 M0 -145 l-18 25 h36 Z"/>
    </g>
    <g fill="#c9a96f" opacity=".85"><circle cx="260" cy="1190" r="7"/><circle cx="820" cy="1160" r="7"/><circle cx="330" cy="1090" r="5"/><circle cx="760" cy="1060" r="5"/></g>
  </g>;
};

const beatTitles = ["ANG UNANG HAKBANG","ANG PASYA NG KORTE","MULING PAGHAHAIN","ANG PAGLILITIS","ANG HULING BOTO","ANG HATOL"];
const beatKickers = ["PEBRERO 2025","HULYO 2025 · ENERO 2026","MAYO 2026","ARTIKULO II","MARK VILLAR","15 — 4 — 1"];

export const TheLastVote: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = Math.min(5, Math.floor(frame / 225));
  const local = frame - scene * 225;
  const fade = interpolate(local,[0,14,211,225],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const introOpacity = interpolate(frame,[0,10,45,62],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const progress = frame/(THE_LAST_VOTE_FRAMES-1);
  return <AbsoluteFill style={{backgroundColor:"#414d56"}}>
    <Audio src={staticFile("audio/narration.wav")} volume={1}/>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
      <SceneIllustration scene={scene} frame={frame}/>
      <rect x="0" y="0" width="1080" height="1580" fill="url(#shade)" opacity=".26"/>
      <defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17232d"/><stop offset=".48" stopColor="#17232d" stopOpacity="0"/><stop offset="1" stopColor="#17232d" stopOpacity=".4"/></linearGradient></defs>
      <rect x="0" y="1580" width="1080" height="340" fill="#222d35"/>
      <rect x="0" y="1578" width="1080" height="5" fill={gold}/>
      <g fill="#f5eee1" fontFamily="Arial" fontWeight="800" fontSize="20" letterSpacing="3">
        <text x="58" y="72">THE LAST VOTE</text><text x="1020" y="72" textAnchor="end">PHILIPPINES · 2025—2026</text>
      </g>
      <g opacity={fade}>
        <rect x="58" y="118" width="7" height="112" fill={gold}/>
        <text x="88" y="151" fill="#d8bd8b" fontFamily="Arial" fontSize="19" fontWeight="800" letterSpacing="4">{beatKickers[scene]}</text>
        <text x="88" y="207" fill="#fffaf0" fontFamily="Arial" fontSize="39" fontWeight="900" letterSpacing="1">{beatTitles[scene]}</text>
      </g>
      <rect x="0" y="1908" width="1080" height="12" fill="#ffffff" opacity=".15"/>
      <rect x="0" y="1908" width={1080*progress} height="12" fill={gold}/>
    </svg>
    <AbsoluteFill style={{opacity:introOpacity,justifyContent:"center",alignItems:"center",padding:"0 54px",pointerEvents:"none"}}>
      <div style={{width:"100%",padding:"44px 24px",textAlign:"center",background:"rgba(24,32,39,.91)",borderTop:"5px solid #c9a96f",borderBottom:"5px solid #c9a96f"}}>
        <div style={{fontFamily:"Arial",fontSize:25,fontWeight:800,letterSpacing:7,color:"#d8bd8b"}}>THE LAST VOTE</div>
        <div style={{fontFamily:"Arial",fontSize:66,fontWeight:900,color:"#fffaf0",marginTop:18}}>ANG HULING BOTO</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
