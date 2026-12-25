import {
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { services, type ServiceId } from "../../content/services";
import {
  bays,
  foundation,
  HUB_CENTER,
  paintOrder,
  well,
} from "./serviceArchitectureGeometry";
import {
  startServiceLifecycle,
  type LifecycleController,
} from "./serviceLifecycle";

const ink = "#17100D";
const deepInk = "#090605";
const paper = "#F7F1EA";
const clay = "#9E4A24";
const mutedClay = "#753417";
const gold = "#D49E52";
const cream = "#E8CEB5";
const sheet = "url(#sa-ivory)";

const PITCH_LIMIT = 7;
const YAW_LIMIT = 14;
const HOVER_PITCH = 5.2;
const HOVER_YAW = 10.5;
const DRAG_THRESHOLD_PX = 6;

const clamp = (value: number, max: number) =>
  Math.max(-max, Math.min(max, value));

const materials = {
  ochre: ["#ffe7b6", "#e6b46d", gold, "#a9672e"],
  ivory: ["#fffaf3", paper, cream, "#c9a582"],
  clay: ["#dd8b52", "#b55e30", clay, "#6d2f12"],
  ink: ["#4d3428", "#2d1f18", ink, deepInk],
  brass: ["#8b491b", "#f8d9a1", gold, "#874b1e"],
};

function Materials() {
  return (
    <defs>
      {Object.entries(materials).map(([name, colors]) => (
        <linearGradient
          key={name}
          id={`sa-${name}`}
          x2="86%"
          y2={name === "brass" ? "0%" : "100%"}
        >
          {colors.map((color, i) => (
            <stop key={i} offset={[0, 0.32, 0.74, 1][i]} stopColor={color} />
          ))}
        </linearGradient>
      ))}
      <radialGradient id="sa-ground">
        <stop stopColor={deepInk} stopOpacity=".64" />
        <stop offset=".68" stopColor={ink} stopOpacity=".34" />
        <stop offset="1" stopColor={ink} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sa-hub-well" cx="46%" cy="38%" r="65%">
        <stop offset="0" stopColor="#261a14" />
        <stop offset=".75" stopColor="#120c09" />
        <stop offset="1" stopColor={deepInk} />
      </radialGradient>
      <pattern id="sa-grid" width="15" height="15" patternUnits="userSpaceOnUse">
        <path
          d="M0 15V0H15"
          stroke={clay}
          strokeWidth=".85"
          opacity=".34"
          fill="none"
        />
      </pattern>
    </defs>
  );
}

function FoundationShadowPlane() {
  return (
    <g>
      <ellipse
        className="service-ground"
        cx="516"
        cy="444"
        rx="498"
        ry="242"
        fill="url(#sa-ground)"
      />
      <polygon
        className="service-ground"
        points={foundation.top}
        transform="translate(8 58)"
        fill={deepInk}
        opacity=".22"
      />
    </g>
  );
}

function Base({ active }: { active: ServiceId }) {
  const activeBay = bays[active];
  return (
    <g>
      <g transform="translate(0 47)">
        {foundation.sides.map(({ face }, i) => (
          <polygon key={i} points={face} fill="url(#sa-ink)" />
        ))}
        <polygon
          points={foundation.top}
          fill={ink}
          stroke="url(#sa-brass)"
          strokeWidth="5"
        />
        <polygon
          points={foundation.top}
          transform="translate(0 6)"
          fill="none"
          stroke={gold}
          strokeOpacity=".85"
          strokeWidth="1.8"
        />
      </g>

      {/* Recessed architectural courtyard housing the 6 radial hub pathways */}
      <polygon points={well} fill="url(#sa-ink)" />
      <polygon
        points={well}
        fill="none"
        stroke="#60422f"
        strokeOpacity=".55"
        strokeWidth="1.5"
      />

      {/* Permanent structural conduits connecting central IDEON hub to all six platforms */}
      {paintOrder.map((id) => {
        const bay = bays[id];
        const isActive = id === active;
        return (
          <g
            key={id}
            className="engine-conduit"
            data-active={isActive}
          >
            <path
              d={bay.conduitPath}
              stroke={deepInk}
              strokeWidth={isActive ? 7.5 : 5.5}
              fill="none"
            />
            <path
              d={bay.conduitPath}
              stroke={isActive ? clay : "#4a3327"}
              strokeWidth={isActive ? 4.4 : 2.6}
              fill="none"
            />
            <path
              d={bay.conduitPath}
              stroke={isActive ? "#f8deb0" : gold}
              strokeOpacity={isActive ? 0.96 : 0.34}
              strokeWidth={isActive ? 2 : 1.1}
              fill="none"
            />
            <circle
              cx={bay.hubRim[0]}
              cy={bay.hubRim[1]}
              r={isActive ? 5.2 : 3.2}
              fill={isActive ? "#f8deb0" : ink}
              stroke={isActive ? clay : gold}
              strokeOpacity={isActive ? 1 : 0.5}
              strokeWidth="1.8"
            />
            <circle
              cx={bay.terminal[0]}
              cy={bay.terminal[1]}
              r={isActive ? 4.5 : 2.5}
              fill={isActive ? gold : "#3a271d"}
              stroke={isActive ? paper : gold}
              strokeOpacity={isActive ? 0.9 : 0.35}
              strokeWidth="1.4"
            />
          </g>
        );
      })}

      {/* Central IDEON Rotor & Core Hub */}
      <ellipse
        cx={HUB_CENTER[0]}
        cy={HUB_CENTER[1]}
        rx="132"
        ry="58"
        fill={deepInk}
        stroke="url(#sa-brass)"
        strokeWidth="3.2"
      />
      <ellipse
        cx={HUB_CENTER[0]}
        cy={HUB_CENTER[1]}
        rx="121"
        ry="49"
        fill="url(#sa-hub-well)"
        stroke={gold}
        strokeOpacity=".58"
        strokeWidth="1.4"
      />
      {/* Directional core indicator subtly oriented toward active bay without obscuring wordmark */}
      <g transform={`translate(${HUB_CENTER[0]} ${HUB_CENTER[1]}) scale(1 0.405)`}>
        <g
          className="engine-hub-rotor"
          style={{ transform: `rotate(${activeBay.angleDeg}deg)` }}
        >
          <path
            d="M 88 -42 A 97 97 0 0 1 88 42"
            fill="none"
            stroke="#f8deb0"
            strokeWidth="7"
            strokeOpacity=".88"
          />
          <circle cx="97" cy="0" r="8" fill={gold} stroke={paper} strokeWidth="2.5" />
        </g>
      </g>
      <text
        className="service-wordmark"
        x={HUB_CENTER[0]}
        y={HUB_CENTER[1] + 5}
        fontFamily="var(--font-heading)"
        fontSize="39"
        fontWeight="800"
        letterSpacing="-2"
        fill={cream}
        textAnchor="middle"
      >
        ideon<tspan fill={gold}>.</tspan>
      </text>
      {/* Traveling core conduit signal bead controlled per activation lifecycle */}
      <circle
        data-anim="hub-signal"
        cx="0"
        cy="0"
        r="4.6"
        fill="#f8deb0"
        stroke={clay}
        strokeWidth="1.6"
        opacity="0"
      />
    </g>
  );
}

/* Mid-depth Plane 3 Artifacts (+18px) */
function BlueprintBase() {
  return (
    <g transform="matrix(.72 .56 -.76 .46 254 346)">
      <g data-anim="blueprint-sheet">
        <rect x="14" y="13" width="187" height="146" rx="4" fill={deepInk} opacity=".22" />
        <rect x="10" y="9" width="187" height="146" rx="3" fill={clay} />
        <rect x="2" y="5" width="193" height="145" fill={cream} />
        <rect width="190" height="144" rx="3" fill={sheet} stroke={cream} strokeWidth="1.2" />
        <rect data-anim="blueprint-grid" width="190" height="144" fill="url(#sa-grid)" />
        <text x="12" y="21" fontWeight="800" fontSize="15.5" fill={ink}>Study space</text>
        <text x="134" y="20" fontWeight="700" fontSize="8.5" letterSpacing="1" fill={mutedClay}>PLAN v1</text>
        <g stroke={ink} fill="none" strokeWidth="2.6">
          <path
            data-anim="blueprint-plan"
            pathLength={1}
            d="M15 39H113V121H92M62 121H15ZM65 39V78H15M83 39V66M83 85V98H113"
          />
          <path
            data-anim="blueprint-plan-detail"
            pathLength={1}
            d="M62 121V92Q92 92 92 121M34 101H49M41 94V109"
            strokeWidth="1.5"
          />
        </g>
        <path
          data-anim="blueprint-routes"
          d="M46 58Q87 20 144 49M95 77L143 96"
          stroke={clay}
          fill="none"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle data-anim="blueprint-node" cx="46" cy="58" r="5.5" fill={clay} />
        <circle data-anim="blueprint-node" cx="95" cy="77" r="5.5" fill={clay} />
        <g data-anim="blueprint-node">
          <circle cx="147" cy="49" r="12" fill={clay} />
          <path d="M143 49h8m-4-4v8" stroke={paper} fill="none" strokeWidth="2.2" />
        </g>
        <path d="M147 63V84" stroke={ink} strokeOpacity=".35" strokeDasharray="3 3" />
      </g>
    </g>
  );
}

function EditorBase() {
  return (
    <g transform="translate(132 151) skewY(-24) scale(.93)">
      <path d="M5 137H214L257 167H48Z" fill={deepInk} opacity=".22" />
      <path d="M0 132H209L252 162H43Z" fill={ink} opacity=".34" />
      <rect x="6" y="4" width="210" height="137" rx="9" fill="url(#sa-brass)" />
      <rect width="210" height="137" rx="9" fill="url(#sa-ink)" stroke={cream} strokeWidth="2" />
      <path d="M0 32H209M30 32V137" stroke={cream} opacity=".3" />
      <circle cx="15" cy="16" r="4" fill={gold} />
      <circle data-anim="code-dot" cx="27" cy="16" r="3.4" fill="#f8deb0" opacity=".88" />
      <text x="39" y="21" fill={paper} fontWeight="600" fontSize="14">rooms.ts</text>
      <rect data-anim="code-cursor" x="33" y="81" width="166" height="22" rx="3" fill={gold} opacity=".14" />
      <g fontFamily="monospace" fontSize="14.5" fill={paper}>
        <text data-anim="code-line" x="39" y="55"><tspan fill={gold}>const</tspan> open =</text>
        <text data-anim="code-line" x="45" y="75">rooms.filter(</text>
        <text data-anim="code-line" x="53" y="96" fill={cream}>r =&gt; !r.busy</text>
        <text data-anim="code-line" x="45" y="117">);</text>
      </g>
      <path data-anim="code-tick" d="M11 54h6" stroke={gold} strokeWidth="2.8" />
      <path data-anim="code-tick" d="M11 74h6" stroke={gold} strokeWidth="2.8" />
      <path data-anim="code-tick" d="M11 95h8" stroke={gold} strokeWidth="2.8" />
      <path data-anim="code-tick" d="M11 116h6" stroke={gold} strokeWidth="2.8" />
    </g>
  );
}

function ApplicationBase() {
  return (
    <g transform="translate(425 42)">
      <ellipse cx="75" cy="171" rx="98" ry="16" fill="url(#sa-ground)" />
      <rect x="10" y="7" width="130" height="172" rx="16" fill={deepInk} opacity=".22" />
      <rect x="6" y="3" width="130" height="172" rx="16" fill="url(#sa-brass)" />
      <rect width="130" height="172" rx="16" fill={ink} stroke={paper} />
      <rect x="6" y="6" width="118" height="160" rx="12" fill={sheet} />
      <rect x="48" y="10" width="34" height="5" rx="3" fill={ink} />
      <text x="16" y="38" fill={ink} fontWeight="800" fontSize="19" letterSpacing="-1">Rooms</text>
      <circle data-anim="app-status" cx="105" cy="32" r="5" fill={clay} />
      <g data-anim="app-card">
        <rect x="15" y="48" width="99" height="72" rx="6" fill={clay} />
        <text x="24" y="71" fill={paper} fontWeight="700" fontSize="16.5">Studio 02</text>
        <g fill={cream}>
          <rect x="41" y="84" width="48" height="23" rx="5" />
          <path d="M30 86h7v18h-7zm63 0h7v18h-7zM46 76h15v5H46zm22 0h15v5H68z" />
        </g>
      </g>
      <g data-anim="app-btn">
        <rect x="15" y="128" width="99" height="27" rx="13" fill={ink} />
        <text x="64" y="146" textAnchor="middle" fontSize="13.5" fill={paper} fontWeight="600">Book</text>
      </g>
      <path
        data-anim="app-progress"
        pathLength={1}
        d="M22 123 H114 L132 108"
        fill="none"
        stroke={gold}
        strokeWidth="3"
        opacity="0"
      />
    </g>
  );
}

function DiagramBase() {
  return (
    <g transform="translate(755 125) scale(.9)">
      <path
        data-anim="arch-path"
        pathLength={1}
        d="M0 24V74L-85 118V147M0 74 83 118V147"
        stroke={ink}
        strokeWidth="5"
        fill="none"
      />
      <path
        data-anim="arch-path"
        pathLength={1}
        d="M0 24V72L-85 116V147M0 72 83 116V147"
        stroke={gold}
        strokeWidth="2.2"
        fill="none"
      />
      <circle data-anim="arch-junction" cx="0" cy="74" r="7" fill={ink} stroke={gold} strokeWidth="3" />
      <g transform="translate(-85 132)">
        <g data-anim="arch-view">
          <path d="M-63 4 0 36 63 4V27L0 60-63 27Z" fill={deepInk} opacity=".22" />
          <path d="M-63 0 0 32 63 0V23L0 56-63 23Z" fill={ink} />
          <path d="M-63 0 0 32V56L-63 23Z" fill={clay} />
          <path d="M-63 0 0-33 63 0 0 33Z" fill="url(#sa-ink)" stroke={gold} strokeWidth="2" />
          <text textAnchor="middle" fontSize="18.5" fontWeight="700" y="6" fill={paper}>View</text>
        </g>
      </g>
      <g transform="translate(83 132)">
        <g data-anim="arch-data">
          <path d="M-63 4 0 36 63 4V27L0 60-63 27Z" fill={deepInk} opacity=".22" />
          <path d="M-63 0 0 32 63 0V23L0 56-63 23Z" fill={ink} />
          <path d="M-63 0 0 32V56L-63 23Z" fill={clay} />
          <path d="M-63 0 0-33 63 0 0 33Z" fill="url(#sa-ink)" stroke={gold} strokeWidth="2" />
          <text textAnchor="middle" fontSize="18.5" fontWeight="700" y="6" fill={paper}>Data</text>
        </g>
      </g>
      <circle
        data-anim="arch-packet"
        cx="0"
        cy="0"
        r="5.5"
        fill="#f8deb0"
        stroke={clay}
        strokeWidth="2"
        opacity="0"
      />
    </g>
  );
}

function ReportBase() {
  return (
    <g transform="matrix(.68 -.52 .68 .47 615 434)">
      <g data-anim="doc-sheet-1">
        <rect x="-10" y="10" width="202" height="151" rx="5" fill={deepInk} opacity=".22" />
        <rect x="-6" y="6" width="202" height="151" rx="4" fill={ink} />
        <rect width="190" height="150" fill={cream} />
      </g>
      <g data-anim="doc-sheet-2">
        <rect y="-5" width="190" height="147" fill={paper} stroke={ink} />
        <rect x="5" y="-10" width="190" height="146" fill={sheet} stroke={ink} />
      </g>
      <g data-anim="doc-sheet-3">
        <rect x="1" y="-17" width="190" height="146" fill={sheet} stroke={cream} />
        <path d="M19-16V129" stroke={clay} strokeWidth="5" />
        <text x="34" y="14" fontSize="17.5" fontWeight="800" fill={ink}>Project report</text>
        <text x="34" y="34" fontSize="13.5" fontWeight="700" fill={clay}>04 / Testing</text>
        <path data-anim="doc-line" pathLength={1} d="M35 50H169" stroke={ink} opacity=".56" strokeWidth="3" />
        <path data-anim="doc-line" pathLength={1} d="M35 60H141" stroke={ink} opacity=".56" strokeWidth="3" />
        <path data-anim="doc-line" pathLength={1} d="M35 70H162" stroke={ink} opacity=".56" strokeWidth="3" />
        <path data-anim="doc-line" pathLength={1} d="M104 86h63m-63 10h50m-50 10h56" stroke={ink} opacity=".56" strokeWidth="3" />
        <rect data-anim="doc-bar" x="35" y="96" width="11" height="14" fill={clay} />
        <rect data-anim="doc-bar" x="52" y="82" width="11" height="28" fill={clay} />
        <rect data-anim="doc-bar" x="69" y="89" width="11" height="21" fill={clay} />
      </g>
    </g>
  );
}

function PresentationBase() {
  return (
    <g transform="translate(426 426) scale(.85)">
      <ellipse cx="106" cy="135" rx="122" ry="20" fill="url(#sa-ground)" />
      <path d="M97 110h27v18l33 7v6H65v-6l32-7Z" fill="url(#sa-brass)" stroke={ink} />
      <g data-anim="demo-screen">
        <rect data-exhibition-bezel x="7" y="8" width="214" height="115" rx="9" fill={deepInk} opacity=".24" />
        <rect data-exhibition-bezel x="3" y="3" width="214" height="115" rx="8" fill={deepInk} />
        <rect data-exhibition-face width="214" height="115" rx="8" fill="url(#sa-ink)" stroke={gold} strokeWidth="2" />
        <text x="14" y="23" fontSize="11.5" letterSpacing="2" fontWeight="700" fill={gold}>LIVE DEMO</text>
        <text x="14" y="53" fontSize="22" fontWeight="800" fill={paper} letterSpacing="-1">Book a</text>
        <text x="14" y="77" fontSize="22" fontWeight="800" fill={paper} letterSpacing="-1">space.</text>
        <path d="M16 96h73" stroke={cream} opacity=".45" strokeWidth="3" />
        <path data-anim="demo-progress" pathLength={1} d="M16 96h38" stroke={gold} strokeWidth="3" />
        <g transform="translate(116 14)">
          <rect width="84" height="86" rx="4" fill={paper} />
          <path
            data-anim="demo-wire"
            pathLength={1}
            d="M8 9H76V38H54V64H8ZM37 9V39H8M37 39H54"
            stroke={ink}
            strokeWidth="3"
            fill="none"
          />
          <path data-anim="demo-feature" d="M40 12h33v23H40Z" fill={gold} />
          <path data-anim="demo-cue" pathLength={1} d="M10 75H55" stroke={clay} strokeWidth="6" />
        </g>
        {[[0, 0], [214, 0], [214, 115], [0, 115]].map(([x, y]) => (
          <rect key={`${x}:${y}`} data-exhibition-corner x={x - .005} y={y - .005}
            width=".01" height=".01" opacity="0" pointerEvents="none" aria-hidden="true" />
        ))}
      </g>
    </g>
  );
}

/* Foreground Plane 4 Floating Elements (+32px) */
function BlueprintForeground() {
  return (
    <g transform="matrix(.72 .56 -.76 .46 254 346)">
      <circle
        data-anim="blueprint-ring"
        cx="147"
        cy="96"
        r="16"
        fill="none"
        stroke={clay}
        strokeWidth="2.5"
        opacity="0"
      />
      <g data-anim="blueprint-target">
        <circle cx="150" cy="100" r="13" fill={deepInk} opacity=".25" />
        <circle cx="147" cy="96" r="13" fill={clay} />
        <path d="m142 96 4 4 7-8" stroke={paper} fill="none" strokeWidth="2.5" />
      </g>
      <g transform="translate(46 132) rotate(-16)">
        <g data-anim="blueprint-pencil">
          <path d="M-16 10 4 4H147V16H4Z" fill={deepInk} opacity=".22" />
          <path d="M-20 6 0 0H143V12H0Z" fill={ink} />
          <path d="M-20 6 0 0V12Z" fill={cream} />
          <path d="M-20 6-13 4V8Z" fill={ink} />
          <path d="M0 2H130" stroke={gold} strokeWidth="4" />
          <path d="M127 0h9v12h-9Z" fill="url(#sa-brass)" />
        </g>
      </g>
    </g>
  );
}

function EditorForeground() {
  return (
    <g transform="translate(132 151) skewY(-24) scale(.93)">
      <path
        data-anim="code-link"
        pathLength={1}
        d="M140 100 H164 V114"
        fill="none"
        stroke={gold}
        strokeWidth="2.2"
        opacity="0"
      />
      <g transform="translate(156 89)">
        <g data-anim="code-preview">
          <rect x="7" y="9" width="77" height="62" rx="7" fill={deepInk} opacity=".24" />
          <rect x="3" y="4" width="77" height="62" rx="6" fill={ink} />
          <rect width="77" height="62" rx="6" fill={sheet} stroke={paper} />
          <path data-anim="code-ui-part" d="M10 13h56" fill={clay} stroke={clay} strokeWidth="3" />
          <path data-anim="code-ui-part" d="M10 24h24v26H10zm32 0h24v26H42z" fill={clay} stroke={clay} strokeWidth="3" />
          <path d="M46 31h16m-16 7h10" stroke={cream} strokeWidth="2" />
        </g>
      </g>
    </g>
  );
}

function ApplicationForeground() {
  return (
    <g transform="translate(425 42)">
      <g transform="translate(101 82) skewY(12)">
        <g data-anim="test-tile">
          <rect x="7" y="9" width="85" height="62" rx="8" fill={deepInk} opacity=".24" />
          <rect x="3" y="4" width="85" height="62" rx="7" fill={clay} />
          <rect width="85" height="62" rx="7" fill="url(#sa-ink)" stroke={gold} strokeWidth="1.5" />
          <path data-anim="test-check" pathLength={1} d="m30 20 9 9 17-18" stroke={gold} strokeWidth="5" fill="none" />
          <text x="42" y="51" textAnchor="middle" fill={paper} fontSize="14.5" fontWeight="600">Test OK</text>
        </g>
      </g>
    </g>
  );
}

function DiagramForeground() {
  return (
    <g transform="translate(755 125) scale(.9)">
      <g data-anim="arch-api">
        <path d="M-63 4 0 36 63 4V27L0 60-63 27Z" fill={deepInk} opacity=".22" />
        <path d="M-63 0 0 32 63 0V23L0 56-63 23Z" fill={ink} />
        <path d="M-63 0 0 32V56L-63 23Z" fill={clay} />
        <path d="M-63 0 0-33 63 0 0 33Z" fill="url(#sa-clay)" stroke={gold} strokeWidth="2" />
        <text textAnchor="middle" fontSize="19" fontWeight="700" y="6" fill={paper}>API</text>
      </g>
    </g>
  );
}

function ReportForeground() {
  return (
    <g transform="matrix(.68 -.52 .68 .47 615 434)">
      <path data-anim="doc-tab" d="M195 6h14v30h-14" fill={gold} stroke={ink} strokeOpacity=".35" />
      <path data-anim="doc-tab" d="M195 43h14v27h-14" fill={gold} stroke={ink} strokeOpacity=".35" />
    </g>
  );
}

function PresentationForeground() {
  return (
    <g transform="translate(426 426) scale(.85)">
      <g transform="translate(116 14)">
        <g data-anim="demo-seal">
          <circle cx="70" cy="68" r="14.5" fill={deepInk} opacity=".24" />
          <circle cx="67" cy="64" r="14.5" fill={clay} stroke={paper} strokeWidth="1.5" />
          <path data-anim="demo-check" pathLength={1} d="m60 64 5 5 9-11" stroke={paper} strokeWidth="3" fill="none" />
        </g>
      </g>
    </g>
  );
}

const baseArtifacts = {
  guidance: BlueprintBase,
  development: EditorBase,
  implementation: ApplicationBase,
  explanation: DiagramBase,
  documentation: ReportBase,
  demo: PresentationBase,
};

const foregroundArtifacts = {
  guidance: BlueprintForeground,
  development: EditorForeground,
  implementation: ApplicationForeground,
  explanation: DiagramForeground,
  documentation: ReportForeground,
  demo: PresentationForeground,
};

type ServiceArchitectureProps = {
  active: ServiceId;
  isPreview: boolean;
  onPreview: (id: ServiceId | null) => void;
  onSelect: (id: ServiceId) => void;
};

type TiltState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  drag: {
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    time: number;
    axis: "pending" | "drag" | "scroll";
    moved: boolean;
  } | null;
  holdUntil: number;
};

