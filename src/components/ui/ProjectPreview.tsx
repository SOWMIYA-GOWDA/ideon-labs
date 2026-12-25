import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import type { Project } from "../../content/projects";
import { StudioBooking } from "./StudioBooking";

const ProjectStudies = lazy(() => import("./ProjectStudies"));

export function ProjectPreview({ project }: { project: Project }) {
  const surface = useRef<HTMLDivElement>(null);
  const last = useRef(project.id);
  const lead = project.id === "studio-booking";

  useLayoutEffect(() => {
    const changed = last.current !== project.id;
    last.current = project.id;
    const el = surface.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!changed || !el || preference.matches) return;
    const box = el.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight) return;

    const animation = el.animate(
      [{ opacity: .72, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 240, easing: "cubic-bezier(.2,.72,.25,1)" },
    );
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) animation.cancel();
    });
    const cancel = () => animation.cancel();
    const release = () => {
      observer.disconnect();
      preference.removeEventListener("change", cancel);
    };
    observer.observe(el);
    preference.addEventListener("change", cancel);
    animation.onfinish = release;
    animation.oncancel = release;
    return () => {
      release();
      animation.cancel();
    };
  }, [project.id]);

  return (
    <figure
      id="project-preview" className="project-preview" tabIndex={-1}
      aria-labelledby="project-preview-caption" aria-describedby="project-preview-description"
    >
      <div className="project-preview-aperture" data-project-preview-aperture data-project={project.id}>
        <div className="preview-toolbar">
          <div><i aria-hidden="true" /><span>{project.title}</span></div>
          <span>{lead ? "Schedule" : "Concept workspace"}</span>
        </div>
        <div className="preview-content">
          <div key={project.id} ref={surface} className="preview-content-layer">
            {lead ? <StudioBooking /> : (
              <Suspense fallback={<p className="preview-loading" role="status">Loading concept…</p>}>
                <ProjectStudies id={project.id} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
      <figcaption id="project-preview-caption">
        Illustrative interface <span>Interactive simulation · Sample data</span>
      </figcaption>
      <span id="project-preview-description" className="sr-only">{project.preview.description}</span>
    </figure>
  );
}
