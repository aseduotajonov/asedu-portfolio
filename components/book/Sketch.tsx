import type { CSSProperties, ReactNode } from "react";
import type { Part, Project } from "@/content/types";
import { ui } from "@/content/ui";

/**
 * A drafting-style system drawing of a project: the device on top, the parts of the
 * system as symbols underneath, wired to it, each with a numbered balloon.
 * Strokes draw themselves in once the page is `visible`; a screenshot, if any,
 * is then "rendered" over the device outline.
 */

const W = 400;
const H = 300;
const DEVICE = { x: 40, y: 12, w: 320, h: 160 };
const SYMBOL_Y = 238;

type Ink = () => { className: string; pathLength: number; style: CSSProperties };

/** A pen for one drawing: each stroke gets a growing delay so lines appear one by one. */
function makePen(): Ink {
  let order = 0;
  return () => ({ className: "ink", pathLength: 1, style: { "--d": `${(order++ % 40) * 45}ms` } as CSSProperties });
}

function Browser({ children, ink }: { children: ReactNode; ink: Ink }) {
  const { x, y, w, h } = DEVICE;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} {...ink()} />
      <line x1={x} y1={y + 18} x2={x + w} y2={y + 18} {...ink()} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 11} cy={y + 9} r={3} {...ink()} />
      ))}
      <rect x={x + 54} y={y + 4} width={150} height={10} rx={5} {...ink()} />
      {children}
    </g>
  );
}

function PrepNovaDevice({ ink }: { ink: Ink }) {
  const { x, y } = DEVICE;
  return (
    <Browser ink={ink}>
      <line x1={x + 70} y1={y + 18} x2={x + 70} y2={y + 160} {...ink()} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={x + 12} y1={y + 36 + i * 18} x2={x + 58} y2={y + 36 + i * 18} {...ink()} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={x + 84} y1={y + 36 + i * 13} x2={x + (i % 3 === 2 ? 170 : 210)} y2={y + 36 + i * 13} {...ink()} />
      ))}
      <rect x={x + 84} y={y + 128} width={126} height={24} rx={8} {...ink()} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={x + 236} cy={y + 40 + i * 26} r={7} {...ink()} />
          <line x1={x + 250} y1={y + 40 + i * 26} x2={x + 306} y2={y + 40 + i * 26} {...ink()} />
        </g>
      ))}
    </Browser>
  );
}

function ChessDevice({ ink }: { ink: Ink }) {
  const { x, y } = DEVICE;
  const s = 16;
  const bx = x + 16;
  const by = y + 24;
  return (
    <Browser ink={ink}>
      <rect x={bx} y={by} width={s * 8} height={s * 8} {...ink()} />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <line x1={bx + i * s} y1={by} x2={bx + i * s} y2={by + 8 * s} {...ink()} />
          <line x1={bx} y1={by + i * s} x2={bx + 8 * s} y2={by + i * s} {...ink()} />
        </g>
      ))}
      <path d={`M ${bx + 6.5 * s} ${by + 7.5 * s} Q ${bx + 6.5 * s} ${by + 5.5 * s} ${bx + 5.5 * s} ${by + 5.5 * s}`} {...ink()} />
      <circle cx={bx + 5.5 * s} cy={by + 5.5 * s} r={5} {...ink()} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <line x1={x + 166} y1={y + 34 + i * 20} x2={x + 190} y2={y + 34 + i * 20} {...ink()} />
          <line x1={x + 200} y1={y + 34 + i * 20} x2={x + (i % 2 ? 268 : 300)} y2={y + 34 + i * 20} {...ink()} />
        </g>
      ))}
    </Browser>
  );
}

function TillDevice({ ink }: { ink: Ink }) {
  const { x, y, w } = DEVICE;
  return (
    <g>
      <rect x={x} y={y} width={w - 70} height={140} rx={5} {...ink()} />
      <line x1={x + 100} y1={y + 140} x2={x + 150} y2={y + 140} {...ink()} />
      <path d={`M ${x + 115} ${y + 140} L ${x + 108} ${y + 158} L ${x + 142} ${y + 158} L ${x + 135} ${y + 140}`} {...ink()} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={x + 10 + c * 52} y={y + 12 + r * 40} width={44} height={32} rx={3} {...ink()} />
        )),
      )}
      <line x1={x + 170} y1={y + 8} x2={x + 170} y2={y + 132} {...ink()} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={x + 180} y1={y + 22 + i * 16} x2={x + 240} y2={y + 22 + i * 16} {...ink()} />
      ))}
      <rect x={x + 180} y={y + 100} width={60} height={22} rx={3} {...ink()} />
      <path d={`M ${x + 268} ${y + 20} h 50 v 120 l -8 -6 l -8 6 l -9 -6 l -8 6 l -9 -6 l -8 6 z`} {...ink()} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={x + 276} y1={y + 36 + i * 14} x2={x + 310} y2={y + 36 + i * 14} {...ink()} />
      ))}
    </g>
  );
}

