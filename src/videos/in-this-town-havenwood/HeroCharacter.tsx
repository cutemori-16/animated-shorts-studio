import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";

/**
 * Havenwood hero — custom R6-proportioned block character.
 * Built from original geometry; no catalog assets or licensed character artwork.
 */
export const HeroRig: React.FC<{frame:number; turntable?:boolean}> = ({frame, turntable=true}) => {
  const turn = turntable ? interpolate(frame,[0,180],[0,Math.PI*2],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}) : 0;
  const bob = Math.sin(frame*.055)*.035;
  const blink = Math.sin(frame*.13) > .985 ? .18 : 1;
  return (
    <group position={[0,bob,0]} rotation={[0,turn,0]}>
      {/* Backpack body and shoulder straps */}
      <mesh castShadow position={[0,2.15,-.48]}>
        <boxGeometry args={[.92,1.12,.36]}/>
        <meshStandardMaterial color="#202329" roughness={.92}/>
      </mesh>
      <mesh castShadow position={[0,2.72,-.50]}>
        <boxGeometry args={[.64,.16,.38]}/>
        <meshStandardMaterial color="#343941" roughness={.88}/>
      </mesh>
      {[-1,1].map((s)=><mesh key={"strap"+s} castShadow position={[s*.37,2.66,.285]} rotation={[0,0,-s*.20]}>
        <boxGeometry args={[.13,1.45,.10]}/>
        <meshStandardMaterial color="#17191d" roughness={.8}/>
      </mesh>)}

      {/* Legs: classic R6 rectangular geometry */}
      {[-1,1].map((s)=>(
        <group key={"leg"+s} position={[s*.27,1.20,0]}>
          <mesh castShadow position={[0,-.50,0]}>
            <boxGeometry args={[.50,1.00,.56]}/>
            <meshStandardMaterial color="#42617f" roughness={.94}/>
          </mesh>
          <mesh position={[0,-.28,.285]}>
            <boxGeometry args={[.49,.055,.018]}/>
            <meshStandardMaterial color="#7891a6" roughness={1}/>
          </mesh>
          <mesh castShadow position={[0,-1.04,.12]}>
            <boxGeometry args={[.52,.28,.78]}/>
            <meshStandardMaterial color="#68452f" roughness={.9}/>
          </mesh>
          <mesh position={[0,-1.13,.40]}>
            <boxGeometry args={[.43,.08,.025]}/>
            <meshStandardMaterial color="#8b6344" roughness={.9}/>
          </mesh>
        </group>
      ))}

      {/* White graphic T-shirt and hem */}
      <mesh castShadow position={[0,2.05,0]}>
        <boxGeometry args={[1.12,1.35,.62]}/>
        <meshStandardMaterial color="#f0eee8" roughness={.92}/>
      </mesh>
      <mesh position={[0,1.39,.015]}>
        <boxGeometry args={[1.10,.08,.625]}/>
        <meshStandardMaterial color="#dedbd3" roughness={.92}/>
      </mesh>
      {/* Original colorful chest emblem, deliberately not a licensed print */}
      <mesh position={[0,2.12,.319]} rotation={[0,0,.04]}>
        <boxGeometry args={[.48,.62,.025]}/>
        <meshStandardMaterial color="#d8c5a4" roughness={.9}/>
      </mesh>
      <mesh position={[0,2.25,.342]}>
        <torusGeometry args={[.15,.035,8,20]}/>
        <meshStandardMaterial color="#b85b8b" roughness={.8}/>
      </mesh>
      <mesh position={[0,2.05,.35]}>
        <boxGeometry args={[.24,.22,.035]}/>
        <meshStandardMaterial color="#4c91a4" roughness={.82}/>
      </mesh>
      <mesh position={[-.12,2.31,.35]}>
        <sphereGeometry args={[.065,12,10]}/>
        <meshStandardMaterial color="#e0ad45" roughness={.75}/>
      </mesh>
      <mesh position={[.13,1.91,.35]}>
        <sphereGeometry args={[.07,12,10]}/>
        <meshStandardMaterial color="#d77a48" roughness={.78}/>
      </mesh>

      {/* Belt, dark plaid waist band and brass buckle */}
      <mesh position={[0,1.43,.015]}>
        <boxGeometry args={[1.13,.17,.65]}/>
        <meshStandardMaterial color="#282a2b" roughness={.82}/>
      </mesh>
      <mesh position={[0,1.43,.354]}>
        <boxGeometry args={[.24,.17,.035]}/>
        <meshStandardMaterial color="#c39a51" metalness={.42} roughness={.48}/>
      </mesh>
      <mesh position={[0,1.43,.378]}>
        <boxGeometry args={[.12,.09,.02]}/>
        <meshStandardMaterial color="#292a29" roughness={.65}/>
      </mesh>

      {/* Block arms and pale hands */}
      {[-1,1].map((s)=>(
        <group key={"arm"+s} position={[s*.69,2.48,0]} rotation={[0,0,s*.035+Math.sin(frame*.045+s)*.025]}>
          <mesh castShadow position={[0,-.48,0]}>
            <boxGeometry args={[.52,.98,.58]}/>
            <meshStandardMaterial color="#e7d7c4" roughness={.88}/>
          </mesh>
          <mesh castShadow position={[0,-.99,.015]}>
            <boxGeometry args={[.50,.22,.56]}/>
            <meshStandardMaterial color="#e7d7c4" roughness={.88}/>
          </mesh>
        </group>
      ))}
      {/* Small dark-blue wrist accessory shown on the reference's right side */}
      <mesh castShadow position={[.96,1.88,.02]}>
        <boxGeometry args={[.22,.48,.28]}/>
        <meshStandardMaterial color="#182b53" roughness={.55}/>
      </mesh>
      <mesh position={[.96,1.91,.17]}>
        <boxGeometry args={[.13,.14,.025]}/>
        <meshStandardMaterial color="#4269a0" metalness={.25} roughness={.45}/>
      </mesh>

      {/* Head and ears */}
      <group position={[0,3.34,0]}>
        <mesh castShadow>
          <boxGeometry args={[1.08,1.02,.94]}/>
          <meshStandardMaterial color="#ead9c5" roughness={.78}/>
        </mesh>
        {[-1,1].map(s=><mesh key={"ear"+s} castShadow position={[s*.57,-.03,0]}>
          <boxGeometry args={[.16,.28,.36]}/>
          <meshStandardMaterial color="#ead9c5" roughness={.82}/>
        </mesh>)}

        {/* Messy blond hair: cap remains readable while locks frame the face */}
        <mesh castShadow position={[0,.40,-.015]}>
          <boxGeometry args={[1.12,.22,.96]}/>
          <meshStandardMaterial color="#e8cb37" roughness={.9}/>
        </mesh>
        {[-.43,-.28,-.12,.08,.27,.43].map((x,i)=>(
          <mesh key={"fringe"+i} castShadow position={[x,.22+(i%2)*.06,.46]} rotation={[0,0,(i-2.5)*.10]}>
            <boxGeometry args={[.16,.43+(i%3)*.08,.12]}/>
            <meshStandardMaterial color={i%2===0?"#f2d94c":"#d9b72d"} roughness={.88}/>
          </mesh>
        ))}
        {[-.52,.52].map((x,i)=>(
          <mesh key={"sidehair"+i} castShadow position={[x,-.02,.12]} rotation={[0,0,i===0?-.10:.10]}>
            <boxGeometry args={[.16,.64,.24]}/>
            <meshStandardMaterial color="#e7cb39" roughness={.9}/>
          </mesh>
        ))}

        {/* Bright friendly eyes, pupils and tiny highlights */}
        {[-.23,.23].map((x,i)=>(
          <group key={"eye"+i} position={[x,.02,.482]}>
            <mesh scale={[1,blink,1]}>
              <sphereGeometry args={[.105,16,12]}/>
              <meshStandardMaterial color="#fffdf6" roughness={.25}/>
            </mesh>
            <mesh position={[i===0?-.012:.012,0,.082]} scale={[1,blink,1]}>
              <sphereGeometry args={[.056,14,10]}/>
              <meshStandardMaterial color="#262b34" roughness={.3}/>
            </mesh>
            <mesh position={[-.022,.035,.125]}>
              <sphereGeometry args={[.019,8,8]}/>
              <meshBasicMaterial color="#ffffff"/>
            </mesh>
          </group>
        ))}
        {/* Open cheerful mouth with a small tongue */}
        <mesh position={[0,-.25,.488]}>
          <boxGeometry args={[.20,.12,.035]}/>
          <meshStandardMaterial color="#37252a" roughness={.7}/>
        </mesh>
        <mesh position={[0,-.294,.512]}>
          <boxGeometry args={[.105,.045,.018]}/>
          <meshStandardMaterial color="#d96e7b" roughness={.8}/>
        </mesh>

        {/* Yellow baseball cap, brim and original simple badge */}
        <mesh castShadow position={[0,.56,-.015]}>
          <sphereGeometry args={[.61,24,16,0,Math.PI*2,0,Math.PI*.55]}/>
          <meshStandardMaterial color="#e8ca24" roughness={.62}/>
        </mesh>
        <mesh castShadow position={[0,.48,.17]}>
          <boxGeometry args={[1.15,.13,.98]}/>
          <meshStandardMaterial color="#e6c51d" roughness={.6}/>
        </mesh>
        <mesh castShadow position={[0,.39,.54]} rotation={[-.04,0,0]}>
          <boxGeometry args={[1.12,.09,.46]}/>
          <meshStandardMaterial color="#f0d12b" roughness={.58}/>
        </mesh>
        <mesh position={[0,.61,.49]}>
          <circleGeometry args={[.19,24]}/>
          <meshStandardMaterial color="#b99b19" roughness={.72}/>
        </mesh>
        <mesh position={[0,.61,.505]}>
          <torusGeometry args={[.125,.025,8,20]}/>
          <meshStandardMaterial color="#4a4328" roughness={.8}/>
        </mesh>
        <mesh position={[0,.61,.526]}>
          <circleGeometry args={[.055,16]}/>
          <meshStandardMaterial color="#4a4328" roughness={.8}/>
        </mesh>
      </group>
    </group>
  );
};

