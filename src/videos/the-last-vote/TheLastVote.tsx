import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { AnimatedCharacterCards } from "./AnimatedCharacterCards";
import { LAST_VOTE_BEATS, lastVoteBeatAt, LAST_VOTE_TOTAL_FRAMES } from "./story";
import { InkPass, noInkFallback } from "./engine/ink";
import { GrainEffect, LensBlur } from "./engine/lensblur";
import { GradeEffect, GRADES } from "./engine/grade";
import { beam, cobble, stone } from "./engine/paint";

const W = 1080;
const H = 1920;

const paletteForBeat = (id: string) => {
  if (id === "06") return { sky: "#3a3438", ground: "#51463e", accent: "#edc982" };
  if (id === "01" || id === "09") return { sky: "#172536", ground: "#263747", accent: "#d5b77a" };
  if (id === "02" || id === "03" || id === "04") return { sky: "#283343", ground: "#41434a", accent: "#c5b08b" };
  if (id === "05" || id === "06" || id === "07" || id === "08") return { sky: "#202936", ground: "#343b46", accent: "#d7c9aa" };
  return { sky: "#243142", ground: "#39404a", accent: "#c9b58f" };
};

const Building: React.FC<{ x: number; z: number; w: number; h: number; d: number; color: string; seed: number }> = ({ x, z, w, h, d, color, seed }) => (
  <group position={[x, h / 2, z]}>
    <mesh>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} roughness={0.92} />
    </mesh>
    {Array.from({ length: Math.max(2, Math.floor(h / 1.15)) }, (_, row) =>
      Array.from({ length: Math.max(1, Math.floor(w / 0.85)) }, (_, col) => (
        <mesh key={row + ":" + col} position={[-w / 2 + 0.42 + col * 0.85, -h / 2 + 0.62 + row * 1.15, d / 2 + 0.012]}>
          <planeGeometry args={[0.28, 0.42]} />
          <meshBasicMaterial color={(row + col + seed) % 4 === 0 ? "#e0c99a" : "#263849"} />
        </mesh>
      )),
    )}
  </group>
);

const ColumnFacade: React.FC<{ width: number; height: number; depth: number; color: string; count?: number }> = ({ width, height, depth, color, count = 6 }) => (
  <group>
    <mesh position={[0, height / 2, -3.8]}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} roughness={0.88} />
    </mesh>
    {Array.from({ length: count }, (_, i) => (
      <mesh key={i} position={[(i - (count - 1) / 2) * (width / (count + 0.5)), height / 2, -3.8 + depth / 2 + 0.18]}>
        <cylinderGeometry args={[0.22, 0.28, height - 0.5, 12]} />
        <meshStandardMaterial color="#c7b99e" roughness={0.78} />
      </mesh>
    ))}
    <mesh position={[0, height + 0.12, -3.8]}>
      <boxGeometry args={[width + 0.8, 0.3, depth + 0.8]} />
      <meshStandardMaterial color="#d2c2a2" roughness={0.82} />
    </mesh>
    <mesh position={[0, 0.16, -3.8]}>
      <boxGeometry args={[width + 1.2, 0.32, depth + 1.0]} />
      <meshStandardMaterial color="#8c887e" roughness={0.9} />
    </mesh>
  </group>
);

const PublicHall: React.FC<{ chamber: boolean }> = ({ chamber }) => (
  <group>
    <ColumnFacade width={11} height={5.3} depth={1.15} color={chamber ? "#655f57" : "#555d68"} count={7} />
    {chamber ? (
      <>
        <mesh position={[0, 1.15, -1.55]}>
          <boxGeometry args={[6.4, 1.9, 1.5]} />
          <meshStandardMaterial color="#665b4e" roughness={0.9} />
        </mesh>
        <mesh position={[0, 2.18, -1.55]}>
          <boxGeometry args={[6.8, 0.18, 1.65]} />
          <meshStandardMaterial color="#c9b99a" />
        </mesh>
        {Array.from({ length: 5 }, (_, row) => (
          <group key={row} position={[0, 0, 1.4 + row * 0.78]}>
            {Array.from({ length: 7 }, (_, i) => (
              <mesh key={i} position={[(i - 3) * 1.25, 0.48 + row * 0.05, 0]}>
                <boxGeometry args={[1.05, 0.9, 0.48]} />
                <meshStandardMaterial color={row % 2 ? "#4b555f" : "#5d625f"} roughness={0.92} />
              </mesh>
            ))}
          </group>
        ))}
      </>
    ) : (
      <>
        <mesh position={[0, 0.82, -1.65]}>
          <boxGeometry args={[7.8, 1.55, 1.0]} />
          <meshStandardMaterial color="#746b5d" roughness={0.9} />
        </mesh>
        {Array.from({ length: 4 }, (_, i) => (
          <mesh key={i} position={[(i - 1.5) * 1.7, 1.72, -1.0]}>
            <boxGeometry args={[1.35, 0.14, 0.72]} />
            <meshStandardMaterial color="#c6b99e" />
          </mesh>
        ))}
      </>
    )}
  </group>
);

