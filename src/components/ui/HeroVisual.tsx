import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { OrbitStage } from "./OrbitStage";

const PALETTE = {
  terracotta: "#9E4A24",
  cream: "#E8CEB5",
  gold: "#D49E52",
  ivory: "#F7F1EA",
  espresso: "#090605",
  deepBrown: "#17100D",
} as const;

interface PlatformProps {
  x: number;
  y: number;
  width: number;
  depth: number;
  thickness?: number;
  accent?: boolean;
}

/**
 * Isometric architectural platform with layered thickness, beveled edges,
 * contact shadow, and subtle architectural grid linework.
 */
function IsoPlatform({ x, y, width, depth, thickness = 14, accent = false }: PlatformProps) {
  const ix = 0.88;
  const iy = 0.42;
  const p0 = { x: 0, y: 0 };
  const p1 = { x: width * ix, y: width * iy };
  const p2 = { x: (width - depth) * ix, y: (width + depth) * iy };
  const p3 = { x: -depth * ix, y: depth * iy };

  const topPath = `M${p0.x} ${p0.y} L${p1.x} ${p1.y} L${p2.x} ${p2.y} L${p3.x} ${p3.y} Z`;
  const leftFace = `M${p3.x} ${p3.y} L${p2.x} ${p2.y} V${p2.y + thickness} L${p3.x} ${p3.y + thickness} Z`;
  const rightFace = `M${p2.x} ${p2.y} L${p1.x} ${p1.y} V${p1.y + thickness} L${p2.x} ${p2.y + thickness} Z`;
  const shadowPath = `M${p0.x - 5} ${p0.y + thickness + 7} L${p1.x + 10} ${p1.y + thickness + 9} L${p2.x} ${p2.y + thickness + 14} L${p3.x - 10} ${p3.y + thickness + 9} Z`;

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={shadowPath} fill={PALETTE.espresso} opacity="0.16" />
      <path d={leftFace} transform="translate(0 3)" fill={PALETTE.deepBrown} />
      <path d={rightFace} transform="translate(0 3)" fill={PALETTE.espresso} />
      <path d={leftFace} fill={PALETTE.terracotta} />
      <path d={rightFace} fill={PALETTE.deepBrown} opacity="0.9" />
      <path
        d={topPath}
        fill={accent ? "url(#atelier-platform-accent)" : "url(#atelier-platform-top)"}
        stroke={PALETTE.terracotta}
        strokeWidth="1.2"
      />
      <g transform={`matrix(${ix} ${iy} ${-ix} ${iy} 0 0)`}>
        <rect
          x={6}
          y={6}
          width={width - 12}
          height={depth - 12}
          rx={2}
          fill="none"
          stroke={PALETTE.ivory}
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        <g stroke={PALETTE.deepBrown} strokeOpacity="0.09" strokeWidth="0.8">
          {[0.25, 0.5, 0.75].map((r) => (
            <line key={`h-${r}`} x1={8} y1={depth * r} x2={width - 8} y2={depth * r} />
          ))}
          {[0.25, 0.5, 0.75].map((r) => (
            <line key={`v-${r}`} x1={width * r} y1={8} x2={width * r} y2={depth - 8} />
          ))}
        </g>
      </g>
    </g>
  );
}

