"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const SPACING = 0.42;
const OPACITY = 0.45;
const HOLD = 0.8; // seconds the points stay scattered
const SWEEP = 1.6; // delay between the first and the last column
const SETTLE = 3.2; // time each point takes to reach its place
const TOTAL = HOLD + SWEEP + SETTLE;

const ease = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

// Scattered start, grid destination. Fewer points on the left, where the text is.
function createField(width: number, height: number) {
  const start: number[] = [];
  const target: number[] = [];
  const colors: number[] = [];
  const delays: number[] = [];
  const columns = Math.ceil(width / SPACING);
  const rows = Math.ceil(height / SPACING);

  for (let c = 0; c <= columns; c++) {
    const progress = c / columns;
    for (let r = 0; r <= rows; r++) {
      if (Math.random() > 0.35 + progress * 0.5) continue;
      const cyan = Math.random() < 0.12 + progress * 0.25;
      start.push(
        (Math.random() - 0.5) * width * 1.1,
        (Math.random() - 0.5) * height * 1.1,
        (Math.random() - 0.5) * 3
      );
      target.push((c - columns / 2) * SPACING, (r - rows / 2) * SPACING, 0);
      colors.push(...(cyan ? [0, 0.96, 0.83] : [0.2, 0.2, 0.2]));
      delays.push(HOLD + progress * SWEEP);
    }
  }

  return {
    start,
    target,
    delays,
    positions: new Float32Array(start),
    colors: new Float32Array(colors),
  };
}

function Particles({ still }: { still: boolean }) {
  const points = useRef<THREE.Points>(null);
  const startedAt = useRef<number | null>(null);
  const { width, height } = useThree((state) => state.viewport);
  const field = useMemo(() => createField(width, height), [width, height]);

  // Plays once. With frameloop="demand" nothing renders after the last frame.
  useFrame(({ invalidate }) => {
    if (!points.current) return;
    startedAt.current ??= performance.now();
    const time = still
      ? TOTAL
      : (performance.now() - startedAt.current) / 1000;

    const position = points.current.geometry.attributes.position;
    field.delays.forEach((delay, i) => {
      const t = ease(THREE.MathUtils.clamp((time - delay) / SETTLE, 0, 1));
      position.setXYZ(
        i,
        THREE.MathUtils.lerp(field.start[i * 3], field.target[i * 3], t),
        THREE.MathUtils.lerp(field.start[i * 3 + 1], field.target[i * 3 + 1], t),
        THREE.MathUtils.lerp(field.start[i * 3 + 2], field.target[i * 3 + 2], t)
      );
    });
    position.needsUpdate = true;
    (points.current.material as THREE.PointsMaterial).opacity =
      OPACITY * Math.min(1, time / HOLD);

    if (time < TOTAL) invalidate();
  });

  return (
    <points ref={points} key={`${width}x${height}`} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[field.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0} sizeAttenuation />
    </points>
  );
}

export default function ParticleField() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ background: "transparent" }}
      frameloop="demand"
      dpr={[1, 1.5]}
    >
      <Particles still={reduced ?? false} />
    </Canvas>
  );
}