const SenateChamberSet: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame * 0.012) * 0.018;
  const surfaces = useMemo(() => {
    const stoneMap = stone("senate-marble", ["#cbbfa6", "#bdb197", "#d4c8ae", "#b3a88f"]);
    stoneMap.repeat.set(2, 2);
    const woodMap = beam();
    woodMap.repeat.set(1, 2);
    return { stone: stoneMap, wood: woodMap };
  }, []);
  return (
    <group>
      {/* Five curved, rising tiers give the chamber a readable horseshoe plan. */}
      {Array.from({ length: 5 }, (_, row) => {
        const tierY = 0.08 + row * 0.16;
        const tierZ = -5.25 + row * 0.72;
        return (
          <group key={"tier-" + row} position={[0, tierY, tierZ]}>
            <mesh position={[0, -0.08, 0]}>
              <boxGeometry args={[10.8 - row * 0.12, 0.16, 0.72]} />
              <meshStandardMaterial map={surfaces.stone} color={row % 2 ? "#77736b" : "#827c70"} roughness={0.94} />
            </mesh>
            <mesh position={[0, 0.012, 0]}>
              <boxGeometry args={[10.85 - row * 0.12, 0.035, 0.74]} />
              <meshStandardMaterial color="#b69a6b" roughness={0.5} metalness={0.32} />
            </mesh>
            {Array.from({ length: 9 }, (_, seat) => {
              const x = (seat - 4) * 1.16;
              const curveZ = Math.pow(x / 4.7, 2) * 0.48;
              const yaw = -x * 0.035;
              return (
                <group key={"seat-" + seat} position={[x, 0.08, curveZ]} rotation={[0, yaw, 0]}>
                  {/* Upholstered senator chair */}
                  <mesh position={[0, 0.55, 0.42]}>
                    <boxGeometry args={[0.72, 0.92, 0.16]} />
                    <meshStandardMaterial color="#343d4a" roughness={0.96} />
                  </mesh>
                  <mesh position={[0, 0.24, 0.12]}>
                    <boxGeometry args={[0.72, 0.16, 0.68]} />
                    <meshStandardMaterial color="#46505c" roughness={0.9} />
                  </mesh>
                  <mesh position={[-0.29, 0.17, 0.12]}>
                    <boxGeometry args={[0.055, 0.34, 0.055]} />
                    <meshStandardMaterial color="#a88e65" metalness={0.42} roughness={0.48} />
                  </mesh>
                  <mesh position={[0.29, 0.17, 0.12]}>
                    <boxGeometry args={[0.055, 0.34, 0.055]} />
                    <meshStandardMaterial color="#a88e65" metalness={0.42} roughness={0.48} />
                  </mesh>
                  {/* Curved desk modules, dark timber with brass edge and a lit nameplate */}
                  <mesh position={[0, 0.78, -0.28]}>
                    <boxGeometry args={[0.98, 0.12, 0.66]} />
                    <meshStandardMaterial map={surfaces.wood} color="#8b6748" roughness={0.78} metalness={0.02} />
                  </mesh>
                  <mesh position={[0, 0.846, -0.28]}>
                    <boxGeometry args={[0.99, 0.025, 0.67]} />
                    <meshStandardMaterial color="#c0a474" roughness={0.4} metalness={0.48} />
                  </mesh>
                  <mesh position={[0, 0.55, -0.595]}>
                    <boxGeometry args={[0.82, 0.34, 0.035]} />
                    <meshStandardMaterial color="#352b28" roughness={0.8} />
                  </mesh>
                  <mesh position={[0, 0.62, -0.616]}>
                    <boxGeometry args={[0.48, 0.045, 0.012]} />
                    <meshBasicMaterial color="#d6c49f" />
                  </mesh>
                  <mesh position={[0.25, 0.94, -0.18]} rotation={[0.18, 0, -0.12]}>
                    <cylinderGeometry args={[0.018, 0.025, 0.34, 8]} />
                    <meshStandardMaterial color="#252a31" metalness={0.72} roughness={0.3} />
                  </mesh>
                  <mesh position={[0.25, 1.11, -0.15]}>
                    <sphereGeometry args={[0.035, 8, 6]} />
                    <meshStandardMaterial color="#d2c6ad" metalness={0.55} roughness={0.35} />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}
      {/* Raised gallery, balustrade, and side loggias frame the chamber volume. */}
      <mesh position={[0, 4.15, -2.15]}>
        <boxGeometry args={[11.2, 0.24, 1.05]} />
        <meshStandardMaterial map={surfaces.stone} color="#65594e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.34, -1.62]}>
        <boxGeometry args={[11.2, 0.12, 0.12]} />
        <meshStandardMaterial color="#b89b6c" metalness={0.36} roughness={0.46} />
      </mesh>
      {Array.from({ length: 17 }, (_, i) => (
        <mesh key={"baluster-" + i} position={[-5.25 + i * 0.656, 4.23, -1.62]}>
          <boxGeometry args={[0.055, 0.36, 0.055]} />
          <meshStandardMaterial color="#c0a77b" metalness={0.42} roughness={0.5} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <group key={"loggia-" + side} position={[side * 5.55, 0, -0.8]}>
          <mesh position={[0, 2.7, 0]}>
            <boxGeometry args={[0.62, 5.4, 1.1]} />
            <meshStandardMaterial map={surfaces.stone} color="#817866" roughness={0.92} />
          </mesh>
          <mesh position={[-side * 0.42, 2.8, 0.2]}>
            <boxGeometry args={[0.12, 5.7, 1.3]} />
            <meshStandardMaterial color="#bcae93" roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* Coffered ceiling ribs and a restrained central chandelier establish scale. */}
      {Array.from({ length: 7 }, (_, i) => (
        <group key={"ceiling-rib-" + i} position={[(i - 3) * 1.72, 6.0, -0.8]}>
          <mesh>
            <boxGeometry args={[0.12, 0.18, 8.2]} />
            <meshStandardMaterial color="#b5a486" roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[1.52, 0.045, 7.9]} />
            <meshStandardMaterial color="#393b40" roughness={0.88} />
          </mesh>
        </group>
      ))}
      <group position={[0, 5.35, -0.2]} rotation={[drift, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.16, 0.24, 0.72, 12]} />
          <meshStandardMaterial color="#b99b6c" metalness={0.58} roughness={0.34} />
        </mesh>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <group key={"lamp-" + i} position={[Math.cos(a) * 0.72, -0.2, Math.sin(a) * 0.72]}>
              <mesh>
                <cylinderGeometry args={[0.035, 0.055, 0.42, 8]} />
                <meshStandardMaterial color="#b99b6c" metalness={0.6} roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.28, 0]}>
                <sphereGeometry args={[0.14, 10, 8]} />
                <meshBasicMaterial color="#f3d9a8" />
              </mesh>
            </group>
          );
        })}
        <pointLight position={[0, -0.4, 0]} color="#f1d5a3" intensity={2.4} distance={12} />
      </group>
    </group>
  );
};

const ArticlePanels: React.FC = () => (
  <group position={[0, 2.5, -2.2]}>
    {Array.from({ length: 4 }, (_, i) => (
      <group key={i} position={[(i - 1.5) * 2.55, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.15, 3.25, 0.16]} />
          <meshStandardMaterial color={i === 1 ? "#b69a6c" : "#b8b4aa"} roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.12, 0.095]}>
          <boxGeometry args={[1.65, 0.12, 0.025]} />
          <meshBasicMaterial color="#45444a" />
        </mesh>
        {Array.from({ length: 5 }, (_, line) => (
          <mesh key={line} position={[0, 0.58 - line * 0.32, 0.095]}>
            <boxGeometry args={[1.55 - (line % 2) * 0.2, 0.045, 0.025]} />
            <meshBasicMaterial color="#6e6a64" />
          </mesh>
        ))}
        {i < 3 && (
          <mesh position={[0, -1.22, 0.12]}>
            <boxGeometry args={[1.65, 0.22, 0.04]} />
            <meshBasicMaterial color="#8b594e" />
          </mesh>
        )}
      </group>
    ))}
  </group>
);