function PlannerDevice({ ink }: { ink: Ink }) {
  const { x, y } = DEVICE;
  return (
    <g>
      <rect x={x + 10} y={y} width={84} height={160} rx={12} {...ink()} />
      <line x1={x + 40} y1={y + 8} x2={x + 64} y2={y + 8} {...ink()} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={x + 20} y={y + 24 + i * 24} width={10} height={10} rx={2} {...ink()} />
          <line x1={x + 38} y1={y + 29 + i * 24} x2={x + (i % 2 ? 70 : 84)} y2={y + 29 + i * 24} {...ink()} />
        </g>
      ))}
      <path d={`M ${x + 22} ${y + 28} l 3 4 l 6 -8`} {...ink()} />
      <path d={`M ${x + 112} ${y + 70} C ${x + 130} ${y + 50} ${x + 150} ${y + 50} ${x + 168} ${y + 70}`} {...ink()} />
      <path d={`M ${x + 168} ${y + 90} C ${x + 150} ${y + 110} ${x + 130} ${y + 110} ${x + 112} ${y + 90}`} {...ink()} />
      <rect x={x + 180} y={y + 18} width={140} height={100} rx={5} {...ink()} />
      <line x1={x + 230} y1={y + 118} x2={x + 270} y2={y + 118} {...ink()} />
      <line x1={x + 220} y1={y + 132} x2={x + 280} y2={y + 132} {...ink()} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={x + 192} y1={y + 36 + i * 18} x2={x + (i % 2 ? 270 : 300)} y2={y + 36 + i * 18} {...ink()} />
      ))}
    </g>
  );
}

/** A small engineering symbol for one part of the system. */
function SymbolFor({ part, cx, ink }: { part: Part; cx: number; ink: Ink }) {
  const cy = SYMBOL_Y;
  const id = part.id;
  if (id === "db")
    return (
      <g>
        <ellipse cx={cx} cy={cy - 12} rx={16} ry={5} {...ink()} />
        <path d={`M ${cx - 16} ${cy - 12} v 22 a 16 5 0 0 0 32 0 v -22`} {...ink()} />
        <path d={`M ${cx - 16} ${cy - 1} a 16 5 0 0 0 32 0`} {...ink()} />
      </g>
    );
  if (id === "ai")
    return (
      <g>
        <rect x={cx - 13} y={cy - 13} width={26} height={26} rx={3} {...ink()} />
        <rect x={cx - 6} y={cy - 6} width={12} height={12} {...ink()} />
        {[-7, 0, 7].map((d) => (
          <g key={d}>
            <line x1={cx + d} y1={cy - 13} x2={cx + d} y2={cy - 19} {...ink()} />
            <line x1={cx + d} y1={cy + 13} x2={cx + d} y2={cy + 19} {...ink()} />
          </g>
        ))}
      </g>
    );
  if (id === "auth")
    return (
      <g>
        <circle cx={cx - 8} cy={cy} r={8} {...ink()} />
        <path d={`M ${cx} ${cy} h 18 v 7 M ${cx + 11} ${cy} v 6`} {...ink()} />
      </g>
    );
  if (id === "bot")
    return <path d={`M ${cx - 16} ${cy} L ${cx + 16} ${cy - 13} L ${cx + 8} ${cy + 14} L ${cx} ${cy + 4} Z M ${cx} ${cy + 4} L ${cx + 16} ${cy - 13}`} {...ink()} />;
  if (id === "srs" || id === "sync")
    return (
      <g>
        <path d={`M ${cx - 13} ${cy} a 13 13 0 0 1 24 -7 l 2 -6 M ${cx + 13} ${cy - 7} l -6 0`} {...ink()} />
        <path d={`M ${cx + 13} ${cy} a 13 13 0 0 1 -24 7 l -2 6 M ${cx - 13} ${cy + 7} l 6 0`} {...ink()} />
      </g>
    );
  if (id === "api") return <path d={`M ${cx - 6} ${cy - 15} q -8 0 -8 8 v 3 l -5 4 l 5 4 v 3 q 0 8 8 8 M ${cx + 6} ${cy - 15} q 8 0 8 8 v 3 l 5 4 l -5 4 v 3 q 0 8 -8 8`} {...ink()} />;
  if (id === "admin")
    return (
      <g>
        <line x1={cx - 16} y1={cy + 14} x2={cx + 16} y2={cy + 14} {...ink()} />
        {[-10, 0, 10].map((d, i) => (
          <rect key={d} x={cx + d - 3} y={cy + 14 - (10 + i * 8)} width={6} height={10 + i * 8} {...ink()} />
        ))}
      </g>
    );
  if (id === "desktop")
    return (
      <g>
        <rect x={cx - 17} y={cy - 13} width={34} height={22} rx={2} {...ink()} />
        <path d={`M ${cx - 6} ${cy + 15} h 12 M ${cx} ${cy + 9} v 6`} {...ink()} />
      </g>
    );
  return <rect x={cx - 14} y={cy - 12} width={28} height={24} rx={3} {...ink()} />;
}

