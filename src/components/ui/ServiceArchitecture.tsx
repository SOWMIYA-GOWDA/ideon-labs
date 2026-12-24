import { services, type ServiceId } from "../../content/services";
import { bays, foundation, paintOrder, well } from "./serviceArchitectureGeometry";

const ink = "#17100D";
const paper = "#F7F1EA";
const clay = "#9E4A24";
const gold = "#D49E52";
const cream = "#E8CEB5";
const shadow = "url(#sa-shadow)";
const sheet = "url(#sa-ivory)";

const materials = {
  ochre: ["#ffe5b1", "#e6b46d", gold, "#ac692f"],
  ivory: ["#fffaf2", paper, cream, "#cdab88"],
  clay: ["#db8a52", "#b55e30", clay, "#713214"],
  ink: ["#50362a", "#2e2019", ink, "#090605"],
  brass: ["#894719", "#f6d59b", gold, "#8a4e20"],
};

function Materials() {
  return (
    <defs>
      {Object.entries(materials).map(([name, colors]) => (
        <linearGradient key={name} id={`sa-${name}`} x2="85%" y2={name === "brass" ? "0%" : "100%"}>
          {colors.map((color, i) => <stop key={i} offset={[0, .32, .74, 1][i]} stopColor={color} />)}
        </linearGradient>
      ))}
      <radialGradient id="sa-ground">
        <stop stopColor={ink} stopOpacity=".66" />
        <stop offset=".72" stopColor={ink} stopOpacity=".36" />
        <stop offset="1" stopColor={ink} stopOpacity="0" />
      </radialGradient>
      <filter id="sa-shadow" x="-25%" y="-35%" width="160%" height="190%" colorInterpolationFilters="sRGB">
        <feDropShadow dx="6" dy="10" stdDeviation="6" floodColor="#090605" floodOpacity=".38" />
      </filter>
      <pattern id="sa-grid" width="15" height="15" patternUnits="userSpaceOnUse">
        <path d="M0 15V0H15" stroke={clay} strokeWidth=".9" opacity=".35" fill="none" />
      </pattern>
    </defs>
  );
}

function Base() {
  return (
    <g>
      <ellipse className="service-ground" cx="519" cy="437" rx="498" ry="246" fill="url(#sa-ground)" />
      <g transform="translate(0 47)">
        {foundation.sides.map(({ face }, i) => <polygon key={i} points={face} fill="url(#sa-ink)" />)}
        <polygon points={foundation.top} fill={ink} stroke="url(#sa-brass)" strokeWidth="5" />
        <polygon points={foundation.top} transform="translate(0 6)" fill="none" stroke={gold} strokeWidth="2" />
      </g>
      <polygon points={well} fill="url(#sa-ink)" />
      <ellipse cx="500" cy="353" rx="132" ry="58" fill="#090605" stroke="url(#sa-brass)" strokeWidth="3" />
      <ellipse cx="500" cy="353" rx="122" ry="50" fill="url(#sa-ink)" stroke={gold} strokeOpacity=".6" />
      <text className="service-wordmark" x="500" y="357" fontFamily="var(--font-heading)" fontSize="39" fontWeight="800" letterSpacing="-2" fill={cream} textAnchor="middle">ideon<tspan fill={gold}>.</tspan></text>
    </g>
  );
}

function Blueprint() {
  return (
    <g transform="matrix(.72 .56 -.76 .46 254 346)">
      <rect x="10" y="9" width="187" height="146" rx="3" fill={clay} filter={shadow} />
      <rect x="2" y="5" width="193" height="145" fill={cream} />
      <rect width="190" height="144" rx="3" fill={sheet} />
      <rect width="190" height="144" fill="url(#sa-grid)" />
      <text x="12" y="23" fontWeight="800" fontSize="17" fill={ink}>Study space</text>
      <g stroke={ink} fill="none" strokeWidth="3">
        <path d="M15 42H113V122H92M62 122H15ZM65 42V80H15M83 42V68M83 87V99H113" />
        <path d="M62 122V93Q92 93 92 122M35 103H50M42 95V111" strokeWidth="1.5" />
      </g>
      <path d="M46 60Q87 21 145 51M95 79L143 98" stroke={clay} fill="none" strokeWidth="2" strokeDasharray="5 4" />
      <g fill={clay}>
        <circle cx="46" cy="60" r="6" /><circle cx="95" cy="79" r="6" />
        <circle cx="148" cy="51" r="13" /><circle cx="148" cy="98" r="13" />
      </g>
      <path d="M148 64V85M144 51h8m-4-4v8m-5 42 4 4 7-8" stroke={paper} fill="none" strokeWidth="2.5" />
      <g transform="translate(46 132) rotate(-16)">
        <path d="M-20 6 0 0H143V12H0Z" fill={ink} filter={shadow} />
        <path d="M-20 6 0 0V12Z" fill={cream} />
        <path d="M-20 6-13 4V8Z" fill={ink} />
        <path d="M0 2H130" stroke={gold} strokeWidth="4" />
        <path d="M127 0h9v12h-9Z" fill="url(#sa-brass)" />
      </g>
    </g>
  );
}