const VoteBoard: React.FC<{ frame: number }> = ({ frame }) => {
  const reveal = Math.max(0, Math.min(1, (frame - 1800) / 270));
  return (
    <group position={[0, 3.0, -3.0]}>
      <mesh>
        <boxGeometry args={[8.2, 4.4, 0.28]} />
        <meshStandardMaterial color="#252f3a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 0.16]}>
        <boxGeometry args={[7.1, 0.12, 0.04]} />
        <meshBasicMaterial color="#d6c39b" />
      </mesh>
      {Array.from({ length: 20 }, (_, i) => {
        const barReveal = Math.max(0, Math.min(1, reveal * 20 - i));
        const fullHeight = i < 15 ? 1.25 : i < 19 ? 0.72 : 0.32;
        const height = Math.max(0.025, fullHeight * barReveal);
        return (
          <mesh key={i} position={[-3.3 + i * 0.35, -0.78 + height / 2, 0.18]}>
            <boxGeometry args={[0.18, height, 0.05]} />
            <meshBasicMaterial
              color={i < 15 ? "#e2c17e" : i < 19 ? "#91a2b2" : "#b4a18a"}
              transparent
              opacity={0.18 + barReveal * 0.82}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const ArchitecturalFinish: React.FC<{ beatId: string }> = ({ beatId }) => {
  const isChamber = beatId === "04" || beatId === "05";
  return (
    <group>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={"floor-inlay-" + i} position={[-8.25 + i * 1.5, 0.012, 2.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.025, 14]} />
          <meshBasicMaterial color="#bca77e" transparent opacity={0.32} />
        </mesh>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <group key={"wall-panel-" + i} position={[-5.25 + i * 1.5, 2.5, -3.02]}>
          <mesh>
            <boxGeometry args={[1.25, 3.65, 0.055]} />
            <meshStandardMaterial color={isChamber ? "#51443e" : "#515967"} roughness={0.84} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[1.12, 3.48, 0.018]} />
            <meshStandardMaterial color={isChamber ? "#675347" : "#626a75"} roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.82, 0.06]}>
            <boxGeometry args={[1.16, 0.035, 0.025]} />
            <meshBasicMaterial color="#c4a977" />
          </mesh>
        </group>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={"ceiling-light-" + i} position={[(i - 2) * 2.5, 5.2, -1.4]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.05, 16]} />
          <meshBasicMaterial color="#f1d9a9" />
        </mesh>
      ))}
    </group>
  );
};

const AtmosphericDust: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    {Array.from({ length: 22 }, (_, i) => {
      const x = (((i * 37) % 19) - 9) * 0.62;
      const y = 0.35 + ((i * 13 + frame * 0.055) % 6.2);
      const z = -1.8 - ((i * 7) % 13) * 0.72;
      const r = 0.012 + (i % 3) * 0.006;
      return (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 5, 5]} />
          <meshBasicMaterial color="#e8d9bb" transparent opacity={0.26} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);

const ClosingCelebration: React.FC<{ frame: number }> = ({ frame }) => {
  const elapsed = Math.max(0, frame - 2250);
  const colors = ["#f1d18d", "#e9b96e", "#fff0c4", "#c8a66f"];
  return (
    <group>
      {Array.from({ length: 42 }, (_, i) => {
        const drift = (elapsed * (0.018 + (i % 5) * 0.004));
        const x = Math.sin(i * 2.17) * 7.2 + Math.sin(drift + i) * 0.34;
        const y = 0.8 + ((i * 0.73 + drift * 1.8) % 7.2);
        const z = -1.8 - (i % 9) * 0.82;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[drift * 0.8 + i, drift * 0.5, drift + i * 0.2]}>
            <boxGeometry args={[0.055 + (i % 3) * 0.025, 0.16 + (i % 4) * 0.035, 0.025]} />
            <meshBasicMaterial color={colors[i % colors.length]} transparent opacity={0.72} />
          </mesh>
        );
      })}
    </group>
  );
};

const SenateRostrum: React.FC<{ frame: number }> = ({ frame }) => {
  const reveal = THREE.MathUtils.smoothstep(frame, 1938, 1970);
  const micPulse = 1 + Math.sin(frame * 0.22) * 0.035;
  return (
    <group position={[1.05, 0, 2.0]} scale={reveal}>
      {/* Formal timber lectern anchors the featured vote without changing the painted cast style. */}
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[1.28, 1.64, 0.72]} />
        <meshStandardMaterial color="#493a32" roughness={0.72} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.62, -0.02]}>
        <boxGeometry args={[1.48, 0.16, 0.86]} />
        <meshStandardMaterial color="#b99a68" roughness={0.48} metalness={0.32} />
      </mesh>
      <mesh position={[0, 0.82, 0.371]}>
        <boxGeometry args={[1.08, 1.28, 0.025]} />
        <meshStandardMaterial color="#5a1028" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.82, 0.393]}>
        <boxGeometry args={[0.92, 0.035, 0.018]} />
        <meshBasicMaterial color="#d8bd82" />
      </mesh>
      <group position={[0.24, 1.72, -0.18]} rotation={[0, 0, -0.18]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.48, 8]} />
          <meshStandardMaterial color="#24272b" metalness={0.72} roughness={0.34} />
        </mesh>
        <mesh position={[0.02, 0.47, 0]}>
          <sphereGeometry args={[0.075 * micPulse, 10, 8]} />
          <meshStandardMaterial color="#b8b9b6" metalness={0.65} roughness={0.3} />
        </mesh>
      </group>
      <pointLight position={[-0.45, 3.1, 1.2]} color="#f0d6a3" intensity={2.2 * reveal} distance={5} />
    </group>
  );
};

