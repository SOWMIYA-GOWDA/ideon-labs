import { DepthScene, DepthPlane } from "./DepthScene";
import { Panel, Chrome, clay, gold, ink, cream, ivory } from "./Studio";

function CampusMap() {
  return (
    <g transform="translate(18 126)">
      <rect width="418" height="184" rx="9" fill={cream} />
      <path d="M0 38h418M0 134h418M100 0v184M288 0v184M10 184 210 0M335 0l83 88" stroke={ivory} strokeWidth="9" />
      <path fill="#c69e7e" d="M10 10h79v18H10zM10 46h50v47H10zM70 46h20v36H70zM110 10h56l-19 18h-37zM180 47h96v30h-96zM300 50h61v47h-61zM300 108h99v16h-99zM10 146h33l-33 26zM110 146h95v28h-95zM301 146h92v28h-92z" />
      <path fill={ink} d="M121 88h79v32h-79zM221 87h56v36h-56zM215 146h62v27h-62z" />
      <path d="M40 112H99V38h189v96h78" fill="none" stroke={ivory} strokeWidth="11" />
      <path d="M40 112H99V38h189v96h78" fill="none" stroke={clay} strokeWidth="6" />
      <path className="studio-travel" d="M40 112H99V38h189v96h78" pathLength="100" fill="none" stroke={gold} strokeWidth="3" />
      <circle cx="40" cy="112" r="7" fill={ink} stroke={ivory} strokeWidth="3" />
      <path d="M366 134q-19-20-19-32a19 19 0 1 1 38 0q0 12-19 32Z" fill={clay} />
      <circle cx="366" cy="101" r="6" fill={ivory} />
      <text x="115" y="65" fill={clay} fontSize="14" fontWeight="700">Library</text>
      <text x="309" y="166" fontWeight="700">Studio</text>
    </g>
  );
}

function Blueprint({ compact }: { compact: boolean }) {
  return (
    <Panel tone="ink" w={304} h={compact ? 111 : 164}>
      <text x="16" y="29" className="studio-caption" fill={gold}>01 / DESIGN BRIEF</text>
      <text x="16" y="58" fontSize="21" className="studio-title">Find a step-free route</text>
      {!compact && <text x="16" y="84" fill={cream}>Filter stairs before routing.</text>}
      <g transform={compact ? "translate(16 72)" : "translate(16 110)"}>
        <path d="M60 14h160" stroke={gold} />
        {["Map", "Graph", "Path"].map((label, i) => (
          <g key={label} transform={`translate(${i * 99} 0)`}>
            <rect width="74" height="29" rx="5" fill={i === 1 ? clay : ink} stroke={cream} />
            <text x="37" y="20" textAnchor="middle" fontSize="15">{label}</text>
          </g>
        ))}
      </g>
    </Panel>
  );
}

export function ProjectScene({ compact }: { compact: boolean }) {
  return (
    <DepthScene compact={compact} label="Campus Wayfinding project. The route planner removes stairs from a graph, then displays a step-free route from the library to the studio. A report and viva prompt support the demonstration.">
      <DepthPlane depth={-30}>
      <g transform={compact ? "translate(16 16) skewY(-2) scale(.82)" : "translate(15 74) skewY(-5)"}>
        <g data-motion-part="brief">
        <Blueprint compact={compact} />
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={-12}>
      <g transform={compact ? "translate(36 364) skewY(-3) scale(.91)" : "translate(48 274) skewY(5)"}>
        <g data-motion-part="documentation">
        <Panel w={compact ? 367 : 294} h={compact ? 93 : 159} tone="clay">
          <text x="17" y="28" className="studio-caption">02 / REPORT · ROUTING</text>
          <text x="17" y="54" fontWeight="700">Dijkstra on eligible paths</text>
          {compact ? <text x="17" y="79">Viva · Why exclude stairs first?</text> : <>
            <path d="M18 79H253" stroke={cream} opacity=".5" />
            <text x="17" y="105" className="studio-caption">VIVA QUESTION</text>
            <text x="17" y="134">Why exclude stairs first?</text>
          </>}
        </Panel>
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={35}>
      <g transform={compact ? "translate(14 123) skewY(-2) scale(.81 .75)" : "translate(323 78) skewY(-4)"}>
        <g data-motion-part="prototype">
        <Panel w={454} h={compact ? 318 : 380}>
          <Chrome width={454} title="03 / Campus Wayfinding · Demo" />
          <text x="19" y="79" fontSize="32" className="studio-title">Library → Studio</text>
          <text x="20" y="108" fill={clay} fontWeight="700">Step-free · 460 m</text>
          <CampusMap />
          {!compact && <>
            <circle cx="30" cy="345" r="7" fill={gold} />
            <text x="49" y="351" fontSize="17" fontWeight="700">Via the north courtyard</text>
          </>}
        </Panel>
      </g>
      </g>
      </DepthPlane>
    </DepthScene>
  );
}
