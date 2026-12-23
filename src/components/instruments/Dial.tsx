import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/**
 * The parts every round instrument on this panel is made of. All drawn in a 400 × 400 box, centre 200,200;
 * angles are degrees clockwise from the top, as on a compass. The dials are pictures (aria-hidden): the same
 * facts are printed as real text beside them (Panel.tsx).
 */
const C = 200;

const at = (angle: number, r: number): [number, number] => {
  const a = ((angle - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};

export function Ticks({ from = 0, step, count, outer = 172, length, width }: { from?: number; step: number; count: number; outer?: number; length: number; width: number }) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const [x1, y1] = at(from + i * step, outer);
    const [x2, y2] = at(from + i * step, outer - length);
    d += `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  return <path className="dial__ticks" d={d} strokeWidth={width} />;
}

export function Numerals({ items, r, size = 36 }: { items: readonly { angle: number; text: string }[]; r: number; size?: number }) {
  return (
    <g className="dial__numerals" fontSize={size}>
      {items.map(({ angle, text }) => {
        const [x, y] = at(angle, r);
        return (
          <text key={text} x={x.toFixed(1)} y={(y + size * 0.36).toFixed(1)} textAnchor="middle">
            {text}
          </text>
        );
      })}
    </g>
  );
}

/** A coloured arc on the edge of the face, like the green normal-range arc of an airspeed indicator. */
export function Arc({ from, to, r = 166, width = 12 }: { from: number; to: number; r?: number; width?: number }) {
  const [x1, y1] = at(from, r);
  const [x2, y2] = at(to, r);
  return <path className="dial__arc" d={`M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`} strokeWidth={width} />;
}

const HANDS = {
  /** A tachometer needle: slim, white to the tip, dark counterweight behind the hub. */
  needle: { d: 'M200 52 205 74 206 200H194L195 74Z', tail: 'M195 200H205L207 246Q200 252 193 246Z' },
  /** An altimeter's long hand and a clock's minute hand. */
  long: { d: 'M200 46 206 66 204.500 200H195.500L194 66Z', tail: 'M196 200H204L205 238H195Z' },
  /** An altimeter's short hand and a clock's hour hand: broad, with a point. */
  short: { d: 'M200 92 212 116 207 200H193L188 116Z', tail: 'M195 200H205L206 230H194Z' },
} as const;

/**
 * One hand. `from` is where it rests before there is anything to show, `peak` the far end of its scale: when the
 * first value arrives the hand sweeps to the peak and settles (site.css, once), afterwards it just turns.
 */
export function Hand({ kind, angle, from = 0, peak = 360, live, accent }: { kind: keyof typeof HANDS; angle: number; from?: number; peak?: number; live: boolean; accent?: boolean }) {
  const { d, tail } = HANDS[kind];
  const style = { '--angle': `${live ? angle : from}deg`, '--rest': `${from}deg`, '--peak': `${peak}deg` } as CSSProperties;
  return (
    <g className={`dial__hand${live ? ' is-live' : ''}${accent ? ' is-accent' : ''}`} style={style}>
      <path className="dial__tail" d={tail} />
      <path className="dial__blade" d={d} />
    </g>
  );
}

/** The little window with the exact reading. It sits above the hands, so it can always be read. */
export function Window({ text }: { text: string }) {
  const w = text.length > 7 ? 168 : text.length > 5 ? 148 : 104;
  return (
    <g className="dial__window">
      <rect x={C - w / 2} y="222" width={w} height="54" rx="4" />
      <text x={C} y="265" textAnchor="middle" fontSize={text.length > 8 ? 38 : 46}>
        {text}
      </text>
    </g>
  );
}

/** Four screws hold it to the panel; no two slots stand the same way. */
const SCREWS = [
  [20, 20, 24],
  [380, 20, 71],
  [380, 380, 8],
  [20, 380, 52],
] as const;

export function Dial({ children, hands, window: win }: { children: ReactNode; hands: ReactNode; window: ReactNode }) {
  const id = useId();
  return (
    <svg className="dial" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}rim`} x2="0" y2="1">
          <stop className="dial__rim-top" offset="0" />
          <stop className="dial__rim-foot" offset="1" />
        </linearGradient>
        <linearGradient id={`${id}well`} x2="0" y2="1">
          <stop className="dial__well-top" offset="0" />
          <stop className="dial__well-foot" offset="1" />
        </linearGradient>
      </defs>
      {SCREWS.map(([x, y, turn]) => (
        <g className="dial__screw" key={turn} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <circle r="11" />
          <path d="M-6 0H6M0-6V6" />
        </g>
      ))}
      <circle cx={C} cy={C} r="198" fill={`url(#${id}rim)`} />
      <circle cx={C} cy={C} r="188" fill={`url(#${id}well)`} />
      <circle className="dial__face" cx={C} cy={C} r="180" />
      {children}
      {hands}
      <circle className="dial__hub" cx={C} cy={C} r="13" />
      <circle className="dial__pin" cx={C} cy={C} r="4" />
      {win}
      <path className="dial__glass" d="M40 158A165 165 0 0 1 158 40" />
    </svg>
  );
}
