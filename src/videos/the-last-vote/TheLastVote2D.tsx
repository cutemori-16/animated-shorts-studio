import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";

export const THE_LAST_VOTE_FRAMES = 45 * 30;
const W = 1080;
const H = 1920;
const ink = "#30343a";
const paper = "#d9d0bf";
const blue = "#778b99";
const gold = "#c9a96f";

const Character: React.FC<{x:number;y:number;s?:number;coat?:string;hair?:string;pose?:number;badge?:boolean}> = ({x,y,s=1,coat="#f0eee7",hair="#292a30",pose=0,badge=false}) => {
  const arm = Math.sin(pose) * 9;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="0" cy="318" rx="58" ry="12" fill="#30343a" opacity=".14" stroke="none"/>
    <path d={`M-26 235 L-35 304 M26 235 L35 304`} fill="none" strokeWidth="13"/>
    <path d="M-35 304 l-20 4 M35 304 l20 4" fill="none" strokeWidth="11"/>
    <path d={`M-62 126 Q-70 118 -76 164 L-68 228 Q0 248 68 228 L76 164 Q70 118 62 126 L38 110 L-38 110 Z`} fill={coat}/>
    <path d={`M-64 142 Q-100 ${155+arm} -82 ${205+arm} M64 142 Q100 ${155-arm} 82 ${205-arm}`} fill="none" strokeWidth="14"/>
    <path d="M-25 111 L0 144 L25 111" fill="#fff" strokeWidth="5"/>
    {badge && <rect x="28" y="153" width="20" height="27" rx="3" fill={gold} strokeWidth="3"/>}
    <rect x="-13" y="91" width="26" height="28" rx="8" fill="#d7a98e"/>
    <circle cx="0" cy="49" r="58" fill="#e5b99d"/>
    <path d="M-58 42 Q-62 -25 -2 -20 Q58 -20 59 42 Q36 10 18 7 Q-7 26 -58 20 Z" fill={hair}/>
    <ellipse cx="-20" cy="52" rx="6" ry="9" fill={ink} stroke="none"/>
    <ellipse cx="20" cy="52" rx="6" ry="9" fill={ink} stroke="none"/>
    <path d="M-14 79 Q0 88 14 79" fill="none" strokeWidth="5"/>
  </g>;
};

const Rain: React.FC<{frame:number}> = ({frame}) => <g opacity=".55" stroke="#d9e4e8" strokeWidth="5">
  {Array.from({length:42},(_,i)=>{
    const x=(i*137)%1080;
    const y=((i*211+frame*13)%2050)-80;
    return <path key={i} d={`M${x} ${y} l-22 58`} />;
  })}
</g>;

const SenateBuilding = ({court=false}:{court?:boolean}) => <g stroke={ink} strokeWidth="10" strokeLinejoin="round">
  <rect x="90" y="620" width="900" height="540" rx="10" fill={court?"#c4b79f":"#b7ae9e"}/>
  <path d="M70 620 L540 390 L1010 620 Z" fill={court?"#d6c9b0":"#d0c1a4"}/>
  <rect x="65" y="605" width="950" height="55" fill="#e0d5c2"/>
  {Array.from({length:7},(_,i)=><g key={i}>
    <rect x={145+i*132} y="670" width="72" height="430" rx="28" fill="#e2d8c7"/>
    <path d={`M${132+i*132} 670 h98 M${132+i*132} 1085 h98`} fill="none" strokeWidth="12"/>
  </g>)}
  <rect x="440" y="790" width="200" height="310" fill="#46525b"/>
  <path d="M440 790 h200 v310 h-200" fill="none" stroke="#d8c8a9" strokeWidth="12"/>
  {Array.from({length:5},(_,i)=><rect key={i} x={130+i*175} y="1190" width={820-i*40} height="45" fill={i%2?"#aaa08e":"#c8bba5"}/>)}
</g>;

