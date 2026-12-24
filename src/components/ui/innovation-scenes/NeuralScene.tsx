import { Studio, Panel, Signal, ink, clay, gold, cream, ivory } from "./Studio";

const layers = [[75, 137, 199], [42, 98, 154, 210], [27, 83, 139, 195], [41, 101, 161]];

function Model({ compact }: { compact: boolean }) {
  return (
    <g>
      <path d="M-32 254 246 209l96 37-280 50Z" fill={clay} opacity=".16" />
      {layers.map((nodes, i) => {
        const top = nodes[0] - 34;
        const height = nodes[nodes.length - 1] - top + 34;
        return (
          <g key={i} transform={`translate(${i * 93} 0)`}>
            {i > 0 && nodes.map(y => (
              <path key={y} d={layers[i - 1].map(prev => `M-93 ${prev}L0 ${y}`).join(" ")}
                fill="none" stroke={ink} opacity=".48" strokeWidth="1.2" />
            ))}
            <g transform={`translate(0 ${top}) skewY(26)`}>
              <rect x="-28" y="4" width="60" height={height} rx="8" fill={ink} opacity=".48" />
              <rect x="-32" width="60" height={height} rx="8" fill="url(#studio-glass)" stroke={ivory} />
              <path d={`M-26 10v${height - 20} M20 10v${height - 20}`} stroke={cream} opacity=".48" />
            </g>
            {nodes.map(y => <circle key={y} cy={y} r="10" fill="url(#studio-bead)" stroke={ink} strokeWidth="2.5" />)}
          </g>
        );
      })}
      <Signal d={compact
        ? "M24-8 -15 12 -15 110 0 137 93 98 186 139 279 101 317 81 317-6"
        : "M-65 138 0 137 93 98 186 139 279 101 360 102"} />
      <path d="M-8 270l35 15 175-28" fill="none" stroke={ivory} strokeDasharray="3 6" />
    </g>
  );
}

export function NeuralScene({ compact }: { compact: boolean }) {
  return (
    <Studio compact={compact} label="Sample classification. A submission notice passes through four model layers and is classified as a deadline.">
      <g transform={compact ? "translate(28 128) scale(.96)" : "translate(233 68) scale(1.07 1.12)"}>
        <g transform="translate(32 0)"><Model compact={compact} /></g>
      </g>
      <g transform={compact ? "translate(12 20) scale(.96)" : "translate(22 123) skewY(-6)"}>
        <Panel w={194} h={compact ? 105 : 220}>
          <text x="17" y="27" className="studio-caption" fill={clay}>INPUT · NOTICE</text>
          <text x="17" y="58" className="studio-title" fontSize="21">Project report</text>
          <rect x="13" y="69" width="155" height="24" fill={gold} opacity=".45" />
          <text x="17" y="86" fontWeight="700">Due Friday, 5 pm</text>
          {!compact && <>
            <text x="17" y="124">Upload the PDF</text>
            <text x="17" y="145">to your workspace.</text>
            <path d="M17 165h158" stroke={cream} />
            <text x="17" y="195" className="studio-caption">Text embedding</text>
          </>}
        </Panel>
      </g>
      <g transform={compact ? "translate(212 26) scale(.94)" : "translate(591 84) skewY(-6)"}>
        <Panel w={186} h={compact ? 102 : 175} tone="ink">
          <text x="16" y="27" className="studio-caption" fill={cream}>PREDICTION</text>
          <text x="16" y="60" fontSize="25" className="studio-title">Deadline</text>
          <text x="17" y="86" fill={gold} fontWeight="700">94% confidence</text>
          {!compact && <>
            <path d="M18 106h150" stroke={cream} opacity=".25" strokeWidth="6" />
            <path d="M18 106h141" stroke={gold} strokeWidth="6" />
            <text x="17" y="139" fill={cream} fontSize="14">Event 4% · Other 2%</text>
          </>}
        </Panel>
      </g>
      <g transform={compact ? "translate(53 372) scale(.94)" : "translate(337 379) skewY(-5)"}>
        <Panel w={313} h={72} tone="clay">
          <text x="15" y="24" className="studio-caption">SAMPLE TRAINING</text>
          <text x="15" y="51" fontWeight="700">Loss 0.042</text>
          <path className="studio-draw" d="M163 15Q173 19 181 33T210 42L226 48 240 45 261 52 292 54" fill="none" stroke={ivory} strokeWidth="2.5" />
          <circle cx="292" cy="54" r="4" fill={gold} />
        </Panel>
      </g>
    </Studio>
  );
}