function Editor() {
  return (
    <g transform="translate(132 151) skewY(-24) scale(.93)">
      <path d="M0 132H209L252 162H43Z" fill={ink} opacity=".34" filter={shadow} />
      <rect x="6" y="4" width="210" height="137" rx="9" fill="url(#sa-brass)" />
      <rect width="210" height="137" rx="9" fill="url(#sa-ink)" stroke={cream} strokeWidth="2" />
      <path d="M0 32H209M30 32V137" stroke={cream} opacity=".3" />
      <circle cx="15" cy="16" r="4" fill={gold} />
      <text x="32" y="22" fill={paper} fontWeight="600" fontSize="15">rooms.ts</text>
      <g fontFamily="monospace" fontSize="15" fill={paper}>
        <text x="39" y="56"><tspan fill={gold}>const</tspan> free =</text>
        <text x="45" y="77">rooms.filter(</text>
        <text x="53" y="98" fill={cream}>r =&gt; !r.busy</text>
        <text x="45" y="119">);</text>
      </g>
      <path d="M11 55h6M11 76h6M11 97h6M11 118h6" stroke={gold} strokeWidth="3" />
      <g transform="translate(156 89)">
        <rect x="3" y="4" width="77" height="62" rx="6" fill={ink} />
        <rect width="77" height="62" rx="6" fill={sheet} stroke={paper} />
        <path d="M10 13h56M10 24h24v26H10zm32 0h24v26H42z" fill={clay} stroke={clay} strokeWidth="3" />
        <path d="M46 31h16m-16 7h10" stroke={cream} strokeWidth="2" />
      </g>
    </g>
  );
}

function Application() {
  return (
    <g transform="translate(425 42)">
      <ellipse cx="90" cy="169" rx="116" ry="18" fill="url(#sa-ground)" />
      <rect x="6" y="3" width="130" height="172" rx="16" fill="url(#sa-brass)" filter={shadow} />
      <rect width="130" height="172" rx="16" fill={ink} stroke={paper} />
      <rect x="6" y="6" width="118" height="160" rx="12" fill={sheet} />
      <rect x="48" y="10" width="34" height="5" rx="3" fill={ink} />
      <text x="16" y="38" fill={ink} fontWeight="800" fontSize="20" letterSpacing="-1">Rooms</text>
      <rect x="15" y="49" width="99" height="72" rx="6" fill={clay} />
      <text x="24" y="73" fill={paper} fontWeight="700" fontSize="17">Studio 02</text>
      <g fill={cream}>
        <rect x="41" y="85" width="48" height="23" rx="5" />
        <path d="M30 87h7v18h-7zm63 0h7v18h-7zM46 77h15v5H46zm22 0h15v5H68z" />
      </g>
      <rect x="15" y="129" width="99" height="27" rx="13" fill={ink} />
      <text x="64" y="148" textAnchor="middle" fontSize="14" fill={paper}>Book</text>
      <g transform="translate(101 82) skewY(12)">
        <rect x="3" y="4" width="85" height="62" rx="7" fill={clay} />
        <rect width="85" height="62" rx="7" fill="url(#sa-ink)" stroke={gold} />
        <path d="m30 20 9 9 17-18" stroke={gold} strokeWidth="5" fill="none" />
        <text x="42" y="51" textAnchor="middle" fill={paper} fontSize="15" fontWeight="600">Test OK</text>
      </g>
    </g>
  );
}

function Diagram() {
  return (
    <g transform="translate(755 125) scale(.9)">
      <path d="M0 24V74L-85 118V147M0 74 83 118V147" stroke={ink} strokeWidth="5" fill="none" />
      <path d="M0 24V72L-85 116V147M0 72 83 116V147" stroke={gold} strokeWidth="2" fill="none" />
      <circle cy="74" r="7" fill={ink} stroke={gold} strokeWidth="3" />
      {(["API", "View", "Data"] as const).map((name, i) => (
        <g key={name} transform={["translate(0 0)", "translate(-85 132)", "translate(83 132)"][i]}>
          <path d="M-63 0 0 32 63 0V23L0 56-63 23Z" fill={ink} filter={shadow} />
          <path d="M-63 0 0 32V56L-63 23Z" fill={clay} />
          <path d="M-63 0 0-33 63 0 0 33Z" fill={i === 0 ? "url(#sa-clay)" : "url(#sa-ink)"} stroke={gold} strokeWidth="2" />
          <text textAnchor="middle" fontSize="19" fontWeight="700" y="6" fill={paper}>{name}</text>
        </g>
      ))}
    </g>
  );
}

