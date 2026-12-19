import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {Environment, Float} from "@react-three/drei";
import * as THREE from "three";

export const IN_THIS_TOWN_FRAMES = 1200;

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const Character: React.FC<{x:number; color:string; hair:string; shirt?:string; scale?:number; mood?: "happy"|"sad"; frame:number; hero?:boolean}> = ({x,color,hair,shirt="#f49b32",scale=1,mood="happy",frame,hero=false}) => {
  const walk = Math.sin(frame * 0.13) * 0.22;
  const bob = Math.abs(Math.sin(frame * 0.13)) * 0.08;
  return <group position={[x,0,0]} scale={scale}>
    <group position={[0, bob + 1.15, 0]} rotation={[0,0,hero ? Math.sin(frame*.035)*.035 : 0]}>
      <mesh castShadow position={[0,0,0]}><boxGeometry args={[.82,.88,.62]}/><meshStandardMaterial color={color} roughness={.58}/></mesh>
      <mesh castShadow position={[0,.55,0]}><boxGeometry args={[.86,.8,.72]} /><meshStandardMaterial color="#ffd9ad" roughness={.65}/></mesh>
      <mesh castShadow position={[0,.96,-.015]}><boxGeometry args={[.88,.24,.75]}/><meshStandardMaterial color={hair} roughness={.8}/></mesh>
      <mesh castShadow position={[-.23,.61,.37]}><sphereGeometry args={[.055,12,12]}/><meshStandardMaterial color="#29242b"/></mesh>
      <mesh castShadow position={[.23,.61,.37]}><sphereGeometry args={[.055,12,12]}/><meshStandardMaterial color="#29242b"/></mesh>
      <mesh position={[0,.4,.374]}><boxGeometry args={[.22,.045,.025]}/><meshStandardMaterial color={mood==="sad"?"#8b3540":"#9b4545"}/></mesh>
      <mesh castShadow position={[-.52,-.03,0]} rotation={[0,0,walk]}><boxGeometry args={[.22,.78,.28]}/><meshStandardMaterial color={shirt}/></mesh>
      <mesh castShadow position={[.52,-.03,0]} rotation={[0,0,-walk]}><boxGeometry args={[.22,.78,.28]}/><meshStandardMaterial color={shirt}/></mesh>
    </group>
    <mesh castShadow position={[-.2,.35,0]} rotation={[walk,0,0]}><boxGeometry args={[.27,.72,.32]}/><meshStandardMaterial color="#263b58"/></mesh>
    <mesh castShadow position={[.2,.35,0]} rotation={[-walk,0,0]}><boxGeometry args={[.27,.72,.32]}/><meshStandardMaterial color="#263b58"/></mesh>
    <mesh castShadow position={[-.2,-.04,.1]}><boxGeometry args={[.34,.16,.48]}/><meshStandardMaterial color="#f5f0e8"/></mesh>
    <mesh castShadow position={[.2,-.04,.1]}><boxGeometry args={[.34,.16,.48]}/><meshStandardMaterial color="#f5f0e8"/></mesh>
  </group>;
};

const Palm: React.FC<{x:number;z:number;scale?:number}> = ({x,z,scale=1}) => <group position={[x,0,z]} scale={scale}>
  <mesh castShadow position={[0,1.55,0]} rotation={[0,0,-.06]}><cylinderGeometry args={[.13,.2,3.1,8]}/><meshStandardMaterial color="#80553a"/></mesh>
  {Array.from({length:7}).map((_,i)=><mesh key={i} castShadow position={[Math.cos(i*Math.PI*2/7)*.7,3.03+Math.sin(i*2.4)*.15,Math.sin(i*Math.PI*2/7)*.7]} rotation={[0,0,Math.cos(i*2.1)*.35]}><boxGeometry args={[1.45,.08,.24]}/><meshStandardMaterial color={i%2?"#277e55":"#39945d"}/></mesh>)}
</group>;

const Storefront: React.FC<{x:number;z:number;night:boolean}> = ({x,z,night}) => <group position={[x,0,z]}>
  <mesh castShadow receiveShadow position={[0,2.3,0]}><boxGeometry args={[4.6,4.6,1.3]}/><meshStandardMaterial color="#e8c98b" roughness={.9}/></mesh>
  <mesh castShadow position={[0,4.75,.02]}><boxGeometry args={[4.9,.22,1.5]}/><meshStandardMaterial color="#2c5b65"/></mesh>
  <mesh position={[-1.05,2.45,.68]}><boxGeometry args={[1.25,1.75,.06]}/><meshStandardMaterial color={night?"#f7c96a":"#8ed9e8"} emissive={night?"#f7a33c":"#000000"} emissiveIntensity={night?.55:0}/></mesh>
  <mesh position={[1.05,2.45,.68]}><boxGeometry args={[1.25,1.75,.06]}/><meshStandardMaterial color={night?"#f7c96a":"#8ed9e8"} emissive={night?"#f7a33c":"#000000"} emissiveIntensity={night?.55:0}/></mesh>
  <mesh castShadow position={[0,1.35,.72]}><boxGeometry args={[.82,2.3,.12]}/><meshStandardMaterial color="#a75b3d"/></mesh>
  <mesh position={[0,3.75,.77]}><boxGeometry args={[2.5,.38,.08]}/><meshStandardMaterial color="#f5e5bc" emissive={night?"#f4ae4c":"#000000"} emissiveIntensity={night?.4:0}/></mesh>
</group>;

const SceneWorld: React.FC<{frame:number;scene:number}> = ({frame,scene}) => {
  const night = scene===3;
  const warm = scene===2 || night;
  return <group>
    <color attach="background" args={[night?"#171b43":warm?"#f1a66c":"#8cc8f3"]}/>
    <fog attach="fog" args={[night?"#22254a":warm?"#f1b18a":"#a8d7ed",12,36]}/>
    <ambientLight intensity={night?.45:1.15}/>
    <directionalLight castShadow position={[-5,10,7]} intensity={night?1.25:2.1} color={night?"#a8baff":"#fff0d8"} shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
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
    <Character x={1.2} color="#57b7a5" hair="#322a3b" shirt="#36a18e" frame={frame+9} scale={.95}/>
  </group>;
};

export const InThisTown: React.FC = () => {
  const frame=useCurrentFrame();
  const scene = frame<300?0:frame<600?1:frame<900?2:3;
  const localFrame = frame%300;
  const zoom = interpolate(localFrame,[0,300],[1,1.1],clamp);
  const fade = interpolate(frame,[0,18,1182,1200],[0,1,1,0],clamp);
  return <AbsoluteFill style={{backgroundColor:"#101426"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,3.1,13.5],fov:34}} shadows>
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
