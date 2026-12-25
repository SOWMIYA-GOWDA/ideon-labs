import type { Project } from "../../content/projects";
import "../../styles/project-studies.css";

type StudyId = Exclude<Project["id"], "studio-booking">;

function SourceDesk() {
  return (
    <div className="project-study source-study">
      <aside aria-label="Illustrative document library" className="source-library">
        <p className="study-label">Collection</p>
        <p className="source-collection">Course materials</p>
        <ul>
          <li className="study-current"><strong>Lab handbook</strong><span>Selected · p. 4</span></li>
          <li>Lab timetable</li>
        </ul>
      </aside>
      <section className="source-answer" aria-label="Grounded answer">
        <p className="study-label">Question</p>
        <h4>What belongs in my project report?</h4>
        <p>Include the problem, the approach you used, and the results of your tests. <sup>[1]</sup></p>
        <div className="source-abstention">
          <p className="study-label">Insufficient evidence</p>
          <p><strong>What is the deadline?</strong> The retrieved passage does not specify a submission date.</p>
        </div>
      </section>
      <section className="source-evidence" aria-label="Supporting document passage">
        <div className="study-line"><span>Evidence [1]</span><span>Page 4</span></div>
        <div className="source-page">
          <p className="study-label">Lab handbook</p>
          <p><strong>Project reports</strong></p>
          <blockquote><mark>Your report should state the problem, describe the approach, and include the results of your tests.</mark></blockquote>
        </div>
        <p className="study-caption">Authored excerpt · retrieved passage</p>
      </section>
    </div>
  );
}

function FieldNotes() {
  return (
    <div className="project-study field-study">
      <section className="field-journal" aria-label="Mobile field journal">
        <p className="study-line"><strong>Observations</strong><span>Offline</span></p>
        <p className="study-label">18 May · Entry FN-018</p>
        <h4>North courtyard</h4>
        <p className="field-entry">The west bench is shaded at noon.</p>
        <p className="field-save"><strong>Saved on device</strong><span>Local v3 · queued at 12:05</span></p>
        <div className="field-app-nav"><strong>Journal</strong><span>Sync history</span></div>
      </section>
      <section className="field-review" aria-label="Proposed synchronization recovery">
        <p className="study-label">Sync queue · FN-018</p>
        <h4>Review a newer revision</h4>
        <p>After reconnecting, the queued edit meets a newer server copy.</p>
        <dl className="field-revisions">
          <div><dt>Local v3</dt><dd>The west bench is shaded at noon.</dd></div>
          <div><dt>Server v4</dt><dd>Both benches are partly shaded at noon.</dd></div>
        </dl>
        <p className="field-receipt"><strong>Proposed recovery</strong> Keep the local text in a merged v5. Example receipt <b>FN-018/v5</b> represents a successful sync after review.</p>
      </section>
    </div>
  );
}

const hours = ["06", "07", "08", "09", "10"] as const;
const demand = {
  observed: [18, 39, 80, 61, 45],
  baseline: [20, 32, 49, 54, 42],
  candidate: [19, 37, 59, 58, 43],
} as const;

function DemandChart() {
  const x = (index: number) => 4 + index * 73;
  const y = (value: number) => 112 - value * 1.28;
  const points = (series: readonly number[]) => series.map((value, index) => `${x(index)},${y(value)}`).join(" ");
  return (
    <div className="demand-chart" role="img"
      aria-label="Synthetic hourly demand, rentals per hour, from 06:00 through 10:00. Observed values 18, 39, 80, 61, 45. Seasonal baseline 20, 32, 49, 54, 42. Candidate forecast 19, 37, 59, 58, 43. The candidate misses the 08:00 peak of 80 by 21 rentals.">
      <div className="chart-units" aria-hidden="true">Rentals per hour</div>
      <div className="chart-y" aria-hidden="true"><span>80</span><span>40</span><span>0</span></div>
      <svg aria-hidden="true" viewBox="0 0 300 120" preserveAspectRatio="none">
        <path d="M4 9.6H296 M4 60.8H296 M4 112H296" className="chart-grid" />
        <path d={`M150 ${y(80)} V${y(59)}`} className="chart-gap" />
        <polyline points={points(demand.observed)} className="chart-observed" />
        <polyline points={points(demand.baseline)} className="chart-baseline" />
        <polyline points={points(demand.candidate)} className="chart-candidate" />
        <circle cx="150" cy={y(80)} r="4" className="chart-point" />
      </svg>
      <div className="chart-x" aria-hidden="true">{hours.map(hour => <span key={hour}>{hour}:00</span>)}</div>
    </div>
  );
}