const SceneArt: React.FC<{scene:number;frame:number}> = ({scene,frame}) => {
  const drift = Math.sin(frame/42)*10;
  if (scene===0) return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#8797a0"/><rect y="980" width="1080" height="940" fill="#737f7d"/>
    <path d="M0 1070 L0 890 L230 760 L470 900 L690 770 L1080 930 L1080 1250 Z" fill="#596e68"/>
    <g stroke={ink} strokeWidth="8"><path d="M-40 1050 L250 890 L510 1050 L790 900 L1120 1060" fill="none"/><rect x="130" y="1010" width="820" height="330" fill="#d2c6b1"/><path d="M90 1010 L540 810 L990 1010 Z" fill="#8a5e50"/><rect x="445" y="1120" width="180" height="220" fill="#5a6870"/><rect x="230" y="1090" width="120" height="110" fill="#f2d79e"/><rect x="735" y="1090" width="120" height="110" fill="#f2d79e"/></g>
    <path d="M0 1380 Q540 1320 1080 1390 L1080 1920 H0Z" fill="#555f61"/>
    <Character x={280+drift} y={1280} s={.52} coat="#ece8dc" pose={frame/18}/>
    <Character x={820-drift} y={1300} s={.48} coat="#d9e0df" pose={frame/20}/>
    <Rain frame={frame}/>
  </svg>;
  if (scene===1) return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#b9b4a8"/><rect y="1320" width="1080" height="600" fill="#858783"/>
    <g transform={`translate(0 ${Math.sin(frame/35)*5})`}><SenateBuilding court/></g>
    <Character x={220} y={1370} s={.46} coat="#e7e2d8"/><Character x={850} y={1370} s={.46} coat="#e7e2d8"/>
  </svg>;
  if (scene===2) return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#c8c0b1"/><rect y="1450" width="1080" height="470" fill="#7b756d"/>
    <rect x="110" y="280" width="860" height="1160" rx="16" fill="#a49a89" stroke={ink} strokeWidth="12"/>
    <path d="M150 450 H930 M150 600 H930 M150 750 H930 M150 900 H930 M150 1050 H930" stroke="#d8cbb5" strokeWidth="18"/>
    {Array.from({length:5},(_,r)=>Array.from({length:6},(_,c)=><g key={r+"-"+c}><rect x={170+c*145} y={480+r*145} width="92" height="78" rx="8" fill="#56636a" stroke={ink} strokeWidth="7"/><circle cx={216+c*145} cy={475+r*145} r="26" fill="#e0b99e" stroke={ink} strokeWidth="6"/></g>))}
    <Character x={540} y={1280} s={.65} coat="#eee9df" pose={frame/20}/>
  </svg>;
  if (scene===3) return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#7e8588"/><rect x="75" y="250" width="930" height="1400" rx="24" fill="#b6ad9d" stroke={ink} strokeWidth="12"/>
    <path d="M130 450 Q540 250 950 450 L950 670 H130Z" fill="#d4c7b1" stroke={ink} strokeWidth="9"/>
    {Array.from({length:4},(_,r)=><g key={r}>{Array.from({length:7},(_,c)=><g key={c}><rect x={135+c*117} y={790+r*170} width="100" height="95" rx="8" fill="#625c54" stroke={ink} strokeWidth="6"/><circle cx={185+c*117} cy={775+r*170} r="25" fill="#e4b99e" stroke={ink} strokeWidth="6"/></g>)}</g>)}
    <rect x="260" y="1450" width="560" height="140" rx="12" fill="#6f5948" stroke={ink} strokeWidth="10"/>
    <Character x={540} y={1280} s={.62} coat="#e8e4db" pose={frame/24}/>
  </svg>;
  if (scene===4) return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#a9a49a"/><rect y="1450" width="1080" height="470" fill="#666c6d"/>
    <rect x="140" y="1100" width="800" height="330" rx="18" fill="#6b5949" stroke={ink} strokeWidth="12"/>
    <Character x={540+Math.sin(frame/30)*8} y={760} s={1.18} coat="#e6e3db" pose={frame/16} badge/>
    <rect x="235" y="1510" width="610" height="120" rx="14" fill="#e6dcc9" stroke={ink} strokeWidth="8"/>
    <text x="540" y="1590" textAnchor="middle" fontSize="42" fontWeight="900" fill={ink}>MY VOTE IS GUILTY.</text>
  </svg>;
  return <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <rect width="1080" height="1920" fill="#444d56"/><circle cx="820" cy="360" r="210" fill="#d9b77b" opacity=".22"/>
    <SenateBuilding/>
    <path d="M0 1450 Q540 1380 1080 1450 V1920 H0Z" fill="#39444b"/>
    <g transform="translate(540 1460)" stroke={gold} strokeWidth="15" fill="none" strokeLinecap="round">
      <path d="M0 -120 V100 M-140 -80 H140 M-140 -80 L-220 55 H-60 Z M140 -80 L60 55 H220 Z"/>
      <path d="M-70 125 H70"/>
    </g>
  </svg>;
};