/** Stage 01: Ideation — layered blueprints, ring-bound notebook, stylus & sticky notes. */
function IdeationStage({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <IsoPlatform x={0} y={0} width={128} depth={110} thickness={13} />

      {/* Research documents stack */}
      <g transform="matrix(0.88 0.42 -0.88 0.42 -30 22)">
        <rect x="3" y="5" width="44" height="34" rx="1.5" fill={PALETTE.deepBrown} opacity="0.25" />
        <rect x="1.5" y="2.5" width="44" height="34" rx="1.5" fill={PALETTE.cream} stroke={PALETTE.terracotta} strokeWidth="0.7" />
        <rect x="0" y="0" width="44" height="34" rx="1.5" fill={PALETTE.ivory} stroke={PALETTE.terracotta} strokeWidth="0.9" />
        <path d="M6 8 H32 M6 14 H36 M6 20 H28 M6 26 H22" stroke={PALETTE.deepBrown} strokeOpacity="0.4" strokeWidth="1.3" />
      </g>

      {/* Layered architectural blueprint sheet with folded corner & stylus */}
      <g transform="matrix(0.88 0.42 -0.88 0.42 12 36)">
        <rect x="2" y="3" width="68" height="52" rx="1.5" fill={PALETTE.terracotta} opacity="0.5" />
        <rect width="68" height="52" rx="1.5" fill={PALETTE.ivory} stroke={PALETTE.terracotta} strokeWidth="1" />
        <path d="M58 0 L68 10 H58 Z" fill={PALETTE.cream} stroke={PALETTE.terracotta} strokeWidth="0.8" />
        <g className="atelier-blueprint" stroke={PALETTE.terracotta} strokeWidth="1.1" fill="none">
          <rect x="6" y="6" width="46" height="7" fill={PALETTE.cream} />
          <rect x="7" y="18" width="19" height="13" rx="1" />
          <rect x="36" y="18" width="22" height="13" rx="1" />
          <path d="M26 24.5 H36 M16.5 31 V40 H47 V31" />
          <circle cx="16.5" cy="43" r="2.5" fill={PALETTE.gold} />
          <circle cx="47" cy="43" r="2.5" fill={PALETTE.gold} />
        </g>
        {/* Drafting stylus */}
        <g transform="translate(46, 38) rotate(-28)">
          <rect x="0" y="0" width="24" height="3.2" rx="1.2" fill={PALETTE.deepBrown} />
          <polygon points="24,0 28,1.6 24,3.2" fill={PALETTE.gold} />
        </g>
      </g>

      {/* Open ring-bound planning notebook */}
      <g transform="matrix(0.88 0.42 -0.88 0.42 -8 68)">
        <rect x="1" y="3" width="54" height="38" rx="1.5" fill={PALETTE.deepBrown} opacity="0.4" />
        <rect width="54" height="38" rx="1.5" fill={PALETTE.ivory} stroke={PALETTE.deepBrown} strokeOpacity="0.6" strokeWidth="1" />
        <line x1="27" y1="0" x2="27" y2="38" stroke={PALETTE.terracotta} strokeWidth="1.2" />
        {[6, 13, 20, 27, 34].map((ry) => (
          <circle key={ry} cx="27" cy={ry} r="1.3" fill={PALETTE.gold} />
        ))}
        <g stroke={PALETTE.deepBrown} strokeOpacity="0.45" strokeWidth="1">
          <path d="M5 8 H22 M5 14 H20 M5 20 H23 M5 26 H18" />
          <path d="M32 8 H48 M32 14 H45 M32 20 H49 M32 26 H41" />
        </g>
        <rect x="33" y="29" width="12" height="5" rx="1" fill={PALETTE.gold} opacity="0.85" />
      </g>
    </g>
  );
}