const initialTilt = (): TiltState => ({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  targetX: 0,
  targetY: 0,
  drag: null,
  holdUntil: 0,
});

/**
 * Interactive 2.5D architectural software installation synchronized with Services index.
 * Supports constrained mechanical pointer tilt, damped drag inspection, keyboard reset,
 * bidirectional module hovering/clicking, and zero-conflict Architectural Unfold rest.
 */
export function ServiceArchitecture({
  active,
  isPreview,
  onPreview,
  onSelect,
}: ServiceArchitectureProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tilterRef = useRef<HTMLDivElement>(null);
  const tilt = useRef<TiltState>(initialTilt());
  const wasDraggedRef = useRef(false);
  const visibleRef = useRef(true);
  const unfoldingRef = useRef(false);
  const exhibitionRef = useRef(false);
  const boundsRef = useRef<DOMRect | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const lifecycleRef = useRef<LifecycleController | null>(null);
  const hoverTimerRef = useRef<number>(0);
  const dragTimerRef = useRef<number>(0);
  const stateRef = useRef<{
    runningId: ServiceId | null;
    settledCommittedId: ServiceId | null;
    active: ServiceId;
    isPreview: boolean;
  }>({
    runningId: null,
    settledCommittedId: null,
    active,
    isPreview,
  });

  const stopLifecycle = useCallback(() => {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = 0;
    lifecycleRef.current?.cancel();
    lifecycleRef.current = null;
    stateRef.current.runningId = null;
  }, []);

  const triggerLifecycle = useCallback(
    (targetId: ServiceId, markCommitted: boolean) => {
      const stage = stageRef.current;
      if (!stage) return;
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (media.matches || !visibleRef.current || document.hidden || unfoldingRef.current || exhibitionRef.current) {
        stopLifecycle();
        if (markCommitted) stateRef.current.settledCommittedId = targetId;
        return;
      }
      stopLifecycle();
      stateRef.current.runningId = targetId;
      if (markCommitted) stateRef.current.settledCommittedId = null;
      const compact = window.innerWidth <= 700;
      lifecycleRef.current = startServiceLifecycle(stage, targetId, compact, () => {
        lifecycleRef.current = null;
        stateRef.current.runningId = null;
        if (!stateRef.current.isPreview && stateRef.current.active === targetId) {
          stateRef.current.settledCommittedId = targetId;
        }
      });
    },
    [stopLifecycle]
  );

  // Sync per-service lifecycle with hover preview (125ms threshold), commit click (0ms),
  // rapid switch cancellation, and flicker-free restore when pointer leaves preview.
  useEffect(() => {
    stateRef.current.active = active;
    stateRef.current.isPreview = isPreview;
    if (exhibitionRef.current) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = 0;

    if (media.matches || !visibleRef.current || unfoldingRef.current) {
      stopLifecycle();
      if (!isPreview) stateRef.current.settledCommittedId = active;
      return;
    }

    if (stateRef.current.runningId === active) {
      if (!isPreview) stateRef.current.settledCommittedId = active;
      return;
    }

    if (isPreview) {
      if (stateRef.current.runningId && stateRef.current.runningId !== active) {
        stopLifecycle();
      }
      hoverTimerRef.current = window.setTimeout(() => {
        hoverTimerRef.current = 0;
        triggerLifecycle(active, false);
      }, 125);
    } else {
      // Leaving temporary preview back to an already-settled persisted service: cancel & rest.
      if (stateRef.current.settledCommittedId === active) {
        stopLifecycle();
        return;
      }
      triggerLifecycle(active, true);
    }
  }, [active, isPreview, stopLifecycle, triggerLifecycle]);

  const paintTilt = useCallback(() => {
    const el = tilterRef.current;
    if (!el) return;
    const { x, y } = tilt.current;
    if (Math.abs(x) < 0.015 && Math.abs(y) < 0.015 && !tilt.current.drag) {
      el.style.transform = "";
      return;
    }
    el.style.transform = `rotateX(${x.toFixed(3)}deg) rotateY(${y.toFixed(3)}deg)`;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const servicesSlot = stage.closest<HTMLElement>(".services-slot");
    let frame = 0;
    let last = 0;

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    const resetImmediate = () => {
      stop();
      const s = tilt.current;
      s.x = s.y = s.vx = s.vy = s.targetX = s.targetY = 0;
      s.holdUntil = 0;
      if (s.drag) {
        if (stage.hasPointerCapture(s.drag.id)) stage.releasePointerCapture(s.drag.id);
        stage.classList.remove("is-dragging");
        s.drag = null;
      }
      if (tilterRef.current) tilterRef.current.style.transform = "";
    };

    const isBlocked = () =>
      !visibleRef.current || document.hidden || media.matches || unfoldingRef.current || exhibitionRef.current;

    const tick = (now: number) => {
      frame = 0;
      if (isBlocked()) return;

      const s = tilt.current;
      const dt = last ? Math.min(36, now - last) : 16;
      last = now;

      if (!s.drag) {
        if (Math.abs(s.vx) + Math.abs(s.vy) > 0.002) {
          s.x = clamp(s.x + s.vx * dt, PITCH_LIMIT);
          s.y = clamp(s.y + s.vy * dt, YAW_LIMIT);
          const damping = Math.exp(-dt / 140);
          s.vx *= damping;
          s.vy *= damping;
        } else if (now >= s.holdUntil) {
          const k = 1 - Math.exp(-dt / 220);
          s.x += (s.targetX - s.x) * k;
          s.y += (s.targetY - s.y) * k;
        }
      }

      paintTilt();

      const atTarget =
        !s.drag &&
        now >= s.holdUntil &&
        Math.abs(s.vx) + Math.abs(s.vy) <= 0.002 &&
        Math.abs(s.targetX - s.x) < 0.02 &&
        Math.abs(s.targetY - s.y) < 0.02;

      if (atTarget) {
        s.x = s.targetX;
        s.y = s.targetY;
        s.vx = s.vy = 0;
        paintTilt();
        stop();
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    wakeRef.current = () => {
      if (!frame && !isBlocked()) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const syncMotionState = () => {
      const prevUnfolding = unfoldingRef.current;
      unfoldingRef.current = Boolean(servicesSlot?.classList.contains("is-unfolding"));
      if (exhibitionRef.current) return;
      if (isBlocked()) {
        resetImmediate();
        stopLifecycle();
        if (unfoldingRef.current) stateRef.current.settledCommittedId = null;
      } else {
        wakeRef.current();
        if (
          (prevUnfolding && !unfoldingRef.current) ||
          (stateRef.current.runningId === null && stateRef.current.settledCommittedId !== stateRef.current.active)
        ) {
          triggerLifecycle(stateRef.current.active, true);
        }
      }
    };

    let transitions: Animation[] = [];
    const lockForExhibition = (event: Event) => {
      const operation = (event as CustomEvent<string>).detail;
      exhibitionRef.current = operation === "pause";
      const s = tilt.current;
      if (exhibitionRef.current) {
        stop();
        window.clearTimeout(hoverTimerRef.current);
        window.clearTimeout(dragTimerRef.current);
        if (s.drag) {
          const { id } = s.drag;
          s.drag = null;
          if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
          stage.classList.remove("is-dragging");
        }
        s.vx = s.vy = 0;
        transitions = stage.getAnimations({ subtree: true }).filter(animation => "transitionProperty" in animation);
        transitions.forEach(animation => animation.pause());
        lifecycleRef.current?.pause();
      } else {
        wasDraggedRef.current = false;
        transitions.forEach(animation => operation === "resume" ? animation.play() : animation.cancel());
        transitions = [];
        if (operation === "resume" && !isBlocked()) {
          lifecycleRef.current?.resume();
          s.targetX = s.targetY = s.holdUntil = 0;
          wakeRef.current();
        } else {
          resetImmediate();
          stopLifecycle();
        }
        onPreview(null);
      }
    };
    stage.addEventListener("ideon:exhibition-lock", lockForExhibition);

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      syncMotionState();
    });
    io.observe(stage);

    const mo = new MutationObserver(syncMotionState);
    if (servicesSlot) {
      unfoldingRef.current = servicesSlot.classList.contains("is-unfolding");
      mo.observe(servicesSlot, { attributes: true, attributeFilter: ["class"] });
    }

    const invalidateBounds = () => {
      boundsRef.current = null;
    };
    const ro = new ResizeObserver(invalidateBounds);
    ro.observe(stage);

    media.addEventListener("change", syncMotionState);
    document.addEventListener("visibilitychange", syncMotionState);
    window.addEventListener("scroll", invalidateBounds, { passive: true });

    return () => {
      stopLifecycle();
      resetImmediate();
      window.clearTimeout(dragTimerRef.current);
      transitions.forEach(animation => animation.cancel());
      stage.removeEventListener("ideon:exhibition-lock", lockForExhibition);
      wakeRef.current = () => {};
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      media.removeEventListener("change", syncMotionState);
      document.removeEventListener("visibilitychange", syncMotionState);
      window.removeEventListener("scroll", invalidateBounds);
    };
  }, [onPreview, paintTilt, stopLifecycle, triggerLifecycle]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || unfoldingRef.current || exhibitionRef.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    wasDraggedRef.current = false;
    boundsRef.current = event.currentTarget.getBoundingClientRect();
    const s = tilt.current;
    s.vx = s.vy = 0;
    s.drag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      time: performance.now(),
      axis: event.pointerType === "touch" ? "pending" : "pending",
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (unfoldingRef.current || exhibitionRef.current) return;
    const s = tilt.current;
    const drag = s.drag;

    if (drag && drag.id === event.pointerId) {
      const totalDx = event.clientX - drag.startX;
      const totalDy = event.clientY - drag.startY;
      if (drag.axis === "pending") {
        if (Math.hypot(totalDx, totalDy) < DRAG_THRESHOLD_PX) return;
        if (event.pointerType === "touch" && Math.abs(totalDy) > Math.abs(totalDx)) {
          drag.axis = "scroll";
          s.drag = null;
          return;
        }
        drag.axis = "drag";
        drag.moved = true;
        wasDraggedRef.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.classList.add("is-dragging");
      }

      const now = performance.now();
      const dt = Math.max(8, now - drag.time);
      const rect = boundsRef.current ?? event.currentTarget.getBoundingClientRect();
      boundsRef.current = rect;

      const deltaY = ((event.clientX - drag.lastX) / Math.max(240, rect.width)) * 28;
      const deltaX = (-(event.clientY - drag.lastY) / Math.max(180, rect.height)) * 18;
      s.y = clamp(s.y + deltaY, YAW_LIMIT);
      s.x = clamp(s.x + deltaX, PITCH_LIMIT);
      s.vy = clamp(deltaY / dt, 0.08);
      s.vx = clamp(deltaX / dt, 0.05);
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.time = now;
      paintTilt();
      return;
    }

    if (event.pointerType === "mouse" && visibleRef.current) {
      const rect = boundsRef.current ?? event.currentTarget.getBoundingClientRect();
      boundsRef.current = rect;
      const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      s.targetY = clamp(nx * HOVER_YAW, HOVER_YAW);
      s.targetX = clamp(-ny * HOVER_PITCH, HOVER_PITCH);
      wakeRef.current();
    }
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const s = tilt.current;
    if (!s.drag || s.drag.id !== event.pointerId) return;
    const moved = s.drag.moved;
    if (cancelled || performance.now() - s.drag.time > 90) {
      s.vx = s.vy = 0;
    }
    s.drag = null;
    if (cancelled || moved) {
      s.holdUntil = performance.now() + (cancelled ? 0 : 520);
      if (cancelled || event.pointerType !== "mouse") {
        s.targetX = 0;
        s.targetY = 0;
      }
      wakeRef.current();
      window.clearTimeout(dragTimerRef.current);
      dragTimerRef.current = window.setTimeout(() => {
        wasDraggedRef.current = false;
      }, 160);
    }
    event.currentTarget.classList.remove("is-dragging");
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleStageLeave = () => {
    if (exhibitionRef.current) return;
    const s = tilt.current;
    s.targetX = 0;
    s.targetY = 0;
    onPreview(null);
    wakeRef.current();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || unfoldingRef.current || exhibitionRef.current) return;
    const s = tilt.current;
    const step = event.shiftKey ? 4 : 2.5;
    switch (event.key) {
      case "ArrowLeft":
        s.y = clamp(s.y - step, YAW_LIMIT);
        s.targetY = s.y;
        break;
      case "ArrowRight":
        s.y = clamp(s.y + step, YAW_LIMIT);
        s.targetY = s.y;
        break;
      case "ArrowUp":
        s.x = clamp(s.x + step * 0.65, PITCH_LIMIT);
        s.targetX = s.x;
        break;
      case "ArrowDown":
        s.x = clamp(s.x - step * 0.65, PITCH_LIMIT);
        s.targetX = s.x;
        break;
      case "Home":
      case "Escape":
        s.targetX = 0;
        s.targetY = 0;
        s.vx = s.vy = 0;
        s.holdUntil = 0;
        wakeRef.current();
        event.preventDefault();
        return;
      default:
        return;
    }
    event.preventDefault();
    s.vx = s.vy = 0;
    paintTilt();
  };

  const activateBayPreview = (id: ServiceId, pointerType: string) => {
    if (pointerType === "mouse" && !exhibitionRef.current && !wasDraggedRef.current && !tilt.current.drag) {
      onPreview(id);
    }
  };

  const activateBaySelect = (id: ServiceId) => {
    if (wasDraggedRef.current || exhibitionRef.current) return;
    onSelect(id);
    onPreview(null);
  };

  return (
    <div
      ref={stageRef}
      className="engine-stage"
      tabIndex={0}
      role="group"
      aria-label="The IDEON Service Engine. Six interconnected software workflow platforms. Drag or use arrow keys to inspect perspective, Home or Escape resets angle, click a module to select it."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishDrag(event)}
      onPointerCancel={(event) => finishDrag(event, true)}
      onLostPointerCapture={(event) => finishDrag(event, true)}
      onPointerLeave={handleStageLeave}
      onKeyDown={handleKeyDown}
    >
      <div ref={tilterRef} className="engine-tilter">
        <div className="engine-chassis">
          {/* Plane 1: Contact & foundation shadow (-22px depth) */}
          <svg
            className="engine-plane engine-plane-shadow"
            viewBox="0 0 1000 688"
            aria-hidden="true"
            focusable="false"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <FoundationShadowPlane />
          </svg>

          {/* Plane 2: Primary chassis, central hub, pathways & platforms (0px canonical SVG for Unfold) */}
          <svg
            className="service-architecture engine-plane-core"
            viewBox="0 0 1000 688"
            aria-hidden="true"
            focusable="false"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <Materials />
            <Base active={active} />
            {paintOrder.map((id) => {
              const bay = bays[id];
              const isActive = active === id;
              const surface = `url(#sa-${bay.material})`;
              const number = services.find((service) => service.id === id)!.number;
              const isIvory = bay.material === "ivory";

              return (
                <g
                  key={id}
                  className="service-volume"
                  data-module={id}
                  data-active={isActive}
                  onPointerEnter={(event) => activateBayPreview(id, event.pointerType)}
                  onClick={() => activateBaySelect(id)}
                >
                  {bay.sides.map(({ face, shade, bevel }, i) => (
                    <g key={i}>
                      <polygon points={face} fill={surface} />
                      <polygon points={face} fill={ink} opacity={shade ? 0.57 : 0.29} />
                      <polyline
                        points={bevel}
                        stroke={ink}
                        strokeWidth="2"
                        strokeOpacity=".42"
                      />
                      <polyline
                        points={bevel}
                        transform="translate(0 2)"
                        stroke={paper}
                        strokeOpacity=".52"
                      />
                    </g>
                  ))}
                  <polygon
                    points={bay.top}
                    fill={surface}
                    stroke={paper}
                    strokeOpacity=".62"
                    strokeWidth="2"
                  />
                  <polygon
                    className="service-highlight"
                    points={bay.top}
                    fill={paper}
                    fillOpacity=".15"
                    stroke="url(#sa-brass)"
                    strokeWidth="3"
                  />

                  {/* Machined socket medallions on all six platforms for uniform contrast */}
                  <g
                    className="service-marker"
                    transform={`translate(${bay.label.join(" ")})`}
                  >
                    <circle
                      r="24"
                      fill={isActive ? deepInk : isIvory ? cream : "#231813"}
                      stroke={isActive ? "url(#sa-brass)" : isIvory ? mutedClay : gold}
                      strokeOpacity={isActive ? 1 : 0.65}
                      strokeWidth={isActive ? 3 : 1.75}
                    />
                    <text
                      className="service-number"
                      textAnchor="middle"
                      y="7.5"
                      fontSize="21"
                      fontWeight="800"
                      fill={isActive ? paper : isIvory ? ink : paper}
                    >
                      {number}
                    </text>
                  </g>

                  <polygon
                    className="service-bay-hit"
                    points={bay.hitPolygon}
                    fill="transparent"
                  />
                </g>
              );
            })}
          </svg>

          {/* Plane 3: Software artifacts (+18px depth parallax) */}
          <svg
            className="engine-plane engine-plane-artifacts"
            viewBox="0 0 1000 688"
            aria-hidden="true"
            focusable="false"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {paintOrder.map((id) => {
              const ArtifactBase = baseArtifacts[id];
              const isActive = active === id;
              return (
                <g
                  key={id}
                  className="service-artifact service-artifact-layer"
                  data-module={id}
                  data-active={isActive}
                  onPointerEnter={(event) => activateBayPreview(id, event.pointerType)}
                  onClick={() => activateBaySelect(id)}
                >
                  <ArtifactBase />
                </g>
              );
            })}
          </svg>

          {/* Plane 4: Foreground floating tiles & highlights (+32px depth parallax) */}
          <svg
            className="engine-plane engine-plane-foreground"
            viewBox="0 0 1000 688"
            aria-hidden="true"
            focusable="false"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {paintOrder.map((id) => {
              const ArtifactFg = foregroundArtifacts[id];
              const isActive = active === id;
              return (
                <g
                  key={id}
                  className="service-artifact service-foreground-layer"
                  data-module={id}
                  data-active={isActive}
                  onPointerEnter={(event) => activateBayPreview(id, event.pointerType)}
                  onClick={() => activateBaySelect(id)}
                >
                  <ArtifactFg />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
