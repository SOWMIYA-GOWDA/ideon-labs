import type { DomainId } from "../../content/technologyDomains";

type Cue = { at: number; x: number; y: number; scale?: number };

const cues: Record<DomainId, Record<string, Cue>> = {
  ai: {
    input: { at: 0, x: -12, y: 5 },
    "layer-0": { at: 45, x: -9, y: 3 },
    "layer-1": { at: 75, x: -9, y: 3 },
    "layer-2": { at: 105, x: -9, y: 3 },
    "layer-3": { at: 135, x: -9, y: 3 },
    output: { at: 180, x: 12, y: 4 },
    graph: { at: 205, x: 0, y: 9 },
  },
  web: {
    browser: { at: 0, x: 0, y: 8 },
    tablet: { at: 125, x: -13, y: -7, scale: .98 },
    mobile: { at: 165, x: -16, y: -5, scale: .97 },
  },
  mobile: {
    assignment: { at: 0, x: 0, y: 6 },
    discovery: { at: 65, x: -12, y: 2 },
    submission: { at: 105, x: 12, y: 2 },
  },
  data: {
    raw: { at: 0, x: -10, y: 4 },
    cleaning: { at: 55, x: 0, y: 5 },
    dashboard: { at: 95, x: 10, y: 3 },
    insight: { at: 155, x: 0, y: 7 },
  },
  software: {
    editor: { at: 0, x: -10, y: 4 },
    signal: { at: 35, x: 0, y: 3 },
    service: { at: 70, x: 0, y: 5 },
    output: { at: 120, x: 10, y: 3 },
  },
  academic: {
    brief: { at: 0, x: -10, y: 4 },
    documentation: { at: 75, x: 0, y: 6 },
    prototype: { at: 120, x: 10, y: 3 },
  },
};

const snapshots = new WeakMap<Element, Keyframe>();
const easing = "cubic-bezier(.22, 1, .36, 1)";

/** Animate authored groups only. Their original SVG transforms remain the settled state. */
export function runMetamorphosis(
  frame: HTMLElement,
  incoming: DomainId,
  outgoing: DomainId | null,
  compact: boolean,
) {
  const animations: Animation[] = [];
  const animated = new Set<Element>();
  const travel = compact ? .4 : 1;
  const add = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    if (!element.animate) return;
    const snapshot = snapshots.get(element);
    if (snapshot) {
      frames[0] = { ...frames[0], ...snapshot };
      snapshots.delete(element);
    }
    const animation = element.animate(frames, { easing, fill: "both", ...options });
    animations.push(animation);
    animated.add(element);
    // Release fill effects once the authored state is reached.
    void animation.finished.then(() => {
      if (options.duration !== 155) animation.cancel();
    }).catch(() => {});
  };

  const outLayer = outgoing ? frame.querySelector(`[data-domain-layer="${outgoing}"]`) : null;
  outLayer?.querySelectorAll<SVGElement>("[data-motion-part]").forEach((element) => {
    const part = element.getAttribute("data-motion-part") ?? "";
    const cue = outgoing ? cues[outgoing][part] : undefined;
    if (!cue) return;
    add(element, [
      { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
      { transform: outgoing === "ai" && part.startsWith("layer-") ? "translate(0px, 0px) scale(1)" : `translate(${-cue.x * travel * .6}px, ${-cue.y * travel * .6}px) scale(.99)`, opacity: .25, offset: .48 },
      { transform: outgoing === "ai" && part.startsWith("layer-") ? "translate(0px, 0px) scale(1)" : `translate(${-cue.x * travel}px, ${-cue.y * travel}px) scale(.985)`, opacity: .04 },
    ], { duration: 155, easing: "linear" });
  });
  outLayer?.querySelectorAll<SVGElement>("[data-motion-draw], [data-motion-signal]").forEach((element) => {
    add(element,
      element.hasAttribute("data-motion-draw")
        ? [{ strokeDasharray: "1", strokeDashoffset: "0", opacity: 1 }, { strokeDasharray: "1", strokeDashoffset: "1", opacity: .1 }]
        : [{ opacity: 1 }, { opacity: .1 }],
      { duration: 155, easing: "ease-in", fill: "both" },
    );
  });
  const inLayer = frame.querySelector(`[data-domain-layer="${incoming}"]`);
  {
    inLayer?.querySelectorAll<SVGElement>("[data-motion-part]").forEach((element) => {
      const cue = cues[incoming][element.getAttribute("data-motion-part") ?? ""];
      if (!cue) return;
      add(element, [
        { transform: incoming === "ai" && element.getAttribute("data-motion-part")?.startsWith("layer-") ? "translate(0px, 0px) scale(1)" : `translate(${cue.x * travel}px, ${cue.y * travel}px) scale(${cue.scale ?? .985})`, opacity: .25 },
        { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
      ], { duration: 350, delay: 55 + cue.at });
    });
    inLayer?.querySelectorAll<SVGElement>("[data-motion-draw]").forEach((element) => {
      const step = Number(element.closest("[data-motion-step]")?.getAttribute("data-motion-step") ?? 0);
      const graph = element.classList.contains("studio-draw");
      const delay = graph ? 250 : incoming === "ai" ? 50 + step * 28 : 35;
      add(element,
        [{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }],
        { duration: graph ? 240 : 270, delay },
      );
    });
    inLayer?.querySelectorAll<SVGElement>("[data-motion-node]").forEach((element, index) => {
      const step = Number(element.closest("[data-motion-step]")?.getAttribute("data-motion-step") ?? 0);
      add(element, [{ opacity: .35 }, { opacity: 1 }], { duration: 160, delay: 45 + step * 30 + index % 4 * 12 });
    });
    inLayer?.querySelectorAll<SVGElement>("[data-motion-detail], [data-motion-signal]").forEach((element) => {
      const detail = element.getAttribute("data-motion-detail");
      const delay = detail === "navigation" ? 85 : detail === "content" ? 155 : 200;
      add(element, [{ opacity: .4 }, { opacity: 1 }], { duration: 230, delay });
    });
  }

  return () => {
    // Capture the current pose before cancellation for an interrupted return.
    animated.forEach((element) => {
      if (!element.isConnected) return;
      const style = getComputedStyle(element);
      snapshots.set(element, {
        opacity: style.opacity,
        ...(element.hasAttribute("data-motion-part") ? { transform: style.transform } : {}),
        ...(element.hasAttribute("data-motion-draw") ? { strokeDashoffset: style.strokeDashoffset } : {}),
      });
    });
    animations.forEach(animation => animation.cancel());
  };
}