export const HeroModelReview: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background:"linear-gradient(145deg,#f4f1e9 0%,#d9e0e0 100%)"}}>
      <div style={{position:"absolute",top:34,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",color:"#252b32",zIndex:2}}>
        <div style={{fontSize:34,fontWeight:900,letterSpacing:5}}>IN THIS TOWN</div>
        <div style={{fontSize:16,fontWeight:700,letterSpacing:3,marginTop:8,color:"#68747a"}}>HAVENWOOD HERO MODEL · R6 BLOCK CHARACTER STUDY</div>
      </div>
      <ThreeCanvas width={1920} height={1080} camera={{position:[0,3.2,8.7],fov:36}} shadows>
        <ambientLight intensity={1.25}/>
        <directionalLight castShadow position={[-4,8,6]} intensity={2.0} color="#fff0d0"/>
        <directionalLight position={[5,5,-3]} intensity={.75} color="#c7d9ff"/>
        <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-2.28,0]}>
          <planeGeometry args={[30,30]}/>
          <meshStandardMaterial color="#e5e3dc" roughness={1}/>
        </mesh>
        <group position={[0,-2.15,0]}><HeroRig frame={frame}/></group>
      </ThreeCanvas>
      <div style={{position:"absolute",bottom:30,left:0,right:0,textAlign:"center",fontFamily:"Arial,sans-serif",fontSize:17,fontWeight:700,letterSpacing:2,color:"#46525a"}}>
        YELLOW CAP · BLOND HAIR · WHITE TEE · BACKPACK · BLUE JEANS · BROWN BOOTS
      </div>
    </AbsoluteFill>
  );
};