/** Stage 02: Development — largest focal platform with IDE, laptop, server stack & neural net. */
function DevelopmentStage({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <IsoPlatform x={0} y={0} width={190} depth={162} thickness={18} accent />

      {/* Exploded Frontend / Backend / Database stack (back-left) */}
      <g transform="translate(-40, 12)">
        <g transform="matrix(0.88 0.42 -0.88 0.42 0 40)">
          <rect width="48" height="36" rx="2" fill={PALETTE.deepBrown} stroke={PALETTE.gold} strokeWidth="1" />
          <ellipse cx="24" cy="18" rx="13" ry="7.5" fill="none" stroke={PALETTE.gold} strokeWidth="1.2" />
          <ellipse cx="24" cy="14" rx="13" ry="7.5" fill="none" stroke={PALETTE.gold} strokeOpacity="0.5" strokeWidth="1" />
        </g>
        <g transform="matrix(0.88 0.42 -0.88 0.42 0 21)">
          <rect width="48" height="36" rx="2" fill={PALETTE.terracotta} fillOpacity="0.92" stroke={PALETTE.ivory} strokeWidth="1" />
          <path d="M8 12 H40 M8 20 H32 M8 27 H24" stroke={PALETTE.ivory} strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g transform="matrix(0.88 0.42 -0.88 0.42 0 2)">
          <rect width="48" height="36" rx="2" fill={PALETTE.ivory} fillOpacity="0.94" stroke={PALETTE.terracotta} strokeWidth="1" />
          <rect x="6" y="6" width="36" height="6" rx="1" fill={PALETTE.gold} />
          <rect x="6" y="16" width="16" height="12" rx="1" fill={PALETTE.cream} />
          <rect x="26" y="16" width="16" height="12" rx="1" fill={PALETTE.cream} />
        </g>
      </g>

      {/* Miniature isometric laptop with keyboard & trackpad */}
      <g transform="translate(-8, 80)">
        <g transform="matrix(0.88 0.42 -0.88 0.42 0 0)">
          <rect width="46" height="32" rx="2" fill={PALETTE.deepBrown} />
          <rect x="4" y="4" width="38" height="16" rx="1" fill={PALETTE.terracotta} opacity="0.55" />
          <path d="M6 9 H40 M6 14 H40" stroke={PALETTE.cream} strokeOpacity="0.35" strokeWidth="1" />
          <rect x="15" y="23" width="16" height="6" rx="1" fill={PALETTE.cream} opacity="0.4" />
        </g>
        <g transform="matrix(0.88 0.42 0 1 0 -31)">
          <rect width="46" height="29" rx="2" fill={PALETTE.deepBrown} stroke={PALETTE.gold} strokeWidth="1" />
          <rect x="3" y="3" width="40" height="23" rx="1" fill={PALETTE.espresso} />
          <path d="M6 8 H28 M6 13 H36 M9 18 H24 M6 22 H18" stroke={PALETTE.gold} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Floating Multi-Window Code Editor */}
      <g transform="matrix(0.88 0.42 0 1 16 -24)">
        <path d="M0 2 L4 -1 H78 V58 L74 61 Z" fill={PALETTE.terracotta} />
        <rect width="74" height="60" rx="2.5" fill={PALETTE.deepBrown} stroke={PALETTE.gold} strokeWidth="1.2" />
        <rect x="2" y="2" width="70" height="10" rx="1" fill={PALETTE.espresso} />
        <circle cx="8" cy="7" r="2" fill={PALETTE.gold} />
        <circle cx="14" cy="7" r="2" fill={PALETTE.terracotta} />
        <circle cx="20" cy="7" r="2" fill={PALETTE.cream} />
        {/* File tree sidebar */}
        <rect x="3" y="14" width="14" height="43" rx="1" fill={PALETTE.espresso} opacity="0.65" />
        <path d="M6 19 H14 M6 25 H13 M6 31 H15 M6 37 H12" stroke={PALETTE.cream} strokeOpacity="0.45" strokeWidth="1.3" />
        {/* Code lines */}
        <g strokeWidth="2" strokeLinecap="round">
          <path d="M22 20 H48" stroke={PALETTE.gold} />
          <path d="M26 26 H64" stroke={PALETTE.cream} />
          <path d="M26 32 H54" stroke={PALETTE.terracotta} />
          <path d="M22 38 H60" stroke={PALETTE.gold} />
          <path d="M26 44 H44" stroke={PALETTE.cream} />
          <path d="M22 50 H38" stroke={PALETTE.terracotta} />
        </g>
      </g>

      {/* Terminal execution status panel */}
      <g transform="matrix(0.88 0.42 0 1 -60 36)">
        <rect width="56" height="34" rx="2" fill={PALETTE.espresso} stroke={PALETTE.terracotta} strokeWidth="1" />
        <path d="M6 10 L10 13 L6 16" stroke={PALETTE.gold} strokeWidth="1.5" fill="none" />
        <path d="M14 13 H40" stroke={PALETTE.cream} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="9" cy="24" r="2.5" fill={PALETTE.gold} className="atelier-node" />
        <path d="M15 24 H44" stroke={PALETTE.gold} strokeOpacity="0.85" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* 3D Neural Network */}
      <g transform="translate(68, 54)">
        <g stroke={PALETTE.gold} strokeOpacity="0.55" strokeWidth="1">
          <line x1="-18" y1="-8" x2="0" y2="-16" />
          <line x1="-18" y1="-8" x2="0" y2="2" />
          <line x1="-18" y1="10" x2="0" y2="-16" />
          <line x1="-18" y1="10" x2="0" y2="2" />
          <line x1="0" y1="-16" x2="18" y2="-6" />
          <line x1="0" y1="2" x2="18" y2="-6" />
        </g>
        {[
          { cx: -18, cy: -8 },
          { cx: -18, cy: 10 },
          { cx: 0, cy: -16 },
          { cx: 0, cy: 2 },
          { cx: 18, cy: -6 },
        ].map((n, i) => (
          <circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="4"
            fill="url(#atelier-gold)"
            stroke={PALETTE.deepBrown}
            strokeWidth="0.9"
            className="atelier-node"
          />
        ))}
      </g>
    </g>
  );
}

