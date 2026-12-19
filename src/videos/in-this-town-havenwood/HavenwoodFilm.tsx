import React, {useEffect, useMemo} from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useFrame, useThree} from "@react-three/fiber";
import * as THREE from "three";
import {EffectComposer} from "@react-three/postprocessing";
import {BloomEffect, ToneMappingEffect, ToneMappingMode} from "postprocessing";
import {InkPass, noInkFallback} from "./engine/ink";
import {LensBlur, GrainEffect} from "./engine/lensblur";
import {GradeEffect, GRADES} from "./engine/grade";
import {stoneHD, beamHD, roofHD, grassHD, cobbleHD} from "./engine/paint";
import {HeroRig} from "./HeroCharacter";

const lerp=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

const TownCamera:React.FC=()=>{
  const frame=useCurrentFrame();
  const {camera}=useThree();
  const positionPath=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,4.8,19),
    new THREE.Vector3(0,5.4,21),
    new THREE.Vector3(0,6.4,25),
    new THREE.Vector3(0,7.2,29)
  ]),[]);
  const targetPath=useMemo(()=>new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,2.4,6),
    new THREE.Vector3(0,2.8,5),
    new THREE.Vector3(0,3.4,4),
    new THREE.Vector3(0,4.0,3)
  ]),[]);
  useFrame(()=>{
    // Slow, restrained dolly-back: keep the hero centered while revealing the street.
    const progress=THREE.MathUtils.smoothstep(frame,0,359);
    const p=positionPath.getPointAt(progress);
    const target=targetPath.getPointAt(progress);
    const settle=Math.sin(progress*Math.PI);
    p.x+=Math.sin(frame*.018)*.08*settle;
    p.y+=Math.sin(frame*.012)*.035;
    camera.position.copy(p);
    camera.lookAt(target);
    if(camera instanceof THREE.PerspectiveCamera){
      camera.fov=THREE.MathUtils.lerp(43,47,progress);
      camera.updateProjectionMatrix();
    }
  });
  return null;
};

