import { Children, isValidElement, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { Studio } from "./Studio";

type Point = { x: number; y: number; z: number };
export type DepthLink = { from: Point; to: Point; signal?: boolean; width?: number };

export function DepthPlane({ children }: { depth: number; children: ReactNode }) {
  return <>{children}</>;
}

/** Separate SVG surfaces share the authored viewBox and a single perspective. */
export function DepthScene({ compact, label, children, links = [] }: {
  compact: boolean; label: string; children: ReactNode; links?: DepthLink[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !links.length) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [links.length]);

  const vw = compact ? 400 : 800;
  const vh = compact ? 460 : 490;
  const scale = Math.min(size.width / vw, size.height / vh);
  const project = (p: Point) => {
    const compensation = (1400 - p.z) / 1400;
    return {
      x: size.width / 2 + (p.x - vw / 2) * scale * compensation,
      y: size.height / 2 + (p.y - vh / 2) * scale * compensation,
      z: p.z,
    };
  };
  return (
    <div ref={ref} className="depth-scene" role="img" aria-label={label}>
      {Children.map(children, (child, index) => {
        if (!isValidElement<{ depth: number; children: ReactNode }>(child)) return null;
        const { depth, children: content } = (child as ReactElement<{ depth: number; children: ReactNode }>).props;
        return (
          <div className="depth-plane" style={{ transform: `translateZ(${depth}px) scale(${(1400 - depth) / 1400})` }}>
            <Studio compact={compact} label="" decorative definitions={index === 0}>{content}</Studio>
          </div>
        );
      })}
      {scale > 0 && links.map(({ from, to, signal, width = 1.2 }, i) => {
        const a = project(from), b = project(to);
        const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
        const flat = Math.hypot(dx, dy);
        const length = Math.hypot(flat, dz);
        return <div key={i} aria-hidden="true" className={signal ? "depth-link is-signal" : "depth-link"}
          style={{ left: a.x, top: a.y, width: length, height: width * scale,
            transform: `translateZ(${a.z}px) rotateZ(${Math.atan2(dy, dx)}rad) rotateY(${-Math.atan2(dz, flat)}rad)` }} />;
      })}
    </div>
  );
}
