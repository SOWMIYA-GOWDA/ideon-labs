import { useEffect, useRef, useSyncExternalStore } from "react";
import type { DomainId } from "../../content/technologyDomains";
import { NeuralScene } from "./innovation-scenes/NeuralScene";
import { PlannerScene } from "./innovation-scenes/PlannerScene";
import { AssignmentScene } from "./innovation-scenes/AssignmentScene";
import { AnalysisScene } from "./innovation-scenes/AnalysisScene";
import { EngineeringScene } from "./innovation-scenes/EngineeringScene";
import { ProjectScene } from "./innovation-scenes/ProjectScene";

const narrow = window.matchMedia("(max-width: 640px)");
function subscribe(onChange: () => void) {
  narrow.addEventListener("change", onChange);
  return () => narrow.removeEventListener("change", onChange);
}

const SCENES: Record<DomainId, (props: { compact: boolean }) => React.JSX.Element> = {
  ai: NeuralScene,
  web: PlannerScene,
  mobile: AssignmentScene,
  data: AnalysisScene,
  software: EngineeringScene,
  academic: ProjectScene,
};

type Props = {
  activeDomain: DomainId;
};

export function InnovationEcosystem({ activeDomain }: Props) {
  const compact = useSyncExternalStore(subscribe, () => narrow.matches);
  const Scene = SCENES[activeDomain];
  const frameRef = useRef<HTMLDivElement>(null);

  // On phones the section can enter the viewport well before its artwork.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      frame.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="showcase-frame" ref={frameRef}>
      <div className="showcase-ambient" aria-hidden="true" />
      <div className="showcase-corner tl" aria-hidden="true" />
      <div className="showcase-corner tr" aria-hidden="true" />
      <div className="showcase-corner bl" aria-hidden="true" />
      <div className="showcase-corner br" aria-hidden="true" />
      <div key={activeDomain} className={`showcase-scene scene-${activeDomain}`}>
        <Scene compact={compact} />
      </div>
    </div>
  );
}
