import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

const scenes=[0,390,765,1110,1485,1830,2235,2700];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const mix=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],clamp);
const Rain:React.FC<{f:number;opacity?:number}> = ({f,opacity=1})=><g opacity={opacity}>{Array.from({length:105},(_,i)=>{const x=(i*139+f*13+i*17)%1160-40,y=(i*223+f*27+i*31)%2020-50;return <path key={i} d={\`M\${x} \${y} l-19 62\`} stroke="#c2dce8" strokeWidth={i%4===0?3:2} opacity={i%3?.2:.42}/>})}</g>;
const Mom:React.FC<{x:number;y:number;s?:number;f:number;pose?:string}> = ({x,y,s=1,f,pose="walk"})=><g transform={\`translate(\${x} \${y+(pose==="walk"?Math.sin(f/5)*5:Math.sin(f/24))}) scale(\${s})\`} strokeLinecap="round" strokeLinejoin="round">
 <ellipse cy="194" rx="66" ry="12" fill="#07131b" opacity=".4"/>
 <path d="M-30 75 Q-52 125 -44 190 L44 190 Q52 125 30 75Z" fill="#735448" stroke="#302523" strokeWidth="7"/>
 <path d="M-31 82 Q0 100 31 82 L36 140 Q0 151 -36 140Z" fill="#354e59"/>
 <path d="M-28 36 Q-47 45 -41 103 Q0 123 41 103 Q47 45 28 36Z" fill="#263f4b" stroke="#172c37" strokeWidth="7"/>
 <path d="M-34 0 Q-31 -43 8 -42 Q43 -37 38 4 L27 32 L-28 30Z" fill="#25272b"/>
 <circle r="35" fill="#b98262" stroke="#50382f" strokeWidth="6"/>
 <path d="M-35 -7 Q-31 -49 12 -42 Q42 -36 37 -3 Q10 -21 -2 -20Z" fill="#25272b"/>
 <path d="M-14 7 l9 -1 M12 6 l9 1 M-4 21 q5 3 10 0" fill="none" stroke="#4b302b" strokeWidth="3"/>
 {pose==="prayer"?<g stroke="#b98262" strokeWidth="13" fill="none"><path d="M-27 60 Q-12 90 0 104 Q12 90 27 60"/></g>:<g stroke="#b98262" strokeWidth="13" fill="none"><path d={\`M-30 58 Q-58 88 -55 \${pose==="work"?120:130}\`}/><path d={\`M30 58 Q58 88 55 \${pose==="work"?120:130}\`}/></g>}
 <path d="M-26 190 l-9 35 M26 190 l9 35 M-48 226 h29 M19 226 h29" stroke="#20282e" strokeWidth="15"/>
</g>;
const Kid:React.FC<{x:number;y:number;f:number}> = ({x,y,f})=><g transform={\`translate(\${x} \${y+Math.sin(f/20)*2})\`}>
 <circle r="30" fill="#b98262" stroke="#50372e" strokeWidth="5"/><path d="M-29 -8 Q-20 -42 12 -34 Q34 -29 29 -4Z" fill="#28272a"/>
 <path d="M-27 36 L27 36 L46 145 L-46 145Z" fill="#26324e" stroke="#111b30" strokeWidth="5"/>
 <path d="M-28 55 L-55 104 M28 55 L55 104" stroke="#b98262" strokeWidth="10"/>
 <path d="M-27 145 l-4 34 M27 145 l4 34 M-50 180 h38 M12 180 h38" stroke="#1d2635" strokeWidth="12"/>
 <path d="M-17 58 L0 95 L17 58" stroke="#e4e0d7" strokeWidth="4" fill="none"/>
</g>;
const Church:React.FC=()=> <g>
 <path d="M120 900 L540 560 L960 900Z" fill="#4d5962" stroke="#26343e" strokeWidth="12"/>
 <rect x="170" y="880" width="740" height="700" fill="#6c7375" stroke="#293740" strokeWidth="12"/>
 <path d="M400 880 V670 L540 555 L680 670 V880Z" fill="#394c59"/>
 <rect x="460" y="1020" width="160" height="560" rx="80" fill="#1c2c37" stroke="#a18a64" strokeWidth="12"/>
 <path d="M540 650 V820 M500 690 H580" stroke="#e6c78f" strokeWidth="13"/>
</g>;
const House:React.FC=()=> <g>
 <path d="M130 1050 L540 720 L950 1050Z" fill="#4c3932" stroke="#241f20" strokeWidth="14"/>
 <rect x="190" y="1040" width="700" height="610" fill="#665047" stroke="#302824" strokeWidth="14"/>
 <rect x="250" y="1130" width="180" height="220" fill="#243c4a" stroke="#3b2e29" strokeWidth="12"/>
 <path d="M340 1130 V1350 M250 1240 H430" stroke="#b9a17a" strokeWidth="8"/>
 <rect x="640" y="1210" width="170" height="440" fill="#3a2924" stroke="#241b19" strokeWidth="12"/>
</g>;
const Forest:React.FC=()=> <g>{Array.from({length:10},(_,i)=><g key={i} transform={\`translate(\${i*125-30} 0)\`}><path d="M25 1450 Q5 850 40 300 L92 1450Z" fill={i%2?"#233d3b":"#30483e"}/><path d="M55 500 Q-80 350 -10 210 Q90 240 55 500 M60 650 Q160 430 210 560 Q180 730 60 650" fill="#294c43"/></g>)}<path d="M0 1510 Q300 1450 550 1520 Q800 1450 1080 1510 V1920 H0Z" fill="#263a35"/></g>;

export const PASKONG_FRAMES=2700;
export const PaskongWalangKasama:React.FC=()=>{
 const f=useCurrentFrame(); const i=scenes.findIndex((v,n)=>f>=v&&f<scenes[n+1]); const n=Math.max(0,i),start=scenes[n],end=scenes[n+1],t=f-start;
 const fade=mix(f,start,start+25)*(1-mix(f,end-25,end));
 const bg=n===3?"#1a2c29":n===4?"#1a2933":n===5?"#111f2b":"#172735";
 const cam=interpolate(t,[0,end-start],[1,1.045],clamp);
 return <AbsoluteFill style={{backgroundColor:"#101b26",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:\`scale(\${cam})\`}}>
   <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#101d2a"/><stop offset="1" stopColor="#344754"/></linearGradient><radialGradient id="warm"><stop stopColor="#f3c47b" stopOpacity=".5"/><stop offset="1" stopColor="#f3c47b" stopOpacity="0"/></radialGradient></defs>
    <rect width="1080" height="1920" fill={bg}/>
    {n===0&&<><rect width="1080" height="1920" fill="url(#sky)"/><Church/><path d="M0 1300 Q300 1240 1080 1310 V1920 H0Z" fill="#182a34"/><Mom x={interpolate(t,[0,390],[180,480],clamp)} y={1380} s={1.15} f={f}/><path d="M0 1720 Q300 1640 600 1720 T1080 1700" fill="none" stroke="#b3ced8" strokeWidth="8" opacity=".2"/></>}
    {n===1&&<><rect width="1080" height="1920" fill="#37464e"/><path d="M0 480 Q540 300 1080 480 V1920 H0Z" fill="#62564a"/><Church/><path d="M180 1450 H900 M220 1490 V1650 M860 1490 V1650" stroke="#302e32" strokeWidth="28"/><Mom x={520} y={1250} s={1.05} f={f} pose="sit"/><ellipse cx="720" cy="1250" rx="95" ry="125" fill="none" stroke="#d7b77d" strokeWidth="5" strokeDasharray="10 15" opacity=".6"/><rect width="1080" height="1920" fill="url(#warm)" opacity=".25"/></>}
    {n===2&&<><House/><path d="M180 1500 H900" stroke="#bd9660" strokeWidth="22"/><path d="M270 1500 V1690 M810 1500 V1690" stroke="#bd9660" strokeWidth="20"/><rect x="330" y="1440" width="165" height="120" fill="#8d6c4a"/><rect x="600" y="1440" width="165" height="120" fill="#8d6c4a"/><Mom x={540} y={1320} s={.95} f={f} pose="sit"/><rect width="1080" height="1920" fill="url(#warm)" opacity=".24"/></>}
    {n===3&&<><Forest/><Mom x={interpolate(t,[0,375],[680,470],clamp)} y={1310} s={1.08} f={f} pose="work"/><path d="M720 1190 L900 1050 L920 1070 L745 1220Z" fill="#8a765d" stroke="#342d27" strokeWidth="9"/><path d="M860 1050 L925 990" stroke="#b1a18a" strokeWidth="18"/></>}
    {n===4&&<><rect width="1080" height="1920" fill="#172631"/><rect y="1430" width="1080" height="490" fill="#322a27"/><rect x="150" y="250" width="780" height="1160" fill="#283b43" stroke="#6d5846" strokeWidth="24"/><rect x="260" y="420" width="560" height="670" rx="18" fill="#8b6e4e" stroke="#d3b987" strokeWidth="18"/><rect x="290" y="450" width="500" height="610" fill="#cbb48d"/><Mom x={540} y={950} s={.65} f={f} pose="sit"/><Kid x={420} y={740} f={f}/><Kid x={660} y={740} f={f}/><Mom x={540} y={1580} s={.8} f={f} pose="sit"/><circle cx="540" cy="820" r="450" fill="url(#warm)" opacity=".3"/></>}
    {n===5&&<><rect width="1080" height="1920" fill="#111f2b"/><rect x="690" y="350" width="310" height="650" fill="#142b3a" stroke="#755d48" strokeWidth="22"/><path d="M845 350 V1000 M690 675 H1000" stroke="#755d48" strokeWidth="18"/><rect y="1470" width="1080" height="450" fill="#352c28"/><Mom x={420} y={1370} s={1.15} f={f} pose="prayer"/><circle cx="430" cy="1170" r="350" fill="url(#warm)" opacity=".28"/></>}
    {n===6&&<><rect width="1080" height="1920" fill="#182a37"/><rect x="690" y="350" width="310" height="650" fill="#142b3a" stroke="#755d48" strokeWidth="22"/><path d="M845 350 V1000 M690 675 H1000" stroke="#755d48" strokeWidth="18"/><rect y="1450" width="1080" height="470" fill="#302823"/><g opacity={mix(t,25,125)*(1-mix(t,205,285))}><circle cx="540" cy="760" r="430" fill="url(#warm)"/><Kid x={420} y={780} f={f}/><Kid x={670} y={780} f={f}/><path d="M350 560 L420 500 L490 560 M600 560 L670 500 L740 560" stroke="#e1e4eb" strokeWidth="10" fill="none"/></g><Mom x={390} y={1370} s={1.08} f={f} pose="sit"/></>}
    {(n===0||n===3||n===4||n===5||n===6)&&<Rain f={f} opacity={n===4?.4:1}/>}
    {n===1&&<Rain f={f} opacity={.2}/>}
    {n===2&&<Rain f={f} opacity={.45}/>}
    <rect width="1080" height="1920" fill="#07111a" opacity=".13"/>
   </svg>
  </AbsoluteFill>
  <AbsoluteFill style={{backgroundColor:"#050b12",opacity:1-fade,pointerEvents:"none"}}/>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(4,10,16,.2),transparent 22%,transparent 78%,rgba(4,10,16,.42))",pointerEvents:"none"}}/>
 </AbsoluteFill>;
};
