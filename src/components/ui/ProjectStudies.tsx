import { useReducer, useState } from "react";
import type { Project } from "../../content/projects";
import { DemoReset } from "./ProjectDemoControls";
import "../../styles/project-studies.css";

type StudyId = Exclude<Project["id"], "studio-booking">;

const reportPassage = "Your report should state the problem, describe the approach, and include the results of your tests.";
function SourceDesk() {
  const [question, setQuestion] = useState<"report" | "deadline">("report");
  const [page, setPage] = useState<4 | 5>(4);
  const [citation, setCitation] = useState(false);
  const grounded = question === "report";
  const reset = () => { setQuestion("report"); setPage(4); setCitation(false); };
  return (
    <div className="project-study source-study" data-demo="source-desk">
      <aside aria-label="Sample document library" className="source-library">
        <p className="study-label">Collection</p>
        <p className="source-collection">Course materials</p>
        <p className="study-current">Lab handbook</p>
        <DemoReset onReset={reset} />
      </aside>
      <section className="source-answer" aria-label="Answer workspace">
        <label><span className="study-label">Sample question</span>
          <select className="demo-control" value={question} onChange={e => {
            setQuestion(e.currentTarget.value === "deadline" ? "deadline" : "report");
            setPage(4);
            setCitation(false);
          }}>
            <option value="report">What belongs in my report?</option>
            <option value="deadline">When is it due?</option>
          </select>
        </label>
        <div className="source-answer-text" role="status">
          <h4>{grounded ? "Grounded answer" : "Insufficient evidence"}</h4>
          <p>{grounded ? "Include the problem, your approach, and your test results." : "The sample handbook does not give a submission date."}</p>
        </div>
        <button type="button" className="demo-control" aria-controls="source-evidence-page" aria-disabled={!grounded}
          onClick={() => { if (grounded) { setPage(4); setCitation(true); } }}>
          Citation [1] · p. 4
        </button>
        <p className="study-caption">Authored questions map to local passages.</p>
      </section>
      <section className="source-evidence" aria-label="Document page">
        <div className="study-line"><span>Lab handbook</span><span>Page {page}</span></div>
        <div className="source-page" id="source-evidence-page">
          <p><strong>{page === 4 ? "Project reports" : "Preparing for review"}</strong></p>
          <blockquote>{page === 5 ? "Bring a short demonstration and explain one engineering decision."
            : grounded ? <mark>{reportPassage}</mark> : reportPassage}</blockquote>
        </div>
        <div className="demo-actions" aria-label="Sample document pages">
          {([4, 5] as const).map(n => <button key={n} type="button" className="demo-control" aria-pressed={page === n}
            onClick={() => { setPage(n); setCitation(false); }}>Page {n}</button>)}
        </div>
        <p className="study-caption" role="status">{citation ? "Citation selected · Support on page 4" : "Authored evidence"}</p>
      </section>
    </div>
  );
}

