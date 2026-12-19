import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";

export const IN_THIS_TOWN_FRAMES = 1200;

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const Character: React.FC<{x:number; color:string; hair:string; shirt?:string; scale?:number; mood?: "happy"|"sad"; frame:number; hero?:boolean}> = ({x,color,hair,shirt="#f49b32",scale=1,mood="happy",frame,hero=false}) => {
  // Roblox R6-style block rig. Keep limb pivots overlapped with the torso
  // and feet grounded to prevent visible gaps during the walk cycle.
  const stride = Math.sin(frame * 0.075) * 0.16;
  const armSwing = Math.sin(frame * 0.075) * 0.12;
  const bob = Math.abs(Math.sin(frame * 0.075)) * 0.025;
  const skin = color;
  const outfit = hero ? "#090909" : shirt;
  const pant = hero ? "#050505" : "#243653";
  const shoe = hero ? "#050505" : "#e9e9e9";
  return <group position={[x,0,0]} scale={scale}>
    <group position={[0,bob,0]}>
      {/* legs: hip pivots, lower edges and shoes all meet without floor penetration */}
      {[-.255,.255].map((side,i)=><group key={i} position={[side,1.14,0]} rotation={[i===0?stride:-stride,0,0]}>
        <mesh castShadow position={[0,-.49,0]}><boxGeometry args={[.49,.98,.52]}/><meshStandardMaterial color={pant} roughness={.82}/></mesh>
        <mesh castShadow position={[0,-.99,.075]}><boxGeometry args={[.50,.22,.68]}/><meshStandardMaterial color={shoe} roughness={.72}/></mesh>
      </group>)}
      {/* torso */}
      <mesh castShadow position={[0,1.79,0]}><boxGeometry args={[1.08,1.28,.56]}/><meshStandardMaterial color={outfit} roughness={.78}/></mesh>
      {!hero && <>
        <mesh position={[0,1.80,.292]}><boxGeometry args={[.66,.88,.035]}/><meshStandardMaterial color="#d8f1e8" roughness={.8}/></mesh>
        <mesh position={[0,2.24,.32]}><boxGeometry args={[.30,.12,.045]}/><meshStandardMaterial color="#f4f0df" roughness={.8}/></mesh>
        <mesh position={[0,1.53,.31]}><boxGeometry args={[.58,.34,.045]}/><meshStandardMaterial color="#527d78" roughness={.8}/></mesh>
        <mesh position={[0,1.52,.34]}><boxGeometry args={[.38,.045,.025]}/><meshStandardMaterial color="#f2d37a" roughness={.65}/></mesh>
        <mesh position={[-.41,1.91,.294]} rotation={[0,0,-.2]}><boxGeometry args={[.13,.60,.04]}/><meshStandardMaterial color="#f2d37a" roughness={.7}/></mesh>
        <mesh position={[.41,1.91,.294]} rotation={[0,0,.2]}><boxGeometry args={[.13,.60,.04]}/><meshStandardMaterial color="#f2d37a" roughness={.7}/></mesh>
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
      {[-1,1].map((side,i)=><group key={i} position={[side*.74,2.30,0]} rotation={[0,0,side*(armSwing)]}>
        <mesh castShadow position={[0,-.50,0]}><boxGeometry args={[.48,1.02,.52]}/><meshStandardMaterial color={outfit} roughness={.78}/></mesh>
        {hero && <mesh position={[0,-.88,.012]}><boxGeometry args={[.49,.12,.54]}/><meshStandardMaterial color="#252525" roughness={.62}/></mesh>}
        <mesh castShadow position={[0,-1.00,.015]}><boxGeometry args={[.47,.24,.52]}/><meshStandardMaterial color={skin} roughness={.72}/></mesh>
      </group>)}
      {/* square Roblox head */}
      <group position={[0,2.82,0]}>
        <mesh castShadow><boxGeometry args={[.98,.98,.92]}/><meshStandardMaterial color={skin} roughness={.72}/></mesh>
        {!hero && <>
          <mesh castShadow position={[0,.46,-.015]}><boxGeometry args={[1.02,.20,.96]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[-.35,.27,.46]} rotation={[0,0,-.12]}><boxGeometry args={[.24,.35,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[.35,.27,.46]} rotation={[0,0,.12]}><boxGeometry args={[.24,.35,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh castShadow position={[0,.37,.49]} rotation={[0,0,.06]}><boxGeometry args={[.60,.19,.12]}/><meshStandardMaterial color={hair} roughness={.9}/></mesh>
          <mesh position={[-.2,.04,.475]}><circleGeometry args={[.055,16]}/><meshBasicMaterial color="#24212a"/></mesh>
          <mesh position={[.2,.04,.475]}><circleGeometry args={[.055,16]}/><meshBasicMaterial color="#24212a"/></mesh>
          <mesh position={[0,-.19,.475]}><boxGeometry args={[.22,.055,.025]}/><meshBasicMaterial color="#9b4545"/></mesh>
          <mesh castShadow position={[0,.55,0]}><cylinderGeometry args={[.48,.48,.12,24]}/><meshStandardMaterial color="#218875" roughness={.62}/></mesh>
          <mesh castShadow position={[0,.68,-.035]}><boxGeometry args={[.76,.22,.72]}/><meshStandardMaterial color="#218875" roughness={.62}/></mesh>
          <mesh castShadow position={[0,.52,.43]} rotation={[-.08,0,0]}><boxGeometry args={[.62,.07,.40]}/><meshStandardMaterial color="#218875" roughness={.62}/></mesh>
          <mesh position={[0,.69,.34]}><boxGeometry args={[.16,.035,.025]}/><meshStandardMaterial color="#f2d37a" metalness={.3} roughness={.5}/></mesh>
          <mesh position={[-.49,.05,.02]}><boxGeometry args={[.12,.34,.28]}/><meshStandardMaterial color="#202a36" roughness={.42}/></mesh>
          <mesh position={[.49,.05,.02]}><boxGeometry args={[.12,.34,.28]}/><meshStandardMaterial color="#202a36" roughness={.42}/></mesh>
        </>}
        {hero && <>
          <mesh castShadow position={[-.49,-.02,.02]}><boxGeometry args={[.18,.72,.74]}/><meshStandardMaterial color="#090909" roughness={.95}/></mesh>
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

const Storefront: React.FC<{x:number;z:number;night:boolean}> = ({x,z,night}) => <group position={[x,0,z]}>
  <mesh castShadow receiveShadow position={[0,2.3,0]}><boxGeometry args={[4.6,4.6,1.3]}/><meshStandardMaterial color="#e8c98b" roughness={.9}/></mesh>
  <mesh castShadow position={[0,4.75,.02]}><boxGeometry args={[4.9,.22,1.5]}/><meshStandardMaterial color="#2c5b65"/></mesh>
  <mesh position={[-1.05,2.45,.68]}><boxGeometry args={[1.25,1.75,.06]}/><meshStandardMaterial color={night?"#f7c96a":"#8ed9e8"} emissive={night?"#f7a33c":"#000000"} emissiveIntensity={night ? 0.55 : 0}/></mesh>
  <mesh position={[1.05,2.45,.68]}><boxGeometry args={[1.25,1.75,.06]}/><meshStandardMaterial color={night?"#f7c96a":"#8ed9e8"} emissive={night?"#f7a33c":"#000000"} emissiveIntensity={night?.55:0}/></mesh>
  <mesh castShadow position={[0,1.35,.72]}><boxGeometry args={[.82,2.3,.12]}/><meshStandardMaterial color="#a75b3d"/></mesh>
  <mesh position={[0,3.75,.77]}><boxGeometry args={[2.5,.38,.08]}/><meshStandardMaterial color="#f5e5bc" emissive={night?"#f4ae4c":"#000000"} emissiveIntensity={night ? 0.4 : 0}/></mesh>
</group>;

const SceneWorld: React.FC<{frame:number;scene:number}> = ({frame,scene}) => {
  const night = scene===3;
  const warm = scene===2 || night;
  return <group>
    <color attach="background" args={[night?"#171b43":warm?"#f1a66c":"#8cc8f3"]}/>
    <fog attach="fog" args={[night?"#22254a":warm?"#f1b18a":"#a8d7ed",12,36]}/>
    <ambientLight intensity={night ? 0.45 : 1.15}/>
    <directionalLight castShadow position={[-5,10,7]} intensity={night ? 1.25 : 2.1} color={night?"#a8baff":"#fff0d8"} shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    {night && <pointLight position={[0,5,1]} color="#ff7bd5" intensity={38} distance={15}/>}
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-.13,0]}><planeGeometry args={[80,80]}/><meshStandardMaterial color={night?"#31354b":"#68a75d"} roughness={1}/></mesh>
    <mesh receiveShadow position={[0,-.04,2.1]}><boxGeometry args={[14,.14,5.5]}/><meshStandardMaterial color="#4b4d55" roughness={.95}/></mesh>
    {[-5.5,-2.75,0,2.75,5.5].map(x=><mesh key={x} position={[x,.045,2.1]}><boxGeometry args={[.08,.025,4.8]}/><meshStandardMaterial color="#f5df9c"/></mesh>)}
    <Storefront x={-4.6} z={-4.4} night={night}/>
    <Storefront x={4.6} z={-4.4} night={night}/>
    <Palm x={-7} z={-3.4} scale={1.15}/><Palm x={7} z={-3.6} scale={1.05}/>
    {scene===1 && <group position={[0,0,-5]}>
      <mesh castShadow position={[0,1.6,0]}><boxGeometry args={[8,.18,5]}/><meshStandardMaterial color="#c96e48"/></mesh>
      {[-3.7,3.7].map(x=><group key={x} position={[x,0,0]}><mesh position={[0,2.4,0]}><boxGeometry args={[.15,4.8,.15]}/><meshStandardMaterial color="#eeeeee"/></mesh><mesh position={[0,4.8,0]}><boxGeometry args={[.15,.15,5]}/><meshStandardMaterial color="#eeeeee"/></mesh></group>)}
      <mesh position={[0,.1,0]}><boxGeometry args={[7,.06,4]}/><meshStandardMaterial color="#d9a05c"/></mesh>
    </group>}
    {scene===2 && <group position={[0,0,-4]}>{Array.from({length:14}).map((_,i)=><mesh key={i} position={[(i-6.5)*.72,Math.sin(i*1.7)*.45+1.1,-.3]}><sphereGeometry args={[.12+(i%3)*.035,10,10]}/><meshStandardMaterial color={["#ffcf54","#ff6e83","#78d6f0","#b18aff"][i%4]} emissive={night?"#ff75cf":"#000000"} emissiveIntensity={night?.4:0}/></mesh>)}</group>}
    <Character x={-.9} color="#f3a13b" hair="#75462f" frame={frame} hero scale={1.05}/>
    <Character x={1.2} color="#d9a77f" hair="#3a3030" shirt="#668b83" frame={frame+9} scale={.95}/>
  </group>;
};

export const InThisTown: React.FC = () => {
  const frame=useCurrentFrame();
  const scene = frame<300?0:frame<600?1:frame<900?2:3;
  const localFrame = frame%300;
  const zoom = interpolate(localFrame,[0,300],[1,1.1],clamp);
  const fade = interpolate(frame,[0,18,1182,1200],[0,1,1,0],clamp);
  return <AbsoluteFill style={{backgroundColor:"#101426"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,3.1,17],fov:40}} shadows>
      <SceneWorld frame={frame} scene={scene}/>
    </ThreeCanvas>
    <AbsoluteFill style={{opacity:fade, transform:`scale(${zoom})`, pointerEvents:"none"}}>
      <div style={{position:"absolute",top:92,left:56,right:56,display:"flex",justifyContent:"center"}}>
        <div style={{fontFamily:"Arial, sans-serif",fontSize:34,fontWeight:900,letterSpacing:7,color:"#fff4d6",textShadow:"0 3px 16px #17213c",textTransform:"uppercase"}}>IN THIS TOWN</div>
      </div>
      <div style={{position:"absolute",bottom:110,left:60,right:60,textAlign:"center",fontFamily:"Arial, sans-serif",fontSize:24,fontWeight:700,letterSpacing:2,color:"#fff",textShadow:"0 3px 12px #101426"}}>A ROBLOX CINEMATIC SHORT</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
