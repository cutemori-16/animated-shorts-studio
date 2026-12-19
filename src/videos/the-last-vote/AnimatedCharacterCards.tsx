import React, { useMemo } from "react";
import * as THREE from "three";
import { LAST_VOTE_CAST } from "./cast";
import { Pen, bodyFront, type Expr } from "./engine/toon";
import { cardShade } from "./engine/cardshade";

type ActorAsset = {
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
  material: THREE.MeshLambertMaterial;
};

const drawActor = (
  asset: ActorAsset,
  index: number,
  frame: number,
  beatId: string,
) => {
  const character = LAST_VOTE_CAST[index];
  const ctx = asset.canvas.getContext("2d");
  if (!ctx) return;

  const t = frame / 30;
  const seed = index + 11;
  const phase = (t * (0.42 + (index % 4) * 0.035) + index * 0.173) % 1;
  const blinkCycle = (frame + index * 37) % (91 + (index % 5) * 13);
  const blink = blinkCycle < 4 ? 1 : 0;
  const isSenator = character.role === "senator";
  const isMark = character.id === "SEN-MV";

  let expression: Expr = character.defaultExpression;
  if (beatId === "01") expression = index === 0 ? "stern" : index % 2 === 0 ? "nervous" : "neutral";
  if (beatId === "02") expression = index === 2 ? "shock" : index % 2 === 0 ? "stern" : "nervous";
  if (beatId === "03") expression = index % 3 === 0 ? "shock" : "stern";
  if (beatId === "04") expression = index % 2 === 0 ? "stern" : "neutral";
  if (beatId === "05") expression = isMark ? "stern" : index % 2 === 0 ? "nervous" : "stern";
  if (beatId === "06") expression = index % 2 === 0 ? "relief" : "neutral";

  // Small, unsynchronised performance beats keep the ensemble from moving like one loop.
  const nod = Math.sin(t * (1.15 + (index % 3) * 0.12) + index * 1.7);
  const listenTilt = Math.sin(t * 0.48 + index * 2.1) * 2.2;
  const turn = Math.sin(t * 0.31 + index * 1.23) * 0.12;
  const gestureWindow = ((frame + index * 83) % 330);
  const gesture = gestureWindow > 235 && gestureWindow < 286
    ? Math.sin(((gestureWindow - 235) / 51) * Math.PI)
    : 0;
  const featuredGesture = isMark && beatId === "05" && frame >= 1950 && frame < 2070
    ? Math.sin(((frame - 1950) / 120) * Math.PI)
    : 0;

  ctx.clearRect(0, 0, asset.canvas.width, asset.canvas.height);
  const pen = new Pen(ctx);
  bodyFront(pen, character.outfit, {
    mode: "stroll",
    phase,
    expr: expression,
    blink,
    look: turn,
    facing: Math.sin(t * 0.2 + index) > 0.78 ? 1 : Math.sin(t * 0.2 + index) < -0.78 ? -1 : 0,
    tilt: listenTilt + nod * 0.65,
    headTilt: Math.sin(t * 0.9 + index * 1.8) * 2.8,
    wave: Math.max(gesture * 0.82, featuredGesture * 0.95),
    lift: 24,
    seed,
    light: -0.7,
  });

  // Hand-tailored gold piping is redrawn with every pose so it follows the robe animation.
  if (character.outfit.dress) {
    ctx.save();
    ctx.globalAlpha = 0.78;
    ctx.strokeStyle = "#d8bd82";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(300, 430);
    ctx.lineTo(300, 760);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(250, 468);
    ctx.quadraticCurveTo(300, 500, 350, 468);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(246, 505);
    ctx.lineTo(246, 690);
    ctx.moveTo(354, 505);
    ctx.lineTo(354, 690);
    ctx.stroke();
    ctx.fillStyle = "#e6d3a5";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(300, 535 + i * 48, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Subtle painted grain remains consistent across animation frames.
  ctx.save();
  ctx.globalAlpha = 0.055;
  for (let i = 0; i < 260; i++) {
    const x = (i * 97 + seed * 31) % asset.canvas.width;
    const y = (i * 193 + seed * 17) % asset.canvas.height;
    ctx.fillStyle = i % 2 ? "#ffffff" : "#231b22";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.restore();
  asset.texture.needsUpdate = true;
};

export const AnimatedCharacterCards: React.FC<{ frame: number; beatId: string }> = ({ frame, beatId }) => {
  const assets = useMemo<ActorAsset[]>(() => LAST_VOTE_CAST.map(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 1000;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    const material = cardShade(new THREE.MeshLambertMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.5,
      depthWrite: false,
      side: THREE.DoubleSide,
    }));
    return { canvas, texture, material };
  }), []);

  const voting = frame >= 1800;
  const markIndex = LAST_VOTE_CAST.findIndex((character) => character.id === "SEN-MV");
  // Keep the opening architecture readable: only three small figures appear,
  // staged as distant witnesses in clear forecourt lanes.
  const visible = frame < 900
    ? [0, 2, 4]
    : frame < 1800
      ? [10, 12, 14]
      : [10, 11, 12, 13, 14, markIndex];

  const markFocus = voting ? THREE.MathUtils.smoothstep(frame, 1950, 1980) : 0;
  const markCloseup = voting && frame >= 1950 && frame < 2070;

  return (
    <group>
      {visible.map((index, slot) => {
        const character = LAST_VOTE_CAST[index];
        if (!character) return null;
        const asset = assets[index];
        drawActor(asset, index, frame, beatId);

        const isMark = character.id === "SEN-MV";
        const rearSlot = slot < 5;
        const t = frame / 30;
        const openingGroup = frame < 900 || (frame >= 900 && frame < 1800);
        const baseX = voting
          ? (slot - 2) * 1.48
          : (slot - (visible.length - 1) / 2) * 2.15;
        const openingProgress = frame < 450
          ? THREE.MathUtils.smoothstep(frame, 0, 449)
          : frame < 900
            ? THREE.MathUtils.smoothstep(frame - 450, 0, 449)
            : 0;
        // First 15s: the group advances from the rain-soaked forecourt toward the Senate steps.
        // Second 15s: a different group approaches the Supreme Court in staggered lanes.
        const openingX = frame < 450
          ? baseX * (1 - openingProgress * 0.12) + Math.sin(t * 0.72 + index) * 0.055
          : baseX + Math.sin(t * 0.58 + index * 1.3) * 0.07 - Math.sign(baseX) * openingProgress * 0.12;
        const focus = isMark ? markFocus : 0;
        const scale = voting
          ? character.heightScale * THREE.MathUtils.lerp(0.76, 1.18, focus)
          : character.heightScale * (openingGroup ? 0.58 : 0.92);
        const y = voting ? THREE.MathUtils.lerp(1.08, 1.1, focus) : 0.68;
        // Keep all opening figures on the open forecourt, well in front of
        // the building footprint and stair/column silhouettes.
        const openingZ = frame < 450
          ? THREE.MathUtils.lerp(6.4, 5.4, openingProgress) + ((slot % 2) * 0.12)
          : frame < 900
            ? THREE.MathUtils.lerp(6.2, 5.2, openingProgress) + ((slot % 2) * 0.12)
            : 5.3;
        const z = voting ? THREE.MathUtils.lerp(-0.15 - (rearSlot ? 0.12 : 0), 1.65, focus) : openingZ;
        const x = voting ? baseX + Math.sin(t * 0.35 + index) * 0.035 : openingX;
        const actorX = isMark ? THREE.MathUtils.lerp(x, 0, focus) : x;
        const opacity = voting && !isMark ? THREE.MathUtils.lerp(1, 0.62, markFocus) : 1;
        asset.material.opacity = opacity;
        const breathing = Math.sin(t * 1.1 + index) * 0.012;
        const attentiveTilt = isMark && markCloseup
          ? Math.sin((frame - 1950) / 120 * Math.PI) * 0.012
          : 0;

        return (
          <mesh
            receiveShadow
            key={character.id}
            position={[actorX, y * scale + breathing, z]}
            rotation={[0, 0, Math.sin(t * 0.42 + index) * 0.006 + attentiveTilt]}
            scale={[1.05 * scale, 2.1 * scale, 1]}
          >
            <planeGeometry args={[1, 1]} />
            <primitive object={asset.material} attach="material" />
          </mesh>
        );
      })}
    </group>
  );
};