function Report() {
  return (
    <g transform="matrix(.68 -.52 .68 .47 615 434)">
      <rect x="-6" y="6" width="202" height="151" rx="4" fill={ink} filter={shadow} />
      <rect width="190" height="150" fill={cream} />
      <rect y="-5" width="190" height="147" fill={paper} stroke={ink} />
      <rect x="5" y="-10" width="190" height="146" fill={sheet} stroke={ink} />
      <path d="M195 6h12v30h-12M195 43h12v27h-12" fill={gold} />
      <rect x="1" y="-17" width="190" height="146" fill={sheet} stroke={cream} />
      <path d="M19-16V129" stroke={clay} strokeWidth="5" />
      <text x="34" y="15" fontSize="18" fontWeight="800" fill={ink}>Project report</text>
      <text x="34" y="36" fontSize="14" fontWeight="700" fill={clay}>04 / Testing</text>
      <path d="M35 51H169M35 61H141M35 71H162M104 87h63m-63 10h50m-50 10h56" stroke={ink} opacity=".56" strokeWidth="3" />
      <path d="M35 110V96H46V110ZM52 110V82H63V110ZM69 110V89H80V110Z" fill={clay} />
    </g>
  );
}

function Presentation() {
  return (
    <g transform="translate(400 401) scale(.94)">
      <ellipse cx="106" cy="135" rx="125" ry="22" fill="url(#sa-ground)" />
      <path d="M97 110h27v18l33 7v6H65v-6l32-7Z" fill="url(#sa-brass)" stroke={ink} />
      <rect x="3" y="3" width="214" height="115" rx="8" fill="#090605" filter={shadow} />
      <rect width="214" height="115" rx="8" fill="url(#sa-ink)" stroke={gold} strokeWidth="2" />
      <text x="14" y="23" fontSize="12" letterSpacing="2" fontWeight="700" fill={gold}>LIVE DEMO</text>
      <text x="14" y="54" fontSize="23" fontWeight="800" fill={paper} letterSpacing="-1">Book a</text>
      <text x="14" y="78" fontSize="23" fontWeight="800" fill={paper} letterSpacing="-1">space.</text>
      <path d="M16 96h73" stroke={cream} opacity=".45" strokeWidth="3" />
      <path d="M16 96h32" stroke={gold} strokeWidth="3" />
      <g transform="translate(116 14)">
        <rect width="84" height="86" rx="4" fill={paper} />
        <path d="M8 9H76V38H54V64H8ZM37 9V39H8M37 39H54" stroke={ink} strokeWidth="3" fill="none" />
        <path d="M40 12h33v23H40Z" fill={gold} />
        <path d="M10 75H55" stroke={clay} strokeWidth="6" />
        <circle cx="67" cy="64" r="14" fill={clay} />
        <path d="m60 64 5 5 9-11" stroke={paper} strokeWidth="3" fill="none" />
      </g>
    </g>
  );
}

const artifacts = {
  guidance: Blueprint,
  development: Editor,
  implementation: Application,
  explanation: Diagram,
  documentation: Report,
  demo: Presentation,
};

export function ServiceArchitecture({ active }: { active: ServiceId }) {
  return (
    <svg className="service-architecture" viewBox="0 0 1000 688" aria-hidden="true" focusable="false"
      strokeLinejoin="round" strokeLinecap="round">
      <Materials />
      <Base />
      {paintOrder.map(id => {
        const bay = bays[id];
        const Artifact = artifacts[id];
        const surface = `url(#sa-${bay.material})`;
        const number = services.find(service => service.id === id)!.number;
        return (
          <g key={id} className="service-volume" data-module={id} data-active={active === id}>
            {bay.sides.map(({ face, shade, bevel }, i) => (
              <g key={i}>
                <polygon points={face} fill={surface} />
                <polygon points={face} fill={ink} opacity={shade ? .57 : .29} />
                <polyline points={bevel} stroke={ink} strokeWidth="2" strokeOpacity=".42" />
                <polyline points={bevel} transform="translate(0 2)" stroke={paper} strokeOpacity=".52" />
              </g>
            ))}
            <polygon points={bay.top} fill={surface} stroke={paper} strokeOpacity=".62" strokeWidth="2" />
            <polygon className="service-highlight" points={bay.top} fill={paper} fillOpacity=".13" stroke="url(#sa-brass)" strokeWidth="3" />
            <g className="service-marker" transform={`translate(${bay.label.join(" ")})`}>
              <circle className="service-highlight" r="25" fill={ink} stroke="url(#sa-brass)" strokeWidth="3" />
              <text className="service-number" textAnchor="middle" y="8" fontSize="23" fontWeight="800"
                fill={active === id || bay.material === "clay" ? paper : ink}>{number}</text>
            </g>
            <g className="service-artifact"><Artifact /></g>
          </g>
        );
      })}
    </svg>
  );
}
