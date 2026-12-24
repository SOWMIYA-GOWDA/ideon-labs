import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import "../../styles/visualization-orbit.css";

type OrbitState = {
  x: number; y: number; vx: number; vy: number; phase: number;
  cursorX: number; cursorY: number; holdUntil: number; resetUntil: number;
  drag: { id: number; x: number; y: number; startX: number; startY: number; time: number; axis: "pending" | "rotate" } | null;
};

const limit = (n: number, max: number) => Math.max(-max, Math.min(max, n));
const initial = (): OrbitState => ({
  x: 0, y: 0, vx: 0, vy: 0, phase: 0, cursorX: 0, cursorY: 0,
  holdUntil: 0, resetUntil: 0, drag: null,
});

function sectionInTransition(element: HTMLElement | null) {
  const section = element?.closest<HTMLElement>(".what-we-do");
  if (!section) return false;
  if (section.classList.contains("is-fold-outgoing") || section.classList.contains("is-fold-incoming")) return true;
  // The portal keeps its pinned class briefly after its visual reveal has settled.
  return section.classList.contains("is-portal-pinned") &&
    (section.style.clipPath !== "none" || Number(section.style.opacity) < .999 || !!section.style.transform);
}

/** Global orientation lives outside the SVG's domain choreography. */
export function OrbitStage({ children, compact, visible, transitionKey, hero = false }: {
  children: ReactNode; compact: boolean; visible: boolean; transitionKey: number; hero?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const state = useRef<OrbitState>(initial());
  const pausedRef = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);
  const bounds = useRef<DOMRect | null>(null);
  const maxX = hero ? 13 : compact ? 14 : 22;
  const maxY = hero ? 32 : compact ? 30 : 45;
  const idleX = hero ? 3 : compact ? 2.5 : 5;
  const idleY = hero ? 10 : compact ? 10 : 20;
  const paint = useCallback(() => {
    if (root.current) {
      const { x, y } = state.current;
      const fit = hero ? 1 : 1 - .10 * Math.abs(y) / 45 - .06 * Math.abs(x) / 22;
      root.current.style.transform = `rotateX(${x}deg) rotateY(${y}deg) scale(${fit})`;
    }
  }, [hero]);

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    wake.current();
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let readyAt = performance.now() + (transitionKey > 0 ? 600 : 0);
    const s = state.current;
    const surface = viewport.current;
    const stage = hero ? surface?.closest(".hero-sticky-stage") : null;
    const blocked = () => stage ? stage.matches(".is-pinned, .is-released") : sectionInTransition(surface);
    const measure = () => { bounds.current = viewport.current?.getBoundingClientRect() ?? null; };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || media.matches || blocked()) return;
      const dt = last ? Math.min(40, now - last) : 16;
      last = now;
      if (!s.drag) {
        if (Math.abs(s.vx) + Math.abs(s.vy) > .002) {
          s.x = limit(s.x + s.vx * dt, maxX);
          s.y = limit(s.y + s.vy * dt, maxY);
          const damping = Math.exp(-dt / 145);
          s.vx *= damping;
          s.vy *= damping;
        } else if (now >= s.holdUntil) {
          const canOrbit = !pausedRef.current && now >= readyAt && now >= s.resetUntil;
          if (canOrbit) s.phase += dt * Math.PI * 2 / (hero ? 16000 : 13000);
          const targetX = now < s.resetUntil ? 0 : idleX * Math.sin(s.phase * 2) + s.cursorX;
          const targetY = now < s.resetUntil ? 0 : idleY * Math.sin(s.phase) + s.cursorY;
          const k = 1 - Math.exp(-dt / (hero ? 720 : 360));
          s.x += (targetX - s.x) * k;
          s.y += (targetY - s.y) * k;
        }
      }
      paint();
      const targetX = now < s.resetUntil ? 0 : idleX * Math.sin(s.phase * 2) + s.cursorX;
      const targetY = now < s.resetUntil ? 0 : idleY * Math.sin(s.phase) + s.cursorY;
      const settledPause = pausedRef.current && !s.drag && now >= s.holdUntil &&
        now >= s.resetUntil && Math.abs(s.vx) + Math.abs(s.vy) <= .002 &&
        Math.abs(s.x - targetX) + Math.abs(s.y - targetY) < .02;
      if (!settledPause) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (!frame && visible && !document.hidden && !media.matches && !blocked()) frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      reduced.current = media.matches;
      if ((blocked() || !visible || document.hidden) && s.drag) {
        if (viewport.current?.hasPointerCapture(s.drag.id)) viewport.current.releasePointerCapture(s.drag.id);
        viewport.current?.classList.remove("is-dragging");
        s.drag = null;
        s.vx = s.vy = s.cursorX = s.cursorY = 0;
      }
      if (media.matches) {
        s.x = s.y = s.vx = s.vy = 0;
        paint();
      } else if (visible && !document.hidden && !blocked()) {
        readyAt = performance.now() + (transitionKey > 0 ? 600 : 0);
        frame = requestAnimationFrame(tick);
      }
    };
    measure();
    sync();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    const section = stage ?? viewport.current?.closest(".what-we-do");
    let wasBlocked = blocked();
    const transitions = new MutationObserver(() => {
      const next = blocked();
      if (next !== wasBlocked) {
        wasBlocked = next;
        sync();
      }
    });
    if (section) transitions.observe(section, { attributes: true, attributeFilter: ["class", "style"] });
    const invalidate = () => { bounds.current = null; };
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", invalidate, { passive: true });
    return () => {
      stop();
      if (s.drag) {
        if (surface?.hasPointerCapture(s.drag.id)) surface.releasePointerCapture(s.drag.id);
        surface?.classList.remove("is-dragging");
        s.drag = null;
        s.vx = s.vy = s.cursorX = s.cursorY = 0;
      }
      wake.current = () => {};
      observer.disconnect();
      transitions.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", invalidate);
    };
  }, [hero, maxX, maxY, idleX, idleY, visible, transitionKey, paint]);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (!visible || !event.isPrimary || (hero && window.scrollY > 0) || sectionInTransition(event.currentTarget) ||
      (event.pointerType === "mouse" && event.button !== 0)) return;
    const s = state.current;
    s.vx = s.vy = 0;
    s.cursorX = s.cursorY = 0;
    s.drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      startX: event.clientX, startY: event.clientY, time: performance.now(),
      axis: event.pointerType === "touch" ? "pending" : "rotate",
    };
    bounds.current = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    if (s.drag.axis === "rotate") event.currentTarget.classList.add("is-dragging");
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!visible) return;
    const s = state.current;
    const drag = s.drag;
    if (drag && drag.id === event.pointerId) {
      if (drag.axis === "pending") {
        const dx = Math.abs(event.clientX - drag.startX);
        const dy = Math.abs(event.clientY - drag.startY);
        if (Math.max(dx, dy) < 8) return;
        if (dy > dx) {
          s.drag = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          return;
        }
        drag.axis = "rotate";
        event.currentTarget.classList.add("is-dragging");
      }
      const now = performance.now();
      const dt = Math.max(8, now - drag.time);
      const gain = hero ? 65 / Math.max(300, bounds.current?.width ?? 600) : compact ? .15 : .20;
      const dx = (event.clientX - drag.x) * gain;
      const dy = -(event.clientY - drag.y) * gain;
      const resistance = (angle: number, delta: number, bound: number) =>
        hero && angle * delta > 0 ? 1 - .85 * (angle / bound) ** 2 : 1;
      const yaw = dx * resistance(s.y, dx, maxY);
      const pitch = dy * resistance(s.x, dy, maxX);
      s.y = limit(s.y + yaw, maxY);
      s.x = limit(s.x + pitch, maxX);
      const blend = hero ? 1 - Math.exp(-dt / 38) : 1;
      s.vy += (limit(yaw / dt, .22) - s.vy) * blend;
      s.vx += (limit(pitch / dt, .12) - s.vx) * blend;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.time = now;
      paint();
    } else if (event.pointerType === "mouse" && !reduced.current) {
      const rect = bounds.current ?? event.currentTarget.getBoundingClientRect();
      bounds.current = rect;
      s.cursorY = limit((event.clientX - rect.left - rect.width / 2) / Math.max(1, rect.width / 2) * 5, 5);
      s.cursorX = limit(-(event.clientY - rect.top - rect.height / 2) / Math.max(1, rect.height / 2) * 2.5, 2.5);
      wake.current();
    }
  };
  const release = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const s = state.current;
    if (!s.drag || s.drag.id !== event.pointerId) return;
    if (cancelled || performance.now() - s.drag.time > 100 || reduced.current) s.vx = s.vy = 0;
    s.drag = null;
    s.holdUntil = performance.now() + 250;
    wake.current();
    event.currentTarget.classList.remove("is-dragging");
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const s = state.current;
    const step = event.shiftKey ? 10 : 5;
    switch (event.key) {
      case "ArrowLeft": s.y = limit(s.y - step, maxY); break;
      case "ArrowRight": s.y = limit(s.y + step, maxY); break;
      case "ArrowUp": s.x = limit(s.x + step, maxX); break;
      case "ArrowDown": s.x = limit(s.x - step, maxX); break;
      case "Home":
      case "Escape":
        s.cursorX = s.cursorY = 0;
        s.vx = s.vy = 0;
        s.phase = 0;
        s.holdUntil = 0;
        s.resetUntil = performance.now() + 550;
        if (reduced.current) { s.x = s.y = 0; paint(); }
        wake.current();
        event.preventDefault();
        return;
      case " ": event.preventDefault(); togglePause(); return;
      default: return;
    }
    event.preventDefault();
    s.vx = s.vy = 0;
    s.holdUntil = performance.now() + 1000;
    paint();
    wake.current();
  };

  return (
    <div className="orbit-stage">
      <div ref={viewport} className="orbit-viewport" tabIndex={0}
        role="group" aria-label="Interactive visualization. Drag or use arrow keys to rotate. Home resets orientation. Space toggles automatic rotation."
        onPointerDown={down} onPointerMove={move} onPointerUp={event => release(event)}
        onPointerCancel={event => release(event, true)} onLostPointerCapture={event => release(event, true)}
        onPointerEnter={event => { bounds.current = event.currentTarget.getBoundingClientRect(); }}
        onPointerLeave={() => { state.current.cursorX = state.current.cursorY = 0; wake.current(); }}
        onKeyDown={key}>
        <div ref={root} className="orbit-root">{children}</div>
      </div>
      <button type="button" className="orbit-pause" onClick={togglePause} aria-pressed={paused}>
        {paused ? "Resume automatic rotation" : "Pause automatic rotation"}
      </button>
    </div>
  );
}
