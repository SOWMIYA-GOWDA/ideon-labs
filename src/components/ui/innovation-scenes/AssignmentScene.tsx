import { Studio, Panel, Check, cream, clay, gold, ivory, ink } from "./Studio";

function Discovery({ short }: { short: boolean }) {
  return (
    <Panel w={206} h={short ? 130 : 318} r={23} tone="clay">
      <text x="18" y="32" className="studio-caption">01 / TODAY</text>
      <text x="18" y="65" fontSize="23" className="studio-title">Field notes</text>
      <text x="18" y="90" fill={ivory}>Due at 5:00 pm</text>
      <path d="M20 110H180" stroke={cream} strokeWidth="5" opacity=".45" />
      <path d="M20 110H116" stroke={ivory} strokeWidth="5" />
      {!short && <>
        <text x="18" y="159" className="studio-caption">UP NEXT</text>
        <text x="18" y="190" fontWeight="700">Studio critique</text>
        <text x="18" y="215" fill={cream}>Tomorrow · 11 am</text>
        <rect x="15" y="249" rx="18" width="174" height="40" fill={ivory} />
        <text x="35" y="275" fill={ink} fontWeight="700">Open notes →</text>
      </>}
    </Panel>
  );
}

function Submission({ short }: { short: boolean }) {
  return (
    <Panel w={202} h={short ? 130 : 318} r={23} tone="ink">
      <text x="18" y="32" className="studio-caption" fill={cream}>03 / RECEIPT</text>
      {short ? <>
        <Check x={34} y={67} />
        <text x="55" y="73" fontSize="21" className="studio-title">Sent</text>
        <text x="20" y="104">Field notes · 4:18</text>
      </> : <>
        <g transform="translate(104 120)">
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d={i % 2 ? "M0-45v-9" : "M0-45v-19"} stroke={gold} transform={`rotate(${15 * i})`} />
          ))}
          <Check x={0} y={0} size={3} />
        </g>
        <text x="101" y="218" textAnchor="middle" fontSize="26" className="studio-title">Submitted</text>
        <text x="101" y="246" textAnchor="middle" fill={cream}>Field notes · 4:18 pm</text>
        <text x="101" y="284" textAnchor="middle" fill={gold} fontWeight="700">View receipt</text>
      </>}
    </Panel>
  );
}

function Assignment() {
  return (
    <Panel w={270} h={427} r={25}>
      <text x="18" y="32" fill={clay} className="studio-caption">02 / ASSIGNMENT</text>
      <circle cx="235" cy="28" r="15" fill={ink} />
      <text x="235" y="33" textAnchor="middle" fill={gold} fontWeight="700">A</text>
      <text x="18" y="79" fontSize="33" className="studio-title">Field notes</text>
      <text x="19" y="105" fill={clay} fontWeight="600">Design research · Week 3</text>
      <rect x="16" y="126" width="238" height="98" rx="13" fill={ink} />
      <g transform="translate(35 147) rotate(-8)">
        <path d="M5 5h43l9 10v49H5Z" fill={clay} />
        <path d="M0 0h36l13 13v44H0Z" fill={ivory} />
        <path d="M36 0v13h13M6 35l12-15 9 8 11-8" stroke={clay} fill="none" strokeWidth="2" />
        <path d="M7 43h32m-32 6h24" stroke={ink} />
      </g>
      <text x="107" y="172" fill={ivory} fontWeight="700">Notes.pdf</text>
      <text x="107" y="196" fill={cream}>6 pages · 2 MB</text>
      <Check x={32} y={255} size={.8} />
      <text x="54" y="261">Interview summary</text>
      <Check x={32} y={292} size={.8} />
      <text x="54" y="298">Consent attached</text>
      <rect x="17" y="322" width="236" height="46" fill={clay} rx="23" />
      <text x="135" y="351" textAnchor="middle" fill={ivory} fontSize="18" fontWeight="700">Submit work ↗</text>
      <path d="M19 385H250" stroke={cream} />
      <text x="23" y="408" fontSize="14">Today</text>
      <text x="104" y="408" fontSize="14" fill={clay} fontWeight="700">Tasks</text>
      <text x="190" y="408" fontSize="14">Inbox</text>
    </Panel>
  );
}

export function AssignmentScene({ compact }: { compact: boolean }) {
  return (
    <div className="assignment-depth-layers" role="img"
      aria-label="Field notes assignment. Open today's task, check the PDF and consent attachment, then receive a submission receipt.">
      <div className="assignment-plane plane-discovery">
        <Studio compact={compact} label="" decorative>
          <g transform={compact ? "translate(8 328) scale(.9)" : "translate(33 101) skewY(6)"}>
            <g data-motion-part="discovery"><Discovery short={compact} /></g>
          </g>
        </Studio>
      </div>
      <div className="assignment-plane plane-submission">
        <Studio compact={compact} label="" decorative definitions={false}>
          <g transform={compact ? "translate(208 328) scale(.9)" : "translate(562 119) skewY(-6)"}>
            <g data-motion-part="submission"><Submission short={compact} /></g>
          </g>
        </Studio>
      </div>
      <div className="assignment-plane plane-assignment">
        <Studio compact={compact} label="" decorative definitions={false}>
          <g transform={compact ? "translate(103 9) scale(.72)" : "translate(260 34) skewY(-2) scale(1.02)"}>
            <g data-motion-part="assignment"><Assignment /></g>
          </g>
        </Studio>
      </div>
    </div>
  );
}