const InstitutionalEnvironment: React.FC<{ frame: number; beatId: string }> = ({ frame, beatId }) => {
  const { camera } = useThree();
  const t = frame / 30;
  const palette = paletteForBeat(beatId);
  const chamber = ["04", "05"].includes(beatId);
  const city = beatId === "01" || beatId === "06";
  const facade = beatId === "02" || beatId === "03";
  const article = beatId === "04";
  const vote = beatId === "05";
  const judgment = beatId === "06";
  const target = new THREE.Vector3(0, city ? 1.6 : chamber ? 1.8 : 1.35, -1.2);
  const beatProgress = (frame % 450) / 450;
  const filmProgress = frame / Math.max(1, LAST_VOTE_TOTAL_FRAMES - 1);
  const localPush = Math.sin(Math.PI * beatProgress);
  const pushIn = 0.28 * localPush + 0.42 * filmProgress;
  const floorMap = useMemo(() => {
    const map = chamber
      ? cobble()
      : stone("institutional-floor", ["#817968", "#938873", "#a0957f", "#756e62"]);
    map.repeat.set(5, 5);
    return map;
  }, [chamber]);
  const voteLocal = frame - 1800;
  const closeup = vote ? Math.max(0, Math.min(1, (voteLocal - 150) / 24, (225 - voteLocal) / 24)) : 0;
  const cameraPosition = new THREE.Vector3(
    vote ? Math.sin(t * 0.12) * (0.28 - closeup * 0.2) : Math.sin(t * 0.24) * (city ? 1.1 : 0.62),
    city ? 3.55 : chamber ? 2.65 : 3.0 - closeup * 0.28,
    (city ? 14.2 : vote ? 10.2 - closeup * 1.2 : chamber ? 13.8 : 10.4) - pushIn,
  );
  camera.position.copy(cameraPosition);
  (camera as THREE.PerspectiveCamera).fov = vote ? 42 - closeup * 4 : chamber ? 50 : beatId === "02" ? 36 : 39;
  camera.lookAt(target);
  camera.updateProjectionMatrix();

  return (
    <>
      <color attach="background" args={[palette.sky]} />
      <fog attach="fog" args={[palette.sky, 17, city ? 42 : 32]} />
      <ambientLight intensity={0.9} />
      <directionalLight
        castShadow
        position={[-5, 9, 6]}
        intensity={judgment ? 2.7 : 2.0}
        color={judgment ? "#ffe0a6" : "#fff0d8"}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={40}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={18}
        shadow-camera-bottom={-8}
        shadow-bias={-0.00025}
        shadow-normalBias={0.015}
      />
      <directionalLight position={[5, 5, -4]} intensity={judgment ? 0.82 : 0.62} color={judgment ? "#e8c28b" : "#9fb9df"} />
      <spotLight position={[-5.5, 7.5, 4]} angle={0.62} penumbra={0.9} intensity={72} color="#f0d9ad" distance={28} />
      <spotLight position={[5.5, 6.2, -1]} angle={0.48} penumbra={0.85} intensity={38} color="#a8c4e4" distance={24} />
      <mesh position={[-4.5, 3.3, -1.7]} rotation={[0, 0, -0.28]}>
        <coneGeometry args={[2.1, 7.5, 24, 1, true]} />
        <meshBasicMaterial color="#e8d5b2" transparent opacity={0.055} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[4.2, 3.0, -2.8]} rotation={[0, 0, 0.32]}>
        <coneGeometry args={[1.7, 6.8, 24, 1, true]} />
        <meshBasicMaterial color="#9db9dc" transparent opacity={0.045} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial map={floorMap} color={palette.ground} roughness={0.96} />
      </mesh>

      {city && (
        <group>
          {Array.from({ length: 13 }, (_, i) => (
            <Building key={i} x={(i - 6) * 3.3} z={-10 - (i % 3) * 2.1} w={2.4 + (i % 2) * 0.6} h={5 + ((i * 7) % 6)} d={1.6} color={["#59616a", "#46515e", "#6a625a", "#515d66"][i % 4]} seed={i} />
          ))}
          <mesh position={[0, 0.12, 3.5]}>
            <boxGeometry args={[2.1, 0.24, 15]} />
            <meshStandardMaterial color="#242c35" roughness={1} />
          </mesh>
          <mesh position={[0, 0.26, 3.5]}>
            <boxGeometry args={[0.07, 0.02, 14]} />
            <meshBasicMaterial color="#d8c69c" />
          </mesh>
        </group>
      )}

      {facade && <PublicHall chamber={false} />}
      {chamber && <PublicHall chamber />}
      {chamber && <SenateChamberSet frame={frame} />}
      {article && <ArticlePanels />}
      {vote && <VoteBoard frame={frame} />}
      {vote && frame >= 1938 && frame < 2070 && <SenateRostrum frame={frame} />}
      {judgment && <ColumnFacade width={10.5} height={5.5} depth={1.3} color="#605d58" count={7} />}
      {judgment && frame >= 2250 && <ClosingCelebration frame={frame} />}
      <ArchitecturalFinish beatId={beatId} />
      <AtmosphericDust frame={frame} />
      {beatId === "02" && (
        <group position={[0, 0, -2]}>
          <mesh position={[-2.8, 1.0, 0]}>
            <boxGeometry args={[3.0, 2.0, 0.8]} />
            <meshStandardMaterial color="#4f5967" />
          </mesh>
          <mesh position={[2.8, 1.0, 0]}>
            <boxGeometry args={[3.0, 2.0, 0.8]} />
            <meshStandardMaterial color="#786b60" />
          </mesh>
          <mesh position={[0, 2.4, -0.2]}>
            <boxGeometry args={[0.18, 3.6, 0.18]} />
            <meshStandardMaterial color="#b8a47f" />
          </mesh>
        </group>
      )}
    </>
  );
};
const Scene: React.FC<{ frame: number; beatId: string }> = ({ frame, beatId }) => {
  const { camera, scene } = useThree();
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 14, nearScale: 1.1 }),
    bloom: new BloomEffect({ intensity: 0.32, luminanceThreshold: 0.86, luminanceSmoothing: 0.18, mipmapBlur: true }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 0.46),
    grain: new GrainEffect({ amount: 0.012, cellPx: 1.5 }),
  }), [camera, scene]);

  React.useEffect(() => () => {
    fx.ink.dispose();
    fx.lens.pre.dispose();
    fx.lens.main.dispose();
    fx.bloom.dispose();
    fx.tone.dispose();
    fx.grade.dispose();
    fx.grain.dispose();
  }, [fx]);

  const cameraDirection = useMemo(() => new THREE.Vector3(), []);
  const focusPoint = useMemo(() => new THREE.Vector3(), []);
  React.useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.getWorldDirection(cameraDirection);
    focusPoint.set(0, 1.5, 0);
    const focusDistance = Math.max(0.3, focusPoint.sub(cam.position).dot(cameraDirection));
    fx.lens.focus = focusDistance;
    fx.lens.cInf = 3.2;
  }, [camera, cameraDirection, focusPoint, frame, fx]);

  fx.grain.seed = frame;
  React.useEffect(() => {
    fx.grade.set(GRADES[beatId === "06" ? "golden" : "day"]);
    fx.grade.amount = 0.46;
  }, [fx, beatId]);

  // Transparent character cards must not be included in the world-only outline pass.
  noInkFallback(scene);

  return (
    <>
      <InstitutionalEnvironment frame={frame} beatId={beatId} />
      <AnimatedCharacterCards frame={frame} beatId={beatId} />
      <EffectComposer multisampling={4}>
        <primitive object={fx.ink} dispose={null} />
        <primitive object={fx.lens.pre} dispose={null} />
        <primitive object={fx.lens.main} dispose={null} />
        <primitive object={fx.bloom} dispose={null} />
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.grade} dispose={null} />
        <primitive object={fx.grain} dispose={null} />
      </EffectComposer>
    </>
  );
};

