const INK = "#171717";
const SKY = "#f4f3ee";
const HILL = "#e6e3da";
const YELLOW = "#F4E64D";

const W = 240;
const GROUND = 52;

/** Stair-stepped hill silhouette, run-length encoded into rects. */
function hillRects(base: number, amp: number, a: number, b: number, phase: number) {
  const heights: number[] = [];
  const turn = (2 * Math.PI) / W;
  // whole numbers of cycles per tile, so neighbouring tiles join without a seam
  for (let x = 0; x < W; x += 1) {
    heights.push(Math.round(base + amp * Math.sin(turn * a * x + phase) + (amp / 2.5) * Math.sin(turn * b * x + phase * 2)));
  }
  const rects: { x: number; h: number; w: number }[] = [];
  for (const [x, h] of heights.entries()) {
    const last = rects[rects.length - 1];
    if (last && last.h === h) last.w += 1;
    else rects.push({ x, h, w: 1 });
  }
  return rects;
}

const farHills = hillRects(14, 6, 2, 5, 0.6);
const nearHills = hillRects(7, 3.5, 4, 9, 2.2);

/** Each row is [startColumn, endColumn] (inclusive) from top to bottom. */
const CLOUD_ROWS: [number, number][] = [
  [5, 9],
  [2, 14],
  [0, 17],
];

function Cloud({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {CLOUD_ROWS.map(([s, e], i) => (
        <rect key={`o${i}`} x={s - 1} y={i - 1} width={e - s + 3} height={3} fill={INK} />
      ))}
      {CLOUD_ROWS.map(([s, e], i) => (
        <rect key={`i${i}`} x={s} y={i} width={e - s + 1} height={1} fill={SKY} />
      ))}
    </g>
  );
}

function Cactus({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${GROUND - 11})`} fill={INK}>
      <rect x="3" y="0" width="2" height="11" />
      <rect x="0" y="3" width="1" height="4" />
      <rect x="0" y="6" width="4" height="1" />
      <rect x="7" y="2" width="1" height="4" />
      <rect x="4" y="5" width="4" height="1" />
    </g>
  );
}

function Shrub({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${GROUND - 3})`} fill={INK}>
      <rect x="1" y="1" width="1" height="2" />
      <rect x="3" y="0" width="1" height="3" />
      <rect x="5" y="1" width="1" height="2" />
    </g>
  );
}

const dashes = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 17 + (i % 3) * 5) % W,
  w: 2 + (i % 3),
  y: GROUND + 2 + (i % 2) * 2,
  yellow: i % 9 === 4,
}));

const TILES = [0, 1, 2, 3];

function Tile({ index }: { index: number }) {
  const alt = index % 2 === 1;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${W} 60`}
      shapeRendering="crispEdges"
      className="block h-full w-auto shrink-0"
      style={{ aspectRatio: `${W} / 60` }}
    >
      <g fill={HILL}>
        {farHills.map((r) => (
          <rect key={`f${r.x}`} x={r.x} y={GROUND - r.h - 10} width={r.w} height={r.h + 10} />
        ))}
      </g>
      <g fill={INK} opacity="0.9">
        {nearHills.map((r) => (
          <rect key={`n${r.x}`} x={r.x} y={GROUND - r.h} width={r.w} height={1} />
        ))}
      </g>

      <g className="pixel-drift">
        {alt ? (
          <>
            <Cloud x={40} y={14} />
            <Cloud x={160} y={6} />
          </>
        ) : (
          <>
            <Cloud x={24} y={8} />
            <Cloud x={118} y={16} />
            <Cloud x={196} y={6} />
          </>
        )}
      </g>

      {index === 2 && (
        <g>
          <rect x="206" y="14" width="8" height="8" fill={INK} />
          <rect x="207" y="13" width="6" height="10" fill={INK} />
          <rect x="205" y="15" width="10" height="6" fill={INK} />
          <rect x="207" y="15" width="6" height="6" fill={YELLOW} />
          <rect x="208" y="14" width="4" height="8" fill={YELLOW} />
          <rect x="206" y="16" width="8" height="4" fill={YELLOW} />
        </g>
      )}

      {alt ? (
        <>
          <Cactus x={70} />
          <Shrub x={30} />
          <Shrub x={190} />
        </>
      ) : (
        <>
          <Cactus x={14} />
          <Cactus x={150} />
          <Shrub x={64} />
          <Shrub x={96} />
          <Shrub x={226} />
        </>
      )}

      <rect x="0" y={GROUND} width={W} height="1" fill={INK} />
      {dashes.map((d, i) => (
        <rect key={i} x={d.x} y={d.y} width={d.w} height="1" fill={d.yellow ? YELLOW : INK} opacity={d.yellow ? 1 : 0.55} />
      ))}
    </svg>
  );
}

/** Decorative pixel landscape, tiled seamlessly and centred. Hidden from assistive tech, never takes clicks. */
export function PixelScenery({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <div className="relative left-1/2 flex h-full w-max -translate-x-1/2">
        {TILES.map((i) => (
          <Tile key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
