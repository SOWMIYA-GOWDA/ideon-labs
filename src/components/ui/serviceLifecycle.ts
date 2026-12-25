import type { ServiceId } from "../../content/services";
import { bays, HUB_CENTER } from "./serviceArchitectureGeometry";

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IO = "cubic-bezier(0.42, 0, 0.2, 1)";

const qAll = (root: Element, selector: string) =>
  Array.from(root.querySelectorAll<SVGElement>(selector));

const qOne = (root: Element, selector: string) =>
  root.querySelector<SVGElement>(selector);

export type LifecycleController = {
  cancel: () => void;
  pause: () => void;
  resume: () => void;
};

/**
 * Runs one complete lifecycle sequence (ACTIVATION -> OPERATION -> COMPLETION -> REST)
 * for the specified service inside its local SVG artifact & conduit layers.
 * Automatically restores crisp settled REST DOM state upon completion or cancellation
 * without leaving lingering fill styles or overwriting stage-level perspective transforms.
 */
export function startServiceLifecycle(
  stage: HTMLElement,
  serviceId: ServiceId,
  compact: boolean,
  onComplete?: () => void
): LifecycleController {
  const animations: Animation[] = [];
  const signal = qOne(stage, '[data-anim="hub-signal"]');
  let cancelled = false;

  const track = (
    el: SVGElement | null | undefined,
    frames: Keyframe[],
    options: KeyframeAnimationOptions
  ) => {
    if (!el) return null;
    const anim = el.animate(frames, {
      easing: EASE_OUT,
      fill: "backwards",
      ...options,
    });
    animations.push(anim);
    return anim;
  };

  // Shared core signal pulse: travels once along the active bay conduit (hubRim -> terminal)
  if (signal) {
    const bay = bays[serviceId];
    // Extract waypoint coordinates from M x1 y1 L x2 y2 L x3 y3
    const nums = bay.conduitPath.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
    if (nums && nums.length >= 6) {
      const [x1, y1, x2, y2, x3, y3] = nums;
      const sx = x1 ?? HUB_CENTER[0];
      const sy = y1 ?? HUB_CENTER[1];
      const mx = x2 ?? sx;
      const my = y2 ?? sy;
      const ex = x3 ?? mx;
      const ey = y3 ?? my;
      track(
        signal,
        [
          { transform: `translate(${sx}px, ${sy}px) scale(0.6)`, opacity: 0 },
          { transform: `translate(${sx}px, ${sy}px) scale(1.1)`, opacity: 0.95, offset: 0.14 },
          { transform: `translate(${mx}px, ${my}px) scale(1)`, opacity: 0.95, offset: 0.55 },
          { transform: `translate(${ex}px, ${ey}px) scale(0.85)`, opacity: 0.85, offset: 0.88 },
          { transform: `translate(${ex}px, ${ey}px) scale(0.4)`, opacity: 0 },
        ],
        { duration: 380, easing: EASE_IO, fill: "none" }
      );
    }
  }

  let totalDuration = 1400;

  if (serviceId === "guidance") {
    // 01 — BLUEPRINT FORMATION
    totalDuration = 1480;
    const sheetEl = qOne(stage, '[data-anim="blueprint-sheet"]');
    const gridEl = qOne(stage, '[data-anim="blueprint-grid"]');
    const planEl = qOne(stage, '[data-anim="blueprint-plan"]');
    const detailEl = qOne(stage, '[data-anim="blueprint-plan-detail"]');
    const routesEl = qOne(stage, '[data-anim="blueprint-routes"]');
    const nodes = qAll(stage, '[data-anim="blueprint-node"]');
    const pencil = qOne(stage, '[data-anim="blueprint-pencil"]');
    const target = qOne(stage, '[data-anim="blueprint-target"]');
    const ring = qOne(stage, '[data-anim="blueprint-ring"]');

    track(sheetEl, [{ opacity: 0.72 }, { opacity: 1 }], { duration: 220 });
    track(gridEl, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 90 });

    track(
      planEl,
      [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
      { duration: 540, delay: 160, easing: EASE_IO }
    );
    track(
      detailEl,
      [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
      { duration: 420, delay: 340, easing: EASE_IO }
    );
    track(
      routesEl,
      [{ strokeDashoffset: 24, opacity: 0.15 }, { strokeDashoffset: 0, opacity: 1 }],
      { duration: 480, delay: 560, easing: EASE_IO }
    );

    nodes.forEach((node, idx) => {
      track(
        node,
        [
          { opacity: 0, transform: "scale(0.35)" },
          { opacity: 1, transform: "scale(1.12)", offset: 0.7 },
          { opacity: 1, transform: "scale(1)" },
        ],
        { duration: 320, delay: 500 + idx * 95 }
      );
    });

    track(
      pencil,
      [
        { transform: "translate(-32px, -16px)", opacity: 0.85 },
        { transform: "translate(-14px, -10px)", opacity: 1, offset: 0.42 },
        { transform: "translate(-4px, -3px)", opacity: 1, offset: 0.78 },
        { transform: "translate(0px, 0px)", opacity: 1 },
      ],
      { duration: 760, delay: 180, easing: EASE_IO }
    );

    track(
      target,
      [
        { opacity: 0.25, transform: "scale(0.72)" },
        { opacity: 1, transform: "scale(1.12)", offset: 0.6 },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 440, delay: 940 }
    );
    track(
      ring,
      [
        { opacity: 0, transform: "scale(0.7)" },
        { opacity: 0.85, transform: "scale(1.22)", offset: 0.55 },
        { opacity: 0, transform: "scale(1.42)" },
      ],
      { duration: 520, delay: 980, fill: "none" }
    );
  } else if (serviceId === "development") {
    // 02 — CODE ASSEMBLY
    totalDuration = 1520;
    const gutterTicks = qAll(stage, '[data-anim="code-tick"]');
    const lines = qAll(stage, '[data-anim="code-line"]');
    const cursor = qOne(stage, '[data-anim="code-cursor"]');
    const badge = qOne(stage, '[data-anim="code-dot"]');
    const link = qOne(stage, '[data-anim="code-link"]');
    const preview = qOne(stage, '[data-anim="code-preview"]');
    const uiParts = qAll(stage, '[data-anim="code-ui-part"]');

    gutterTicks.forEach((tick, idx) => {
      track(
        tick,
        [{ opacity: 0.2 }, { opacity: 1 }],
        { duration: 220, delay: 110 + idx * 120 }
      );
    });

    lines.forEach((line, idx) => {
      track(
        line,
        [
          { opacity: 0, transform: "translateX(-10px)" },
          { opacity: 1, transform: "translateX(0px)" },
        ],
        { duration: 280, delay: 130 + idx * 135 }
      );
    });

    track(
      cursor,
      [
        { opacity: 0, transform: "translateY(-40px)" },
        { opacity: 0.2, transform: "translateY(-20px)", offset: 0.45 },
        { opacity: 0.22, transform: "translateY(0px)", offset: 0.8 },
        { opacity: 0.14, transform: "translateY(0px)" },
      ],
      { duration: 760, delay: 120, easing: EASE_IO }
    );

    track(
      link,
      [{ strokeDasharray: "1", strokeDashoffset: 1, opacity: 0.1 }, { strokeDasharray: "1", strokeDashoffset: 0, opacity: 0.9 }],
      { duration: 380, delay: 620, easing: EASE_IO }
    );

    const pDist = compact ? 14 : 22;
    track(
      preview,
      [
        { transform: `translate(${-pDist}px, ${-pDist * 0.45}px) scale(0.94)`, opacity: 0.45 },
        { transform: `translate(${-pDist * 0.35}px, ${-pDist * 0.2}px) scale(0.98)`, opacity: 0.92, offset: 0.52 },
        { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
      ],
      { duration: 640, delay: 460 }
    );

    uiParts.forEach((part, idx) => {
      track(
        part,
        [
          { opacity: 0.2, transform: `translateY(${idx === 0 ? -6 : 6}px)` },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        { duration: 320, delay: 780 + idx * 120 }
      );
    });

    track(
      badge,
      [
        { transform: "scale(0.8)", opacity: 0.4 },
        { transform: "scale(1.35)", opacity: 1, offset: 0.55 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 340, delay: 1120 }
    );
  } else if (serviceId === "implementation") {
    // 03 — APPLICATION ACTIVATION
    totalDuration = 1520;
    const statusDot = qOne(stage, '[data-anim="app-status"]');
    const card = qOne(stage, '[data-anim="app-card"]');
    const btn = qOne(stage, '[data-anim="app-btn"]');
    const progress = qOne(stage, '[data-anim="app-progress"]');
    const testTile = qOne(stage, '[data-anim="test-tile"]');
    const testCheck = qOne(stage, '[data-anim="test-check"]');

    track(
      statusDot,
      [
        { transform: "scale(0.75)", opacity: 0.4 },
        { transform: "scale(1.3)", opacity: 1, offset: 0.5 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 260, delay: 100 }
    );

    track(
      card,
      [
        { transform: "scale(0.97)", opacity: 0.8 },
        { transform: "scale(1.03)", opacity: 1, offset: 0.5 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 340, delay: 160 }
    );

    track(
      btn,
      [
        { transform: "scale(1)" },
        { transform: "scale(0.92)", offset: 0.45 },
        { transform: "scale(1)" },
      ],
      { duration: 280, delay: 420 }
    );

    track(
      progress,
      [
        { strokeDasharray: "1", strokeDashoffset: 1, opacity: 0 },
        { strokeDasharray: "1", strokeDashoffset: 0, opacity: 0.95, offset: 0.72 },
        { strokeDasharray: "1", strokeDashoffset: 0, opacity: 0 },
      ],
      { duration: 480, delay: 560, easing: EASE_IO, fill: "none" }
    );

    const tileShift = compact ? 5 : 9;
    track(
      testTile,
      [
        { transform: "translate(0px, 0px) scale(0.94)", opacity: 0.72 },
        { transform: `translate(${tileShift}px, ${-tileShift}px) scale(1.04)`, opacity: 1, offset: 0.52 },
        { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
      ],
      { duration: 540, delay: 780 }
    );

    track(
      testCheck,
      [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
      { duration: 340, delay: 980, easing: EASE_OUT }
    );
  } else if (serviceId === "explanation") {
    // 04 — ARCHITECTURE BREAKDOWN (Controlled Exploded View + View -> API -> Data -> View trace)
    totalDuration = 1660;
    const api = qOne(stage, '[data-anim="arch-api"]');
    const view = qOne(stage, '[data-anim="arch-view"]');
    const data = qOne(stage, '[data-anim="arch-data"]');
    const paths = qAll(stage, '[data-anim="arch-path"]');
    const junction = qOne(stage, '[data-anim="arch-junction"]');
    const packet = qOne(stage, '[data-anim="arch-packet"]');

    const liftApi = compact ? -15 : -24;
    const shiftX = compact ? 8 : 13;
    const shiftY = compact ? 7 : 12;

    track(
      api,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(0px, ${liftApi}px)`, offset: 0.24 },
        { transform: `translate(0px, ${liftApi}px)`, offset: 0.78 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1520, delay: 90, easing: EASE_IO }
    );

    track(
      view,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(${-shiftX}px, ${shiftY}px)`, offset: 0.24 },
        { transform: `translate(${-shiftX}px, ${shiftY}px)`, offset: 0.78 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1520, delay: 90, easing: EASE_IO }
    );

    track(
      data,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(${shiftX}px, ${shiftY}px)`, offset: 0.24 },
        { transform: `translate(${shiftX}px, ${shiftY}px)`, offset: 0.78 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1520, delay: 90, easing: EASE_IO }
    );

    paths.forEach((pEl) => {
      track(
        pEl,
        [
          { strokeDasharray: "1", strokeDashoffset: 1, opacity: 0.35 },
          { strokeDasharray: "1", strokeDashoffset: 0, opacity: 1 },
        ],
        { duration: 380, delay: 240, easing: EASE_IO }
      );
    });

    track(
      junction,
      [
        { transform: "scale(0.85)", opacity: 0.5 },
        { transform: "scale(1.22)", opacity: 1, offset: 0.55 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 420, delay: 420 }
    );

    // Request -> Data -> Response cycle along exploded network coordinates
    track(
      packet,
      [
        { transform: `translate(${-85 - shiftX}px, ${132 + shiftY}px) scale(0.7)`, opacity: 0 },
        { transform: `translate(${-85 - shiftX}px, ${132 + shiftY}px) scale(1)`, opacity: 1, offset: 0.08 },
        { transform: "translate(0px, 74px) scale(1)", opacity: 1, offset: 0.28 },
        { transform: `translate(0px, ${liftApi}px) scale(1.12)`, opacity: 1, offset: 0.44 },
        { transform: "translate(0px, 74px) scale(1)", opacity: 1, offset: 0.6 },
        { transform: `translate(${83 + shiftX}px, ${132 + shiftY}px) scale(1.1)`, opacity: 1, offset: 0.75 },
        { transform: "translate(0px, 74px) scale(1)", opacity: 1, offset: 0.88 },
        { transform: `translate(${-85 - shiftX}px, ${132 + shiftY}px) scale(0.8)`, opacity: 0.9, offset: 0.96 },
        { transform: `translate(${-85 - shiftX}px, ${132 + shiftY}px) scale(0.4)`, opacity: 0 },
      ],
      { duration: 1020, delay: 360, easing: "linear", fill: "none" }
    );
  } else if (serviceId === "documentation") {
    // 05 — KNOWLEDGE ASSEMBLY
    totalDuration = 1520;
    const sheet1 = qOne(stage, '[data-anim="doc-sheet-1"]');
    const sheet2 = qOne(stage, '[data-anim="doc-sheet-2"]');
    const sheet3 = qOne(stage, '[data-anim="doc-sheet-3"]');
    const lines = qAll(stage, '[data-anim="doc-line"]');
    const bars = qAll(stage, '[data-anim="doc-bar"]');
    const tabs = qAll(stage, '[data-anim="doc-tab"]');

    const fan = compact ? 5 : 8;
    track(
      sheet1,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(${-fan}px, ${fan * 0.7}px)`, offset: 0.28 },
        { transform: `translate(${-fan}px, ${fan * 0.7}px)`, offset: 0.72 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1220, delay: 110, easing: EASE_IO }
    );
    track(
      sheet2,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(${-fan * 0.35}px, ${fan * 0.25}px)`, offset: 0.28 },
        { transform: `translate(${-fan * 0.35}px, ${fan * 0.25}px)`, offset: 0.72 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1220, delay: 110, easing: EASE_IO }
    );
    track(
      sheet3,
      [
        { transform: "translate(0px, 0px)" },
        { transform: `translate(${fan * 0.7}px, ${-fan}px)`, offset: 0.28 },
        { transform: `translate(${fan * 0.7}px, ${-fan}px)`, offset: 0.72 },
        { transform: "translate(0px, 0px)" },
      ],
      { duration: 1220, delay: 110, easing: EASE_IO }
    );

    lines.forEach((line, idx) => {
      track(
        line,
        [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
        { duration: 300, delay: 260 + idx * 65, easing: EASE_IO }
      );
    });

    bars.forEach((bar, idx) => {
      track(
        bar,
        [{ transform: "scaleY(0.12)" }, { transform: "scaleY(1)" }],
        { duration: 360, delay: 620 + idx * 95 }
      );
    });

    tabs.forEach((tab, idx) => {
      track(
        tab,
        [
          { transform: "translateX(-14px)", opacity: 0.35 },
          { transform: "translateX(0px)", opacity: 1 },
        ],
        { duration: 360, delay: 780 + idx * 90 }
      );
    });
  } else if (serviceId === "demo") {
    // 06 — FINAL SHOWCASE
    totalDuration = 1520;
    const screen = qOne(stage, '[data-anim="demo-screen"]');
    const wires = qAll(stage, '[data-anim="demo-wire"]');
    const feature = qOne(stage, '[data-anim="demo-feature"]');
    const progress = qOne(stage, '[data-anim="demo-progress"]');
    const cue = qOne(stage, '[data-anim="demo-cue"]');
    const seal = qOne(stage, '[data-anim="demo-seal"]');
    const check = qOne(stage, '[data-anim="demo-check"]');

    track(screen, [{ opacity: 0.72 }, { opacity: 1 }], { duration: 220 });

    wires.forEach((wire, idx) => {
      track(
        wire,
        [{ strokeDasharray: "1", strokeDashoffset: 1, opacity: 0.3 }, { strokeDasharray: "1", strokeDashoffset: 0, opacity: 1 }],
        { duration: 340, delay: 180 + idx * 90, easing: EASE_IO }
      );
    });

    track(
      feature,
      [
        { opacity: 0.25, transform: "scale(0.86)" },
        { opacity: 1, transform: "scale(1.06)", offset: 0.65 },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 420, delay: 380 }
    );

    track(
      progress,
      [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
      { duration: 720, delay: 240, easing: EASE_IO }
    );

    track(
      cue,
      [
        { strokeDasharray: "1", strokeDashoffset: 1, opacity: 0.3 },
        { strokeDasharray: "1", strokeDashoffset: 0, opacity: 1 },
      ],
      { duration: 360, delay: 620 }
    );

    track(
      seal,
      [
        { transform: "scale(0.75)", opacity: 0.4 },
        { transform: "scale(1.12)", opacity: 1, offset: 0.58 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 400, delay: 920 }
    );

    track(
      check,
      [{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }],
      { duration: 300, delay: 1020 }
    );
  }

  let remaining = totalDuration;
  let started = performance.now();
  let suspended: Animation[] = [];
  const finish = () => {
    if (cancelled) return;
    animations.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // ignore detached animations
      }
    });
    onComplete?.();
  };
  let timer = window.setTimeout(finish, remaining);

  return {
    pause: () => {
      window.clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - started));
      suspended = animations.filter(animation => animation.playState === "running" || animation.pending);
      suspended.forEach(animation => animation.pause());
    },
    resume: () => {
      suspended.forEach(animation => animation.play());
      suspended = [];
      started = performance.now();
      timer = window.setTimeout(finish, remaining);
    },
    cancel: () => {
      if (cancelled) return;
      cancelled = true;
      window.clearTimeout(timer);
      animations.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // ignore
        }
      });
    },
  };
}
