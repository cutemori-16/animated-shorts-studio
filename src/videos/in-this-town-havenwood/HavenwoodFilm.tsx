import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useFrame, useThree} from "@react-three/fiber";
import * as THREE from "three";
import {HeroRig} from "./HeroCharacter";

const lerp=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

const TownCamera:React.FC=()=>{
  const frame=useCurrentFrame();
  const {camera}=useThree();
  useFrame(()=>{
    const t=Math.min(1,Math.max(0,frame/360));
    const p=new THREE.Vector3(
      lerp(frame,0,108,0,0),
      lerp(frame,0,108,4.2,16),
      lerp(frame,0,108,10,22)
    );
    const target=new THREE.Vector3(
      lerp(frame,0,108,0,0),
      lerp(frame,0,108,2.3,0),
      lerp(frame,0,108,0,-1)
    );
    if(frame>108){
      p.set(lerp(frame,108,216,0,-7),lerp(frame,108,216,16,6),lerp(frame,108,216,22,15));
      target.set(lerp(frame,108,216,0,-1),1.3,lerp(frame,108,216,-1,0));
    }
    if(frame>216){
      p.set(lerp(frame,216,360,-7,-2),6,lerp(frame,216,360,15,12));
      target.set(lerp(frame,216,360,-1,1),1.3,0);
    }
    camera.position.copy(p);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  });
  return null;
};

const Building:React.FC<{x:number;z:number;w:number;h:number;color:string;name?:string;frame:number}> = ({x,z,w,h,color,name,frame})=>(
  <group position={[x,0,z]}>
    <mesh castShadow receiveShadow position={[0,h/2,0]}><boxGeometry args={[w,h,5]}/><meshStandardMaterial color={color} roughness={.9}/></mesh>
    <mesh castShadow position={[0,h+.18,0]}><boxGeometry args={[w+.35,.36,5.25]}/><meshStandardMaterial color="#493f3b"/></mesh>
    {[-1,1].map((s)=> <mesh key={s} position={[s*w*.25,h*.55,2.53]}><boxGeometry args={[w*.24,h*.28,.08]}/><meshStandardMaterial color="#f3c879" emissive="#d99a3f" emissiveIntensity={.16}/></mesh>)}
    <mesh position={[0,h*.25,2.55]}><boxGeometry args={[w*.26,h*.42,.09]}/><meshStandardMaterial color="#624b3e"/></mesh>
    {name&&<group position={[0,h+.43,2.67]}><mesh><boxGeometry args={[w*.66,.48,.08]}/><meshStandardMaterial color="#315b58"/></mesh></group>}
  </group>
);

const Person:React.FC<{x:number;z:number;color:string;scale?:number;walk?:number}> = ({x,z,color,scale=1,walk=0})=>(
  <group position={[x,0,z]} scale={scale}>
    <mesh castShadow position={[0,1.25,0]}><boxGeometry args={[.48,.65,.34]}/><meshStandardMaterial color={color}/></mesh>
    <mesh castShadow position={[0,1.82,0]}><boxGeometry args={[.48,.48,.42]}/><meshStandardMaterial color="#e7c7a7"/></mesh>
    <mesh position={[0,2.08,0]}><boxGeometry args={[.5,.12,.44]}/><meshStandardMaterial color="#66513d"/></mesh>
    <mesh castShadow position={[-.16,.42,.02]} rotation={[0,0,Math.sin(walk)*.08]}><boxGeometry args={[.17,.78,.2]}/><meshStandardMaterial color="#384c62"/></mesh>
    <mesh castShadow position={[.16,.42,.02]} rotation={[0,0,-Math.sin(walk)*.08]}><boxGeometry args={[.17,.78,.2]}/><meshStandardMaterial color="#384c62"/></mesh>
  </group>
);