/** Stage 03: Implementation — desktop monitor on stand, mobile app, analytics & booklet. */
function ImplementationStage({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <IsoPlatform x={0} y={0} width={134} depth={114} thickness={13} />

      {/* Desktop Application Monitor with stand */}
      <g transform="matrix(0.88 0.42 0 1 -16 -16)">
        <rect x="30" y="54" width="12" height="8" fill={PALETTE.deepBrown} />
        <rect x="22" y="61" width="28" height="3" rx="1" fill={PALETTE.terracotta} />
        <path d="M0 2 L4 -1 H76 V52 L72 55 Z" fill={PALETTE.terracotta} />
        <rect width="72" height="54" rx="2.5" fill={PALETTE.ivory} stroke={PALETTE.deepBrown} strokeOpacity="0.75" strokeWidth="1.2" />
        <rect x="2" y="2" width="68" height="10" rx="1" fill={PALETTE.deepBrown} />
        <circle cx="7" cy="7" r="2" fill={PALETTE.gold} />
        <path d="M13 7 H46" stroke={PALETTE.cream} strokeWidth="1.5" />
        <path d="M8 44 H42" stroke={PALETTE.deepBrown} strokeOpacity="0.3" strokeWidth="1" />
        {[12, 20, 15, 25].map((h, idx) => (
          <rect
            key={idx}
            className="atelier-bar"
            x={10 + idx * 8}
            y={43 - h}
            width="5"
            height={h}
            rx="1"
            fill={idx % 2 === 0 ? PALETTE.gold : PALETTE.terracotta}
          />
        ))}
        <rect x="46" y="16" width="20" height="28" rx="1.5" fill={PALETTE.cream} stroke={PALETTE.terracotta} strokeWidth="0.8" />
        <circle cx="56" cy="26" r="5" fill="none" stroke={PALETTE.gold} strokeWidth="2" />
        <path d="M50 37 H62" stroke={PALETTE.deepBrown} strokeWidth="1.4" />
      </g>

      {/* Mobile Application Preview */}
      <g transform="matrix(0.88 0.42 0 1 -48 32)">
        <rect width="24" height="40" rx="3" fill={PALETTE.deepBrown} stroke={PALETTE.gold} strokeWidth="1" />
        <rect x="2.5" y="4" width="19" height="32" rx="1.5" fill={PALETTE.ivory} />
        <rect x="5" y="7" width="14" height="8" rx="1" fill={PALETTE.gold} />
        <path d="M5 20 H16 M5 25 H13 M5 30 H17" stroke={PALETTE.terracotta} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Bound Project Documentation Booklet */}
      <g transform="matrix(0.88 0.42 -0.88 0.42 18 54)">
        <rect x="1" y="3" width="38" height="28" rx="1.5" fill={PALETTE.terracotta} />
        <rect width="38" height="28" rx="1.5" fill={PALETTE.cream} stroke={PALETTE.deepBrown} strokeOpacity="0.6" strokeWidth="1" />
        <rect x="0" y="0" width="5" height="28" rx="1" fill={PALETTE.deepBrown} />
        <rect x="8" y="5" width="22" height="4" rx="0.5" fill={PALETTE.terracotta} />
        <path d="M8 14 H32 M8 19 H28 M8 24 H22" stroke={PALETTE.deepBrown} strokeOpacity="0.5" strokeWidth="1.2" />
      </g>
    </g>
  );
}

/**
 * Digital Innovation Atelier — isometric miniature software innovation studio.
 * Preserves `[data-innovation-core]` for Home.tsx's reversible scroll transition.
 */