const OpeningHook: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 90) return null;
  const phase = Math.min(2, Math.floor(frame / 30));
  const local = frame % 30;
  const fadeIn = Math.min(1, local / 6);
  const fadeOut = Math.min(1, (30 - local) / 6);
  const opacity = Math.max(0, Math.min(fadeIn, fadeOut));
  const scale = 1.16 - 0.16 * fadeIn + Math.sin(local / 29 * Math.PI) * 0.012;
  const lines = [
    { kicker: "DECEMBER 17, 2026", headline: "ISANG ARAW.", sub: "ISANG MAHALAGANG PAGPAPASYA." },
    { kicker: "SA SENADO", headline: "15 — 4 — 1", sub: "ANG BILANG SA HULING PAGBOTO." },
    { kicker: "ISANG PANGUNGUSAP NA TUMATAK", headline: "“MY VOTE IS GUILTY.”", sub: "ANG HULING BOTO: ANG HULING HATOL." },
  ];
  const item = lines[phase];
  return (
    <AbsoluteFill style={{
      zIndex: 20, justifyContent: "center", alignItems: "center", textAlign: "center",
      padding: "90px 54px", pointerEvents: "none",
      background: "linear-gradient(135deg, rgba(5,10,17,0.94), rgba(22,34,49,0.91))",
      opacity,
    }}>
      <div style={{ width: "100%", transform: `translateY(${(1 - fadeIn) * 34}px) scale(${scale}) rotate(${(1 - fadeIn) * -1.5}deg)` }}>
        <div style={{ color: "#d9c69f", fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 700, letterSpacing: 5, marginBottom: 30 }}>
          {item.kicker}
        </div>
        <div style={{
          color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: phase === 2 ? 54 : 88,
          lineHeight: 1.02, fontWeight: 900, letterSpacing: phase === 2 ? 0 : 2,
          textShadow: "0 8px 30px rgba(0,0,0,0.65)",
        }}>
          {item.headline}
        </div>
        <div style={{ height: 5, width: 112 + local * 3.2, maxWidth: "88%", background: "#d5b77a", margin: "32px auto 24px", boxShadow: "0 0 24px rgba(213,183,122,0.45)" }} />
        <div style={{ color: "#d8dce1", fontFamily: "Arial, sans-serif", fontSize: 22, fontWeight: 600, letterSpacing: 1.5 }}>
          {item.sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};


export const Opening30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 900) return null;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const fade = (f: number, start: number, end: number) => clamp((f - start) / Math.max(1, end - start));
  const cityOpacity = clamp(1 - fade(frame, 205, 235));
  const dossierOpacity = fade(frame, 205, 232) * (1 - fade(frame, 425, 452));
  const courtOpacity = fade(frame, 432, 462) * (1 - fade(frame, 612, 642));
  const timelineOpacity = fade(frame, 612, 644);
  const titleOpacity = frame <= 45 ? 1 : clamp(1 - (frame - 45) / 21);
  const hookOpacity = fade(frame, 70, 86) * (1 - fade(frame, 142, 158));
  const paperY = 560 - fade(frame, 210, 292) * 315;
  const stampScale = frame < 292 ? 0.2 : frame < 310 ? 0.2 + fade(frame, 292, 310) * 0.9 : 1;
  const timelineDraw = fade(frame, 646, 735);
  const cityDrift = Math.sin(frame * 0.018) * 14;
  const rain = (count: number, speed: number, length: number, width: number, opacity: number, prefix: string) =>
    Array.from({ length: count }, (_, i) => {
      const x = (i * 173 + 41) % 1160 - 40;
      const baseY = (i * 97 + 23) % 2050;
      const y = (baseY + frame * speed + 2050) % 2050 - 60;
      return <path key={prefix + i} d={"M" + x + " " + y + " l-" + (length * 0.28) + " " + length} stroke="#f5f0e6" strokeWidth={width} opacity={opacity} strokeLinecap="round" />;
    });

  return (
    <AbsoluteFill style={{ zIndex: 30, backgroundColor: "#202a32", overflow: "hidden", pointerEvents: "none" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="openingSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#647985" />
            <stop offset="0.58" stopColor="#a7a394" />
            <stop offset="1" stopColor="#d0c2a7" />
          </linearGradient>
          <linearGradient id="openingPaper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4ecd9" />
            <stop offset="1" stopColor="#d6c7a8" />
          </linearGradient>
          <linearGradient id="openingNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#263642" />
            <stop offset="1" stopColor="#101a24" />
          </linearGradient>
          <pattern id="openingGrain" width="38" height="38" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="9" r="1.2" fill="#655c4f" opacity=".16" />
            <circle cx="29" cy="27" r="1" fill="#655c4f" opacity=".13" />
            <path d="M0 18 L38 16 M8 36 L32 34" stroke="#fff8e8" strokeWidth="1" opacity=".16" />
          </pattern>
        </defs>

        {/* 00:00–00:07 — rain-soaked institutional exterior, with continuous layered rainfall. */}
        <g opacity={cityOpacity} transform={"translate(" + cityDrift + " 0) scale(" + (1.08 - fade(frame, 0, 235) * 0.08) + ")"} >
          <rect width="1080" height="1920" fill="url(#openingSky)" />
          <path d="M0 980 Q230 900 470 980 T1080 940 V1920 H0Z" fill="#73786f" />
          <path d="M0 1250 Q260 1160 540 1235 T1080 1195 V1920 H0Z" fill="#9a927f" />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={"city-block-" + i} transform={"translate(" + (i * 118 - 28) + " 0)"}>
              <rect x="0" y={610 + (i % 3) * 54} width="106" height={520 - (i % 3) * 54} fill={i % 2 ? "#586a73" : "#737b78"} stroke="#30343a" strokeWidth="8" />
              {Array.from({ length: 4 }, (_, j) => <rect key={j} x="15" y={660 + (i % 3) * 54 + j * 82} width="23" height="36" fill="#d6c49f" stroke="#30343a" strokeWidth="3" />)}
              {Array.from({ length: 4 }, (_, j) => <rect key={"b" + j} x="65" y={660 + (i % 3) * 54 + j * 82} width="23" height="36" fill="#d6c49f" stroke="#30343a" strokeWidth="3" />)}
            </g>
          ))}
          {/* Senate-inspired facade: clearly an illustrative reconstruction. */}
          <rect x="112" y="1035" width="856" height="470" fill="#c8bda4" stroke="#30343a" strokeWidth="15" />
          <rect x="91" y="990" width="898" height="86" fill="#d9ccb0" stroke="#30343a" strokeWidth="14" />
          <path d="M105 990 L540 742 L975 990Z" fill="#b8aa8e" stroke="#30343a" strokeWidth="14" strokeLinejoin="round" />
          <rect x="155" y="1084" width="770" height="58" fill="#9d8d71" stroke="#30343a" strokeWidth="8" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={"senate-column-" + i} transform={"translate(" + (205 + i * 112) + " 0)"}>
              <rect x="0" y="1140" width="58" height="302" fill="#e1d4b9" stroke="#30343a" strokeWidth="9" />
              <path d="M-8 1140 Q29 1107 66 1140" fill="#e1d4b9" stroke="#30343a" strokeWidth="8" />
              <rect x="-10" y="1438" width="78" height="24" fill="#9e8b70" stroke="#30343a" strokeWidth="6" />
            </g>
          ))}
          <rect x="362" y="1360" width="356" height="175" fill="#5e7078" stroke="#30343a" strokeWidth="10" />
          <path d="M0 1535 Q540 1460 1080 1535 V1920 H0Z" fill="#59645f" stroke="#30343a" strokeWidth="8" />
          <path d="M0 1690 H1080" stroke="#d8c69f" strokeWidth="10" opacity=".72" />
          <g>{rain(76, 19, 34, 2.2, 0.22, "far-")}{rain(54, 31, 61, 3.5, 0.34, "mid-")}{rain(28, 43, 86, 5, 0.42, "near-")}</g>
          {Array.from({ length: 9 }, (_, i) => {
            const phase = (frame * 2.8 + i * 23) % 54;
            const radius = 5 + phase * 0.72;
            const opacity = Math.max(0, 0.3 * (1 - phase / 54));
            return <ellipse key={"rain-ripple-" + i} cx={95 + ((i * 127) % 900)} cy={1600 + ((i * 47) % 230)} rx={radius * 1.8} ry={radius * 0.42} fill="none" stroke="#e8e0d0" strokeWidth="3" opacity={opacity} />;
          })}
        </g>

        {/* 00:07–00:15 — the impeachment papers move into frame and receive the Senate filing stamp. */}
        <g opacity={dossierOpacity}>
          <rect width="1080" height="1920" fill="#68645d" />
          {Array.from({ length: 12 }, (_, i) => <path key={"desk-grain-" + i} d={"M0 " + (1180 + i * 66) + " Q540 " + (1140 + i * 66) + " 1080 " + (1180 + i * 66)} stroke="#45433f" strokeWidth="5" opacity=".5" fill="none" />)}
          <g transform={"translate(0 " + paperY + ") rotate(-3 540 780)"}>
            <rect x="105" y="170" width="870" height="1190" rx="8" fill="#171e24" opacity=".3" transform="translate(18 22)" />
            <rect x="105" y="170" width="870" height="1190" rx="8" fill="url(#openingPaper)" stroke="#30343a" strokeWidth="13" />
            <rect x="105" y="170" width="870" height="1190" fill="url(#openingGrain)" />
            <path d="M175 280 H905" stroke="#30343a" strokeWidth="5" />
            <text x="540" y="365" textAnchor="middle" fill="#30343a" fontSize="35" fontWeight="900" letterSpacing="4">REPUBLIKA NG PILIPINAS</text>
            <text x="540" y="445" textAnchor="middle" fill="#6d6253" fontSize="27" fontWeight="800" letterSpacing="3">MGA ARTIKULO NG IMPEACHMENT</text>
            <path d="M220 520 H860 M220 558 H860" stroke="#8e8370" strokeWidth="5" opacity=".65" />
            <text x="220" y="650" fill="#30343a" fontSize="30" fontWeight="900">IPINADALA SA SENADO</text>
            {Array.from({ length: 10 }, (_, i) => <path key={"paper-line-" + i} d={"M220 " + (720 + i * 48) + " H" + (850 - (i % 3) * 82)} stroke="#8b8375" strokeWidth="8" strokeLinecap="round" opacity=".7" />)}
            <g transform={"translate(745 1065) rotate(-13) scale(" + stampScale + ")"}>
              <circle r="126" fill="#a24c43" fillOpacity=".1" stroke="#a24c43" strokeWidth="15" />
              <circle r="106" fill="none" stroke="#a24c43" strokeWidth="5" strokeDasharray="8 10" />
              <text y="-7" textAnchor="middle" fill="#a24c43" fontSize="32" fontWeight="900" letterSpacing="2">ISINUMITE</text>
              <text y="38" textAnchor="middle" fill="#a24c43" fontSize="22" fontWeight="800">SENADO</text>
            </g>
          </g>
          <rect x="76" y="1600" width="928" height="172" rx="8" fill="#18232c" opacity=".88" />
          <text x="120" y="1666" fill="#e7d4ac" fontSize="25" fontWeight="900" letterSpacing="5">05 PEBRERO 2025</text>
          <text x="120" y="1728" fill="#fff8e9" fontSize="31" fontWeight="900">UNANG MGA ARTIKULO NG IMPEACHMENT</text>
        </g>

        {/* 00:15–00:21 — Supreme Court exterior; the legal timeline turns. */}
        <g opacity={courtOpacity} transform={"translate(" + (Math.sin(frame * 0.015) * 10) + " 0)"}>
          <rect width="1080" height="1920" fill="#aeb5b1" />
          <path d="M0 1120 Q540 1030 1080 1120 V1920 H0Z" fill="#7f8179" />
          <rect x="110" y="1020" width="860" height="540" fill="#c9c0aa" stroke="#30343a" strokeWidth="15" />
          <path d="M78 1025 L540 740 L1002 1025Z" fill="#b6aa92" stroke="#30343a" strokeWidth="15" strokeLinejoin="round" />
          <rect x="95" y="1000" width="890" height="88" fill="#ded2b8" stroke="#30343a" strokeWidth="12" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={"court-column-" + i} transform={"translate(" + (170 + i * 106) + " 0)"}>
              <rect x="0" y="1090" width="52" height="365" fill="#e7deca" stroke="#30343a" strokeWidth="8" />
              <path d="M-10 1090 Q26 1058 62 1090" fill="#e7deca" stroke="#30343a" strokeWidth="7" />
              <rect x="-9" y="1450" width="70" height="25" fill="#9c907a" stroke="#30343a" strokeWidth="6" />
            </g>
          ))}
          <rect x="0" y="1550" width="1080" height="370" fill="#68736f" />
          <path d="M150 1620 H930 M210 1690 H870 M280 1760 H800" stroke="#d8c8a7" strokeWidth="8" opacity=".65" />
          <rect x="70" y="180" width="940" height="230" rx="6" fill="#17232d" opacity=".9" />
          <text x="540" y="265" textAnchor="middle" fill="#e7d4ac" fontSize="25" fontWeight="900" letterSpacing="5">25 HULYO 2025</text>
          <text x="540" y="345" textAnchor="middle" fill="#fff8e9" fontSize="39" fontWeight="900" letterSpacing="2">PASYA NG KORTE SUPREMA</text>
        </g>

        {/* 00:21–00:30 — dated legal record and a clear finality marker. */}
        <g opacity={timelineOpacity}>
          <rect width="1080" height="1920" fill="url(#openingNight)" />
          <path d="M0 1450 Q540 1360 1080 1450 V1920 H0Z" fill="#27343b" />
          <text x="540" y="235" textAnchor="middle" fill="#e7d4ac" fontSize="25" fontWeight="900" letterSpacing="6">ANG SUMUNOD NA YUGTO</text>
          <text x="540" y="325" textAnchor="middle" fill="#fff8e9" fontSize="48" fontWeight="900">MULA HATOL HANGGANG PAGIGING PINAL</text>
          <path d="M170 500 V1380" stroke="#b58d55" strokeWidth="9" strokeDasharray="14 18" strokeDashoffset={880 * (1 - timelineDraw)} />
          <circle cx="170" cy="565" r="25" fill="#e7d4ac" stroke="#b58d55" strokeWidth="8" />
          <circle cx="170" cy="1290" r="25" fill="#e7d4ac" stroke="#b58d55" strokeWidth="8" />
          <text x="240" y="550" fill="#e7d4ac" fontSize="28" fontWeight="900" letterSpacing="3">25 HULYO 2025</text>
          <text x="240" y="610" fill="#fff8e9" fontSize="34" fontWeight="900">LABAG SA KONSTITUSYON</text>
          <rect x="240" y="680" width="700" height="4" fill="#8d9ba0" opacity=".55" />
          <g transform={"translate(540 1000) rotate(-2) translate(-540 -1000)"}>
            <rect x="260" y="755" width="560" height="420" rx="8" fill="#0b1118" opacity=".4" transform="translate(14 18)" />
            <rect x="260" y="755" width="560" height="420" rx="8" fill="url(#openingPaper)" stroke="#30343a" strokeWidth="10" />
            <rect x="260" y="755" width="560" height="420" fill="url(#openingGrain)" />
            <text x="540" y="840" textAnchor="middle" fill="#30343a" fontSize="25" fontWeight="900" letterSpacing="3">MOSYON PARA SA MULING</text>
            <text x="540" y="882" textAnchor="middle" fill="#30343a" fontSize="25" fontWeight="900" letterSpacing="3">PAGSASAALANG-ALANG</text>
            {Array.from({ length: 4 }, (_, i) => <path key={"motion-line-" + i} d={"M330 " + (945 + i * 38) + " H750"} stroke="#8b8375" strokeWidth="7" opacity=".72" />)}
            <g transform="translate(690 1080) rotate(-12)">
              <rect x="-100" y="-45" width="200" height="90" fill="none" stroke="#a24c43" strokeWidth="8" />
              <text x="0" y="12" textAnchor="middle" fill="#a24c43" fontSize="24" fontWeight="900">TINANGGIHAN</text>
            </g>
          </g>
          <text x="240" y="1370" fill="#e7d4ac" fontSize="28" fontWeight="900" letterSpacing="3">29 ENERO 2026</text>
          <text x="240" y="1430" fill="#fff8e9" fontSize="34" fontWeight="900">TINANGGIHAN ANG MOSYON</text>
        </g>
      </svg>

      {/* Main title: held fully readable for 1.5 seconds, then faded out over 0.7 seconds. */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 60px", opacity: titleOpacity }}>
        <div style={{ padding: "48px 38px", background: "linear-gradient(180deg, rgba(13,22,31,.82), rgba(13,22,31,.58))", borderTop: "4px solid #b58d55", borderBottom: "4px solid #b58d55", transform: "translateY(-30px)" }}>
          <div style={{ color: "#e7d4ac", fontSize: 25, fontWeight: 900, letterSpacing: 8 }}>THE LAST VOTE</div>
          <div style={{ color: "#fff8e9", fontSize: 66, lineHeight: 1.08, fontWeight: 1000, letterSpacing: 1, marginTop: 18 }}>ANG HULING BOTO</div>
        </div>
      </AbsoluteFill>

      {/* Short editorial hook after the title, not subtitles. */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 66px", opacity: hookOpacity }}>
        <div style={{ textShadow: "0 6px 22px rgba(0,0,0,.78)", transform: "translateY(-10px)" }}>
          <div style={{ color: "#e7d4ac", fontSize: 25, fontWeight: 900, letterSpacing: 7 }}>ISANG PROSESONG</div>
          <div style={{ color: "#fff8e9", fontSize: 76, lineHeight: 1.02, fontWeight: 1000, marginTop: 18 }}>YAYANIG SA</div>
          <div style={{ color: "#fff8e9", fontSize: 76, lineHeight: 1.02, fontWeight: 1000 }}>KAPANGYARIHAN.</div>
          <div style={{ width: 170, height: 7, background: "#b58d55", margin: "30px auto 0", boxShadow: "0 0 20px #d5b77a" }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,21,28,.14), transparent 34%, rgba(13,17,20,.30))" }} />
    </AbsoluteFill>
  );
};

