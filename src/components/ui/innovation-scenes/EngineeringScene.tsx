import { DepthScene, DepthPlane } from "./DepthScene";
import { Panel, Chrome, Check, Signal, cream, gold, ink, ivory, clay } from "./Studio";

function Editor({ compact }: { compact: boolean }) {
  return (
    <Panel tone="ink" w={426} h={compact ? 194 : 263}>
      <Chrome width={426} title="api / rooms.ts" />
      {!compact && <g fill={cream} fontSize="14">
        <text x="18" y="63" fill={gold}>rooms.ts</text>
        <text x="125" y="63">service.ts</text>
        <text x="243" y="63">schema.sql</text>
        <path d="M16 73h84" stroke={gold} strokeWidth="2" />
      </g>}
      <g transform={compact ? "translate(17 65)" : "translate(17 106)"} fontFamily="ui-monospace, monospace" fontSize="16">
        <text><tspan fill={gold}>async function</tspan> listRooms() {"{"}</text>
        <text x="18" y="26"><tspan fill={gold}>return</tspan> db.room.findMany({"{"}</text>
        <text x="36" y="52">where: {"{"} free: <tspan fill={cream}>true</tspan> {"}"}</text>
        <text x="18" y="78">{"});"}</text>
        <text y="104">{"}"}</text>
      </g>
      {!compact && <text x="18" y="242" className="studio-caption" fill={cream}>TYPESCRIPT　 /　 ROOM SERVICE</text>}
    </Panel>
  );
}

function Result({ compact }: { compact: boolean }) {
  return (
    <Panel w={315} h={compact ? 227 : 360} r={18}>
      <text x="20" y="35" fontWeight="800" fill={clay}>roomly.</text>
      <text x="292" y="35" textAnchor="end" className="studio-caption">CAMPUS</text>
      <text x="19" y="83" className="studio-title" fontSize="32">Free now</text>
      <g transform="translate(19 103)">
        <rect width="277" height="102" rx="11" fill={clay} />
        <text x="16" y="35" className="studio-title" fontSize="23" fill={ivory}>Studio 02</text>
        <text x="16" y="63" fill={cream}>6 seats</text>
        <text x="16" y="85" fill={ivory} fontSize="14" fontWeight="700">Reserve ↗</text>
        <g transform="translate(169 8)" fill={cream}>
          <rect x="15" y="14" width="65" height="55" rx="12" fill={ink} />
          {[0, 1].map(i => <g key={i} transform={`translate(${24 + i * 27} 0)`}>
            <rect width="18" height="10" rx="4" />
            <rect y="73" width="18" height="10" rx="4" />
          </g>)}
          <rect x="1" y="32" width="10" height="18" rx="4" />
          <rect x="84" y="32" width="10" height="18" rx="4" />
        </g>
      </g>
      {!compact && <>
        <text x="21" y="245" fontSize="19" fontWeight="700">Reading room</text>
        <text x="292" y="245" textAnchor="end">4 seats</text>
        <path d="M20 266H295" stroke={cream} />
        <text x="21" y="299" fontSize="19" fontWeight="700">Lab 04</text>
        <text x="292" y="299" textAnchor="end">8 seats</text>
        <text x="20" y="335" fill={clay} fontSize="14">3 rooms available</text>
      </>}
    </Panel>
  );
}

export function EngineeringScene({ compact }: { compact: boolean }) {
  return (
    <DepthScene compact={compact} label="A TypeScript service queries available rooms. The rooms API returns Studio 02 in a campus booking app.">
      <DepthPlane depth={-32}>
      <g transform={compact ? "translate(13 23) skewY(-2) scale(.87)" : "translate(24 66) skewY(-5)"}>
        <g data-motion-part="editor">
        <Editor compact={compact} />
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={-15}>
      <g data-motion-part="signal"><Signal d={compact ? "M60 186v36h240v65" : "M162 309v63h210l135-25"} /></g>
      </DepthPlane>
      <DepthPlane depth={0}>
      <g transform={compact ? "translate(22 196) scale(.86)" : "translate(55 366) skewY(-5)"}>
        <g data-motion-part="service">
        <Panel tone="clay" w={397} h={compact ? 56 : 81}>
          <text x="19" y={compact ? 34 : 30} fontWeight="700">GET /rooms</text>
          <text x="145" y={compact ? 34 : 30}>→ listRooms → SQL</text>
          <Check x={366} y={compact ? 28 : 26} />
          {!compact && <text x="18" y="61" fill={ivory}>200 OK　 /　 3 rows returned</text>}
        </Panel>
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={36}>
      <g transform={compact ? "translate(63 251) scale(.86)" : "translate(461 94) skewY(-4)"}>
        <g data-motion-part="output">
        <g className="studio-slide"><Result compact={compact} /></g>
      </g>
      </g>
      </DepthPlane>
    </DepthScene>
  );
}