const remoteNote = "Both benches are partly shaded at noon.";
type FieldState = { online: boolean; draft: string; saved: string; sync: "idle" | "queued" | "conflict" | "local" | "remote" };
type FieldEvent = { type: "edit"; value: string } | { type: "toggle" | "save" | "keep-local" | "use-remote" | "reset" };
const originalNote = "The west bench is shaded at noon.";
const initialNote: FieldState = { online: true, draft: originalNote, saved: "", sync: "idle" };
function updateNote(state: FieldState, event: FieldEvent): FieldState {
  switch (event.type) {
    case "edit": return state.sync === "conflict" ? state : { ...state, draft: event.value };
    case "toggle": return { ...state, online: !state.online, sync: !state.online && state.sync === "queued" ? "conflict" : state.sync };
    case "save": return state.online || !state.draft.trim() || state.sync === "conflict" ? state : { ...state, sync: "queued", saved: state.draft.trim() };
    case "keep-local": return state.online && state.sync === "conflict" ? { ...state, sync: "local" } : state;
    case "use-remote": return state.online && state.sync === "conflict" ? { ...state, sync: "remote", saved: remoteNote, draft: remoteNote } : state;
    case "reset": return initialNote;
  }
}
function FieldNotes() {
  const [state, dispatch] = useReducer(updateNote, initialNote);
  const resolved = state.sync === "local" || state.sync === "remote";
  const canResolve = state.sync === "conflict" && state.online;
  const message = resolved ? (state.sync === "local" ? "Merged v5 · Receipt FN-018/v5" : "Accepted server v4 · Receipt FN-018/v4")
    : state.sync === "conflict" ? "Conflict · Server v4 is newer"
      : state.sync === "queued" ? "Saved locally · v3 queued" : "Go offline to save a sample draft.";
  return (
    <div className="project-study field-study" data-demo="field-notes">
      <section className="field-journal" aria-label="Mobile field journal">
        <p className="study-line"><strong>Observations</strong><span>{state.online ? "Online" : "Offline"}</span></p>
        <p className="study-label">Entry FN-018 · North courtyard</p>
        <label className="field-entry"><span>Observation</span><textarea className="demo-control" rows={2} maxLength={90}
          value={state.draft} readOnly={state.sync === "conflict"} onChange={e => dispatch({ type: "edit", value: e.currentTarget.value })} /></label>
        <div className="demo-actions">
          <button className="demo-control" onClick={() => dispatch({ type: "toggle" })}>{state.online ? "Go offline" : "Reconnect"}</button>
          <button className="demo-control" aria-disabled={state.online || !state.draft.trim() || state.sync === "conflict"}
            onClick={() => dispatch({ type: "save" })}>Save locally</button>
        </div>
      </section>
      <section className="field-review" aria-label="Synchronization and revision review">
        <div className="study-line"><p className="study-label">Sync queue · FN-018</p><DemoReset onReset={() => dispatch({ type: "reset" })} /></div>
        <p className="demo-message" role="status"><strong>{message}</strong></p>
        <dl className="field-revisions">
          <div><dt>{resolved ? "Saved revision" : "Local v3"}</dt><dd>{state.saved || "No queued observation."}</dd></div>
          <div><dt>Server v4 · sample</dt><dd>{remoteNote}</dd></div>
        </dl>
        <div className="demo-actions">
          <button className="demo-control" aria-disabled={!canResolve} onClick={() => dispatch({ type: "keep-local" })}>Keep local</button>
          <button className="demo-control" aria-disabled={!canResolve} onClick={() => dispatch({ type: "use-remote" })}>Use server</button>
        </div>
        <p className="study-caption">
          {resolved ? (state.sync === "local" ? "History: local v3 → server v4 → merged v5." : "History: local v3 → accepted server v4.") : "In-memory demo · No SQLite or network access."}
        </p>
      </section>
    </div>
  );
}

