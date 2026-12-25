export const projectStatusLabels = {
  concept: "Concept Project",
  development: "In Development",
  demonstration: "Interactive Demonstration",
  prototype: "Working Prototype",
  completed: "Completed Project",
} as const;

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  status: keyof typeof projectStatusLabels;
  proposedTechnologies: readonly string[];
  preview: {
    kind: "illustration";
    description: string;
    assets?: readonly { src: string; alt: string }[];
  };
  evidence: readonly {
    kind: "capture" | "walkthrough" | "architecture" | "tests" | "source" | "deployment";
    title: string;
    url: string;
    verifiedOn: string;
  }[];
  caseNotes: {
    problem: string;
    proposedSolution: string;
    proposedFeatures: readonly string[];
    technicalFocus: readonly string[];
    architecture: string;
    engineeringChallenge: string;
    testingStrategy: string;
    learningOutcomes: string;
  };
  repositoryUrl?: string;
  deploymentUrl?: string;
}

export const projects = [
  {
    id: "studio-booking",
    slug: "studio-booking",
    title: "Studio Booking",
    category: "Web Development",
    summary: "Reserve shared campus spaces and see how a booking conflict can be resolved.",
    status: "concept",
    proposedTechnologies: ["Next.js", "Node.js", "PostgreSQL"],
    preview: {
      kind: "illustration",
      description: "Sample room availability for Studio 02. The selected slot conflicts with an existing reservation. The summary suggests the next available time.",
    },
    evidence: [],
    caseNotes: {
      problem: "Students and staff need to reserve shared rooms without double bookings.",
      proposedSolution: "Show room availability, validate the request and offer a new slot when a reservation conflicts.",
      proposedFeatures: ["Room availability", "Calendar reservations", "Operator schedule", "Cancellations", "Time zones"],
      technicalFocus: ["Transactions", "Concurrency", "Time-range constraints", "Idempotency"],
      architecture: "A semantic Next.js interface submits to a booking API. PostgreSQL enforces non-overlapping active reservations in a transaction. Requests use an idempotency key.",
      engineeringChallenge: "Two valid-looking requests can arrive for the same room and time. Availability must be checked by the write operation.",
      testingStrategy: "Run concurrent booking integration tests, time-zone and cancellation tests, permission checks and keyboard and screen reader slot selection.",
      learningOutcomes: "Transactions, relational constraints, concurrency, stateful UX and accessibility.",
    },
  },
  {
    id: "source-desk",
    slug: "source-desk",
    title: "SourceDesk",
    category: "Artificial Intelligence and Machine Learning",
    summary: "Ask questions about course documents and trace each supported answer to a page.",
    status: "concept",
    proposedTechnologies: ["React", "FastAPI", "PostgreSQL / pgvector", "Object storage"],
    preview: {
      kind: "illustration",
      description: "An illustrated question about a project report with a sample response linked to a specific page of a fictional lab handbook.",
    },
    evidence: [],
    caseNotes: {
      problem: "Precise answers are hard to find across several course documents.",
      proposedSolution: "Search a curated corpus and show the supporting passage for each answer. Abstain when the corpus cannot support a claim.",
      proposedFeatures: ["Versioned PDF ingestion", "Hybrid retrieval", "Page citations", "Abstention", "Retrieval evaluation"],
      technicalFocus: ["Embeddings", "Retrieval-augmented generation", "Provenance"],
      architecture: "React calls FastAPI. An ingestion worker writes source files to object storage and chunks to PostgreSQL/pgvector. Retrieval and reranking provide passage IDs to the separate answer stage.",
      engineeringChallenge: "Preserve exact page offsets through extraction and validate generated citations against retrieved evidence.",
      testingStrategy: "Use authored gold questions to measure retrieval recall@k, verify citation resolution and test no-answer and permission boundaries.",
      learningOutcomes: "Information retrieval, document provenance, evaluation and AI failure modes.",
    },
  },
  {
    id: "field-notes",
    slug: "field-notes",
    title: "Field Notes",
    category: "Mobile Applications",
    summary: "Capture observations offline, then review conflicting revisions when the connection returns.",
    status: "concept",
    proposedTechnologies: ["React Native / Expo", "SQLite", "FastAPI", "PostgreSQL"],
    preview: {
      kind: "illustration",
      description: "Two sample mobile screens show an observation saved offline and a review of local and server revisions.",
    },
    evidence: [],
    caseNotes: {
      problem: "Field observations must survive a lost connection or a restarted app.",
      proposedSolution: "Keep a local notebook and a sync outbox, then show a review step when a revision conflicts.",
      proposedFeatures: ["Structured notes", "Local persistence", "Outbox queue", "Sync receipts", "Explicit revision merge"],
      technicalFocus: ["Offline-first architecture", "State reconciliation", "Mobile interaction"],
      architecture: "SQLite writes the observation and outbox record together. An idempotent FastAPI endpoint checks the PostgreSQL revision and returns a receipt or conflict. Attachment uploads are separate.",
      engineeringChallenge: "Multiple edits and retries must never silently erase a note.",
      testingStrategy: "Test airplane mode, process restart, duplicate delivery, concurrent edits, recovery and accessible screen labels.",
      learningOutcomes: "Offline-first design, eventual consistency, recovery and mobile usability.",
    },
  },
  {
    id: "bike-demand-lab",
    slug: "bike-demand-lab",
    title: "Bike Demand Lab",
    category: "Data Science",
    summary: "Compare an hour-ahead rental forecast with a seasonal baseline and inspect missed peaks.",
    status: "concept",
    proposedTechnologies: ["Python", "pandas", "scikit-learn", "Plotly"],
    preview: {
      kind: "illustration",
      description: "An illustrative chart distinguishes observed demand, a baseline and a candidate forecast with different line patterns. The example contains no measured results.",
    },
    evidence: [],
    caseNotes: {
      problem: "Demand planners need to know when a forecast improves on historical patterns and where it falls short.",
      proposedSolution: "Prepare time-ordered data, compare predictions against a seasonal baseline and expose the evaluation method.",
      proposedFeatures: ["Reproducible cleaning", "Lagged features", "Rolling validation", "Baseline comparison", "Tabular export"],
      technicalFocus: ["Time series", "Leakage prevention", "Evaluation", "Uncertainty"],
      architecture: "A pinned UCI Bike Sharing dataset feeds time-ordered preprocessing, a seasonal-naive and candidate model, and rolling validation. The analyst tool uses Plotly, while the exhibit can read a precomputed export.",
      engineeringChallenge: "Exclude future observations and any features unavailable at forecast time.",
      testingStrategy: "Test lag generation, chronological holdouts, missing data and chart consistency. Compare MAE and interval coverage only after model runs.",
      learningOutcomes: "Time-series validation, baselines, feature leakage, uncertainty and reproducibility.",
    },
  },
  {
    id: "relay-ops",
    slug: "relay-ops",
    title: "Relay Ops",
    category: "Software Development",
    summary: "Inspect a failed workflow step and trace a safe retry through its audit history.",
    status: "concept",
    proposedTechnologies: ["React", "FastAPI", "PostgreSQL", "Background worker"],
    preview: {
      kind: "illustration",
      description: "A sample step trace shows one validation failure and an audit entry for a queued retry.",
    },
    evidence: [],
    caseNotes: {
      problem: "Operators need to understand a failed workflow and recover without repeating completed work.",
      proposedSolution: "Present a versioned workflow, permissioned state transitions, safe retries and an execution log.",
      proposedFeatures: ["Workflow definitions", "Step status", "Retry policy", "Audit events", "Execution inspection"],
      technicalFocus: ["Orchestration", "Idempotency", "State machines", "Auditability"],
      architecture: "FastAPI validates a command, appends an event and writes an outbox record in a transaction. A worker claims jobs with PostgreSQL locks and records the result.",
      engineeringChallenge: "A repeated delivery should leave one meaningful result and a traceable history.",
      testingStrategy: "Cover illegal transitions, authorization, crash and replay, retry limits, duplicate delivery and audit integrity.",
      learningOutcomes: "State machines, asynchronous jobs, failure recovery and observability.",
    },
  },
  {
    id: "recall-lab",
    slug: "recall-lab",
    title: "Recall Lab",
    category: "Academic and Final-Year Projects",
    summary: "Compare fixed and adaptive review schedules and see why a practice item is due.",
    status: "concept",
    proposedTechnologies: ["React", "Python / FastAPI", "SQLite or PostgreSQL"],
    preview: {
      kind: "illustration",
      description: "A sample practice item compares fixed and adaptive next-review dates and explains the proposed scheduling rule.",
    },
    evidence: [],
    caseNotes: {
      problem: "Learners need to understand why a review was scheduled, and instructors need a reproducible comparison.",
      proposedSolution: "Use authored practice items, explainable review rules and an evaluation against a fixed schedule.",
      proposedFeatures: ["Question bank", "Rule-based schedule", "Study history", "Policy comparison", "Method notes"],
      technicalFocus: ["Scheduling", "Explainability", "Reproducible evaluation"],
      architecture: "Versioned practice items generate result events. A deterministic scheduling function determines the next review. A separate notebook compares policies with fixtures or ethically approved study data.",
      engineeringChallenge: "Separate a transparent scheduling rule from any empirical learning outcome.",
      testingStrategy: "Test schedule boundaries and replay, baseline reproducibility, item accessibility and instructor review of question validity.",
      learningOutcomes: "Hypothesis design, algorithms, evaluation, research ethics and documentation.",
    },
  },
] as const satisfies readonly ProjectRecord[];

export type Project = (typeof projects)[number];