const VoteReveal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 2070 || frame >= 2250) return null;
  const local = frame - 2070;
  const opacity = Math.max(0, Math.min(1, local / 18, (450 - local) / 24));
  const rise = 28 * (1 - Math.min(1, local / 18));
  return (
    <AbsoluteFill style={{ zIndex: 12, justifyContent: "center", alignItems: "center", pointerEvents: "none", opacity }}>
      <div style={{ textAlign: "center", transform: `translateY(${rise}px)`, padding: "34px 48px", background: "linear-gradient(90deg, rgba(5,10,17,0.08), rgba(5,10,17,0.76), rgba(5,10,17,0.08))" }}>
        <div style={{ color: "#e7c98e", fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: 6 }}>ANG PASYA NG SENADO</div>
        <div style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontSize: 112, lineHeight: 1.05, fontWeight: 900, letterSpacing: 3, textShadow: "0 8px 36px rgba(0,0,0,0.8)" }}>15 — 4 — 1</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 18, color: "#e8e2d7", fontFamily: "Arial, sans-serif", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>
          <span>15 GUILTY</span><span>4 NOT GUILTY</span><span>1 ABSTENTION</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MarkVillarMoment: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1950 || frame >= 2070) return null;
  const local = frame - 1950;
  const opacity = Math.max(0, Math.min(1, local / 12, (120 - local) / 12));
  return (
    <AbsoluteFill style={{ zIndex: 14, justifyContent: "flex-end", padding: "0 58px 430px", pointerEvents: "none", opacity }}>
      <div style={{ alignSelf: "flex-start", minWidth: 430, padding: "20px 26px 22px", background: "linear-gradient(90deg, rgba(7,12,18,0.92), rgba(7,12,18,0.5))", borderLeft: "5px solid #d8bd82" }}>
        <div style={{ color: "#e4ca94", fontFamily: "Arial, sans-serif", fontSize: 18, fontWeight: 800, letterSpacing: 3 }}>SENATOR-JUDGE</div>
        <div style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontSize: 38, fontWeight: 900, marginTop: 5 }}>MARK VILLAR</div>
        <div style={{ color: "#e8e2d7", fontFamily: "Arial, sans-serif", fontSize: 23, fontWeight: 700, marginTop: 14 }}>“MY VOTE IS GUILTY.”</div>
      </div>
    </AbsoluteFill>
  );
};