const HavenwoodWorld:React.FC=()=>{
  const frame=useCurrentFrame();
  const walk=frame/18;
  return <group>
    <ambientLight intensity={.75}/>
    <directionalLight castShadow position={[-10,18,8]} intensity={2.1} color="#ffe0b0"/>
    <hemisphereLight args={["#b9d9ed","#71835d",.7]}/>
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-.08,0]}><planeGeometry args={[150,150]}/><meshStandardMaterial color="#789269"/></mesh>
    {/* Main Street roadway and sidewalks */}
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,.01,0]}><planeGeometry args={[12,100]}/><meshStandardMaterial color="#55595a" roughness={1}/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-8,.02,0]}><planeGeometry args={[4,100]}/><meshStandardMaterial color="#c9c4b6"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[8,.02,0]}><planeGeometry args={[4,100]}/><meshStandardMaterial color="#c9c4b6"/></mesh>
    {[-2,2].map(x=><mesh key={x} rotation={[-Math.PI/2,0,0]} position={[x,.025,0]}><planeGeometry args={[.12,100]}/><meshStandardMaterial color="#e7d9a8"/></mesh>)}
    {/* Warm shopfronts */}
    <Building x={-13} z={-4} w={8} h={6} color="#c58b69" name="BAKERY" frame={frame}/>
    <Building x={13} z={-7} w={8} h={7} color="#8caaa0" name="MARKET" frame={frame}/>
    <Building x={-13} z={10} w={8} h={5} color="#d6b77e" name="FLOWERS" frame={frame}/>
    <Building x={13} z={13} w={8} h={6} color="#b67d72" name="CAFE" frame={frame}/>
    {/* Distant green hills and river */}
    <mesh position={[-28,3,-28]} scale={[18,7,9]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#718d68"/></mesh>
    <mesh position={[27,4,-33]} scale={[20,9,10]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#849b73"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.03,-43]}><planeGeometry args={[22,70]}/><meshStandardMaterial color="#6097a3" roughness={.28}/></mesh>
    {/* Elevated community shelter visible on the hill */}
    <group position={[2,9,-38]}>
      <mesh castShadow position={[0,2,0]}><boxGeometry args={[10,4,7]}/><meshStandardMaterial color="#e7d7bd"/></mesh>
      <mesh position={[0,4.2,0]}><coneGeometry args={[6,.9,4]}/><meshStandardMaterial color="#7c6554"/></mesh>
      <mesh position={[0,2,3.56]}><boxGeometry args={[2.4,2.5,.08]}/><meshStandardMaterial color="#e6b968" emissive="#c58c40" emissiveIntensity={.2}/></mesh>
    </group>
    {/* Park corner, bench and trees */}
    <group position={[-17,0,18]}>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,.03,0]}><circleGeometry args={[10,32]}/><meshStandardMaterial color="#8da878"/></mesh>
      {[-7,7].map((x)=><group key={x} position={[x,0,-4]}><mesh castShadow position={[0,2,0]}><cylinderGeometry args={[.25,.38,4,8]}/><meshStandardMaterial color="#72533c"/></mesh><mesh castShadow position={[0,5,0]}><sphereGeometry args={[2.3,16,12]}/><meshStandardMaterial color="#5e8058"/></mesh></group>)}
      <mesh castShadow position={[0,.75,2]}><boxGeometry args={[3,.25,.7]}/><meshStandardMaterial color="#805c42"/></mesh>
      <mesh castShadow position={[0,1.3,1.7]}><boxGeometry args={[3,.9,.22]}/><meshStandardMaterial color="#805c42"/></mesh>
    </group>
    {/* Residents and children at the park */}
    <Person x={-16} z={19} color="#a66b54" scale={.92}/>
    <Person x={-12} z={18} color="#d8b46c" scale={.9}/>
    <Person x={-19} z={23} color="#6c8ca4" scale={.72} walk={walk}/>
    <Person x={-15} z={24} color="#bd7d87" scale={.72} walk={walk+1}/>
    <Person x={-10} z={23} color="#7c9c78" scale={.72} walk={walk+2}/>
    {/* Street pedestrians */}
    <Person x={-7} z={-1} color="#7b9a83" scale={.9} walk={walk}/>
    <Person x={7} z={3} color="#a77c9a" scale={.9} walk={walk+1}/>
    {/* Hero foreground */}
    <group position={[0,0,6]} scale={1.05}>
      <HeroRig frame={frame} turntable={false}/>
    </group>
    {/* A few parked cars */}
    {[-1,1].map((s,i)=><group key={s} position={[s*5.5,.55,12+i*7]}><mesh castShadow><boxGeometry args={[2.2,.8,3.8]}/><meshStandardMaterial color={i===0?"#66869a":"#b66d59"}/></mesh><mesh position={[0,.48,-.2]}><boxGeometry args={[1.65,.65,1.8]}/><meshStandardMaterial color="#a9c4cc" metalness={.1} roughness={.25}/></mesh></group>)}
    {/* Distant street lamps */}
    {[-1,1].map(s=><group key={s} position={[s*10,0,-10]}><mesh position={[0,3,0]}><cylinderGeometry args={[.09,.12,6,8]}/><meshStandardMaterial color="#484b47"/></mesh><mesh position={[0,6,0]}><sphereGeometry args={[.25,12,8]}/><meshStandardMaterial color="#f8d99b" emissive="#f2c778" emissiveIntensity={.8}/></mesh></group>)}
  </group>;
};

export const HavenwoodFilmPreview:React.FC=()=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:"#b8c6c4"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,4.2,10],fov:60}} shadows>
      <TownCamera/>
      <HavenwoodWorld/>
    </ThreeCanvas>
    <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:210,pointerEvents:"none"}}>
      <div style={{fontFamily:"Arial,sans-serif",fontWeight:800,letterSpacing:2,color:"white",fontSize:42,textShadow:"0 2px 7px rgba(0,0,0,.85)"}}>
        {frame<108?"HAVENWOOD":frame<216?"A PEACEFUL MORNING":frame<312?"NEIGHBORS LOOK AFTER ONE ANOTHER":""}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
