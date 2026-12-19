import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";

// Four connected story chapters, paced across a complete 45-second short at 30 fps.
export const IN_THIS_TOWN_FRAMES = 1350;

/** Cinematic story camera: each chapter has a distinct, eased camera move. */
const StoryCamera: React.FC<{frame:number;scene:number}> = ({frame,scene}) => {
  const {camera} = useThree();
  const smooth = (value:number) => {
    const t = Math.max(0,Math.min(1,value));
    return t*t*(3-2*t);
  };
  const move = (from:number,to:number,start:number,end:number) =>
    interpolate(smooth((frame-start)/(end-start)),[0,1],[from,to],clamp);
  let x=0, y=7, z=31.5, tx=0, ty=3.2, tz=-2, fov=70;

  if (scene===0) {
    // Opening: begin as an establishing wide shot, then glide forward and gently arc
    // toward the two leads as the town architecture reveals itself behind them.
    x=move(-2.8,1.0,0,337.5);
    y=move(8.8,6.1,0,337.5)+Math.sin(frame/337.5*Math.PI)*.16;
    z=move(35.5,27.0,0,337.5);
    tx=move(-.6,.4,0,337.5);
    ty=move(3.5,3.0,0,337.5);
    tz=move(-3.0,-1.0,0,337.5);
    fov=move(74,64,0,337.5);
  } else if (scene===1) {
    // Basketball: lower, lateral tracking move with a controlled push toward the play.
    x=move(-7.0,6.2,0,337.5)+Math.sin(frame/337.5*Math.PI)*.45;
    y=move(10.2,8.0,0,337.5);
    z=move(29.5,25.5,0,337.5);
    tx=move(-1.8,1.8,0,337.5);
    ty=move(2.0,2.3,0,337.5);
    tz=move(-8.0,-7.0,0,337.5);
    fov=move(66,58,0,337.5);
  } else if (scene===2) {
    // Celebration: sweep in from a three-quarter angle, then rise slightly to reveal
    // the stage, decorations and crowd as one composed event shot.
    x=move(7.5,-3.8,0,337.5);
    y=move(6.8,10.0,0,337.5);
    z=move(30.5,26.5,0,337.5);
    tx=move(1.8,0,0,337.5);
    ty=move(2.4,3.7,0,337.5);
    tz=move(-5.5,-6.5,0,337.5);
    fov=move(72,62,0,337.5);
  } else {
    // Closing: a slow, stable pull-back and crane-up gives the town a warm final reveal.
    x=move(-1.0,1.8,0,337.5);
    y=move(6.2,10.2,0,337.5);
    z=move(27.0,36.5,0,337.5);
    tx=move(0,.2,0,337.5);
    ty=move(3.0,3.8,0,337.5);
    tz=move(-1.0,-3.0,0,337.5);
    fov=move(66,74,0,337.5);
  }

  camera.position.set(x,y,z);
  camera.lookAt(tx,ty,tz);
  (camera as import("three").PerspectiveCamera).fov=fov;
  camera.updateProjectionMatrix();
  return null;
};

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const Character: React.FC<{x:number; z?:number; color:string; hair:string; shirt?:string; scale?:number; mood?: "happy"|"excited"|"curious"; action?: "walk"|"play"|"cheer"|"wave"|"dance"; frame:number; hero?:boolean; winter?:boolean; variant?:number}> = ({x,z=0,color,hair,shirt="#f49b32",scale=1,mood="happy",action="walk",frame,hero=false,winter=false,variant=0}) => {
  // Roblox R6-style block rig. Keep limb pivots overlapped with the torso
  // and feet grounded to prevent visible gaps during the walk cycle.
  const stride = Math.sin(frame * 0.11) * 0.30;
  const armSwing = Math.sin(frame * 0.11) * 0.27;
  const gesture = action==="cheer" || action==="dance" ? 2.18+Math.sin(frame*.16)*.16 : action==="wave" ? 1.95+Math.sin(frame*.20)*.28 : action==="play" ? .92+Math.sin(frame*.18)*.22 : hero ? interpolate(frame,[24,52,92,126,176,218],[0,.58,.18,.66,.32,0],clamp) : Math.sin(frame*.032)*.12;
  const lively = action==="cheer" || action==="dance";
  const bob = Math.abs(Math.sin(frame * 0.11)) * 0.06 + (lively ? Math.abs(Math.sin(frame*.16))*.20 : action==="play" ? Math.abs(Math.sin(frame*.22))*.10 : 0);
  const skin = color;
  const kidPalettes = [
    {coat:"#e45b55",trim:"#ffd36b",pants:"#344c78",shoes:"#f4eee2",hat:"#f2bd48"},
    {coat:"#397fbd",trim:"#f4d35e",pants:"#303d58",shoes:"#f6f1e8",hat:"#e85f72"},
    {coat:"#6d9d61",trim:"#f5e7c5",pants:"#6b4b70",shoes:"#e9edf2",hat:"#e6a34f"},
    {coat:"#a65f9a",trim:"#f6cb70",pants:"#315c63",shoes:"#fff0dc",hat:"#5a91bd"},
    {coat:"#d18b42",trim:"#f5f0df",pants:"#394b66",shoes:"#f5f0df",hat:"#4d8c82"},
    {coat:"#4e9a91",trim:"#f3c969",pants:"#75516b",shoes:"#f4eee2",hat:"#d96a54"},
    {coat:"#6278bd",trim:"#f3d6a0",pants:"#435b48",shoes:"#f7f0e3",hat:"#d77d54"}
  ];
  const palette = kidPalettes[((variant%kidPalettes.length)+kidPalettes.length)%kidPalettes.length];
  const outfit = hero ? "#090909" : palette.coat;
  const coat = hero ? "#17191f" : palette.coat;
  const scarf = hero ? "#9a2734" : palette.trim;
  const pant = hero ? "#050505" : palette.pants;
  const shoe = hero ? "#050505" : palette.shoes;
  return <group position={[x,0,z]} scale={scale}>
    <group position={[0,bob,0]}>
      {/* legs: hip pivots, lower edges and shoes all meet without floor penetration */}
      {[-.255,.255].map((side,i)=><group key={i} position={[side,1.14,0]} rotation={[i===0?stride:-stride,0,0]}>
        <mesh castShadow position={[0,-.49,0]}><boxGeometry args={[.49,.98,.52]}/><meshStandardMaterial color={pant} roughness={.82}/></mesh>
        <mesh castShadow position={[0,-.99,.075]}><boxGeometry args={[.50,.22,.68]}/><meshStandardMaterial color={shoe} roughness={.72}/></mesh>
      </group>)}
      {/* torso */}
      <mesh castShadow position={[0,1.79,0]}><boxGeometry args={winter?[1.22,1.38,.68]:[1.08,1.28,.56]}/><meshStandardMaterial color={winter?coat:outfit} roughness={.88}/></mesh>
      {winter && <><mesh castShadow position={[0,2.38,.04]}><boxGeometry args={[.78,.24,.72]}/><meshStandardMaterial color={hero?"#252a32":"#3f7473"} roughness={.9}/></mesh><mesh castShadow position={[0,2.28,.37]}><boxGeometry args={[.22,.62,.075]}/><meshStandardMaterial color={scarf} roughness={.95}/></mesh></>}
      {!hero && <>
        <mesh position={[0,1.80,.292]}><boxGeometry args={[.66,.88,.035]}/><meshStandardMaterial color={palette.trim} roughness={.8}/></mesh>
        <mesh position={[0,2.24,.32]}><boxGeometry args={[.30,.12,.045]}/><meshStandardMaterial color={palette.hat} roughness={.8}/></mesh>
        <mesh position={[0,1.53,.31]}><boxGeometry args={[.58,.34,.045]}/><meshStandardMaterial color={palette.coat} roughness={.8}/></mesh>
        <mesh position={[0,1.52,.34]}><boxGeometry args={[.38,.045,.025]}/><meshStandardMaterial color={palette.trim} roughness={.65}/></mesh>
        <mesh position={[-.41,1.91,.294]} rotation={[0,0,-.2]}><boxGeometry args={[.13,.60,.04]}/><meshStandardMaterial color={palette.trim} roughness={.7}/></mesh>
        <mesh position={[.41,1.91,.294]} rotation={[0,0,.2]}><boxGeometry args={[.13,.60,.04]}/><meshStandardMaterial color={palette.trim} roughness={.7}/></mesh>
        {variant%3===0 && <mesh position={[0,1.82,.34]}><boxGeometry args={[.34,.22,.045]}/><meshStandardMaterial color={palette.hat}/></mesh>}
        {variant%3===1 && <mesh position={[0,1.88,.35]}><torusGeometry args={[.16,.035,8,20]}/><meshStandardMaterial color={palette.hat}/></mesh>}
        {variant%3===2 && <mesh position={[0,1.64,.35]}><boxGeometry args={[.32,.08,.04]}/><meshStandardMaterial color={palette.hat}/></mesh>}
      </>}
      {hero && <>
        <mesh position={[0,1.83,.286]}><boxGeometry args={[.34,.88,.025]}/><meshStandardMaterial color="#dedede" roughness={.82}/></mesh>
        <mesh position={[-.19,2.36,.315]} rotation={[0,0,-.28]}><boxGeometry args={[.28,.25,.035]}/><meshStandardMaterial color="#f1f1f1" roughness={.82}/></mesh>
        <mesh position={[.19,2.36,.315]} rotation={[0,0,.28]}><boxGeometry args={[.28,.25,.035]}/><meshStandardMaterial color="#f1f1f1" roughness={.82}/></mesh>
        <mesh position={[0,1.56,.326]}><coneGeometry args={[.12,.46,4]}/><meshStandardMaterial color="#050505" roughness={.58}/></mesh>
        <mesh position={[0,2.19,.326]}><sphereGeometry args={[.075,12,10]}/><meshStandardMaterial color="#151515" roughness={.42}/></mesh>
        <mesh position={[-.42,1.91,.294]} rotation={[0,0,-.20]}><boxGeometry args={[.16,.88,.035]}/><meshStandardMaterial color="#171717" roughness={.75}/></mesh>
        <mesh position={[.42,1.91,.294]} rotation={[0,0,.20]}><boxGeometry args={[.16,.88,.035]}/><meshStandardMaterial color="#171717" roughness={.75}/></mesh>
        {[-.24,-.02,.20].map((y,i)=><mesh key={i} position={[.31,y,.294]}><sphereGeometry args={[.027,10,8]}/><meshStandardMaterial color="#b8a16b" metalness={.45} roughness={.4}/></mesh>)}
      </>}
      {/* arms overlap the torso at the shoulders; hands overlap sleeve ends */}
      {[-1,1].map((side,i)=><group key={i} position={[side*.54,2.28,0]} rotation={[0,0,side*(armSwing + ((lively || (action==="wave" && side===1) || (action==="play" && side===1) || (hero && side===1)) ? gesture : 0))]}>
        <mesh castShadow position={[0,-.46,0]}><boxGeometry args={winter?[.56,1.04,.62]:[.50,.98,.54]}/><meshStandardMaterial color={winter?coat:outfit} roughness={.88}/></mesh>
        {hero && <mesh position={[0,-.88,.012]}><boxGeometry args={[.49,.12,.54]}/><meshStandardMaterial color="#252525" roughness={.62}/></mesh>}
        {winter && <mesh castShadow position={[0,-.91,.02]}><boxGeometry args={[.50,.22,.56]}/><meshStandardMaterial color={hero?"#20232a":"#273a4c"} roughness={.92}/></mesh>}<mesh castShadow position={[0,-.94,.015]}><boxGeometry args={[.47,.24,.52]}/><meshStandardMaterial color={winter?(hero?"#20232a":"#273a4c"):skin} roughness={.82}/></mesh>
      </group>)}
      {/* square Roblox head */}
      <group position={[0,2.82,0]} rotation={[Math.sin(frame*.035)*.035,0,Math.sin(frame*.021)*.025]}>
        <mesh castShadow><boxGeometry args={[.98,.98,.92]}/><meshStandardMaterial color={skin} roughness={.72}/></mesh>
        {!hero && <>
          <mesh castShadow position={[0,.46,-.015]}><boxGeometry args={[1.02,.20,.96]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[-.35,.27,.46]} rotation={[0,0,-.12]}><boxGeometry args={[.24,.35,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[.35,.27,.46]} rotation={[0,0,.12]}><boxGeometry args={[.24,.35,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[0,.37,.49]} rotation={[0,0,.06]}><boxGeometry args={[.60,.19,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh position={[-.2,.055,.475]} scale={[variant%2===0?1.12:.82,variant%3===1?1.28:.92,1]}><sphereGeometry args={[.085,12,10]}/><meshBasicMaterial color="#fffaf0"/></mesh>
          <mesh position={[.2,.055,.475]} scale={[variant%2===0?1.12:.82,variant%3===1?1.28:.92,1]}><sphereGeometry args={[.085,12,10]}/><meshBasicMaterial color="#fffaf0"/></mesh>
          <mesh position={[-.19,.045,.548]}><sphereGeometry args={[variant%3===2?.030:.039,10,8]}/><meshBasicMaterial color={variant%2===0?"#24212a":"#31536b"}/></mesh>
          <mesh position={[.21,.045,.548]}><sphereGeometry args={[variant%3===2?.030:.039,10,8]}/><meshBasicMaterial color={variant%2===0?"#24212a":"#31536b"}/></mesh>
          <mesh position={[-.2,.19,.48]} rotation={[0,0,.12]}><boxGeometry args={[.22,.055,.045]}/><meshStandardMaterial color={variant%2===0?hair:palette.hat}/></mesh>
          <mesh position={[.2,.19,.48]} rotation={[0,0,-.12]}><boxGeometry args={[.22,.055,.045]}/><meshStandardMaterial color={variant%2===0?hair:palette.hat}/></mesh>
          <mesh position={[0,-.19,.49]} scale={[1.18,1.12,1]}><torusGeometry args={[variant%3===0?.14:.12,.032,8,24,Math.PI]}/><meshStandardMaterial color={variant%2===0?"#9b4545":"#7d4b36"} roughness={.8}/></mesh>
          {variant%3===1 && <><mesh position={[-.31,-.08,.49]}><sphereGeometry args={[.045,10,8]}/><meshBasicMaterial color="#e88b83"/></mesh><mesh position={[.31,-.08,.49]}><sphereGeometry args={[.045,10,8]}/><meshBasicMaterial color="#e88b83"/></mesh></>}
          {variant%3===2 && <>{[-.28,-.12,.04,.20,.30].map((xx,i)=><mesh key={i} position={[xx,-.11,.49]}><sphereGeometry args={[.018,8,6]}/><meshBasicMaterial color="#8c563f"/></mesh>)}</>}
          <mesh castShadow position={[0,.55,0]}><cylinderGeometry args={[.48,.48,.12,24]}/><meshStandardMaterial color={palette.hat} roughness={.62}/></mesh>
          <mesh castShadow position={[0,.68,-.035]}><boxGeometry args={[.76,.22,.72]}/><meshStandardMaterial color={palette.hat} roughness={.62}/></mesh>
          <mesh castShadow position={[0,.52,.43]} rotation={[-.08,0,0]}><boxGeometry args={[.62,.07,.40]}/><meshStandardMaterial color={palette.hat} roughness={.62}/></mesh>
          <mesh position={[0,.69,.34]}><boxGeometry args={[.16,.035,.025]}/><meshStandardMaterial color={palette.trim} metalness={.3} roughness={.5}/></mesh>
          <mesh position={[-.49,.05,.02]}><boxGeometry args={[.12,.34,.28]}/><meshStandardMaterial color="#202a36" roughness={.42}/></mesh>
          <mesh position={[.49,.05,.02]}><boxGeometry args={[.12,.34,.28]}/><meshStandardMaterial color="#202a36" roughness={.42}/></mesh>
        </>}
        {winter && !hero && <><mesh castShadow position={[0,.57,0]}><sphereGeometry args={[.53,20,12,0,Math.PI*2,0,Math.PI*.52]}/><meshStandardMaterial color="#344958" roughness={.92}/></mesh><mesh position={[0,.39,0]}><torusGeometry args={[.49,.075,8,24]}/><meshStandardMaterial color="#d7e2e7" roughness={.95}/></mesh></>}
        {winter && hero && <><mesh position={[-.52,.12,0]}><sphereGeometry args={[.18,12,10]}/><meshStandardMaterial color="#252a32"/></mesh><mesh position={[.52,.12,0]}><sphereGeometry args={[.18,12,10]}/><meshStandardMaterial color="#252a32"/></mesh></>}
        {hero && <><mesh castShadow position={[-.49,-.02,.02]}><boxGeometry args={[.18,.72,.74]}/><meshStandardMaterial color="#090909" roughness={.95}/></mesh>
          <mesh castShadow position={[.49,-.02,.02]}><boxGeometry args={[.18,.72,.74]}/><meshStandardMaterial color="#090909" roughness={.95}/></mesh>
          <mesh castShadow position={[0,-.13,.50]}><boxGeometry args={[.62,.43,.13]}/><meshStandardMaterial color="#d98591" roughness={.82}/></mesh>
          <mesh position={[-.18,-.08,.575]}><sphereGeometry args={[.055,12,10]}/><meshStandardMaterial color="#171717"/></mesh>
          <mesh position={[.18,-.08,.575]}><sphereGeometry args={[.055,12,10]}/><meshStandardMaterial color="#171717"/></mesh>
          {/* flip the half-ring so the muzzle reads as a smile, not a frown */}
          <mesh position={[0,-.25,.58]} scale={[1,-1,1]}><torusGeometry args={[.19,.035,8,24,Math.PI]}/><meshStandardMaterial color="#777777" metalness={.55} roughness={.35}/></mesh>
          <mesh castShadow position={[-.22,.19,.50]}><boxGeometry args={[.39,.23,.10]}/><meshStandardMaterial color="#050505" roughness={.25} metalness={.15}/></mesh>
          <mesh castShadow position={[.22,.19,.50]}><boxGeometry args={[.39,.23,.10]}/><meshStandardMaterial color="#050505" roughness={.25} metalness={.15}/></mesh>
          <mesh position={[0,.19,.51]}><boxGeometry args={[.10,.06,.08]}/><meshStandardMaterial color="#111111"/></mesh>
          {/* fedora */}
          <mesh castShadow position={[0,.55,0]}><cylinderGeometry args={[.78,.78,.13,32]}/><meshStandardMaterial color="#050505" roughness={.38}/></mesh>
          <mesh castShadow position={[0,.91,0]}><cylinderGeometry args={[.49,.53,.66,24]}/><meshStandardMaterial color="#080808" roughness={.42}/></mesh>
          <mesh position={[0,.76,.015]}><cylinderGeometry args={[.535,.535,.12,24]}/><meshStandardMaterial color="#777777" roughness={.48} metalness={.2}/></mesh>
          <mesh position={[0,.565,.015]}><torusGeometry args={[.70,.018,8,32]}/><meshStandardMaterial color="#292929" roughness={.4}/></mesh>
          {/* outward swept horn silhouettes */}
          <mesh castShadow position={[-.72,.76,0]} rotation={[0,0,-1.12]}><coneGeometry args={[.13,.86,12]}/><meshStandardMaterial color="#e4e0c8" roughness={.62}/></mesh>
          <mesh castShadow position={[.72,.76,0]} rotation={[0,0,1.12]}><coneGeometry args={[.13,.86,12]}/><meshStandardMaterial color="#e4e0c8" roughness={.62}/></mesh>
        </>}
      </group>
    </group>
  </group>;
};
const Palm: React.FC<{x:number;z:number;scale?:number}> = ({x,z,scale=1}) => <group position={[x,0,z]} scale={scale}>
  <mesh castShadow position={[0,1.55,0]} rotation={[0,0,-.06]}><cylinderGeometry args={[.13,.2,3.1,8]}/><meshStandardMaterial color="#80553a"/></mesh>
  {Array.from({length:7}).map((_,i)=><mesh key={i} castShadow position={[Math.cos(i*Math.PI*2/7)*.7,3.03+Math.sin(i*2.4)*.15,Math.sin(i*Math.PI*2/7)*.7]} rotation={[0,0,Math.cos(i*2.1)*.35]}><boxGeometry args={[1.45,.08,.24]}/><meshStandardMaterial color={i%2?"#277e55":"#39945d"}/></mesh>)}
</group>;

const Storefront: React.FC<{x:number;z:number;night:boolean;variant?:number}> = ({x,z,night,variant=0}) => {
  const wall = ["#e8c98b","#d8b6a0","#b8d0c5"][variant%3];
  const accent = ["#2c5b65","#80516a","#456c83"][variant%3];
  const glass = night ? "#f7c96a" : "#a5dce5";
  const warmGlow = night ? 1.0 : .16;
  return <group position={[x,0,z]} scale={[1.48,1.78,1.48]}>
    {/* Two-storey masonry shell, stepped parapet and deep cornice */}
    <mesh castShadow receiveShadow position={[0,2.55,0]}><boxGeometry args={[4.6,5.1,1.45]}/><meshStandardMaterial color={wall} roughness={.94}/></mesh>
    {/* Fine masonry courses and stone belt moulding add scale to the facade. */}
    {[.62,3.08,4.72].map((yy,i)=><mesh key={i} position={[0,yy,.738]}><boxGeometry args={[4.48,.035,.035]}/><meshStandardMaterial color={i===1?"#b89b7b":"#f1dfc2"} roughness={.9}/></mesh>)}
    {[-1.72,-.58,.58,1.72].map((xx,i)=><mesh key={i} position={[xx,2.78,.739]}><boxGeometry args={[.025,1.15,.035]}/><meshStandardMaterial color="#c5a985" roughness={.95}/></mesh>)}
    <mesh castShadow position={[0,5.18,.02]}><boxGeometry args={[4.92,.24,1.62]}/><meshStandardMaterial color={accent} roughness={.72}/></mesh>
    <mesh castShadow receiveShadow position={[0,5.38,-.10]}><boxGeometry args={[4.55,.22,1.25]}/><meshStandardMaterial color="#f1dfbd" roughness={.82}/></mesh>
    {/* Taller stepped roofline and corner towers give each shop a stronger town silhouette. */}
    <mesh castShadow receiveShadow position={[0,5.72,-.02]}><boxGeometry args={[2.35,.48,1.72]}/><meshStandardMaterial color={accent} roughness={.78}/></mesh>
    <mesh castShadow position={[0,6.02,-.02]}><boxGeometry args={[1.72,.20,1.38]}/><meshStandardMaterial color="#f1dfbd" roughness={.82}/></mesh>
    {[-2.02,2.02].map((tx,i)=><group key={"roof-tower-"+i} position={[tx,5.78,-.02]}>
      <mesh castShadow><boxGeometry args={[.58,.82,1.52]}/><meshStandardMaterial color={accent} roughness={.78}/></mesh>
      <mesh castShadow position={[0,.48,0]}><boxGeometry args={[.78,.14,1.70]}/><meshStandardMaterial color="#f1dfbd" roughness={.82}/></mesh>
      <mesh castShadow position={[0,.66,0]}><coneGeometry args={[.48,.48,4]}/><meshStandardMaterial color={accent} roughness={.72}/></mesh>
    </group>)}
    <mesh position={[0,4.95,.76]}><boxGeometry args={[4.55,.10,.08]}/><meshStandardMaterial color="#f7e8c8"/></mesh>
    {/* Upper windows with surrounds, mullions, lintels and projecting sills */}
    {[-1.35,0,1.35].map((wx,i)=><group key={i} position={[wx,3.95,.755]}>
      <mesh><boxGeometry args={[.82,1.08,.07]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      <mesh position={[0,0,.045]}><boxGeometry args={[.62,.86,.035]}/><meshStandardMaterial color={glass} emissive="#f2b96b" emissiveIntensity={warmGlow*.28} roughness={.24} metalness={.16}/></mesh>
      <mesh position={[0,0,.075]}><boxGeometry args={[.045,.86,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      <mesh position={[0,-.50,.10]}><boxGeometry args={[.94,.10,.22]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      <mesh position={[0,.55,.08]}><boxGeometry args={[.94,.10,.18]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
    </group>)}
    {/* Shopfront display glazing and timber entrance */}
    {[-1.18,1.18].map((wx,i)=><group key={i} position={[wx,1.78,.76]}>
      <mesh><boxGeometry args={[1.25,1.65,.10]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      <mesh position={[0,0,.065]}><boxGeometry args={[1.08,1.48,.035]}/><meshStandardMaterial color={glass} emissive="#f2b96b" emissiveIntensity={warmGlow*.42} roughness={.22} metalness={.12}/></mesh>
      <mesh position={[0,0,.09]}><boxGeometry args={[.045,1.45,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      <mesh position={[0,-.28,.11]}><boxGeometry args={[1.05,.045,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
    </group>)}
    {/* Rear elevation: matching upper windows, masonry trim and a proper service entrance. */}
    <group position={[0,0,-.755]} rotation={[0,Math.PI,0]}>
      {[-1.35,0,1.35].map((wx,i)=><group key={"rear-upper-"+i} position={[wx,3.92,0]}>
        <mesh castShadow><boxGeometry args={[.92,1.18,.09]}/><meshStandardMaterial color="#f1dfc2" roughness={.86}/></mesh>
        <mesh position={[0,0,.055]}><boxGeometry args={[.68,.91,.035]}/><meshStandardMaterial color={glass} roughness={.3} metalness={.1}/></mesh>
        <mesh position={[0,0,.078]}><boxGeometry args={[.045,.91,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
        <mesh position={[0,-.55,.08]}><boxGeometry args={[1.02,.10,.18]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      </group>)}
      {[-1.35,1.35].map((wx,i)=><group key={"rear-lower-"+i} position={[wx,1.78,0]}>
        <mesh castShadow><boxGeometry args={[1.12,1.52,.10]}/><meshStandardMaterial color="#f1dfc2"/></mesh>
        <mesh position={[0,0,.06]}><boxGeometry args={[.91,1.28,.035]}/><meshStandardMaterial color={glass} roughness={.28}/></mesh>
        <mesh position={[0,0,.085]}><boxGeometry args={[.04,1.26,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      </group>)}
      <mesh castShadow position={[0,1.48,.035]}><boxGeometry args={[.92,2.45,.14]}/><meshStandardMaterial color="#86533e" roughness={.72}/></mesh>
      <mesh position={[0,1.48,.115]}><boxGeometry args={[.62,1.78,.035]}/><meshStandardMaterial color="#a66c4b" roughness={.78}/></mesh>
      <mesh position={[.30,1.48,.15]}><sphereGeometry args={[.045,10,8]}/><meshStandardMaterial color="#d7b56c" metalness={.55}/></mesh>
      <mesh castShadow position={[0,2.82,.04]}><boxGeometry args={[1.18,.20,.16]}/><meshStandardMaterial color={accent}/></mesh>
      <mesh position={[0,.30,.02]}><boxGeometry args={[4.5,.12,.16]}/><meshStandardMaterial color="#f5e5c8"/></mesh>
    </group>
    {/* Side elevations carry their own inset windows and corner trim for a finished 360° model. */}
    {[-1,1].map((side)=><group key={"side-elevation-"+side} position={[side*2.31,0,0]} rotation={[0,side*Math.PI/2,0]}>
      {[-.42,.48].map((zz,i)=><group key={"side-upper-"+i} position={[0,3.92,zz]}>
        <mesh castShadow><boxGeometry args={[.88,1.16,.09]}/><meshStandardMaterial color="#f1dfc2"/></mesh>
        <mesh position={[0,0,.055]}><boxGeometry args={[.64,.90,.035]}/><meshStandardMaterial color={glass} roughness={.3}/></mesh>
        <mesh position={[0,0,.078]}><boxGeometry args={[.04,.90,.025]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
        <mesh position={[0,-.54,.08]}><boxGeometry args={[.98,.10,.18]}/><meshStandardMaterial color="#f5e6c9"/></mesh>
      </group>)}
      <mesh position={[0,.62,0]}><boxGeometry args={[.10,1.24,1.48]}/><meshStandardMaterial color="#f2dfbd" roughness={.9}/></mesh>
      <mesh position={[0,5.02,0]}><boxGeometry args={[.10,.14,1.55]}/><meshStandardMaterial color="#f5e5c8"/></mesh>
    </group>)}
    {/* Soft warm interior bounce behind the shop glazing. */}
    <pointLight position={[-1.18,1.9,.10]} color="#ffc477" intensity={night?4.2:.75} distance={5.5}/>
    <pointLight position={[1.18,1.9,.10]} color="#ffc477" intensity={night?4.2:.75} distance={5.5}/>
    <mesh castShadow position={[0,1.55,.82]}><boxGeometry args={[.78,2.55,.16]}/><meshStandardMaterial color="#98583f" roughness={.7}/></mesh>
    <mesh position={[.23,1.55,.91]}><sphereGeometry args={[.045,10,8]}/><meshStandardMaterial color="#d7b56c" metalness={.6}/></mesh>
    <mesh position={[0,2.91,.91]}><boxGeometry args={[.58,.30,.035]}/><meshStandardMaterial color="#9bd4d5" roughness={.25}/></mesh>
    {/* Signboard and projecting striped canopy */}
    <mesh castShadow position={[0,3.08,.88]}><boxGeometry args={[2.55,.43,.14]}/><meshStandardMaterial color="#f5e5bc" emissive="#f4ae4c" emissiveIntensity={warmGlow*.30} roughness={.72}/></mesh>
    <mesh position={[0,3.08,.96]}><boxGeometry args={[2.30,.055,.025]}/><meshStandardMaterial color={accent}/></mesh>
    <mesh castShadow position={[0,2.67,1.02]} rotation={[-.12,0,0]}><boxGeometry args={[3.05,.16,.72]}/><meshStandardMaterial color={accent}/></mesh>
    {Array.from({length:7}).map((_,i)=><mesh key={i} position={[-1.31+i*.437,2.575,1.035]}><boxGeometry args={[.22,.035,.68]}/><meshStandardMaterial color={i%2?"#f6e7c7":"#e7a66f"}/></mesh>)}
    {/* Pilasters, base plinth and contrasting corner quoins */}
    {[-2.08,2.08].map(px=><group key={px} position={[px,1.55,.78]}>
      <mesh castShadow><boxGeometry args={[.20,3.1,.24]}/><meshStandardMaterial color="#f2dfbd"/></mesh>
      <mesh position={[0,1.58,0]}><boxGeometry args={[.34,.14,.34]}/><meshStandardMaterial color={accent}/></mesh>
      <mesh position={[0,-1.55,0]}><boxGeometry args={[.34,.14,.34]}/><meshStandardMaterial color={accent}/></mesh>
    </group>)}
    {[.22,4.98].map((yy,i)=><mesh key={i} position={[0,yy,.79]}><boxGeometry args={[4.65,.12,.16]}/><meshStandardMaterial color="#f5e5c8"/></mesh>)}
    {[-2.20,2.20].map(px=><mesh key={px} position={[px,4.1,.78]}><boxGeometry args={[.16,1.55,.14]}/><meshStandardMaterial color="#f5e5c8"/></mesh>)}
  </group>;
};


/** Snow-capped village homes: varied roof pitches and set-backs create a layered street silhouette. */
const VillageHouse: React.FC<{x:number;z:number;scale?:number;wall:string;roof:string}> = ({x,z,scale=1,wall,roof}) => <group position={[x,0,z]} scale={scale}>
  <mesh castShadow receiveShadow position={[0,1.75,0]}><boxGeometry args={[5.2,3.5,4.2]}/><meshStandardMaterial color={wall} roughness={.94}/></mesh>
  <mesh castShadow receiveShadow position={[0,3.75,0]} rotation={[0,0,Math.PI/4]}><boxGeometry args={[4.15,4.15,4.55]}/><meshStandardMaterial color={roof} roughness={.9}/></mesh>
  <mesh castShadow position={[0,4.05,0]} rotation={[0,0,Math.PI/4]}><boxGeometry args={[4.32,4.32,4.62]}/><meshStandardMaterial color="#edf4f8" roughness={1}/></mesh>
  <mesh castShadow position={[0,1.32,2.13]}><boxGeometry args={[1.08,2.55,.16]}/><meshStandardMaterial color="#76513e" roughness={.84}/></mesh>
  <mesh position={[.30,1.3,2.23]}><sphereGeometry args={[.045,10,8]}/><meshStandardMaterial color="#d6b56c" metalness={.45}/></mesh>
  {[-1.65,1.65].map(wx=><group key={wx} position={[wx,2.12,2.14]}>
    <mesh><boxGeometry args={[1.08,1.0,.13]}/><meshStandardMaterial color="#f2e8d8"/></mesh>
    <mesh position={[0,0,.08]}><boxGeometry args={[.86,.78,.035]}/><meshStandardMaterial color="#9ec6d1" roughness={.26} metalness={.1}/></mesh>
    <mesh position={[0,0,.11]}><boxGeometry args={[.045,.78,.025]}/><meshStandardMaterial color="#f4e8d7"/></mesh>
    <mesh position={[0,0,.11]}><boxGeometry args={[.86,.045,.025]}/><meshStandardMaterial color="#f4e8d7"/></mesh>
  </group>)}
  <mesh castShadow position={[1.75,4.0,-.65]}><boxGeometry args={[.58,1.6,.65]}/><meshStandardMaterial color="#8a8178" roughness={.95}/></mesh>
  <mesh castShadow position={[1.75,4.85,-.65]}><boxGeometry args={[.78,.18,.82]}/><meshStandardMaterial color="#edf4f8" roughness={1}/></mesh>
  <mesh castShadow position={[0,3.05,2.18]}><boxGeometry args={[1.5,.18,.28]}/><meshStandardMaterial color="#e8edf0" roughness={.95}/></mesh>
</group>;

const PineTree: React.FC<{x:number;z:number;scale?:number}> = ({x,z,scale=1}) => <group position={[x,0,z]} scale={scale}>
  <mesh castShadow position={[0,1.05,0]}><cylinderGeometry args={[.16,.24,2.1,8]}/><meshStandardMaterial color="#68503e" roughness={1}/></mesh>
  {[1.25,2.05,2.82].map((y,i)=><mesh key={i} castShadow position={[0,y,0]}><coneGeometry args={[1.15-i*.17,1.65,9]}/><meshStandardMaterial color={i===1?"#315d52":"#3b6d60"} roughness={.95}/></mesh>)}
  {[1.25,2.05,2.82].map((y,i)=><mesh key={"snow"+i} position={[0,y+.13,0]}><coneGeometry args={[1.10-i*.17,1.48,9]}/><meshStandardMaterial color="#e8f0f5" roughness={1}/></mesh>)}
</group>;

const VillageElder: React.FC<{x:number;z:number;frame:number;skin:string;coat:string;scale?:number}> = ({x,z,frame,skin,coat,scale=.82}) => <group position={[x,0,z]}>
  <Character x={0} z={0} color={skin} hair="#aaa9a2" shirt={coat} frame={frame} winter scale={scale}/>
  <group position={[.48,.06,.16]} scale={scale}>
    <mesh castShadow position={[0,.65,0]}><cylinderGeometry args={[.035,.045,1.3,8]}/><meshStandardMaterial color="#765c43" roughness={.85}/></mesh>
    <mesh position={[0,1.31,0]}><sphereGeometry args={[.075,10,8]}/><meshStandardMaterial color="#765c43" roughness={.85}/></mesh>
  </group>
</group>;

/** Small stylized birds circling overhead so they remain visible throughout the 360° orbit. */
const Bird: React.FC<{frame:number;phase:number;radius:number;height:number}> = ({frame,phase,radius,height}) => {
  const angle = frame/240*Math.PI*2 + phase;
  const flap = Math.sin(frame*.32 + phase)*.62;
  const x = Math.cos(angle)*radius;
  const z = Math.sin(angle)*radius;
  return <group position={[x,height+Math.sin(frame*.045+phase)*.22,z]} rotation={[0,-angle+Math.PI/2,0]} scale={1.65}>
    <mesh><sphereGeometry args={[.105,10,8]}/><meshStandardMaterial color="#354657" roughness={.82}/></mesh>
    <group position={[-.04,.025,0]} rotation={[0,0,flap]}>
      <mesh position={[-.24,0,0]} rotation={[0,0,.10]}><boxGeometry args={[.52,.045,.13]}/><meshStandardMaterial color="#354657" roughness={.82}/></mesh>
    </group>
    <group position={[.04,.025,0]} rotation={[0,0,-flap]}>
      <mesh position={[.24,0,0]} rotation={[0,0,-.10]}><boxGeometry args={[.52,.045,.13]}/><meshStandardMaterial color="#354657" roughness={.82}/></mesh>
    </group>
    <mesh position={[0,-.015,.12]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[.07,.22,5]}/><meshStandardMaterial color="#354657" roughness={.82}/></mesh>
  </group>;
};
const BirdFlock: React.FC<{frame:number}> = ({frame}) => <group>
  <Bird frame={frame} phase={0} radius={11.5} height={12.8}/>
  <Bird frame={frame} phase={2.1} radius={10.2} height={12.0}/>
  <Bird frame={frame} phase={4.2} radius={12.6} height={13.6}/>
</group>;

const StreetLamp: React.FC<{x:number;z:number;night:boolean}> = ({x,z,night}) => <group position={[x,0,z]}>
  <mesh castShadow position={[0,1.75,0]}><cylinderGeometry args={[.075,.12,3.5,10]}/><meshStandardMaterial color="#303c4a" metalness={.55} roughness={.38}/></mesh>
  <mesh castShadow position={[.30,3.38,0]} rotation={[0,0,-.35]}><cylinderGeometry args={[.045,.055,.72,8]}/><meshStandardMaterial color="#303c4a" metalness={.5}/></mesh>
  <mesh castShadow position={[.56,3.18,0]}><boxGeometry args={[.46,.20,.30]}/><meshStandardMaterial color="#34485a" metalness={.35}/></mesh>
  <mesh position={[.56,3.07,0]}><boxGeometry args={[.34,.035,.22]}/><meshStandardMaterial color="#ffe6a0" emissive="#ffd27a" emissiveIntensity={night?2.2:.35}/></mesh>
  {night && <pointLight position={[.56,3.0,0]} color="#ffd27a" intensity={5} distance={5}/>}
</group>;

const StreetBench: React.FC<{x:number;z:number}> = ({x,z}) => <group position={[x,0,z]}>
  {[-.62,.62].map(px=><mesh key={px} castShadow position={[px,.28,0]}><boxGeometry args={[.10,.55,.52]}/><meshStandardMaterial color="#39424b" metalness={.45}/></mesh>)}
  <mesh castShadow position={[0,.55,0]}><boxGeometry args={[1.55,.14,.55]}/><meshStandardMaterial color="#98613f" roughness={.8}/></mesh>
  <mesh castShadow position={[0,1.02,-.22]}><boxGeometry args={[1.55,.82,.12]}/><meshStandardMaterial color="#98613f" roughness={.8}/></mesh>
  {[-.45,0,.45].map(px=><mesh key={px} position={[px,1.02,-.145]}><boxGeometry args={[.035,.65,.025]}/><meshStandardMaterial color="#c18a58"/></mesh>)}
</group>;

const Snowfall: React.FC<{frame:number}> = ({frame}) => <group>
  {Array.from({length:170}).map((_,i)=>{
    const x=((i*37)%97)/97*42-21, z=((i*53)%89)/89*52-26;
    const y=1+((((i*19)%101)/101*21-frame*.105*(.55+(i%5)*.13))%22+22)%22;
    return <mesh key={i} position={[x+Math.sin(frame*.018+i*1.7)*.32,y,z]}><sphereGeometry args={[.018+(i%4)*.009,6,6]}/><meshBasicMaterial color="#f7fbff" transparent opacity={.78}/></mesh>;
  })}
</group>;
const SnowBank: React.FC<{x:number;z:number;length:number}> = ({x,z,length}) => <mesh receiveShadow position={[x,.12,z]}><boxGeometry args={[length,.28,.72]}/><meshStandardMaterial color="#edf4f8" roughness={1}/></mesh>;
const SceneWorld: React.FC<{frame:number;scene:number}> = ({frame,scene}) => {
  const night = scene===3;
  const warm = scene===2 || night;
  return <group>
    <StoryCamera frame={frame} scene={scene}/>
    <color attach="background" args={["#a9bacb"]}/>
    <fog attach="fog" args={["#dce6ef",11,42]}/>
    {/* Layered sky elements sit behind the town, adding depth without crowding the character lane. */}
    <group position={[0,0,-19]}>
      {scene===0 && <>
        <mesh position={[-5.8,9.2,-.2]}><sphereGeometry args={[1.05,20,14]}/><meshBasicMaterial color="#fff3d9"/></mesh>
        <mesh position={[-5.8,9.2,-.15]}><sphereGeometry args={[.82,20,14]}/><meshBasicMaterial color="#fff9e9"/></mesh>
      </>}
      {scene===1 && <>
        <mesh position={[5.5,7.9,-.2]}><sphereGeometry args={[1.18,24,16]}/><meshBasicMaterial color="#ffd18b"/></mesh>
        <mesh position={[5.5,7.9,-.1]}><sphereGeometry args={[.92,24,16]}/><meshBasicMaterial color="#fff0bd"/></mesh>
      </>}
      {scene===3 && <>
        <mesh position={[5.6,9.0,-.2]}><sphereGeometry args={[.72,20,14]}/><meshBasicMaterial color="#e4e9ff"/></mesh>
      </>}
      {[-1,0,1,2].map((n)=>{
        const cloudX=n*4.5-2.0;
        const cloudY= n%2===0 ? 8.1 : 9.15;
        const cloudColor=scene===0?"#fff8ec":scene===1?"#ffd0ad":scene===2?"#d9c6ed":"#9ba9d8";
        const cloudOpacity=scene===3?.48:scene===2?.66:.82;
        return <group key={n} position={[cloudX,cloudY,0]}>
          <mesh position={[0,0,0]} scale={[1.9,.42,.18]}><sphereGeometry args={[1,18,12]}/><meshBasicMaterial color={cloudColor} transparent opacity={cloudOpacity} depthWrite={false}/></mesh>
          <mesh position={[-.78,.18,.02]} scale={[.82,.48,.16]}><sphereGeometry args={[1,18,12]}/><meshBasicMaterial color={cloudColor} transparent opacity={cloudOpacity} depthWrite={false}/></mesh>
          <mesh position={[.68,.15,.03]} scale={[.94,.52,.16]}><sphereGeometry args={[1,18,12]}/><meshBasicMaterial color={cloudColor} transparent opacity={cloudOpacity} depthWrite={false}/></mesh>
        </group>;
      })}
      {scene===3 && Array.from({length:18}).map((_,i)=><mesh key={"star-"+i} position={[(i%6-2.5)*2.25,7.3+Math.floor(i/6)*1.25,-.05]}><sphereGeometry args={[.035+(i%3)*.012,8,8]}/><meshBasicMaterial color="#fff4d6"/></mesh>)}
    </group>
    <BirdFlock frame={frame}/>
    <ambientLight intensity={night ? 0.55 : 1.0}/>
    <directionalLight castShadow position={[-7,13,8]} intensity={night ? 1.05 : 1.45} color={night?"#a8baff":"#fff0d8"} shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-radius={8} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-near={.5} shadow-camera-far={55} shadow-bias={-0.00008} shadow-normalBias={0.045}/>
    {night && <pointLight position={[0,5,1]} color="#ff7bd5" intensity={38} distance={15}/>}
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-.13,0]}><planeGeometry args={[100,100]}/><meshStandardMaterial color="#e5edf3" roughness={1}/></mesh>
    <Snowfall frame={frame}/>
    <SnowBank x={-8.4} z={1.8} length={12}/><SnowBank x={8.4} z={1.8} length={12}/>
    <mesh receiveShadow position={[0,-.04,2.1]}><boxGeometry args={[14,.14,5.5]}/><meshStandardMaterial color="#4b4d55" roughness={.95}/></mesh>
    {[-5.5,-2.75,0,2.75,5.5].map(x=><mesh key={x} position={[x,.045,2.1]}><boxGeometry args={[.08,.025,4.8]}/><meshStandardMaterial color="#f5df9c"/></mesh>)}
    {scene!==1 && <>
      {/* The town block stays populated and architecturally layered across non-court chapters. */}
      <VillageHouse x={-12.2} z={-13.5} scale={.92} wall="#d7c8ad" roof="#59616a"/>
      <VillageHouse x={12.0} z={-14.8} scale={.88} wall="#c9d4cf" roof="#59616a"/>
      <VillageHouse x={-12.8} z={5.2} scale={.72} wall="#d9bca6" roof="#655a58"/>
      <VillageHouse x={12.7} z={6.0} scale={.76} wall="#c6c8b8" roof="#53646a"/>
      <VillageHouse x={-17.0} z={-20.0} scale={.70} wall="#d6b8a0" roof="#5b6671"/>
      <VillageHouse x={17.0} z={-19.0} scale={.72} wall="#b9cfc5" roof="#4d6266"/>
      <Storefront x={-5.35} z={-2.9} night={night} variant={0}/>
      <Storefront x={5.35} z={-2.9} night={night} variant={1}/>
      <Storefront x={-10.1} z={-8.8} night={night} variant={2}/>
      <Storefront x={10.1} z={-8.8} night={night} variant={0}/>
      <Storefront x={0} z={-15.2} night={night} variant={1}/>
      <PineTree x={-8.5} z={-10.4} scale={1.12}/><PineTree x={8.7} z={-10.8} scale={1.08}/>
      <PineTree x={-15.0} z={-2.8} scale={1.3}/><PineTree x={15.1} z={-3.2} scale={1.25}/>
      <PineTree x={-18.0} z={-12.5} scale={1.05}/><PineTree x={18.0} z={-12.0} scale={1.08}/>
    </>}
    {/* Sidewalk, curb, lamps and benches are kept clear of the character lane. */}
    <mesh receiveShadow position={[0,-.015,-1.65]}><boxGeometry args={[15,.20,1.15]}/><meshStandardMaterial color="#c7bba5" roughness={.95}/></mesh>
    <mesh position={[0,.10,-2.18]}><boxGeometry args={[15,.10,.10]}/><meshStandardMaterial color="#eee0c8"/></mesh>
    {(scene===0 || scene===3) && <>
      <StreetLamp x={-6.35} z={-1.55} night={night}/><StreetLamp x={6.35} z={-1.55} night={night}/>
      <StreetBench x={-5.15} z={-2.05}/><StreetBench x={5.15} z={-2.05}/>
    </>}
    {scene===1 && <group position={[0,0,-9.0]}>
      {/* Full outdoor court: 28m x 52m, proportioned against 3.8-unit avatars. */}
      <mesh receiveShadow castShadow position={[0,-.035,0]}><boxGeometry args={[20,.18,32]}/><meshStandardMaterial color="#31596d" roughness={.88}/></mesh>
      <mesh position={[0,.061,0]}><boxGeometry args={[19.5,.025,31.5]}/><meshStandardMaterial color="#426f82" roughness={.85}/></mesh>
      {[-9.75,9.75].map(x=><mesh key={"sideline"+x} position={[x,.09,0]}><boxGeometry args={[.09,.035,31.5]}/><meshStandardMaterial color="#f5f1df"/></mesh>)}
      {[-15.75,15.75].map(z=><mesh key={"baseline"+z} position={[0,.09,z]}><boxGeometry args={[19.6,.035,.09]}/><meshStandardMaterial color="#f5f1df"/></mesh>)}
      <mesh position={[0,.09,0]}><boxGeometry args={[19.5,.035,.08]}/><meshStandardMaterial color="#f5f1df"/></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,.10,0]}><ringGeometry args={[2.85,2.93,64]}/><meshStandardMaterial color="#f5f1df" side={2}/></mesh>
      {[-1,1].map(side=><group key={"paint"+side} position={[0,.10,side*11.5]}><mesh><boxGeometry args={[5.8,.025,9.0]}/><meshStandardMaterial color="#3a6678"/></mesh><mesh position={[0,.025,-side*4.45]}><boxGeometry args={[5.8,.03,.08]}/><meshStandardMaterial color="#f5f1df"/></mesh></group>)}
      <group position={[0,0,-15.2]}>
        <mesh castShadow position={[0,1.55,-.72]}><boxGeometry args={[.28,3.1,.28]}/><meshStandardMaterial color="#59616b" metalness={.65} roughness={.38}/></mesh>
        <mesh castShadow position={[0,3.0,-.35]}><boxGeometry args={[.18,.18,.86]}/><meshStandardMaterial color="#59616b" metalness={.65} roughness={.38}/></mesh>
        <mesh castShadow position={[0,3.82,0]}><boxGeometry args={[1.92,1.12,.12]}/><meshStandardMaterial color="#dceaf0" transparent opacity={.66} roughness={.2} metalness={.12}/></mesh>
        <mesh position={[0,3.78,.07]}><boxGeometry args={[.60,.43,.025]}/><meshStandardMaterial color="#f5f1e8"/></mesh>
        <mesh position={[0,3.05,.46]}><torusGeometry args={[.46,.055,12,40]}/><meshStandardMaterial color="#ed713e" metalness={.35} roughness={.42}/></mesh>
        {Array.from({length:10}).map((_,i)=><mesh key={"net"+i} position={[Math.cos(i*Math.PI/5)*.38,2.78,.46+Math.sin(i*Math.PI/5)*.38]}><cylinderGeometry args={[.012,.018,.55,5]}/><meshStandardMaterial color="#f4eee2" roughness={.8}/></mesh>)}
      </group>
            <group position={[Math.sin(frame*.075)*3.2,.65+Math.abs(Math.sin(frame*.14))*1.75,-2+Math.sin(frame*.045)*6]} rotation={[frame*.15,frame*.18,frame*.1]}>
        <mesh castShadow><sphereGeometry args={[.42,24,18]}/><meshStandardMaterial color="#d96a2d" roughness={.72}/></mesh>
        <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.425,.018,8,32]}/><meshStandardMaterial color="#252525" roughness={.8}/></mesh>
        <mesh rotation={[0,0,Math.PI/2]}><torusGeometry args={[.425,.018,8,32]}/><meshStandardMaterial color="#252525" roughness={.8}/></mesh>
      </group>
      <SnowBank x={-10.8} z={0} length={32}/><SnowBank x={10.8} z={0} length={32}/>
      <SnowBank x={0} z={-17.2} length={20}/><SnowBank x={0} z={17.2} length={20}/>
    </group>}
    {scene===2 && <group position={[0,0,-5.5]}>
      <mesh castShadow receiveShadow position={[0,.42,-1]}><boxGeometry args={[12,.8,5.5]}/><meshStandardMaterial color="#59486f" roughness={.72}/></mesh>
      <mesh castShadow position={[0,1.05,-1]}><boxGeometry args={[11.4,.18,5.0]}/><meshStandardMaterial color="#c58b55" roughness={.65}/></mesh>
      {[-5,5].map(x=>[-2.7,.7].map(z=><mesh key={x+"-"+z} castShadow position={[x,3.0,z-1]}><boxGeometry args={[.28,4,.28]}/><meshStandardMaterial color="#6a526f" roughness={.7}/></mesh>))}
      <mesh castShadow position={[0,5.0,-2.0]}><boxGeometry args={[11,.35,.55]}/><meshStandardMaterial color="#e8c27b" roughness={.6}/></mesh>
      {Array.from({length:14}).map((_,i)=><mesh key={i} position={[(i-6.5)*.72,Math.sin(i*1.7)*.45+1.1,-.3]}><sphereGeometry args={[.12+(i%3)*.035,10,10]}/><meshStandardMaterial color={["#ffcf54","#ff6e83","#78d6f0","#b18aff"][i%4]} emissive="#ff75cf" emissiveIntensity={.25}/></mesh>)}
    </group>}
    {/* The leads walk into town together; the suited hero gestures toward the shops. */}
    <Character x={scene===1?-1.25:-.9-interpolate(frame,[0,240],[.45,0],clamp)} z={scene===1?-1.9:-1.2+interpolate(frame,[0,240],[0,2.2],clamp)} color="#f3a13b" hair="#75462f" frame={frame} hero winter action={scene===0?"walk":scene===1?"play":scene===2?"dance":"wave"} scale={1.05}/>
    <Character x={scene===1?1.25:1.2-interpolate(frame,[0,240],[.25,0],clamp)} z={scene===1?-2.15:-1.35+interpolate(frame,[0,240],[0,2.0],clamp)} color="#d9a77f" hair="#3a3030" shirt="#668b83" frame={frame+9} winter variant={1} action={scene===0?"wave":scene===1?"play":scene===2?"cheer":"wave"} scale={.95}/>
    {(scene===0 || scene===3) && <>
      {/* Adult neighbours and older residents animate the main street at multiple depths. */}
      <Character x={-8.2} z={1.4} color="#bd8d68" hair="#3b332d" shirt="#8a5147" frame={frame+21} winter variant={2} action="wave" scale={.9}/>
      <Character x={8.4} z={2.0} color="#d5aa88" hair="#4b4035" shirt="#526f7e" frame={frame+39} winter variant={3} action="wave" scale={.92}/>
      <VillageElder x={-11.0} z={-1.0} frame={frame+55} skin="#b98262" coat="#66566b" scale={.78}/>
      <VillageElder x={11.0} z={-1.8} frame={frame+73} skin="#d2a17e" coat="#52665b" scale={.80}/>
      <Character x={-6.9} z={7.2} color="#d5a17c" hair="#473a32" shirt="#8d704c" frame={frame+92} winter variant={4} action="cheer" scale={.82}/>
      <Character x={7.1} z={7.8} color="#aa795e" hair="#39302a" shirt="#735b79" frame={frame+111} winter variant={5} action="wave" scale={.84}/>
    </>}
    {scene===1 && <>
      <Character x={-11.5} z={-7} color="#bd8d68" hair="#30251f" shirt="#a44d4d" frame={frame+18} winter variant={0} action="cheer" scale={.78}/>
      <Character x={11.3} z={-6.5} color="#e0b18b" hair="#46342a" shirt="#b4a06b" frame={frame+31} winter variant={1} action="cheer" scale={.78}/>
      <Character x={-10.8} z={7.5} color="#d7a47e" hair="#29252a" shirt="#526f8d" frame={frame+44} winter variant={2} action="wave" scale={.72}/>
      <Character x={10.6} z={8} color="#a9785c" hair="#30241f" shirt="#8c668c" frame={frame+57} winter variant={3} action="cheer" scale={.72}/>
      <Character x={-6.8} z={-12} color="#d5a17c" hair="#342820" shirt="#b16b45" frame={frame+70} winter variant={4} action="cheer" scale={.76}/>
      <Character x={6.9} z={-12.5} color="#c38d6b" hair="#29252a" shirt="#577c73" frame={frame+83} winter variant={5} action="wave" scale={.76}/>
    </>}
    {scene===2 && <>
      <Character x={-4.8+Math.sin(frame*.045)*1.4} z={-3.8+Math.cos(frame*.032)*1.2} color="#bd8d68" hair="#30251f" shirt="#a44d4d" frame={frame+18} winter action="dance" scale={.76}/>
      <Character x={4.7-Math.sin(frame*.045)*1.4} z={-3.9+Math.cos(frame*.034)*1.2} color="#e0b18b" hair="#46342a" shirt="#b4a06b" frame={frame+31} winter action="dance" scale={.76}/>
      <Character x={-3.8+Math.sin(frame*.04)} z={1.8+Math.sin(frame*.03)} color="#d7a47e" hair="#29252a" shirt="#526f8d" frame={frame+44} winter action="cheer" scale={.72}/>
      <Character x={3.9-Math.sin(frame*.04)} z={1.9+Math.sin(frame*.03)} color="#a9785c" hair="#30241f" shirt="#8c668c" frame={frame+57} winter action="dance" scale={.72}/>
    </>}
  </group>;
};

const StoryOverlay: React.FC<{fade:number;label:string;story:string}> = ({fade,label,story}) => (
  <AbsoluteFill style={{opacity:fade,pointerEvents:"none"}}>
    <div style={{position:"absolute",top:92,left:56,right:56,display:"flex",justifyContent:"center"}}>
      <div style={{fontFamily:"Arial, sans-serif",fontSize:34,fontWeight:900,letterSpacing:7,color:"#fff4d6",textShadow:"0 3px 16px #17213c",textTransform:"uppercase"}}>IN THIS TOWN</div>
    </div>
    <div style={{position:"absolute",bottom:104,left:60,right:60,textAlign:"center",fontFamily:"Arial, sans-serif",fontSize:25,fontWeight:800,letterSpacing:3,color:"#fff",textShadow:"0 3px 12px #101426"}}><div>{label}</div><div style={{marginTop:14,fontSize:18,fontWeight:600,letterSpacing:1.2,color:"#fff4d6"}}>{story}</div></div>
  </AbsoluteFill>
);

export const InThisTown: React.FC = () => {
  const frame=useCurrentFrame();
  const scene = frame<338?0:frame<675?1:frame<1012?2:3;
  const localFrame = scene===0?frame:scene===1?frame-338:scene===2?frame-675:frame-1012;
  const fade = interpolate(frame,[0,18,1332,1350],[0,1,1,0],clamp);
  const labels = ["EVERYONE HAS A PLACE","FRIENDS PLAY TOGETHER","THE WHOLE TOWN CELEBRATES","A HOME WE SHARE"];
  const story = ["Neighbors greet one another as a new day begins.","Every pass, cheer, and laugh brings friends closer.","The whole community gathers to share the joy.","Different stories. One town. A place to belong."];
  return <AbsoluteFill style={{backgroundColor:"#101426"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,7,31.5],fov:70}} shadows>
      <SceneWorld frame={localFrame} scene={scene}/>
    </ThreeCanvas>
    <StoryOverlay fade={fade} label={labels[scene]} story={story[scene]}/>
  </AbsoluteFill>;
};

export const InThisTownReview: React.FC = () => {
  const frame=useCurrentFrame();
  const scene=Math.min(3,Math.floor(frame/60));
  const localFrame=(frame%60)*(337.5/60);
  const fadeIn=interpolate(frame%60,[0,5,54,59],[0,1,1,0],clamp);
  const labels=["EVERYONE HAS A PLACE","FRIENDS PLAY TOGETHER","THE WHOLE TOWN CELEBRATES","A HOME WE SHARE"];
  const story=["Neighbors greet one another as a new day begins.","Every pass, cheer, and laugh brings friends closer.","The whole community gathers to share the joy.","Different stories. One town. A place to belong."];
  return <AbsoluteFill style={{backgroundColor:"#101426"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,7,31.5],fov:70}} shadows>
      <SceneWorld frame={localFrame} scene={scene}/>
    </ThreeCanvas>
    <StoryOverlay fade={fadeIn} label={labels[scene]} story={story[scene]}/>
  </AbsoluteFill>;
};
