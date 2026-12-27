import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { DomainId } from "../../content/technologyDomains";
import { NeuralScene } from "./innovation-scenes/NeuralScene";
import { PlannerScene } from "./innovation-scenes/PlannerScene";
import { AssignmentScene } from "./innovation-scenes/AssignmentScene";
import { AnalysisScene } from "./innovation-scenes/AnalysisScene";
import { EngineeringScene } from "./innovation-scenes/EngineeringScene";
import { ProjectScene } from "./innovation-scenes/ProjectScene";
import { runMetamorphosis } from "./digitalMetamorphosis";
import { StudioDefinitions } from "./innovation-scenes/Studio";
import { OrbitStage } from "./OrbitStage";

const narrow = window.matchMedia("(max-width: 640px)");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const subscribe = (onChange: () => void) => {
  narrow.addEventListener("change", onChange);
  reduced.addEventListener("change", onChange);
  return () => {
    narrow.removeEventListener("change", onChange);
    reduced.removeEventListener("change", onChange);
  };
};

const SCENES: Record<DomainId, (props: { compact: boolean }) => React.JSX.Element> = {
  ai: NeuralScene,
  web: PlannerScene,
  mobile: AssignmentScene,
  data: AnalysisScene,
  software: EngineeringScene,
  academic: ProjectScene,
};

type Transition = { current: DomainId; outgoing: DomainId | null; version: number };

export function InnovationEcosystem({ activeDomain }: { activeDomain: DomainId }) {
  const compact = useSyncExternalStore(subscribe, () => narrow.matches);
  const reduce = useSyncExternalStore(subscribe, () => reduced.matches);
  const frameRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [transition, setTransition] = useState<Transition>({
    current: activeDomain, outgoing: null, version: 0,
  });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !("IntersectionObserver" in window)) return;
    const section = frame.closest<HTMLElement>(".what-we-do");
    const portalSettled = () => !!section?.classList.contains("is-portal-pinned") &&
      section.style.clipPath === "none" && Number(section.style.opacity) >= .999 && !section.style.transform;
    const update = (inView: boolean) => {
      frame.toggleAttribute("data-offscreen", !inView);
      setVisible(inView);
      if (!inView) setTransition(previous => previous.outgoing ? { ...previous, outgoing: null } : previous);
    };
    const rectVisible = () => {
      const r = frame.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
    };
    const observer = new IntersectionObserver(([entry]) => {
      update(portalSettled() ? rectVisible() : entry.isIntersecting);
    });
    // A fixed portal can be reported offscreen through its original flow slot.
    let portalState = portalSettled();
    const portalObserver = new MutationObserver(() => {
      const settled = portalSettled();
      if (settled !== portalState) {
        portalState = settled;
        update(rectVisible());
      }
    });
    observer.observe(frame);
    if (section) portalObserver.observe(section, { attributes: true, attributeFilter: ["class", "style"] });
    return () => { observer.disconnect(); portalObserver.disconnect(); };
  }, []);

  // Adjust the transition identity before committing a changed domain.
  if (transition.current !== activeDomain) {
    setTransition({
      current: activeDomain,
      outgoing: visible && !reduce
        ? transition.current : null,
      version: transition.version + 1,
    });
  } else if (reduce && transition.outgoing) {
    setTransition({ ...transition, outgoing: null });
  }

  const { current, outgoing, version } = transition;
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || !outgoing || reduce || !visible) return;
    const stop = runMetamorphosis(frame, current, outgoing, compact);
    const timer = window.setTimeout(() => {
      setTransition(previous => previous.version === version ? { ...previous, outgoing: null } : previous);
    }, 160);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
    // The outgoing layer is removed after 160ms without restarting the incoming choreography.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, current, compact, reduce, visible]);

  const domains = outgoing ? [outgoing, current] : [current];
  return (
    <div className="showcase-frame" ref={frameRef}>
      <StudioDefinitions />
      <div className="showcase-ambient" aria-hidden="true" />
      <div className="showcase-corner tl" aria-hidden="true" />
      <div className="showcase-corner tr" aria-hidden="true" />
      <div className="showcase-corner bl" aria-hidden="true" />
      <div className="showcase-corner br" aria-hidden="true" />
      <OrbitStage compact={compact} visible={visible} transitionKey={version}>
      {domains.map(domain => {
        const Scene = SCENES[domain];
        const isOutgoing = domain === outgoing;
        return (
          <div key={domain} data-domain-layer={domain}
            className={`showcase-scene scene-${domain} ${isOutgoing ? "is-outgoing" : ""}`}
            aria-hidden={isOutgoing || undefined} inert={isOutgoing || undefined}>
            <Scene compact={compact} />
          </div>
        );
      })}
      </OrbitStage>
    </div>
  );
}
