import { DepthScene, DepthPlane } from "./DepthScene";
import { Panel, Chrome, ink, clay, gold, cream, ivory } from "./Studio";

function Week({ small = false }: { small?: boolean }) {
  return (
    <g>
      <rect width="224" height="190" rx="12" fill={ink} />
      <text x="15" y="27" fill={ivory} fontWeight="700">May 12–16</text>
      {["M", "T", "W", "T", "F"].map((day, i) => (
        <g key={i} transform={`translate(${16 + i * 40} 44)`}>
          <text x="13" y="12" textAnchor="middle" fontSize="13" fill={cream}>{day}</text>
          <path d="M0 24v107" stroke={cream} opacity=".24" strokeDasharray="2 4" />
        </g>
      ))}
      {[[16, 75, 33, 50], [56, 109, 33, 56], [96, 73, 74, 27], [136, 136, 33, 28], [176, 79, 32, 77]].map(([x, y, w, h], i) => (
        <rect key={x} x={x} y={y} width={w} height={h} rx="5" fill={[clay, cream, gold, clay, ivory][i]} />
      ))}
      {!small && <g transform="translate(-54 0)"><g className="studio-slide">
        <rect x="72" y="105" width="168" height="40" rx="7" fill={ivory} stroke={ink} />
        <circle cx="90" cy="125" r="5" fill={clay} />
        <text x="102" y="130" fill={ink} fontWeight="700">Design review</text>
      </g></g>}
    </g>
  );
}

export function PlannerScene({ compact }: { compact: boolean }) {
  return (
    <DepthScene compact={compact} label="Folio student planner. A weekly calendar and design review adapt across desktop, tablet and mobile layouts.">
      <DepthPlane depth={-20}>
      <g transform={compact ? "translate(12 32) skewY(-3)" : "translate(66 53) skewY(-3)"}>
        <g data-motion-part="browser">
        <Panel w={compact ? 367 : 635} h={compact ? 252 : 333} drawEdge>
          <g data-motion-detail="navigation">
            <Chrome width={compact ? 367 : 635} title="folio / student planner" />
          </g>
          <text x="20" y="70" fontSize="27" className="studio-title">folio<tspan fill={clay}>.</tspan></text>
          <text x="113" y="68" fontSize="14" fontWeight="600">Planner　 Notes</text>
          <g transform={compact ? "translate(267 46)" : "translate(516 46)"}>
            <rect width="85" height="30" rx="15" fill={ink} />
            <text x="42" y="20" fill={ivory} textAnchor="middle" fontSize="14">Sign in</text>
          </g>
          <g transform={compact ? "translate(20 107)" : "translate(30 127)"}>
            <text fontSize={compact ? 29 : 45} className="studio-title">
              <tspan x="0" y="23">A week</tspan>
              <tspan x="0" dy="1.02em">of your own.</tspan>
            </text>
            {!compact && <text x="1" y="108">One place for classes, tasks and time off.</text>}
            <rect y={compact ? 78 : 136} width="147" height="36" rx="18" fill={clay} />
            <text x="15" y={compact ? 101 : 159} fill={ivory} fontSize="15" fontWeight="700">Plan my week ↗</text>
          </g>
        </Panel>
        </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={-8}>
      <g transform={compact ? "translate(12 32) skewY(-3)" : "translate(66 53) skewY(-3)"}>
          <g data-motion-detail="content" transform={compact ? "translate(211 101) scale(.6)" : "translate(354 105) skewY(-4) scale(1.08)"}>
            <Week small={compact} />
          </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={20}>
      <g transform={compact ? "translate(21 273) skewY(4) scale(.83)" : "translate(276 300) skewY(4)"}>
        <g data-motion-part="tablet">
        <Panel tone="clay" w={286} h={147}>
          <text x="15" y="30" className="studio-title" fontSize="22">folio.</text>
          <text x="15" y="70" fontSize="14">Wednesday</text>
          <text x="15" y="93" fontWeight="700">Design review</text>
          <text x="15" y="116" fontSize="14">2:30 pm</text>
          <g transform="translate(143 21) scale(.57)"><Week small /></g>
        </Panel>
        </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={36}>
      <g transform={compact ? "translate(276 231) skewY(-4) scale(.86)" : "translate(632 211) skewY(-4)"}>
        <g data-motion-part="mobile">
        <Panel tone="ink" w={140} h={235} r={17}>
          <text x="14" y="33" className="studio-title" fontSize="22">folio<tspan fill={gold}>.</tspan></text>
          <text x="14" y="64" fill={cream} fontSize="14">Wed, May 14</text>
          <rect x="9" y="81" width="122" height="87" rx="9" fill={gold} />
          <text x="20" y="107" fill={ink} fontWeight="700">Design</text>
          <text x="20" y="126" fill={ink} fontWeight="700">review</text>
          <text x="20" y="151" fill={ink} fontSize="14">2:30 pm</text>
          <text x="15" y="206" fontWeight="700">+ Add task</text>
        </Panel>
        </g>
      </g>
      </DepthPlane>
    </DepthScene>
  );
}