const hours = ["06:00", "07:00", "08:00", "09:00", "10:00"] as const;
const demand = {
  observed: [18, 39, 80, 61, 45],
  baseline: [20, 32, 49, 54, 42],
  candidate: [19, 37, 59, 58, 43],
} as const;
const names = { observed: "Observed", baseline: "Seasonal baseline", candidate: "Candidate forecast" };
const series = ["observed", "baseline", "candidate"] as const;
const fullVisibility = { observed: true, baseline: true, candidate: true };
type Range = "full" | "early" | "late";
const ranges: Record<Range, readonly number[]> = { full: [0, 1, 2, 3, 4], early: [0, 1, 2], late: [2, 3, 4] };
function BikeDemand() {
  const [range, setRange] = useState<Range>("full");
  const [visible, setVisible] = useState(fullVisibility);
  const [point, setPoint] = useState(2);
  const indices = ranges[range];
  const x = (i: number) => 4 + i * 292 / (indices.length - 1);
  const y = (count: number) => 111 - count * 1.28;
  const observed = demand.observed[point], baseline = demand.baseline[point], candidate = demand.candidate[point];
  const reset = () => { setRange("full"); setVisible(fullVisibility); setPoint(2); };
  return (
    <div className="project-study demand-study" data-demo="bike-demand-lab">
      <div className="study-line">
        <label><span className="study-label">Synthetic time range</span>
          <select className="demo-control" value={range} onChange={e => {
            const value = e.currentTarget.value;
            setRange(value === "early" || value === "late" ? value : "full");
            setPoint(2);
          }}>
            <option value="full">06:00–10:00</option><option value="early">06:00–08:00</option><option value="late">08:00–10:00</option>
          </select>
        </label>
        <DemoReset onReset={reset} />
      </div>
      <div className="demand-layout">
        <div>
          <div className="demand-chart" role="img" aria-label={`Synthetic rentals per hour. ${series.filter(k => visible[k]).map(k =>
            names[k] + ": " + indices.map(i => hours[i] + " " + demand[k][i]).join(", ")).join(". ") || "All series hidden."}`}>
            <div className="chart-units" aria-hidden="true">Rentals per hour</div>
            <div className="chart-y" aria-hidden="true"><span>80</span><span>40</span><span>0</span></div>
            <svg aria-hidden="true" viewBox="0 0 300 120" preserveAspectRatio="none">
              <path d="M4 8.6H296 M4 59.8H296 M4 111H296" className="chart-grid" />
              <path d={`M${x(indices.indexOf(point))} 8 V111`} className="chart-gap" />
              {series.filter(k => visible[k]).map(k => <polyline key={k}
                points={indices.map((i, n) => `${x(n)},${y(demand[k][i])}`).join(" ")} className={`chart-${k}`} />)}
            </svg>
          </div>
          <div className="chart-points demo-actions" aria-label="Inspect a data point">
            {indices.map(i => <button key={i} className="demo-control" aria-pressed={point === i}
              onClick={() => setPoint(i)}>{hours[i]}</button>)}
          </div>
          <ul className="study-chart-key">{series.map(k => <li key={k}><label><input type="checkbox"
            checked={visible[k]} onChange={event => {
              const checked = event.currentTarget.checked;
              setVisible(v => ({ ...v, [k]: checked }));
            }} /> {names[k]}</label></li>)}</ul>
        </div>
        <aside className="demand-inspect" aria-label="Point inspection" role="status">
          <p className="study-label">{hours[point]} · {point === 2 ? "Missed peak" : "Fixture point"}</p>
          <dl><div><dt>Observed</dt><dd>{observed}</dd></div><div><dt>Baseline</dt><dd>{baseline}</dd></div><div><dt>Candidate</dt><dd>{candidate}</dd></div></dl>
          <p><strong>Absolute error</strong> {Math.abs(observed - baseline)} baseline · {Math.abs(observed - candidate)} candidate</p>
        </aside>
      </div>
      <p className="demand-method"><strong>Evaluation</strong> |observed − forecast| at this point. Use time-ordered splits and never train on future data. Values are synthetic.</p>
    </div>
  );
}

type Relay = { selected: number; corrected: boolean; retry: "none" | "success" | "duplicate" };
type RelayEvent = { type: "step"; step: number } | { type: "correct" | "retry" | "reset" };
const initialRun: Relay = { selected: 1, corrected: false, retry: "none" };
function updateRun(state: Relay, event: RelayEvent): Relay {
  switch (event.type) {
    case "step": return { ...state, selected: event.step };
    case "correct": return { ...state, corrected: true };
    case "retry": return !state.corrected ? state : { ...state, retry: state.retry === "none" ? "success" : "duplicate" };
    case "reset": return initialRun;
  }
}
function RelayOps() {
  const [run, dispatch] = useReducer(updateRun, initialRun);
  const done = run.retry !== "none";
  const steps = ["Receive request", "Validate payload", "Apply decision"];
  return (
    <div className="project-study relay-study" data-demo="relay-ops">
      <div className="study-line"><div><p className="study-label">Operations / Execution</p><h4>Request review · RUN-042</h4></div>
        <DemoReset onReset={() => dispatch({ type: "reset" })} /></div>
      <div className="relay-layout">
        <ol className="relay-steps" aria-label="Execution steps">{steps.map((step, index) => (
          <li key={step} className={index === 1 && !done ? "relay-failed" : undefined}>
            <button type="button" className="demo-control" aria-pressed={run.selected === index}
              onClick={() => dispatch({ type: "step", step: index })}><strong>{step}</strong>
              <span>{index === 0 ? "Complete" : index === 1 ? (done ? "Passed · attempt 2" : "Failed · attempt 1") : (done ? "Ready" : "Waiting")}</span>
            </button>
          </li>
        ))}</ol>
        <section className="relay-inspect" aria-label="Execution details and audit">
          <p className="study-label">Step {run.selected + 1} · RUN-042</p>
          <p>{run.selected === 0 ? "Request accepted at 09:14:00." : run.selected === 2 ? "Decision runs after validation passes."
            : "09:14:01 · Validation failed. reviewerId missing."}</p>
          <div className="demo-actions">
            <button className="demo-control" aria-disabled={run.selected !== 1 || run.corrected}
              onClick={() => { if (run.selected === 1 && !run.corrected) dispatch({ type: "correct" }); }}>Apply sample correction</button>
            <button className="demo-control" aria-disabled={run.selected !== 1 || !run.corrected}
              onClick={() => { if (run.selected === 1) dispatch({ type: "retry" }); }}>Retry validation</button>
          </div>
          <p className="demo-message" role="status">{run.retry === "duplicate" ? "Duplicate retry ignored. Existing result reused." :
            done ? "09:18:01 · Retry passed on attempt 2." : run.corrected ? "09:18:00 · Sample reviewer added." : "Recovery · Supply a sample reviewer ID."}</p>
          <ol className="relay-audit" aria-label="Run audit">
            <li>09:14:01 · Validation failed · Attempt 1</li>
            {run.corrected && <li>09:18:00 · Reviewer corrected</li>}
            {done && <li data-result="success">09:18:01 · Validation passed · Attempt 2</li>}
          </ol>
        </section>
      </div>
      <p className="relay-key"><strong>Sample key</strong> <code>RUN-042:v2:02</code> · Production deduplication belongs in the execution store.</p>
    </div>
  );
}

