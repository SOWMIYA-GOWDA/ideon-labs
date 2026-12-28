import { useState } from "react";
import "../../styles/living-canvas.css";

const hours = [9, 10, 11, 12, 13, 14, 15, 16];
const format = (hour: number) => String(hour).padStart(2, "0") + ":00";

export function HeroVisual() {
  const [start, setStart] = useState(11);
  const offset = (start - 11) * 4;
  return <figure className="living-canvas">
    <figcaption><span>Living Canvas</span><small>INTERACTIVE STUDY PLANNER</small></figcaption>
    <svg viewBox="0 0 640 385" role="img" aria-label={`An idea resolves into a study plan beginning at ${format(start)}.`}>
      <defs>
        <linearGradient id="canvas-ink"><stop stopColor="#CB733E"/><stop offset=".47" stopColor="#8A3315"/><stop offset=".74" stopColor="#E3B469"/><stop offset="1" stopColor="#A5502B"/></linearGradient>
      </defs>
      <text x="18" y="37">A WEEK OF POSSIBILITIES</text>
      <text x="450" y="37">TODAY’S PLAN</text>
      {Array.from({length:84}, (_,i) => {
        const t=i/83, y=76+t*245, wave=Math.sin(t*Math.PI*2);
        const end=109+Math.floor(i/28)*69+(i%28)*.72;
        return <path key={i} d={`M 12 ${y} C 86 ${y-145*wave},104 ${290-210*t},184 ${182+98*wave} S 299 ${22+285*t},352 ${160+(72+offset)*wave} S 415 ${end},450 ${end} H 610`} fill="none" stroke="url(#canvas-ink)" strokeWidth={i%7===0?1.8:.92}/>;
      })}
      {["Research","Build","Review"].map((name,i)=><g key={name} transform={`translate(450 ${102+i*69})`}><text>{format(start+i)} · {name}</text></g>)}
      <circle data-innovation-core cx="450" cy="119" r="8" fill="#F7F1EA" stroke="#9E4A24" strokeWidth="2"/>
      <text x="18" y="365">From Ideas to Implementation.</text>
    </svg>
    <label>Start time <input type="range" min={hours[0]} max={hours.at(-1)} value={start} aria-valuetext={format(start)} onChange={e=>setStart(Number(e.target.value))}/><output>{format(start)}</output></label>
  </figure>;
}