const ClosingTitle: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 2460) return null;
  const local = frame - 2460;
  const opacity = Math.max(0, Math.min(1, local / 24));
  return (
    <AbsoluteFill style={{ zIndex: 15, justifyContent: "center", alignItems: "center", textAlign: "center", pointerEvents: "none", opacity, padding: "80px 56px", background: "linear-gradient(180deg, rgba(7,12,18,0.12), rgba(7,12,18,0.62))" }}>
      <div style={{ color: "#f0d49b", fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: 7, marginBottom: 24 }}>ISANG MAKASAYSAYANG HATOL</div>
      <div style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontSize: 76, lineHeight: 1.0, fontWeight: 900, textShadow: "0 8px 34px rgba(0,0,0,0.72)" }}>PANANAGUTAN.</div>
      <div style={{ width: 150, height: 5, background: "#e6c27f", margin: "30px auto 22px", boxShadow: "0 0 24px rgba(230,194,127,0.55)" }} />
      <div style={{ color: "#e8e2d7", fontFamily: "Arial, sans-serif", fontSize: 24, fontWeight: 600, letterSpacing: 1 }}>ANG HATOL AY NAIPATUPAD.</div>
    </AbsoluteFill>
  );
};

export const THE_LAST_VOTE_FRAMES = LAST_VOTE_TOTAL_FRAMES;