const Building:React.FC<{x:number;z:number;w:number;h:number;color:string;name?:string;frame:number}> = ({x,z,w,h,color,name})=>{
  const wall=useMemo(()=>stoneHD("havenwood-wall-"+color,[color,"#d5c5a8","#bca98c",color]),[color]);
  const timber=useMemo(()=>beamHD(),[]);
  const roof=useMemo(()=>roofHD("#493f3b"),[]);
  return <group position={[x,0,z]}>
    <mesh castShadow receiveShadow position={[0,h/2,0]}>
      <boxGeometry args={[w,h,5]}/>
      <meshStandardMaterial map={wall} color={color} roughness={.94}/>
    </mesh>
    <mesh castShadow position={[0,h+.18,0]}>
      <boxGeometry args={[w+.5,.38,5.3]}/>
      <meshStandardMaterial map={timber} color="#594332" roughness={.86}/>
    </mesh>
    <mesh castShadow position={[0,.14,0]} receiveShadow>
      <boxGeometry args={[w+.38,.28,5.35]}/>
      <meshStandardMaterial color="#796957" roughness={1}/>
    </mesh>
    <mesh castShadow position={[0,h+.48,0]}>
      <boxGeometry args={[w+.7,.22,5.5]}/>
      <meshStandardMaterial map={roof} roughness={.92}/>
    </mesh>
    {/* Pitched roof planes, ridge cap and exposed corner timbers give each shop a crafted silhouette. */}
    {[-1,1].map(s=><mesh key={"roof-slope"+s} castShadow position={[s*w*.235,h+.72,0]} rotation={[0,0,-s*.38]}>
      <boxGeometry args={[w*.56,.18,5.72]}/>
      <meshStandardMaterial map={roof} color="#51433b" roughness={.94}/>
    </mesh>)}
    <mesh castShadow position={[0,h+.91,0]}>
      <boxGeometry args={[.2,.18,5.82]}/>
      <meshStandardMaterial map={timber} color="#4b3930" roughness={.9}/>
    </mesh>
    {[-1,1].map(s=><mesh key={"corner"+s} castShadow position={[s*(w/2-.16),h*.5,2.57]}>
      <boxGeometry args={[.24,h,.2]}/>
      <meshStandardMaterial map={timber} color="#604735" roughness={.9}/>
    </mesh>)}
    {/* Deep-set shop windows, timber mullions and a projecting awning add facade depth. */}
    {[-1,1].map((s)=><group key={"window"+s} position={[s*w*.27,h*.53,2.57]}>
      <mesh castShadow><boxGeometry args={[w*.29,h*.31,.12]}/><meshStandardMaterial color="#493f37" roughness={.88}/></mesh>
      <mesh position={[0,0,.075]}><boxGeometry args={[w*.255,h*.275,.035]}/><meshStandardMaterial color="#83a6aa" metalness={.08} roughness={.28} emissive="#9ab9b5" emissiveIntensity={.12}/></mesh>
      <mesh position={[0,0,.105]}><boxGeometry args={[.07,h*.28,.04]}/><meshStandardMaterial map={timber}/></mesh>
      <mesh castShadow position={[0,h*.155,.12]}><boxGeometry args={[w*.30,.12,.18]}/><meshStandardMaterial map={timber} color="#594332" roughness={.9}/></mesh>
      <mesh castShadow position={[0,-h*.155,.12]}><boxGeometry args={[w*.30,.14,.2]}/><meshStandardMaterial map={timber} color="#594332" roughness={.9}/></mesh>
    </group>)}
    <mesh castShadow position={[0,h*.37,2.95]}>
      <boxGeometry args={[w*.76,.22,.85]}/>
      <meshStandardMaterial color="#6d5140" roughness={.9}/>
    </mesh>
    {[-1,1].map(s=><mesh key={"post"+s} castShadow position={[s*w*.39,h*.18,2.94]}>
      <boxGeometry args={[.13,h*.36,.14]}/><meshStandardMaterial map={timber}/>
    </mesh>)}
    {[-1,1].map((s)=> <mesh key={s} castShadow position={[s*w*.25,h*.55,2.53]}>
      <boxGeometry args={[w*.24,h*.28,.08]}/>
      <meshStandardMaterial color="#d9c6a2" roughness={.3} metalness={.05} emissive="#d99a3f" emissiveIntensity={.08}/>
    </mesh>)}
    <mesh position={[0,h*.25,2.55]}>
      <boxGeometry args={[w*.26,h*.42,.09]}/>
      <meshStandardMaterial map={timber} color="#624b3e" roughness={.86}/>
    </mesh>
    {name&&<group position={[0,h+.43,2.67]}>
      <mesh><boxGeometry args={[w*.66,.48,.08]}/><meshStandardMaterial color="#315b58" roughness={.72}/></mesh>
    </group>}
  </group>;
};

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
  const textures=useMemo(()=>({grass:grassHD(),cobble:cobbleHD()}),[]);
  const shelterTimber=useMemo(()=>beamHD(),[]);
  const shelterRoof=useMemo(()=>roofHD("#b8644f"),[]);
  const shelterStone=useMemo(()=>stoneHD("havenwood-shelter-stone",["#d7cbbb","#c9bca9","#e1d5c4","#bfb19e"],"#998d7e"),[]);
  const shelterGable=useMemo(()=>{const shape=new THREE.Shape();shape.moveTo(-5.1,0);shape.lineTo(5.1,0);shape.lineTo(0,1.5);shape.closePath();return shape;},[]);
  return <group>
    <ambientLight intensity={.62}/>
    <directionalLight castShadow position={[-10,22,8]} intensity={2.45} color="#ffe6c7" shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-near={.5} shadow-camera-far={90} shadow-camera-left={-32} shadow-camera-right={32} shadow-camera-top={32} shadow-camera-bottom={-32} shadow-bias={-.00025} shadow-normalBias={.018}/>
    <hemisphereLight args={["#b9d9ed","#71835d",.7]}/>
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-.08,0]}><planeGeometry args={[150,150]}/><meshStandardMaterial map={textures.grass} color="#a3b28a" roughness={1}/></mesh>
    {/* Subtle atmospheric shafts from the morning sun */}
    <group position={[-5,7,-9]} rotation={[0,0,-.22]}>
      <mesh><coneGeometry args={[2.2,12,24,1,true]}/><meshBasicMaterial color="#fff0d5" transparent opacity={.045} side={THREE.DoubleSide} depthWrite={false}/></mesh>
    </group>
    <group position={[8,6,-14]} rotation={[0,0,.2]}>
      <mesh><coneGeometry args={[1.6,10,24,1,true]}/><meshBasicMaterial color="#dcecff" transparent opacity={.035} side={THREE.DoubleSide} depthWrite={false}/></mesh>
    </group>
    {/* Main Street roadway and sidewalks */}
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,.01,0]}><planeGeometry args={[12,100]}/><meshStandardMaterial color="#55595a" roughness={1}/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[-8,.02,0]}><planeGeometry args={[4,100]}/><meshStandardMaterial map={textures.cobble} color="#c9c4b6" roughness={.95}/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[8,.02,0]}><planeGeometry args={[4,100]}/><meshStandardMaterial map={textures.cobble} color="#c9c4b6" roughness={.95}/></mesh>
    {/* Curbs and regularly spaced paving joints make the street feel built, not empty. */}
    {[-1,1].map(s=><mesh key={"curb"+s} castShadow position={[s*6.05,.16,0]}>
      <boxGeometry args={[.22,.28,100]}/><meshStandardMaterial color="#aaa596" roughness={1}/>
    </mesh>)}
    {Array.from({length:12},(_,i)=><mesh key={"joint"+i} rotation={[-Math.PI/2,0,0]} position={[0,.026,-38+i*7]}>
      <planeGeometry args={[11.8,.045]}/><meshBasicMaterial color="#343b3a" transparent opacity={.28}/>
    </mesh>)}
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
    {/* Elevated community shelter on a sloped, terraced hill. The hill is a broad frustum, not a flattened log-shaped sphere. */}
    <group position={[2,0,-38]}>
      <mesh castShadow receiveShadow position={[0,3.1,-4.5]}>
        <cylinderGeometry args={[8.2,15.5,6.2,32,5]}/>
        <meshStandardMaterial map={textures.grass} color="#86a66d" roughness={1}/>
      </mesh>
      {/* Stone retaining course defines the level building pad and ties the platform into the hillside. */}
      <mesh castShadow receiveShadow position={[0,6.08,0]}>
        <boxGeometry args={[12.5,.42,9.5]}/>
        <meshStandardMaterial map={shelterStone} roughness={.96}/>
      </mesh>
      <mesh castShadow receiveShadow position={[0,6.34,0]}>
        <boxGeometry args={[12.2,.18,9.2]}/>
        <meshStandardMaterial color="#b6a995" roughness={.92}/>
      </mesh>
      {/* Two exposed front piers visibly carry the overhanging edge of the shelter platform. */}
      {[-1,1].map(s=><group key={"shelter-pier"+s} position={[s*5.35,0,4.15]}>
        <mesh castShadow receiveShadow position={[0,5.25,0]}>
          <boxGeometry args={[.62,2.1,.62]}/>
          <meshStandardMaterial map={shelterStone} roughness={.95}/>
        </mesh>
        <mesh castShadow position={[0,6.27,0]}>
          <boxGeometry args={[.86,.18,.86]}/>
          <meshStandardMaterial color="#b5a792" roughness={.9}/>
        </mesh>
      </group>)}
      {/* Raised timber-and-plaster shelter with a real entrance, framed windows and a pitched roof. */}
      <mesh castShadow receiveShadow position={[0,8.22,0]}>
        <boxGeometry args={[10.2,3.65,7]}/>
        <meshStandardMaterial color="#e9ddc8" roughness={.94}/>
      </mesh>
      <mesh castShadow position={[0,6.62,0]}>
        <boxGeometry args={[10.55,.28,7.3]}/>
        <meshStandardMaterial map={shelterStone} roughness={.95}/>
      </mesh>
      {[-4.85,4.85].map(x=>[-3.25,3.25].map(z=><mesh key={"shelter-frame"+x+"-"+z} castShadow position={[x,8.25,z]}>
        <boxGeometry args={[.25,3.35,.25]}/>
        <meshStandardMaterial map={shelterTimber} color="#80583e" roughness={.9}/>
      </mesh>))}
      {/* Front window bays: recessed dark surrounds, blue glass, timber mullions, sills and lintels. */}
      {[-3.05,3.05].map(x=><group key={"shelter-window"+x} position={[x,8.45,3.57]}>
        <mesh castShadow><boxGeometry args={[1.9,1.72,.16]}/><meshStandardMaterial color="#59483e" roughness={.9}/></mesh>
        <mesh position={[0,0,.105]}><boxGeometry args={[1.62,1.45,.04]}/><meshStandardMaterial color="#8baeb8" roughness={.3} metalness={.06} emissive="#7c9eaa" emissiveIntensity={.08}/></mesh>
        <mesh position={[0,0,.14]}><boxGeometry args={[.09,1.48,.06]}/><meshStandardMaterial map={shelterTimber}/></mesh>
        <mesh position={[0,0,.14]}><boxGeometry args={[1.66,.08,.06]}/><meshStandardMaterial map={shelterTimber}/></mesh>
        <mesh castShadow position={[0,-.91,.16]}><boxGeometry args={[2.05,.16,.28]}/><meshStandardMaterial map={shelterStone}/></mesh>
        <mesh castShadow position={[0,.91,.16]}><boxGeometry args={[2.05,.14,.25]}/><meshStandardMaterial map={shelterTimber}/></mesh>
      </group>)}
      {/* Central double entry door with a proper frame, threshold and handles. */}
      <mesh castShadow position={[0,7.9,3.61]}>
        <boxGeometry args={[1.72,2.48,.18]}/>
        <meshStandardMaterial color="#654a37" roughness={.88}/>
      </mesh>
      {[-.78,.78].map(x=><mesh key={"door-leaf"+x} castShadow position={[x,7.92,3.72]}>
        <boxGeometry args={[.72,2.25,.08]}/>
        <meshStandardMaterial map={shelterTimber} color="#80583e" roughness={.9}/>
      </mesh>)}
      {[-.12,.12].map(x=><mesh key={"door-handle"+x} position={[x,7.9,3.79]}>
        <sphereGeometry args={[.055,10,8]}/>
        <meshStandardMaterial color="#c6a36b" metalness={.65} roughness={.35}/>
      </mesh>)}
      <mesh castShadow position={[0,6.72,3.95]}>
        <boxGeometry args={[2.25,.18,.72]}/>
        <meshStandardMaterial map={shelterStone}/>
      </mesh>
      {/* Gable ends close the roof volume instead of leaving a flat box under a floating cap. */}
      <mesh position={[0,10.045,3.52]}>
        <shapeGeometry args={[shelterGable]}/>
        <meshStandardMaterial color="#e9ddc8" roughness={.94} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[0,10.045,-3.52]} rotation={[0,Math.PI,0]}>
        <shapeGeometry args={[shelterGable]}/>
        <meshStandardMaterial color="#e9ddc8" roughness={.94} side={THREE.DoubleSide}/>
      </mesh>
      {/* Two pitched roof planes meet at a continuous ridge; fascia and ridge caps finish the silhouette. */}
      {[-1,1].map(s=><mesh key={"shelter-roof"+s} castShadow receiveShadow position={[0,10.78,s*1.78]} rotation={[s*.39,0,0]}>
        <boxGeometry args={[11.05,.24,4.45]}/>
        <meshStandardMaterial map={shelterRoof} side={THREE.DoubleSide} roughness={.9}/>
      </mesh>)}
      <mesh castShadow position={[0,11.62,0]}>
        <boxGeometry args={[11.2,.24,.3]}/>
        <meshStandardMaterial map={shelterTimber} color="#694936" roughness={.9}/>
      </mesh>
      {[-1,1].map(s=><mesh key={"shelter-eave"+s} castShadow position={[0,9.96,s*3.65]}>
        <boxGeometry args={[11.2,.24,.24]}/>
        <meshStandardMaterial map={shelterTimber} color="#694936" roughness={.9}/>
      </mesh>)}
      {/* Covered front porch with side guardrails; the central stair remains clear. */}
      {[-1,1].map(s=><group key={"porch-rail"+s} position={[s*5.55,0,5.15]}>
        {Array.from({length:3},(_,i)=><mesh key={"rail-post"+i} castShadow position={[0,6.98,4.25+i*.78]}>
          <boxGeometry args={[.16,.9,.16]}/>
          <meshStandardMaterial map={shelterTimber}/>
        </mesh>)}
        <mesh castShadow position={[0,7.36,5.03]}>
          <boxGeometry args={[.16,.14,2.25]}/>
          <meshStandardMaterial map={shelterTimber}/>
        </mesh>
        <mesh castShadow position={[0,6.72,5.03]}>
          <boxGeometry args={[.13,.12,2.25]}/>
          <meshStandardMaterial map={shelterTimber}/>
        </mesh>
      </group>)}
      {/* Stair treads descend continuously from the porch to the hillside path. */}
      <group>
        {Array.from({length:9},(_,i)=><mesh key={"shelter-step"+i} castShadow receiveShadow position={[0,6.36-i*.69,4.8+i*.72]}>
          <boxGeometry args={[3.5,.18,.78]}/>
          <meshStandardMaterial map={shelterStone} roughness={.96}/>
        </mesh>)}
      </group>
      <mesh castShadow receiveShadow position={[0,.12,11.55]}>
        <boxGeometry args={[4.2,.22,1.8]}/>
        <meshStandardMaterial map={shelterStone} roughness={.96}/>
      </mesh>
    </group>
    {/* Park corner, bench and trees */}
    <group position={[-17,0,18]}>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,.03,0]}><circleGeometry args={[10,32]}/><meshStandardMaterial map={textures.grass} color="#91a878" roughness={1}/></mesh>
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
    {/* Keep the foreground street clear so the hero and architecture remain the visual focus. */}
    {/* Hero foreground */}
    <group position={[0,0,6]} scale={1.05}>
      <HeroRig frame={frame} turntable={false}/>
    </group>
    {/* Fine drifting dust motes in the morning light */}
    {Array.from({length:34},(_,i)=><mesh key={"mote"+i} position={[Math.sin(i*12.989+frame*.006)*13,1.2+(i%7)*.62,Math.cos(i*7.31+frame*.004)*18-5]}>
      <sphereGeometry args={[.025+(i%3)*.009,6,6]}/><meshBasicMaterial color="#fff0cf" transparent opacity={.18} depthWrite={false}/>
    </mesh>)}
    {/* A few parked cars */}
    {[-1,1].map((s,i)=><group key={s} position={[s*5.5,.55,12+i*7]}><mesh castShadow><boxGeometry args={[2.2,.8,3.8]}/><meshStandardMaterial color={i===0?"#66869a":"#b66d59"}/></mesh><mesh position={[0,.48,-.2]}><boxGeometry args={[1.65,.65,1.8]}/><meshStandardMaterial color="#a9c4cc" metalness={.1} roughness={.25}/></mesh></group>)}
    {/* Street lamps placed on the near sidewalks inside the portrait camera frame, with visible bases, curved arms and lantern housings. */}
    {[-1,1].map(s=><group key={"lamp"+s} position={[s*7.15,0,5.2]}>
      <mesh castShadow position={[0,.18,0]}><cylinderGeometry args={[.32,.38,.36,12]}/><meshStandardMaterial color="#55564f" metalness={.55} roughness={.48}/></mesh>
      <mesh castShadow position={[0,2.45,0]}><cylinderGeometry args={[.085,.13,4.55,10]}/><meshStandardMaterial color="#3f4947" metalness={.62} roughness={.4}/></mesh>
      <mesh castShadow position={[s*.42,4.72,0]} rotation={[0,0,-s*.32]}><cylinderGeometry args={[.075,.09,1.05,8]}/><meshStandardMaterial color="#3f4947" metalness={.62} roughness={.4}/></mesh>
      <mesh castShadow position={[s*.82,4.88,0]}><boxGeometry args={[.58,.18,.42]}/><meshStandardMaterial color="#394541" metalness={.55} roughness={.42}/></mesh>
      <mesh castShadow position={[s*.82,4.68,0]}><boxGeometry args={[.42,.22,.3]}/><meshStandardMaterial color="#f5dba5" emissive="#f2c778" emissiveIntensity={.65} transparent opacity={.94}/></mesh>
      <mesh position={[s*.82,4.54,0]}><boxGeometry args={[.5,.045,.36]}/><meshStandardMaterial color="#303b37" metalness={.45} roughness={.5}/></mesh>
      <pointLight position={[s*.82,4.55,0]} color="#ffe0a3" intensity={.45} distance={8} decay={2}/>
    </group>)}
  </group>;
};

