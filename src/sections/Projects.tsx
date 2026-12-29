import { ArrowDownRight } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { ProjectCaseNotes } from "../components/ui/ProjectCaseNotes";
import { ProjectPreview } from "../components/ui/ProjectPreview";
import { projects, projectStatusLabels } from "../content/projects";
import "../styles/projects.css";

export function Projects({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const notesTrigger = useRef<HTMLButtonElement>(null);
  const project = projects[selectedIndex];

  useLayoutEffect(() => {
    if (notesOpen) {
      document.getElementById("project-case-notes")?.scrollIntoView({ behavior: "instant", block: "start" });
      document.getElementById("case-note-title")?.focus({ preventScroll: true });
    }
  }, [notesOpen]);

  function closeNotes() {
    setNotesOpen(false);
    notesTrigger.current?.focus();
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = projects.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    document.getElementById(`project-tab-${projects[next].id}`)?.focus();
  }

  return (
    <section ref={sectionRef} id="projects" aria-labelledby="projects-heading">
      <div className="projects-inner">
        <div className="projects-meta"><span>04 / OUR PROJECTS</span><span>IDEON LABS</span></div>
        <div className="projects-exhibition">
          <div className="projects-index" role="tablist" aria-label="Featured projects"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocusIndex(selectedIndex);
            }}
          >
            {projects.map((item, index) => (
              <button
                id={`project-tab-${item.id}`}
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === selectedIndex}
                aria-controls={`project-panel-${item.id}`}
                tabIndex={index === focusIndex ? 0 : -1}
                onFocus={() => setFocusIndex(index)}
                onKeyDown={(event) => moveTab(event, index)}
                onClick={() => {
                  setSelectedIndex(index);
                  setFocusIndex(index);
                }}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </button>
            ))}
          </div>

          {projects.filter((item) => item.id !== project.id).map(({ id }) => (
            <div key={id} id={`project-panel-${id}`} role="tabpanel" aria-labelledby={`project-tab-${id}`} hidden />
          ))}
          <div className="projects-feature" id={`project-panel-${project.id}`} role="tabpanel"
            aria-labelledby={`project-tab-${project.id}`}
          >
            <div className="projects-copy">
              <div className="projects-intro">
                <p className="projects-eyebrow">The Project Exhibition</p>
                <h2 id="projects-heading">Ideas made <em>testable.</em></h2>
                <p className="projects-description">
                  Explore six proposed software projects through the problems they solve, the decisions behind them and the workflows they could demonstrate.
                </p>
              </div>
              <div className="project-information">
                {/* Inactive copy contributes its natural size without exposing a duplicate concept. */}
                {projects.map((item) => (
                  <div className="project-facts" key={item.id} aria-hidden={item.id !== project.id}>
                    <div className="project-identity">
                      <span className="projects-eyebrow">{item.category}</span>
                      <span className="project-status">{projectStatusLabels[item.status]}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <div className="project-stack">
                      <span>Proposed stack</span>
                      <p>{item.proposedTechnologies.join(" · ")}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="projects-actions">
                <button className="projects-action" type="button"
                  onClick={() => document.getElementById("project-preview")?.focus()}>
                  View concept <ArrowDownRight size={16} aria-hidden="true" />
                </button>
                <button ref={notesTrigger} className="projects-notes-trigger demo-control" type="button"
                  aria-expanded={notesOpen} aria-controls={notesOpen ? "project-case-notes" : undefined}
                  onClick={() => setNotesOpen(open => !open)}>Technical notes</button>
              </div>
            </div>
            <ProjectPreview project={project} />
          </div>
        </div>
        <div className="projects-signature">From Ideas to Implementation.</div>
      </div>
      {notesOpen && <ProjectCaseNotes project={project} onClose={closeNotes} />}
    </section>
  );
}
