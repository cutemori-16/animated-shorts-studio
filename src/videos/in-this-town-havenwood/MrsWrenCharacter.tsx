import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";

/** Mrs. Wren — recurring Havenwood elder, R6 proportions and original geometry. */
const MrsWrenRig: React.FC<{frame:number}> = ({frame}) => {
  const bob=Math.sin(frame*.045)*.025;
  return <group position={[0,bob,0]} rotation={[0,Math.sin(frame*.012)*.10,0]}>
    {/* Long brown skirt */}
    <mesh castShadow position={[0,1.12,0]}>
      <boxGeometry args={[1.0,1.38,.62]}/>
      <meshStandardMaterial color="#76513d" roughness={.96}/>
    </mesh>
    <mesh position={[0,.43,0]}>
      <boxGeometry args={[1.02,.12,.64]}/>
      <meshStandardMaterial color="#604331" roughness={.98}/>
    </mesh>
    {/* Shoes */}
    {[-1,1].map(s=><mesh key={"shoe"+s} castShadow position={[s*.25,.20,.12]}>
      <boxGeometry args={[.42,.25,.62]}/>
      <meshStandardMaterial color="#49362d" roughness={.9}/>
    </mesh>)}
    {/* Cream blouse and lavender cardigan */}
    <mesh castShadow position={[0,2.23,0]}>
      <boxGeometry args={[1.02,1.08,.58]}/>
      <meshStandardMaterial color="#eee5d4" roughness={.92}/>
    </mesh>
    <mesh castShadow position={[-.37,2.23,.035]}>
      <boxGeometry args={[.30,1.13,.64]}/>
      <meshStandardMaterial color="#a78bbd" roughness={.92}/>
    </mesh>
    <mesh castShadow position={[.37,2.23,.035]}>
      <boxGeometry args={[.30,1.13,.64]}/>
      <meshStandardMaterial color="#a78bbd" roughness={.92}/>
    </mesh>
    <mesh position={[0,1.72,.32]}>
      <boxGeometry args={[.08,.10,.025]}/>
      <meshStandardMaterial color="#8b719e" roughness={.8}/>
    </mesh>
    <mesh position={[0,2.43,.318]}>
      <boxGeometry args={[.10,.12,.025]}/>
      <meshStandardMaterial color="#8b719e" roughness={.8}/>
    </mesh>
    {/* Arms and hands */}
    {[-1,1].map(s=><group key={"arm"+s} position={[s*.67,2.42,0]} rotation={[0,0,-s*.05]}>
      <mesh castShadow position={[0,-.42,0]}>
        <boxGeometry args={[.28,.85,.38]}/>
        <meshStandardMaterial color="#a78bbd" roughness={.92}/>
      </mesh>
      <mesh castShadow position={[0,-.90,.02]}>
        <boxGeometry args={[.26,.18,.36]}/>
        <meshStandardMaterial color="#e5d4c0" roughness={.9}/>
      </mesh>
    </group>)}
    {/* Head, gentle grandmother smile */}
    <group position={[0,3.25,0]}>
      <mesh castShadow>
        <boxGeometry args={[.94,.96,.84]}/>
        <meshStandardMaterial color="#e6d3bd" roughness={.82}/>
      </mesh>
      {[-1,1].map((s,i)=><group key={"eye"+s} position={[s*.20,.04,.43]}>
        <mesh><sphereGeometry args={[.055,12,10]}/><meshStandardMaterial color="#fffdf6"/></mesh>
        <mesh position={[0,0,.045]}><sphereGeometry args={[.028,10,8]}/><meshStandardMaterial color="#38343b"/></mesh>
      </group>)}
      <mesh position={[0,-.22,.438]}>
        <torusGeometry args={[.09,.018,8,16,Math.PI]}/>
        <meshStandardMaterial color="#925d60" roughness={.8}/>
      </mesh>
      {/* Grey hair cap and bun */}
      <mesh castShadow position={[0,.40,-.035]}>
        <boxGeometry args={[1.0,.26,.88]}/>
        <meshStandardMaterial color="#b9b9b5" roughness={.98}/>
      </mesh>
      <mesh castShadow position={[0,.49,-.48]}>
        <sphereGeometry args={[.22,16,12]}/>
        <meshStandardMaterial color="#a9aaa7" roughness={.98}/>
      </mesh>
      {[-.42,.42].map((s,i)=><mesh key={"curl"+i} castShadow position={[s,.17,.12]}>
        <sphereGeometry args={[.18,12,10]}/>
        <meshStandardMaterial color="#b9b9b5" roughness={.98}/>
      </mesh>)}
    </group>
    {/* Small brown shopping bag, carried at her left side */}
    <mesh castShadow position={[-.93,1.78,.04]}>
      <boxGeometry args={[.42,.50,.34]}/>
      <meshStandardMaterial color="#8b6243" roughness={.95}/>
    </mesh>
    <mesh position={[-.93,2.05,.04]}>
      <torusGeometry args={[.12,.025,8,16,Math.PI]}/>
      <meshStandardMaterial color="#65452f" roughness={.9}/>
    </mesh>
    {/* Walking cane, on her right */}
    <mesh castShadow position={[.94,1.17,.18]}>
      <cylinderGeometry args={[.035,.035,1.75,10]}/>
      <meshStandardMaterial color="#674a35" roughness={.8}/>
    </mesh>
    <mesh castShadow position={[.94,2.06,.18]}>
      <torusGeometry args={[.11,.035,8,16,Math.PI]}/>
      <meshStandardMaterial color="#674a35" roughness={.8}/>
    </mesh>
  </group>;
};

export const MrsWrenReview: React.FC = () => {
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:"linear-gradient(145deg,#f4f1e9 0%,#d9e0e0 100%)"}}>
    <div style={{position:"absolute",top:34,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",color:"#252b32",zIndex:2}}>
      <div style={{fontSize:34,fontWeight:900,letterSpacing:5}}>IN THIS TOWN</div>
      <div style={{fontSize:16,fontWeight:700,letterSpacing:3,marginTop:8,color:"#68747a"}}>MRS. WREN · HAVENWOOD SUPPORTING CAST</div>
    </div>
    <ThreeCanvas width={1920} height={1080} camera={{position:[0,2.25,8.4],fov:36}} shadows>
      <ambientLight intensity={1.25}/>
      <directionalLight castShadow position={[-4,8,6]} intensity={2.0} color="#fff0d0"/>
      <directionalLight position={[5,5,-3]} intensity={.75} color="#c7d9ff"/>
      <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-.15,0]}>
        <planeGeometry args={[30,30]}/>
        <meshStandardMaterial color="#e5e3dc" roughness={1}/>
      </mesh>
      <group position={[0,-1.72,0]}><MrsWrenRig frame={frame}/></group>
    </ThreeCanvas>
    <div style={{position:"absolute",bottom:30,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",fontSize:17,fontWeight:700,letterSpacing:2,color:"#46525a"}}>
      GREY HAIR BUN · LAVENDER CARDIGAN · CREAM BLOUSE · BROWN SKIRT · BAG · CANE
    </div>
  </AbsoluteFill>;
};