const beatTitles = ["ANG UNANG HAKBANG","ANG PASYA NG KORTE","MULING PAGHAHAIN","ANG PAGLILITIS","ANG HULING BOTO","ANG HATOL"];
const beatKickers = ["PEBRERO 2025","HULYO 2025 · ENERO 2026","MAYO 2026","ARTIKULO II","MARK VILLAR","15 — 4 — 1"];

export const TheLastVote: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = Math.min(5, Math.floor(frame / 225));
  const local = frame - scene * 225;
  const fade = interpolate(local,[0,14,211,225],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const introOpacity = interpolate(frame,[0,10,45,62],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const seconds = Math.floor(frame/30);
  const progress = frame/(THE_LAST_VOTE_FRAMES-1);
  return <AbsoluteFill style={{backgroundColor:"#7d8990"}}>
    <Audio src={staticFile("audio/narration.wav")} volume={1}/>
    <Audio src={staticFile("audio/documentary-score.wav")} volume={0.2}/>
    {[225,450,675,900,1125].map((at,i)=><Sequence key={at} from={at} durationInFrames={42}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.14}/></Sequence>)}
    <SceneArt scene={scene} frame={frame}/>
    <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(25,34,42,.24),transparent 36%,rgba(20,27,31,.52))"}}/>
    <AbsoluteFill style={{opacity:fade,justifyContent:"space-between",padding:"72px 64px 92px",pointerEvents:"none"}}>
      <div style={{display:"flex",justifyContent:"space-between",color:"#f5eee1",fontFamily:"Arial",fontSize:20,fontWeight:800,letterSpacing:3}}>
        <span>THE LAST VOTE</span><span>PHILIPPINES · 2025—2026</span>
      </div>
      <div style={{padding:"30px 34px",background:"rgba(28,35,40,.68)",borderLeft:"7px solid #c9a96f",alignSelf:"flex-start",maxWidth:"90%"}}>
        <div style={{fontFamily:"Arial",fontSize:19,fontWeight:800,letterSpacing:4,color:"#d8bd8b"}}>{beatKickers[scene]}</div>
        <div style={{fontFamily:"Arial",fontSize:48,fontWeight:900,color:"#fffaf0",marginTop:12}}>{beatTitles[scene]}</div>
        <div style={{fontFamily:"Arial",fontSize:18,color:"#e2ddd4",marginTop:12}}>{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")} / 00:45</div>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{opacity:introOpacity,justifyContent:"center",alignItems:"center",padding:"0 54px",pointerEvents:"none"}}>
      <div style={{width:"100%",padding:"44px 24px",textAlign:"center",background:"rgba(24,32,39,.88)",borderTop:"5px solid #c9a96f",borderBottom:"5px solid #c9a96f"}}>
        <div style={{fontFamily:"Arial",fontSize:25,fontWeight:800,letterSpacing:7,color:"#d8bd8b"}}>THE LAST VOTE</div>
        <div style={{fontFamily:"Arial",fontSize:66,fontWeight:900,color:"#fffaf0",marginTop:18}}>ANG HULING BOTO</div>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{height:7,top:"auto",background:"rgba(255,255,255,.22)"}}>
      <div style={{height:7,width:`${progress*100}%`,background:"#c9a96f"}}/>
    </AbsoluteFill>
  </AbsoluteFill>;
};
