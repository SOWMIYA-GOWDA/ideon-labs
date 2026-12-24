import { DepthScene, DepthPlane, type DepthLink } from "./DepthScene";
import { Panel, ink, clay, gold, cream, ivory } from "./Studio";

const layers = [[75, 137, 199], [42, 98, 154, 210], [27, 83, 139, 195], [41, 101, 161]];

const depths = [-18, -6, 6, 18];
const modelTransform = (compact: boolean) => compact
  ? "translate(28 128) scale(.96) translate(32 0)"
  : "translate(233 68) scale(1.07 1.12) translate(32 0)";

function NeuralLayer({ index }: { index: number }) {
  const nodes = layers[index];
  const top = nodes[0] - 34;
  const height = nodes[nodes.length - 1] - top + 34;
  return (
    <g transform={`translate(${index * 93} 0)`} data-motion-step={index + 1}>
      <g data-motion-part={`layer-${index}`}>
        <g transform={`translate(0 ${top}) skewY(26)`}>
          <rect x="-28" y="4" width="60" height={height} rx="8" fill={ink} opacity=".48" />
          <rect x="-32" width="60" height={height} rx="8" fill="url(#studio-glass)" stroke={ivory} />
          <path d={`M-26 10v${height - 20} M20 10v${height - 20}`} stroke={cream} opacity=".48" />
        </g>
        {nodes.map(y => <circle key={y} data-motion-node cy={y} r="10" fill="url(#studio-bead)" stroke={ink} strokeWidth="2.5" />)}
      </g>
    </g>
  );
}

function networkLinks(compact: boolean): DepthLink[] {
  const point = (x: number, y: number, z: number) => compact
    ? { x: 28 + .96 * (32 + x), y: 128 + .96 * y, z }
    : { x: 233 + 1.07 * (32 + x), y: 68 + 1.12 * y, z };
  const links: DepthLink[] = [];
  for (let i = 1; i < layers.length; i++) {
    for (const a of layers[i - 1]) for (const b of layers[i]) {
      links.push({ from: point((i - 1) * 93, a, depths[i - 1]), to: point(i * 93, b, depths[i]) });
    }
  }
  const pathway = [
    point(-65, 138, -30), point(0, 137, depths[0]), point(93, 98, depths[1]),
    point(186, 139, depths[2]), point(279, 101, depths[3]), point(360, 102, 30),
  ];
  for (let i = 1; i < pathway.length; i++) links.push({ from: pathway[i - 1], to: pathway[i], signal: true, width: 3 });
  return links;
}

export function NeuralScene({ compact }: { compact: boolean }) {
  return (
    <DepthScene compact={compact} links={networkLinks(compact)} label="Sample classification. A submission notice passes through four model layers and is classified as a deadline.">
      <DepthPlane depth={-38}>
        <g transform={modelTransform(compact)}>
          <path d="M-32 254 246 209l96 37-280 50Z" fill={clay} opacity=".16" />
          <path d="M-8 270l35 15 175-28" fill="none" stroke={ivory} strokeDasharray="3 6" />
        </g>
      </DepthPlane>
      {layers.map((_, i) => (
        <DepthPlane key={i} depth={depths[i]}>
          <g transform={modelTransform(compact)}><NeuralLayer index={i} /></g>
        </DepthPlane>
      ))}
      <DepthPlane depth={-30}>
      <g transform={compact ? "translate(12 20) scale(.96)" : "translate(22 123) skewY(-6)"}>
        <g data-motion-part="input">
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
      </g>
      </DepthPlane>
      <DepthPlane depth={30}>
      <g transform={compact ? "translate(212 26) scale(.94)" : "translate(591 84) skewY(-6)"}>
        <g data-motion-part="output">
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
      </g>
      </DepthPlane>
      <DepthPlane depth={38}>
      <g transform={compact ? "translate(53 372) scale(.94)" : "translate(337 379) skewY(-5)"}>
        <g data-motion-part="graph">
        <Panel w={313} h={72} tone="clay">
          <text x="15" y="24" className="studio-caption">SAMPLE TRAINING</text>
          <text x="15" y="51" fontWeight="700">Loss 0.042</text>
          <path className="studio-draw" data-motion-draw pathLength="1" d="M163 15Q173 19 181 33T210 42L226 48 240 45 261 52 292 54" fill="none" stroke={ivory} strokeWidth="2.5" />
          <circle cx="292" cy="54" r="4" fill={gold} />
        </Panel>
        </g>
      </g>
      </DepthPlane>
    </DepthScene>
  );
}
