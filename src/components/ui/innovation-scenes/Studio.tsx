import type { ReactNode } from "react";

export const ink = "var(--color-text)";
export const dark = "var(--color-dark)";
export const clay = "var(--color-primary)";
export const cream = "var(--color-secondary)";
export const gold = "var(--color-accent)";
export const ivory = "var(--color-light)";

type SceneProps = {
  compact: boolean;
  label: string;
  children: ReactNode;
  decorative?: boolean;
};

// Keep fragment IDs unique while incoming and outgoing scenes coexist.
export function StudioDefinitions() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="studio-definitions">
      <defs>
        <linearGradient id="studio-paper" x2=".85" y2="1">
          <stop stopColor={ivory} />
          <stop offset=".62" stopColor={ivory} />
          <stop offset="1" stopColor={cream} />
        </linearGradient>
        <linearGradient id="studio-ink" x2=".78" y2="1">
          <stop stopColor="#39281f" />
          <stop offset=".42" stopColor={dark} />
          <stop offset="1" stopColor={ink} />
        </linearGradient>
        <linearGradient id="studio-clay" x2=".85" y2="1">
          <stop stopColor="#c66a39" />
          <stop offset=".48" stopColor={clay} />
          <stop offset="1" stopColor="#62230c" />
        </linearGradient>
        <radialGradient id="studio-bead" cx=".32" cy=".24" r=".78">
          <stop stopColor={ivory} />
          <stop offset=".4" stopColor={gold} />
          <stop offset="1" stopColor={clay} />
        </radialGradient>
        <linearGradient id="studio-glass" x2=".7" y2="1">
          <stop stopColor={ivory} stopOpacity=".68" />
          <stop offset=".44" stopColor={cream} stopOpacity=".25" />
          <stop offset="1" stopColor={clay} stopOpacity=".58" />
        </linearGradient>
        <filter id="studio-shadow" x="-15%" y="-18%" width="136%" height="180%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="5" dy="11" stdDeviation="7" floodColor={dark} floodOpacity=".28" />
        </filter>
      </defs>
    </svg>
  );
}

export function Studio({ compact, label, children, decorative = false }: SceneProps) {
  return (
    <svg viewBox={compact ? "0 0 400 460" : "0 0 800 490"} role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label} aria-hidden={decorative || undefined} className="studio">
      {children}
    </svg>
  );
}

type PanelProps = {
  w: number;
  h: number;
  tone?: "paper" | "ink" | "clay";
  r?: number;
  drawEdge?: boolean;
  children: ReactNode;
};

export function Panel({ w, h, tone = "paper", r = 13, drawEdge = false, children }: PanelProps) {
  const paper = tone === "paper";
  return (
    <g fill={paper ? dark : ivory}>
      <rect x="2" y="5" width={w} height={h} rx={r} fill={paper ? "#ab7955" : ink} filter="url(#studio-shadow)" />
      <rect width={w} height={h} rx={r} fill={"url(#studio-" + tone + ")"} stroke={paper ? ivory : cream} strokeOpacity=".55" />
      <path d={`M1 ${h - r}V${r}Q1 1 ${r} 1H${w - r}`} data-motion-draw={drawEdge ? "" : undefined}
        pathLength={drawEdge ? 1 : undefined} stroke={ivory} opacity={paper ? .9 : .35} fill="none" />
      {children}
    </g>
  );
}

export function Chrome({ width, title }: { width: number; title: string }) {
  return (
    <g>
      <path d={"M0 35H" + width} stroke={cream} opacity=".55" />
      {[clay, gold, cream].map((color, i) => <circle key={color} cx={18 + 12 * i} cy="18" r="3.5" fill={color} />)}
      <text x="62" y="23" className="studio-caption">{title}</text>
    </g>
  );
}

export function Check({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <circle r="12" fill={gold} />
      <path d="m-6 0 4 4 8-9" className="studio-draw" stroke={ink} strokeWidth="2.5" fill="none" />
    </g>
  );
}

export function Signal({ d }: { d: string }) {
  return (
    <g fill="none">
      <path d={d} stroke={clay} strokeWidth="4" opacity=".65" />
      <path className="studio-travel" d={d} stroke={ivory} strokeWidth="2.5" pathLength="100" />
    </g>
  );
}
