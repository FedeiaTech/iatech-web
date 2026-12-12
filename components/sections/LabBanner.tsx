"use client";

import Image from "next/image";
import { useRef } from "react";

type BannerId = "ferrematica" | "conidia" | "spritelab";

const W = 400;
const H = 150;

/* Real project banners; Conidia has none yet, so it keeps a drawn scene. */
const IMAGES: Partial<Record<BannerId, { src: string; position: string }>> = {
  ferrematica: { src: "/lab/ferrematica.webp", position: "50% 50%" },
  spritelab: { src: "/lab/spritelab.webp", position: "50% 6%" },
};

/**
 * Wide banner for a Lab card: the project's own banner image, or a drawn
 * scene when it has none. It follows the pointer with a light parallax,
 * skipped when the user prefers reduced motion (see globals.css).
 */
export default function LabBanner({ id }: { id: BannerId }) {
  const ref = useRef<HTMLDivElement>(null);
  const image = IMAGES[id];

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", (x - 0.5).toFixed(3));
    el.style.setProperty("--my", (y - 0.5).toFixed(3));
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
      {image ? (
        <div className="lab-layer lab-photo absolute inset-0" style={{ ["--d" as string]: "8px" }}>
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            style={{ objectPosition: image.position }}
          />
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <defs>
            <pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            </pattern>
            <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#grid-${id})`} />
          <rect width={W} height={H} fill={`url(#glow-${id})`} />
          <Conidia />
        </svg>
      )}
    </div>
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