export const TheLastVote: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = lastVoteBeatAt(frame) ?? LAST_VOTE_BEATS[LAST_VOTE_BEATS.length - 1];
  const seconds = Math.floor(frame / 30);
  const mm = Math.floor(seconds / 60).toString().padStart(2, "0");
  const ss = (seconds % 60).toString().padStart(2, "0");

  return (
    <AbsoluteFill style={{ backgroundColor: "#172536" }}>
      <Audio src={staticFile("audio/narration.wav")} volume={1} />
      <Audio src={staticFile("audio/documentary-score.wav")} volume={0.18} />
      <Sequence from={450} durationInFrames={60}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.16} /></Sequence>
      <Sequence from={900} durationInFrames={60}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.16} /></Sequence>
      <Sequence from={1350} durationInFrames={60}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.16} /></Sequence>
      <Sequence from={1800} durationInFrames={60}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.16} /></Sequence>
      <Sequence from={2250} durationInFrames={60}><Audio src={staticFile("audio/transition-whoosh.mp3")} volume={0.16} /></Sequence>
      <ThreeCanvas width={W} height={H} shadows gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 38, near: 0.1, far: 100 }}>
        <Scene frame={frame} beatId={beat.id} />
      </ThreeCanvas>
      <AbsoluteFill style={{ pointerEvents: "none", background: "linear-gradient(180deg, rgba(8,13,20,0.48) 0%, transparent 22%, transparent 58%, rgba(5,9,15,0.78) 100%), radial-gradient(ellipse at center, transparent 42%, rgba(3,7,12,0.34) 100%)" }} />
      <AbsoluteFill style={{ justifyContent: "space-between", padding: "58px 64px 74px", pointerEvents: "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#e0c99e", fontFamily: "Arial, sans-serif", fontSize: 19, letterSpacing: 4, fontWeight: 700 }}>
            THE LAST VOTE
          </div>
          <div style={{ color: "rgba(238,233,222,0.72)", fontFamily: "Arial, sans-serif", fontSize: 16, letterSpacing: 2 }}>
            PHILIPPINES · 2025—2026
          </div>
        </div>
        <div style={{ padding: "34px 30px 30px", borderLeft: "5px solid #d5b77a", background: "linear-gradient(90deg, rgba(9,15,23,0.82), rgba(9,15,23,0.12))" }}>
          <div style={{ color: "#d9c69f", fontFamily: "Arial, sans-serif", fontSize: 19, letterSpacing: 4, marginBottom: 16 }}>
            ANG HULING BOTO
          </div>
          <div style={{ color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: 52, fontWeight: 800, lineHeight: 1.02, textShadow: "0 4px 24px rgba(0,0,0,0.65)" }}>
            {beat.title}
          </div>
          <div style={{ color: "#d7d9dc", fontFamily: "Arial, sans-serif", fontSize: 20, marginTop: 18, letterSpacing: 1 }}>
            {mm}:{ss}  /  01:30
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: "none", justifyContent: "flex-end" }}>
        <div style={{ height: 5, width: "100%", background: "rgba(255,255,255,0.18)" }}>
          <div style={{ height: 5, width: `${(frame / (LAST_VOTE_TOTAL_FRAMES - 1)) * 100}%`, background: "#d5b77a" }} />
        </div>
      </AbsoluteFill>
      <Opening30s frame={frame} />
    </AbsoluteFill>
  );
};