const practice = [
  { question: "What prevents overlapping bookings?", options: ["A database constraint", "A client-side warning"], rationale: "A database constraint can reject conflicting writes." },
  { question: "What should survive an offline app restart?", options: ["A durable local record", "A temporary status label"], rationale: "A durable record survives process restart." },
];
function RecallLab() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const question = practice[index];
  const interval = answer === null ? null : answer === 0 ? 5 : 1;
  const reset = () => { setIndex(0); setAnswer(null); };
  return (
    <div className="project-study recall-study" data-demo="recall-lab">
      <div className="study-line"><div><p className="study-label">Practice · 19 May</p><h4>Scheduling study</h4></div><DemoReset onReset={reset} /></div>
      <div className="recall-layout">
        <section className="recall-card" aria-label="Sample practice question">
          <label><span className="study-label">Practice item</span>
            <select className="demo-control" value={index} onChange={e => { setIndex(Number(e.currentTarget.value)); setAnswer(null); }}>
              <option value="0">Database constraints</option><option value="1">Offline persistence</option>
            </select>
          </label>
          <p className="recall-question"><strong>{question.question}</strong></p>
          <div className="recall-options">{question.options.map((option, i) =>
            <button type="button" key={option} className="demo-control" aria-pressed={answer === i} onClick={() => setAnswer(i)}>{option}</button>)}</div>
          <p className="demo-message" role="status">{answer === null ? "Choose one response." : `${answer === 0 ? "Correct." : "Needs practice."} ${question.rationale}`}</p>
        </section>
        <section className="recall-schedule" aria-label="Illustrative schedule" role="status">
          <p className="study-label">Next review · Previous 17 May</p>
          <dl>
            <div><dt>Fixed · +3 days</dt><dd>22 May</dd></div>
            <div><dt>Adaptive{interval !== null ? ` · +${interval} day${interval === 1 ? "" : "s"}` : ""}</dt>
              <dd>{interval === null ? "Awaiting response" : `${19 + interval} May`}</dd></div>
          </dl>
          <p>Correct adds five days. Needs practice adds one. Both start from 19 May.</p>
        </section>
      </div>
      <p className="recall-method"><strong>Evaluation plan</strong> Replay both rules over the same authored history.</p>
    </div>
  );
}

const studies = {
  "source-desk": SourceDesk,
  "field-notes": FieldNotes,
  "bike-demand-lab": BikeDemand,
  "relay-ops": RelayOps,
  "recall-lab": RecallLab,
} satisfies Record<StudyId, () => React.JSX.Element>;

export default function ProjectStudies({ id }: { id: StudyId }) {
  const Study = studies[id];
  return <Study />;
}