/** Where a screenshot lands on each drawing, in drawing units. */
const SCREEN_AREA: Record<string, { x: number; y: number; w: number; h: number }> = {
  "asha-market": { x: DEVICE.x, y: DEVICE.y, w: DEVICE.w - 70, h: 140 },
  reja: { x: DEVICE.x + 10, y: DEVICE.y, w: 84, h: 160 },
};
const BROWSER_AREA = { x: DEVICE.x, y: DEVICE.y + 18, w: DEVICE.w, h: DEVICE.h - 18 };

const DEVICES: Record<string, (props: { ink: Ink }) => ReactNode> = {
  prepnova: PrepNovaDevice,
  "shaxmat-polvon": ChessDevice,
  "asha-market": TillDevice,
  reja: PlannerDevice,
};

function Balloon({ n, cx, cy }: { n: number; cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={10} className="balloon" />
      <text x={cx} y={cy + 4} textAnchor="middle" className="balloon-text">
        {n}
      </text>
    </g>
  );
}

export default function Sketch({ project, visible }: { project: Project; visible: boolean }) {
  const ink = makePen();
  const Device = DEVICES[project.slug] ?? PrepNovaDevice;
  const [main, ...rest] = project.parts;
  const step = rest.length ? (W - 80) / rest.length : 0;
  const xs = rest.map((_, i) => 40 + step * (i + 0.5));
  const screen = project.screens[0];
  const area = SCREEN_AREA[project.slug] ?? BROWSER_AREA;

  return (
    <figure className="sketch" data-visible={visible}>
      <div className="sketch-art">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${ui.drawingOf} ${project.name}`}>
          <Device ink={ink} />
          {xs.map((cx, i) => (
            <path key={i} d={`M ${cx} ${DEVICE.y + DEVICE.h} V ${DEVICE.y + DEVICE.h + 22} M ${cx} ${SYMBOL_Y - 30} V ${SYMBOL_Y - 20}`} {...ink()} className="ink wire" />
          ))}
          <line x1={xs[0] ?? 0} y1={DEVICE.y + DEVICE.h + 22} x2={xs[xs.length - 1] ?? 0} y2={DEVICE.y + DEVICE.h + 22} {...ink()} className="ink wire" />
          {rest.map((part, i) => (
            <SymbolFor key={part.id} part={part} cx={xs[i]} ink={ink} />
          ))}
          {main && <Balloon n={1} cx={DEVICE.x + DEVICE.w - 4} cy={DEVICE.y + 4} />}
          {rest.map((part, i) => (
            <Balloon key={part.id} n={i + 2} cx={xs[i] + 24} cy={SYMBOL_Y - 22} />
          ))}
        </svg>
        {screen && (
          <div
            className="sketch-render-area"
            style={{
              left: `${(area.x / W) * 100}%`,
              top: `${(area.y / H) * 100}%`,
              width: `${(area.w / W) * 100}%`,
              height: `${(area.h / H) * 100}%`,
            }}
          >
            <div className="sketch-render">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={screen} alt={`${ui.screenshotOf} ${project.name}`} loading="lazy" />
            </div>
            <span className="render-line" aria-hidden="true" />
          </div>
        )}
      </div>
      <ol className="sketch-legend">
        {project.parts.map((part, i) => (
          <li key={part.id}>
            <span className="callout-num">{i + 1}</span>
            <span>{part.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