function SceneLabel({ x, y, width, children, dark = false }: {
  x: number; y: number; width: number; children: string; dark?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="1" y="2" width={width} height="23" rx="2" fill={PALETTE.espresso} opacity=".12" />
      <rect width={width} height="23" rx="2" fill={dark ? PALETTE.deepBrown : PALETTE.ivory}
        stroke={dark ? PALETTE.gold : PALETTE.cream} strokeWidth="1" />
      <text x={width / 2} y="15.5" textAnchor="middle" fill={dark ? PALETTE.ivory : PALETTE.deepBrown}
        fontFamily="var(--font-body)" fontSize="13" fontWeight="700" letterSpacing=".3">{children}</text>
    </g>
  );
}

function StatusCard({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="2" y="3" width="125" height="61" rx="3" fill={PALETTE.espresso} opacity=".15" />
      <rect width="125" height="61" rx="3" fill={PALETTE.deepBrown} stroke={PALETTE.gold} strokeOpacity=".5" />
      <text x="10" y="15" fontFamily="var(--font-body)" fontSize="8" letterSpacing="1" fill={PALETTE.gold}>DEPLOYMENT</text>
      <circle cx="12" cy="29" r="3" fill={PALETTE.gold} />
      <circle cx="12" cy="44" r="3" fill={PALETTE.cream} />
      <g fontFamily="var(--font-body)" fontSize="10" fill={PALETTE.ivory}>
        <text x="20" y="32">Build Successful</text>
        <text x="20" y="47">Deployment Ready</text>
      </g>
    </g>
  );
}

function InsightsCard() {
  return (
    <g transform="translate(30 158)">
      <rect x="2" y="3" width="126" height="62" rx="3" fill={PALETTE.espresso} opacity=".12" />
      <rect width="126" height="62" rx="3" fill={PALETTE.ivory} stroke={PALETTE.cream} />
      <g fontFamily="var(--font-body)">
        <text x="9" y="14" fontSize="8" fontWeight="700" letterSpacing=".8" fill={PALETTE.terracotta}>PROJECT OVERVIEW</text>
        <text x="9" y="29" fontSize="10" fontWeight="600" fill={PALETTE.deepBrown}>Data Insights</text>
      </g>
      <path d="M9 50 H116" stroke={PALETTE.cream} strokeWidth="3" strokeLinecap="round" />
      <path d="M9 50 H88" stroke={PALETTE.gold} strokeWidth="3" strokeLinecap="round" />
      <path d="M9 42 L27 39 L43 42 L60 34 L76 38 L92 30 L113 32" fill="none" stroke={PALETTE.terracotta} strokeWidth="1.3" />
    </g>
  );
}

function SculpturePlane({ depth, children }: { depth: number; children: ReactNode }) {
  return (
    <div className="sculpture-plane" style={{ transform: `translateZ(${depth}px) scale(${1 - depth / 1400})` }}>
      <svg viewBox="0 0 640 470" fill="none" aria-hidden="true" focusable="false">
        {children}
      </svg>
    </div>
  );
}