function BikeDemand() {
  return (
    <div className="project-study demand-study">
      <div className="study-line">
        <div><p className="study-label">Forecast study · 06:00–10:00</p><h4>Morning demand</h4></div>
        <p className="study-flag">Synthetic fixtures</p>
      </div>
      <div className="demand-layout">
        <div>
          <DemandChart />
          <ul className="study-chart-key"><li>Observed</li><li>Seasonal baseline</li><li>Candidate forecast</li></ul>
        </div>
        <aside className="demand-inspect" aria-label="Example error inspection">
          <p className="study-label">08:00 · Missed peak</p>
          <dl><div><dt>Synthetic observed</dt><dd>80</dd></div><div><dt>Candidate</dt><dd>59</dd></div></dl>
          <p><strong>21 fewer rentals</strong> in this example.</p>
        </aside>
      </div>
      <div className="demand-method">
        <p><strong>Intended dataset</strong> UCI Bike Sharing · hourly observations</p>
        <p><strong>Validation plan</strong> Time-ordered splits, past-only inputs, seasonal baseline vs. candidate.</p>
      </div>
    </div>
  );
}

function RelayOps() {
  return (
    <div className="project-study relay-study">
      <div className="study-line">
        <div><p className="study-label">Operations / Execution</p><h4>Request review</h4></div>
        <p className="study-flag">RUN-042 · Paused</p>
      </div>
      <div className="relay-layout">
        <ol className="relay-steps" aria-label="Execution steps">
          <li><span>01</span><div><strong>Receive request</strong><p>Complete</p></div></li>
          <li className="relay-failed"><span>02</span><div><strong>Validate payload</strong><p>Failed · retry queued</p></div></li>
          <li><span>03</span><div><strong>Apply decision</strong><p>Waiting for validation</p></div></li>
        </ol>
        <section className="relay-inspect" aria-label="Illustrative execution event log">
          <p className="study-label">Audit · RUN-042</p>
          <ol>
            <li><time>09:14:00</time><span>Request accepted.</span></li>
            <li><time>09:14:01</time><span>Validation failed. <code>reviewerId</code> missing.</span></li>
            <li><time>09:18:00</time><span>Payload corrected. Retry queued for step 02.</span></li>
          </ol>
        </section>
      </div>
      <p className="relay-key"><strong>Idempotency key</strong> <code>RUN-042:v2:02</code> <span>Duplicate retry requests would reuse the same step result.</span></p>
    </div>
  );
}

function RecallLab() {
  return (
    <div className="project-study recall-study">
      <div className="study-line">
        <p className="study-label">Practice / Relational databases</p>
        <p className="study-flag">Item DB-03</p>
      </div>
      <div className="recall-layout">
        <section className="recall-card" aria-label="Sample practice item">
          <p className="study-label">Sample question</p>
          <h4>What keeps a room from being booked twice?</h4>
          <p><strong>Sample answer</strong> A database constraint can reject overlapping reservations for the same room.</p>
          <p className="recall-history"><strong>Practice history</strong> 17 May · Recalled<br />19 May · Needs practice</p>
        </section>
        <section className="recall-schedule" aria-label="Proposed review schedule">
          <p className="study-label">Next review</p>
          <dl>
            <div><dt>Fixed · +3 days</dt><dd>22 May</dd></div>
            <div><dt>Adaptive · +1 day</dt><dd>20 May</dd></div>
          </dl>
          <p>The sample rule schedules “Needs practice” the next day.</p>
        </section>
      </div>
      <p className="recall-method"><strong>Evaluation plan</strong> Replay both policies on the same synthetic history and compare their schedules.</p>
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
