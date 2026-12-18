import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { LAST_VOTE_CAST } from "./cast";
import { LAST_VOTE_BEATS, lastVoteBeatAt, LAST_VOTE_TOTAL_FRAMES } from "./story";
import { Pen, bodyFront } from "./engine/toon";
import { InkPass, noInkFallback } from "./engine/ink";
import { LensBlur } from "./engine/lensblur";
import { GradeEffect, GRADES } from "./engine/grade";

const W = 1080;
const H = 1920;

const makeCharacterTexture = (outfit: (typeof LAST_VOTE_CAST)[number]["outfit"], seed: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create character drawing context");
  const pen = new Pen(ctx);
  bodyFront(pen, outfit, { mode: "stand", expr: "neutral", seed, light: -0.7 });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
};

const paletteForBeat = (id: string) => {
  if (id === "01" || id === "09") return { sky: "#172536", ground: "#263747", accent: "#d5b77a" };
  if (id === "02" || id === "03" || id === "04") return { sky: "#283343", ground: "#41434a", accent: "#c5b08b" };
  if (id === "05" || id === "06" || id === "07" || id === "08") return { sky: "#202936", ground: "#343b46", accent: "#d7c9aa" };
  return { sky: "#243142", ground: "#39404a", accent: "#c9b58f" };
};

const CharacterCards: React.FC<{ frame: number }> = ({ frame }) => {
  const textures = useMemo(
    () => LAST_VOTE_CAST.map((c, i) => makeCharacterTexture(c.outfit, i + 11)),
    [],
  );
  const visible = frame < 330 ? [0, 1, 2, 3, 4] : frame < 5700 ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4];
  return (
    <group>
      {visible.map((index, slot) => {
        const c = LAST_VOTE_CAST[index];
        const x = (slot - (visible.length - 1) / 2) * 1.75;
        const scale = c.heightScale;
        return (
          <mesh key={c.id} position={[x, 1.12 * scale, 0.8]} scale={[1.05 * scale, 2.1 * scale, 1]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial map={textures[index]} transparent side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

const InstitutionalEnvironment: React.FC<{ frame: number; beatId: string }> = ({ frame, beatId }) => {
  const palette = paletteForBeat(beatId);
  const { camera } = useThree();
  const t = frame / 30;
  const chamber = beatId === "05" || beatId === "06" || beatId === "07" || beatId === "08";
  const close = beatId === "07" || beatId === "08";
  const perspectiveCamera = camera as THREE.PerspectiveCamera;
  perspectiveCamera.position.set(close ? 0.2 : Math.sin(t * 0.13) * 0.45, close ? 2.6 : 3.2, close ? 7.3 : 9.5);
  perspectiveCamera.lookAt(0, chamber ? 1.65 : 1.15, 0);
  perspectiveCamera.updateProjectionMatrix();

  return (
    <>
      <color attach="background" args={[palette.sky]} />
      <fog attach="fog" args={[palette.sky, 12, 28]} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[-4, 8, 5]} intensity={2.1} color="#fff0d8" />
      <directionalLight position={[5, 4, -3]} intensity={0.55} color="#9fb9df" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={palette.ground} roughness={0.94} />
      </mesh>

      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[(i - 4) * 3.8, 2.4 + (i % 3) * 0.7, -8.5]}>
          <boxGeometry args={[3.2, 4.8 + (i % 3) * 1.4, 1.2]} />
          <meshStandardMaterial color={i % 2 ? "#4d5662" : "#62636a"} roughness={0.9} />
        </mesh>
      ))}

      <group position={[0, 0, -3.6]}>
        <mesh position={[0, 2.2, 0]}>
          <boxGeometry args={[10.5, 4.4, 1.1]} />
          <meshStandardMaterial color={chamber ? "#716b60" : "#555c65"} roughness={0.86} />
        </mesh>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[(i - 2.5) * 1.65, 2.1, 0.72]}>
            <cylinderGeometry args={[0.22, 0.28, 4.2, 12]} />
            <meshStandardMaterial color="#c5b99f" roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 4.55, 0]}>
          <boxGeometry args={[11.5, 0.42, 1.5]} />
          <meshStandardMaterial color={palette.accent} roughness={0.75} />
        </mesh>
      </group>

      {chamber && (
        <group position={[0, 0, -1.9]}>
          <mesh position={[0, 0.85, -0.2]}>
            <boxGeometry args={[5.8, 1.7, 1.0]} />
            <meshStandardMaterial color="#655e55" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.8, -0.25]}>
            <boxGeometry args={[6.2, 0.18, 1.2]} />
            <meshStandardMaterial color="#c6b99e" roughness={0.8} />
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
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 0.34),
  }), [camera, scene]);

  React.useEffect(() => () => {
    fx.ink.dispose();
    fx.lens.pre.dispose();
    fx.lens.main.dispose();
    fx.tone.dispose();
    fx.grade.dispose();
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

  // Transparent character cards must not be included in the world-only outline pass.
  noInkFallback(scene);

  return (
    <>
      <InstitutionalEnvironment frame={frame} beatId={beatId} />
      <CharacterCards frame={frame} />
      <EffectComposer multisampling={0}>
        <primitive object={fx.ink} dispose={null} />
        <primitive object={fx.lens.pre} dispose={null} />
        <primitive object={fx.lens.main} dispose={null} />
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.grade} dispose={null} />
      </EffectComposer>
    </>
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
      <ThreeCanvas width={W} height={H} shadows gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 38, near: 0.1, far: 100 }}>
        <Scene frame={frame} beatId={beat.id} />
      </ThreeCanvas>
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: 72, pointerEvents: "none" }}>
        <div style={{ color: "#d9c69f", fontFamily: "Arial, sans-serif", fontSize: 25, letterSpacing: 5, marginBottom: 18 }}>
          THE LAST VOTE · ANG HULING BOTO
        </div>
        <div style={{ color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: 54, fontWeight: 700, lineHeight: 1.08 }}>
          {beat.title}
        </div>
        <div style={{ color: "#d7d9dc", fontFamily: "Arial, sans-serif", fontSize: 22, marginTop: 20 }}>
          {mm}:{ss}  /  04:30
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: "none", border: "1px solid rgba(220,205,170,0.24)" }} />
    </AbsoluteFill>
  );
};
