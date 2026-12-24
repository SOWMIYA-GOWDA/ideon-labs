import { DepthScene, DepthPlane } from "./DepthScene";
import { Panel, Check, clay, cream, gold, ivory } from "./Studio";

const raw = [24, 32, 28, 28, 40, 46];
const hours = [9, 10, 11, 11, 12, 13];
const observations = raw.filter((_, i) => hours[i] !== hours[i - 1]);
const forecast = observations.slice(-3).reduce((sum, n) => sum + n, 0) / 3;
const plotY = (value: number) => 205 - value * 3;

function Records({ compact }: { compact: boolean }) {
  return (
    <Panel w={compact ? 372 : 250} h={compact ? 128 : 359}>
      <text x="17" y="30" fontSize="19" className="studio-title">Library visits</text>
      <text x="17" y="54" fill={clay} className="studio-caption">SAMPLE · HOURLY LOG</text>
      {compact ? (
        raw.map((n, i) => (
          <g key={i} transform={`translate(${12 + 59 * i} 62)`}>
            {i === 3 && <rect width="56" height="56" rx="5" fill={cream} />}
            <text x="28" y="21" textAnchor="middle" fontSize="14">{hours[i]}:00</text>
            <text x="28" y="46" textAnchor="middle" fontWeight="700">{n}</text>
            {i === 3 && <path d="M4 50 52 7" stroke={clay} strokeWidth="2" />}
          </g>
        ))
      ) : (
        <>
          <text x="17" y="90" fontWeight="700">Hour</text>
          <text x="104" y="90" fontWeight="700">Visits</text>
          {raw.map((n, i) => (
            <g key={i} transform={`translate(12 ${104 + i * 36})`}>
              {i === 3 && <rect width="220" height="34" rx="5" fill={cream} />}
              <text x="6" y="23">{hours[i]}:00</text>
              <text x="93" y="23">{n}</text>
              {i === 3 && <>
                <path d="M2 18h121" stroke={clay} strokeWidth="2" />
                <text x="130" y="23" fontSize="14" fill={clay}>Duplicate</text>
              </>}
            </g>
          ))}
        </>
      )}
    </Panel>
  );
}

function Forecast() {
  const line = observations.map((value, i) => (i ? "L" : "M") + (56 + i * 80) + " " + plotY(value)).join(" ");
  return (
    <Panel w={502} h={280} tone="ink">
      <text x="22" y="35" className="studio-title" fontSize="23">Visits per hour</text>
      <text x="474" y="33" textAnchor="end" fill={gold} className="studio-caption">3-HOUR MEAN</text>
      {[0, 20, 40].map(n => (
        <g key={n} transform={`translate(0 ${plotY(n)})`}>
          <path d="M47 0H474" stroke={cream} opacity=".22" />
          <text x="31" y="5" textAnchor="end" fill={cream}>{n}</text>
        </g>
      ))}
      <path d={line + "V205H56Z"} fill={gold} opacity=".12" />
      <path d={line} stroke={gold} strokeWidth="3" fill="none" />
      <path d={`M376 ${plotY(46)}L456 ${plotY(forecast)}`} stroke={ivory} strokeWidth="3" strokeDasharray="5 6" />
      {[...observations, forecast].map((n, i) => (
        <g key={i} transform={`translate(${56 + 80 * i} ${plotY(n)})`}>
          <circle r="5" fill={i === 5 ? ivory : gold} />
          <text y="-13" textAnchor="middle" fontWeight="700">{n}</text>
          <text y={233 - plotY(n)} fill={cream} textAnchor="middle">{i + 9}:00</text>
        </g>
      ))}
      <text x="454" y="126" fontSize="14" fill={cream} textAnchor="middle">Forecast</text>
    </Panel>
  );
}

export function AnalysisScene({ compact }: { compact: boolean }) {
  return (
    <DepthScene compact={compact} label="Illustrative library visits. Remove the duplicate 11:00 record. The last three counts of 28, 40 and 46 predict 38 visits at 14:00.">
      <DepthPlane depth={-30}>
      <g transform={compact ? "translate(13 12)" : "translate(22 65) skewY(-5)"}>
        <g data-motion-part="raw">
        <Records compact={compact} />
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={-10}>
      <g transform={compact ? "translate(22 152) scale(.97)" : "translate(286 52) skewY(-4)"}>
        <g data-motion-part="cleaning">
        <Check x={13} y={0} size={.8} />
        <text x="31" y="6" fontWeight="700">1 duplicate removed · 5 hours retained</text>
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={24}>
      <g transform={compact ? "translate(11 174) scale(.75)" : "translate(267 111) skewY(-5)"}>
        <g data-motion-part="dashboard">
        <Forecast />
      </g>
      </g>
      </DepthPlane>
      <DepthPlane depth={38}>
      <g transform={compact ? "translate(30 373) scale(.88)" : "translate(355 376) skewY(-5)"}>
        <g data-motion-part="insight">
        <g className="studio-slide">
          <Panel tone="clay" w={387} h={78}>
            <text x="18" y="31" fontSize="21" className="studio-title">14:00 · {forecast} expected visits</text>
            <text x="18" y="58">8 fewer than the 13:00 peak</text>
          </Panel>
        </g>
      </g>
      </g>
      </DepthPlane>
    </DepthScene>
  );
}
