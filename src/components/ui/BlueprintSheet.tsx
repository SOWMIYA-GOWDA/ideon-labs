import type { JourneyPhase } from "../../content/journey";

export function BlueprintSheet({ phase, number }: { phase: JourneyPhase; number: string }) {
  const sequential = phase.name === "Develop" || phase.name === "Understand";
  return (
    <figure className="blueprint-sheet">
      <figcaption><span>Illustrative study · Room booking</span><b>{number} / 05</b></figcaption>
      <div className="blueprint-field" aria-hidden="true">
        <svg viewBox="0 0 300 140">
          <g fill="none" stroke="currentColor">
            <path className="blueprint-datum" d="M8 128H292" />
            <path d="M8 16v-6h6m272 0h6v6M8 122v12h6m272 0h6v-12" />
            <path d={sequential ? "M69 53v36m0 16h64l24-35h30" : "M109 37h27l25 33h26M109 103h27l25-33"} />
            <circle cx="186" cy="70" r="3" fill="currentColor"/>
          </g>
          {[37,103].map((y,i) => <g key={y}><rect x="18" y={y-14} width="94" height="28" fill="#F7F1EA" stroke="#9E4A24"/><text x="65" y={y+4}>{phase.inputs[i]}</text></g>)}
          <rect x="190" y="53" width="99" height="34" fill="#E8CEB5" stroke="#753417"/>
          <text x="239" y="74">{phase.target}</text>
          <text x="237" y="106" className="blueprint-note">{phase.note}</text>
        </svg>
      </div>
    </figure>
  );
}
