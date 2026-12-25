import type { Project } from "../../content/projects";

const engineering = {
  "studio-booking": {
    users: "Students booking shared rooms and the staff who manage availability.",
    workflow: "Select a room, check a slot, recover from a conflict and confirm a sample reservation.",
    steps: ["Booking client", "Reservation API", "Atomic validation and insert", "PostgreSQL time-range constraint"],
    security: "Authorize by room and reservation owner. Validate times on the server, limit submissions and keep receipts free of student identifiers.",
    limits: "The conflict reflects an already occupied fixture slot. A real race needs concurrent requests and database enforcement.",
  },
  "source-desk": {
    users: "Students and course support teams working with approved documents.",
    workflow: "Select an authored question, map it to a passage, cite its page or abstain.",
    steps: ["Document ingestion", "Embeddings and retrieval", "Context with passage IDs", "Language model", "Cited response"],
    security: "Scope document access to its owner, validate files and treat retrieved text as untrusted input. Validate citation references.",
    limits: "Local question-to-passage mappings simulate retrieval and a grounded response. There is no semantic search or model call.",
  },
  "field-notes": {
    users: "Fieldwork students and supervisors who collect observations with intermittent connectivity.",
    workflow: "Edit offline, save, queue, reconnect, compare revisions and choose recovery.",
    steps: ["Mobile interface", "SQLite and outbox", "Sync queue", "Remote API", "Revision reconciliation"],
    security: "Minimize collected data, store credentials securely in a real app, and authorize every record update.",
    limits: "Drafts live in React memory. Connectivity, synchronization and receipts are fixtures. Reloading or switching discards the draft.",
  },
  "bike-demand-lab": {
    users: "Students exploring forecasting and planners evaluating demand patterns.",
    workflow: "Choose a range, inspect a synthetic point and compare the absolute errors.",
    steps: ["Dataset", "Time-ordered preprocessing", "Chronological split", "Baseline and candidate", "Evaluation"],
    security: "Pin the intended dataset version, avoid personal mobility traces and validate file input in a future import tool.",
    limits: "Displayed forecasts and observations are synthetic. The demo computes point errors but trains no model and reports no model quality.",
  },
  "relay-ops": {
    users: "Operations teams and software engineering students studying failure recovery.",
    workflow: "Inspect a failed validation, apply sample input, retry and check the audit event.",
    steps: ["Workflow trigger", "Execution engine", "Step processing", "Retry policy", "Audit store"],
    security: "Authorize state transitions, redact audit payloads and keep arbitrary code and credentials out of the execution interface.",
    limits: "The local reducer guards duplicate activation. A real backend needs durable idempotency keys, transactional state changes and recovery tests.",
  },
  "recall-lab": {
    users: "Learners and instructors exploring repeatable practice schedules.",
    workflow: "Choose a practice item, answer it, explain the next review, and compare with a fixed baseline.",
    steps: ["Practice interaction", "Assessment", "Scheduling rule", "Review plan", "Evaluation"],
    security: "Minimize learning records, separate learner and educator roles, and obtain consent for any real study.",
    limits: "A fixed, deterministic rule uses authored responses. The demo gives no grade prediction, retention metric or experimental result.",
  },
} satisfies Record<Project["id"], { users: string; workflow: string; steps: string[]; security: string; limits: string }>;

export function ProjectCaseNotes({ project, onClose }: { project: Project; onClose: () => void }) {
  const note = project.caseNotes;
  const context = engineering[project.id];
  return (
    <section className="project-case-notes" id="project-case-notes" aria-labelledby="case-note-title">
      <div className="case-notes-title">
        <div><p className="projects-eyebrow">Technical case notes</p>
          <h3 id="case-note-title" tabIndex={-1}>{project.title}</h3></div>
        <button type="button" className="demo-control" onClick={onClose}>Close notes</button>
      </div>
      <dl className="case-notes-grid">
        <div><dt>Problem</dt><dd>{note.problem}</dd></div>
        <div><dt>Proposed solution</dt><dd>{note.proposedSolution}</dd></div>
        <div><dt>Target users</dt><dd>{context.users}</dd></div>
        <div><dt>Workflow</dt><dd>{context.workflow}</dd></div>
      </dl>
      <figure className="case-architecture">
        <figcaption>Proposed architecture</figcaption>
        <ol>{context.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <p>{note.architecture}</p>
      </figure>
      <dl className="case-notes-grid">
        <div><dt>Proposed stack</dt><dd>{project.proposedTechnologies.join(" · ")}</dd></div>
        <div><dt>Engineering challenge</dt><dd>{note.engineeringChallenge}</dd></div>
        <div><dt>Security considerations</dt><dd>{context.security}</dd></div>
        <div><dt>Planned testing</dt><dd>{note.testingStrategy}</dd></div>
        <div><dt>Learning outcomes</dt><dd>{note.learningOutcomes}</dd></div>
        <div><dt>Evidence status</dt><dd>Concept Project · Interactive frontend simulation with sample data.</dd></div>
        <div><dt>Demonstration limitations</dt><dd>{context.limits}</dd></div>
      </dl>
    </section>
  );
}