export function HeroVisual() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      visual.classList.toggle("atelier-offscreen", !entry.isIntersecting);
    });
    observer.observe(visual);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={visualRef}
      className={`atelier-visual ${reduced ? "atelier-reduced" : ""}`}
      role="group"
      aria-label="Digital Innovation Atelier. Three connected architectural platforms show ideation blueprints, software development and a deployed application. A golden Innovation Core connects the stages."
    >
      <OrbitStage hero compact={false} visible={visible} transitionKey={0}>
        <SculpturePlane depth={-28}>
        <defs>
          <radialGradient id="atelier-gold" cx="32%" cy="26%" r="75%">
            <stop offset="0" stopColor={PALETTE.ivory} />
            <stop offset="0.42" stopColor={PALETTE.gold} />
            <stop offset="1" stopColor={PALETTE.terracotta} />
          </radialGradient>
          <radialGradient id="atelier-core-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={PALETTE.gold} stopOpacity="0.45" />
            <stop offset="1" stopColor={PALETTE.gold} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="atelier-platform-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={PALETTE.ivory} />
            <stop offset="1" stopColor={PALETTE.cream} />
          </linearGradient>
          <linearGradient id="atelier-platform-accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={PALETTE.deepBrown} />
            <stop offset="0.65" stopColor={PALETTE.espresso} />
            <stop offset="1" stopColor={PALETTE.deepBrown} />
          </linearGradient>
          <pattern id="atelier-grid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M34 0 H0 V34" fill="none" stroke={PALETTE.deepBrown} strokeOpacity=".055" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="640" height="490" fill="url(#atelier-grid)" />
        <g fill="none" stroke={PALETTE.gold} strokeWidth="1" strokeDasharray="3 6" opacity=".48">
          <ellipse cx="319" cy="244" rx="255" ry="140" transform="rotate(-12 319 244)" />
          <ellipse cx="319" cy="244" rx="183" ry="96" transform="rotate(-12 319 244)" />
        </g>
        {/* Subtle architectural ground grid */}
        <g stroke={PALETTE.deepBrown} strokeOpacity="0.08" strokeWidth="1">
          <path d="M24 388 L320 452 L614 316 M24 348 L320 412 L614 276 M48 308 L320 372 L592 246" />
        </g>

        {/* Golden illuminated data pathways */}
        <g stroke={PALETTE.gold} strokeWidth="2.2" strokeLinecap="round">
          <path d="M149 335 Q203 315 249 255 T322 212 Q401 205 503 151" strokeOpacity="0.4" />
          <path d="M149 335 Q203 315 249 255 T322 212 Q401 205 503 151" strokeDasharray="5 7" className="atelier-flow" />
        </g>

        {/* Three interconnected platforms */}
        </SculpturePlane>
        <SculpturePlane depth={14}>
        <IdeationStage x={115} y={280} />
        </SculpturePlane>
        <SculpturePlane depth={-4}>
        <DevelopmentStage x={314} y={170} />
        </SculpturePlane>
        <SculpturePlane depth={-16}>
        <ImplementationStage x={510} y={90} />

        </SculpturePlane>
        <SculpturePlane depth={0}>
        {/* Innovation Core: golden spherical computational junction */}
        <g className="atelier-core">
          <path d="M184 283 Q252 254 322 212 Q396 198 463 155" fill="none"
            stroke={PALETTE.gold} strokeWidth="1.6" strokeDasharray="4 6" className="atelier-flow" />
          <circle cx="322" cy="212" r="43" fill="url(#atelier-core-halo)" />
          <g fill="none" stroke={PALETTE.gold} strokeWidth="1" opacity=".7">
            <ellipse cx="322" cy="212" rx="40" ry="15" transform="rotate(-25 322 212)" />
            <ellipse cx="322" cy="212" rx="34" ry="13" transform="rotate(35 322 212)" />
          </g>
          <ellipse cx="322" cy="212" rx="24" ry="11" transform="rotate(-25 322 212)" fill="none" stroke={PALETTE.terracotta} strokeWidth="1.8" />
          <circle
            data-innovation-core
            cx="322"
            cy="212"
            r="17"
            fill="url(#atelier-gold)"
            stroke={PALETTE.deepBrown}
            strokeWidth="1.2"
          />
          <ellipse
            cx="317"
            cy="206"
            rx="5.5"
            ry="3"
            transform="rotate(-25 317 206)"
            fill={PALETTE.ivory}
            opacity="0.72"
          />
        </g>

        </SculpturePlane>
        <SculpturePlane depth={24}>
        <g className="atelier-stage-labels">
          <SceneLabel x={42} y={414} width={122}>01 — IDEATION</SceneLabel>
          <SceneLabel x={236} y={346} width={151} dark>02 — DEVELOPMENT</SceneLabel>
          <SceneLabel x={439} y={49} width={164}>03 — IMPLEMENTATION</SceneLabel>
        </g>
        <g className="atelier-secondary-labels">
          <InsightsCard />
          <SceneLabel x={24} y={254} width={118}>Project Blueprint</SceneLabel>
          <SceneLabel x={184} y={132} width={160} dark>Application Architecture</SceneLabel>
          <SceneLabel x={463} y={224} width={115}>Live Application</SceneLabel>
          <SceneLabel x={260} y={285} width={130} dark>Innovation Core</SceneLabel>
          <StatusCard x={487} y={304} />
        </g>
        </SculpturePlane>
      </OrbitStage>

      {/* Mobile-friendly stage labels */}
      <div className="atelier-mobile-labels" aria-hidden="true">
        <span>01 — IDEATION</span>
        <span>02 — DEVELOPMENT</span>
        <span>03 — IMPLEMENTATION</span>
      </div>
    </div>
  );
}