const HavenwoodScene:React.FC<{frame:number}> = ({frame})=>{
  const {scene,camera}=useThree();
  const fx=useMemo(()=>{
    const ink=new InkPass(scene,camera as THREE.PerspectiveCamera,{strength:.58,widthNear:3.2,widthFar:1.9,creaseScale:.72,farOpacity:.72,fadeNear:75,fadeFar:180});
    const lens=new LensBlur({maxCoC:10,nearScale:1.05});
    const bloom=new BloomEffect({intensity:.20,luminanceThreshold:.88,luminanceSmoothing:.18,mipmapBlur:true});
    const tone=new ToneMappingEffect({mode:ToneMappingMode.NEUTRAL});
    const grade=new GradeEffect(GRADES.day,.30);
    const grain=new GrainEffect({amount:.006,cellPx:1.5});
    return {ink,lens,bloom,tone,grade,grain};
  },[camera,scene]);
  useEffect(()=>()=>{fx.ink.dispose();fx.lens.dispose();fx.bloom.dispose();fx.tone.dispose();fx.grade.dispose();fx.grain.dispose();},[fx]);
  fx.grain.seed=frame;
  fx.lens.focus=9.5;
  fx.lens.cInf=1.2;
  noInkFallback(scene);
  return <>
    <color attach="background" args={["#b8c9c8"]}/>
    <fog attach="fog" args={["#b8c9c8",28,105]}/>
    <HavenwoodWorld/>
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null}/>
      <primitive object={fx.lens.pre} dispose={null}/>
      <primitive object={fx.lens.main} dispose={null}/>
      <primitive object={fx.bloom} dispose={null}/>
      <primitive object={fx.tone} dispose={null}/>
      <primitive object={fx.grade} dispose={null}/>
      <primitive object={fx.grain} dispose={null}/>
    </EffectComposer>
  </>;
};

export const HavenwoodFilmPreview:React.FC=()=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:"#b8c6c4"}}>
    <ThreeCanvas width={1080} height={1920} camera={{position:[0,3.8,14.5],fov:46,near:.1,far:180}} shadows gl={{antialias:true,powerPreference:"high-performance"}}>
      <TownCamera/>
      <HavenwoodScene frame={frame}/>
    </ThreeCanvas>
    <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:210,pointerEvents:"none"}}>
      <div style={{fontFamily:"Arial,sans-serif",fontWeight:800,letterSpacing:2,color:"white",fontSize:42,textShadow:"0 2px 7px rgba(0,0,0,.85)"}}>
        {frame<108?"HAVENWOOD":frame<216?"A PEACEFUL MORNING":frame<312?"NEIGHBORS LOOK AFTER ONE ANOTHER":""}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
