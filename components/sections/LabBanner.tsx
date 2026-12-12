"use client";

import { useRef, useState } from "react";

type BannerId = "ferrematica" | "conidia" | "spritelab";

const W = 400;
const H = 150;

/**
 * Wide procedural banner for a Lab card. Each project gets a scene drawn from
 * what it does, and the scene follows the pointer with a light parallax.
 * Motion is skipped when the user prefers reduced motion (see globals.css).
 */
export default function LabBanner({ id }: { id: BannerId }) {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(2);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", (x - 0.5).toFixed(3));
    el.style.setProperty("--my", (y - 0.5).toFixed(3));
    if (id === "spritelab") setFrame(Math.min(5, Math.max(0, Math.floor(x * 6))));
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
      className="lab-banner relative h-36 overflow-hidden border-b border-white/[0.06] bg-[#06090a]"
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
          <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={id === "conidia" ? "#38bdf8" : id === "spritelab" ? "#00e676" : "#00f5d4"} stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#grid-${id})`} />
        <rect width={W} height={H} fill={`url(#glow-${id})`} />
        {id === "ferrematica" && <Ferrematica />}
        {id === "conidia" && <Conidia />}
        {id === "spritelab" && <SpriteLab frame={frame} />}
      </svg>
    </div>
  );
}

/* Point of sale, online store and deliveries joined by one data line. */
function Ferrematica() {
  const c = "#00f5d4";
  return (
    <>
      <path
        className="lab-flow"
        d="M118 78 C150 78 150 60 200 60 C250 60 260 96 305 96"
        fill="none"
        stroke={c}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />
      {/* Ticket */}
      <g className="lab-layer" style={{ ["--d" as string]: "10px" }}>
        <path d="M80 40H118V112L113 108L108 112L103 108L98 112L93 108L88 112L83 108L80 112Z" fill="#0c1513" stroke={c} strokeOpacity="0.7" />
        {[52, 60, 68, 76].map((y, i) => (
          <rect key={y} x="86" y={y} width={i === 3 ? 14 : 26} height="2.5" fill={c} fillOpacity={i === 3 ? 0.9 : 0.4} />
        ))}
        <rect x="86" y="88" width="26" height="1" fill={c} fillOpacity="0.4" />
        <rect x="98" y="94" width="14" height="4" fill={c} fillOpacity="0.85" />
      </g>
      {/* Store shelf */}
      <g className="lab-layer" style={{ ["--d" as string]: "6px" }}>
        <rect x="168" y="34" width="64" height="52" fill="#0c1513" stroke={c} strokeOpacity="0.5" />
        {[0, 1, 2].map((col) =>
          [0, 1].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={175 + col * 19}
              y={41 + row * 22}
              width="12"
              height="15"
              fill={c}
              fillOpacity={(col + row) % 2 ? 0.25 : 0.55}
            />
          )),
        )}
      </g>
      {/* Delivery pin */}
      <g className="lab-layer" style={{ ["--d" as string]: "12px" }}>
        <path d="M305 72C296 72 290 79 290 87C290 98 305 110 305 110C305 110 320 98 320 87C320 79 314 72 305 72Z" fill="#0c1513" stroke={c} strokeOpacity="0.8" />
        <circle cx="305" cy="87" r="4.5" fill={c} />
        <ellipse cx="305" cy="118" rx="14" ry="3" fill={c} fillOpacity="0.15" />
      </g>
    </>
  );
}

/* Several agents around one workspace. */
function Conidia() {
  const c = "#38bdf8";
  const agents = [
    [118, 46, 1],
    [104, 102, 2],
    [282, 40, 2],
    [298, 98, 1],
    [200, 22, 2],
    [200, 130, 1],
  ] as const;
  return (
    <>
      <g className="lab-layer" style={{ ["--d" as string]: "4px" }}>
        <circle cx="200" cy="76" r="62" fill="none" stroke={c} strokeOpacity="0.12" />
        <circle cx="200" cy="76" r="40" fill="none" stroke={c} strokeOpacity="0.18" strokeDasharray="2 5" />
      </g>
      {agents.map(([x, y, depth]) => (
        <g key={`${x}-${y}`} className="lab-layer" style={{ ["--d" as string]: `${depth * 7}px` }}>
          <line className="lab-link" x1="200" y1="76" x2={x} y2={y} stroke={c} strokeOpacity="0.25" />
          <circle cx={x} cy={y} r={depth === 2 ? 5 : 3.5} fill={c} fillOpacity={depth === 2 ? 0.9 : 0.6} />
        </g>
      ))}
      <g className="lab-layer" style={{ ["--d" as string]: "2px" }}>
        <circle cx="200" cy="76" r="20" fill="#0b1620" stroke={c} strokeOpacity="0.8" />
        <circle cx="200" cy="76" r="9" fill={c} />
      </g>
    </>
  );
}

/* A sprite sheet: six frames of one jump, with the crop box on the frame under the pointer. */
function SpriteLab({ frame }: { frame: number }) {
  const c = "#00e676";
  const heights = [0, 14, 24, 24, 14, 0];
  const cell = 46;
  const x0 = 214 - (cell * 6) / 2;
  const y0 = 50;
  return (
    <g className="lab-layer" style={{ ["--d" as string]: "5px" }}>
      {heights.map((h, i) => {
        const x = x0 + i * cell;
        const cx = x + cell / 2;
        const ground = y0 + cell + 10;
        return (
          <g key={i}>
            <rect x={x} y={y0} width={cell} height={cell + 18} fill="#0a120d" stroke={c} strokeOpacity="0.2" />
            <ellipse cx={cx} cy={ground + 3} rx={10 - h / 5} ry="2" fill={c} fillOpacity="0.15" />
            <rect x={cx - 7} y={ground - 22 - h} width="14" height="20" fill={c} fillOpacity={i === frame ? 0.95 : 0.45} />
            <rect x={cx - 3} y={ground - 17 - h} width="3" height="3" fill="#06090a" />
          </g>
        );
      })}
      <rect
        className="lab-crop"
        x={x0 + frame * cell + 2}
        y={y0 + 2}
        width={cell - 4}
        height={cell + 14}
        fill="none"
        stroke={c}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text x={x0 + cell * 6} y={y0 - 10} textAnchor="end" fill={c} fillOpacity="0.6" fontSize="9" fontFamily="monospace">
        {`frame ${frame + 1}/6`}
      </text>
    </g>
  );
}
