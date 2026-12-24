import type { ServiceId } from "../../content/services";
import { DNA_SCULPTURE_GEOMETRY } from "./innovationDnaGeometry";
import { bays } from "./serviceArchitectureGeometry";

type Point = readonly [number, number];
type Part = {
  path: string;
  bay: ServiceId;
  // Number of SVG commands along each of the four edges, starting at M.
  edges: number[];
  first: number;
  opposite?: boolean;
  turn: number;
  lift: Point;
};

const { strands: { knowledge, technology, ideas }, thicknessOffset } = DNA_SCULPTURE_GEOMETRY;

// Preserve the sculpture's paint order. Parallel beams laminate into a
// single slab. Opposite rails take the short rotation to the inner seam.
const parts: Part[] = [
  { path: knowledge.innerRing, bay: "demo", edges: [], first: 0, turn: 0, lift: [0, 144] },
  { path: knowledge.outerBow, bay: "explanation", edges: [4, 1, 4, 1], first: 0, turn: -54, lift: [140, -36] },
  { path: technology.spineFold, bay: "development", edges: [1, 1, 1, 1], first: 3, turn: 54, lift: [-108, -65] },
  { path: technology.topArm, bay: "development", edges: [1, 1, 1, 1], first: 0, turn: -36, lift: [-86, -95] },
  { path: technology.bottomArm, bay: "documentation", edges: [1, 1, 1, 1], first: 0, opposite: true, turn: -40, lift: [98, 96] },
  { path: technology.midArm, bay: "documentation", edges: [1, 1, 1, 1], first: 0, opposite: true, turn: -40, lift: [136, 36] },
  { path: ideas.nRightStem, bay: "implementation", edges: [1, 1, 1, 1], first: 1, turn: -90, lift: [28, -130] },
  { path: ideas.nLeftStem, bay: "implementation", edges: [1, 1, 1, 1], first: 1, turn: -90, lift: [-20, -155] },
  { path: ideas.nDiagonal, bay: "implementation", edges: [1, 1, 1, 1], first: 1, turn: -58, lift: [0, -74] },
  { path: ideas.iPillar, bay: "guidance", edges: [1, 1, 1, 1], first: 1, opposite: true, turn: -50, lift: [-134, 85] },
];

const svg = <K extends keyof SVGElementTagNameMap>(tag: K) =>
  document.createElementNS("http://www.w3.org/2000/svg", tag);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export function phase(p: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// The authored rails contain only absolute H/V lines and cubic spans.
// Build a length table in memory once. Asking the browser for each path
// sample individually does expensive curve subdivision on the scroll frame.
function rails(part: Part) {
  const commands = part.path.match(/[A-Z][^A-Z]*/g)!;
  const values = (cmd: string) => cmd.slice(1).trim().split(/[ ,]+/).map(Number);
  const start = values(commands[0]);
  let [x, y] = start;
  let index = 1;
  return part.edges.map(count => {
    const samples = [{ x, y, length: 0 }];
    const add = (u: number, v: number) => {
      samples.push({ x: u, y: v, length: samples.at(-1)!.length + Math.hypot(u - x, v - y) });
      x = u;
      y = v;
    };
    for (let i = 0; i < count; i++) {
      const cmd = commands[index++];
      const [a, b, c, d, e, f] = values(cmd);
      switch (cmd[0]) {
        case "H": add(a, y); break;
        case "V": add(x, a); break;
        case "Z": add(start[0], start[1]); break;
        case "C": {
          const x0 = x, y0 = y;
          for (let j = 1; j <= 32; j++) {
            const t = j / 32, u = 1 - t;
            const cubic = (p: number, q: number, r: number, s: number) =>
              u*u*u*p + 3*u*u*t*q + 3*u*t*t*r + t*t*t*s;
            add(cubic(x0, a, c, e), cubic(y0, b, d, f));
          }
          break;
        }
        default: throw new Error("Unsupported monogram rail " + cmd);
      }
    }
    return (fraction: number) => {
      const length = samples.at(-1)!.length * fraction;
      const n = samples.findIndex(s => s.length >= length);
      if (n === 0) return samples[0];
      const a = samples[n - 1], b = samples[n];
      const t = (length - a.length) / (b.length - a.length);
      return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) };
    };
  });
}

// The two concentric arcs open at their shared twelve o'clock seam.
const [outer, inner] = knowledge.innerRing.match(/A \d+/g)!.map(s => Number(s.slice(1)));
const [ringX, ringTop] = knowledge.innerRing.match(/\d+/g)!.map(Number);
function ringPoint(edge: number, t: number, opening: number) {
  const u = edge === 0 ? t : edge === 1 ? 1 : edge === 2 ? 1 - t : 0;
  const theta = (u - .5) * Math.PI * (2 - 1.42 * opening);
  const radius = edge === 0 ? outer : edge === 1 ? mix(outer, inner, t)
    : edge === 2 ? inner : mix(inner, outer, t);
  return {
    x: ringX - radius * Math.sin(theta),
    y: ringTop + outer + radius * Math.cos(theta) - 68 * opening,
  };
}

// A corner always maps to a chamfer, so the two rails cannot slide past one another.
function sample(part: Part) {
  const ring = part.path === knowledge.innerRing;
  const edges = rails(part);
  const { corners } = bays[part.bay];
  const samples = [];
  for (let i = 0; i < 4; i++) {
    const edge = (part.first + i) % 4;
    const index = (i * 2 + (part.opposite ? 4 : 0)) % 8;
    const a = corners[index], b = corners[index + 1], c = corners[(index + 2) % 8];
    const steps = ring ? (i % 2 ? 4 : 64) : part.path === knowledge.outerBow ? 40 : 10;
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      const pt = ring ? ringPoint(edge, t, 0) : edges[edge](t);
      // Start at the midpoint of the chamfer and include both bevel ends.
      const u = (j - 1) / (steps - 2);
      const target: Point = j === 0 ? [(a[0]+b[0])/2, (a[1]+b[1])/2]
        : [mix(b[0], c[0], u), mix(b[1], c[1], u)];
      samples.push({ x: pt.x, y: pt.y, target, edge, t });
    }
  }
  return samples;
}

export type Registration = { x: number; y: number; scale: number; compact: boolean };

function makeBeam(part: Part) {
  const points = sample(part);
  const { material, depth } = bays[part.bay];
  const dna = { ochre: "gold", clay: "clay", ivory: "cream" }[material];
  const source = part.path === technology.spineFold ? "clay-edge" : dna;
  const group = svg("g");
  const side = svg("path"), top = svg("path"), finish = svg("path");
  side.setAttribute("fill", `url(#dna-${dna}-edge)`);
  top.setAttribute("fill", `url(#dna-${source})`);
  finish.setAttribute("fill", `url(#sa-${material})`);
  finish.setAttribute("stroke", "#f7f1ea");
  finish.setAttribute("stroke-width", "2");
  group.append(side, top, finish);
  const center = (axis: 0 | 1) => points.reduce((sum, pt) => sum + pt.target[axis], 0) / points.length;
  const cx = center(0), cy = center(1);
  const originX = points.reduce((sum, pt) => sum + pt.x, 0) / points.length;
  const originY = points.reduce((sum, pt) => sum + pt.y, 0) / points.length;
  const turn = part.turn * Math.PI / 180;

  function draw(p: number, box: Registration) {
    const spread = phase(p, .12, .36) * (1 - phase(p, .45, .76));
    const rotate = phase(p, .14, .57);
    const form = phase(p, .29, .755);
    const finishT = phase(p, .32, .72);
    const angle = turn * rotate;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const dx = +((thicknessOffset.dx * box.scale) * (1 - form)).toFixed(2);
    const dy = +mix(thicknessOffset.dy * box.scale, depth, form).toFixed(2);
    const spreadScale = spread * (box.compact ? .58 : 1);
    const x0 = mix(box.x + 310 * box.scale, 500, rotate) + part.lift[0] * spreadScale;
    const travel = box.compact ? phase(p, .23, .52) : rotate;
    const y0 = mix(box.y + 235 * box.scale, 344, travel) + part.lift[1] * spreadScale;
    const radial = phase(p, .21, .57);
    const yaw = (box.compact ? .09 : .18) * spread;
    const orbit = Math.cos(yaw), arc = Math.sin(yaw);
    const opening = phase(p, .22, .54);
    const fit = 1 - (box.compact ? .22 : .19) * phase(p, .21, .405) * (1 - phase(p, .52, .75));
    const vertices = points.map(({ x, y, target, t, edge }): Point => {
      if (part.bay === "demo") {
        ({ x, y } = ringPoint(edge, t, opening));
      }
      const sx = (x - originX) * box.scale, sy = (y - originY) * box.scale;
      const vx = mix(sx * cos - sy * sin + (originX - 310) * box.scale, target[0] - cx, form) + (cx - 500) * radial;
      const vy = mix(sx * sin + sy * cos + (originY - 235) * box.scale, target[1] - cy, form) + (cy - 344) * radial;
      return [Math.round((500 + fit * (x0 - 500 + orbit * vx - arc * vy)) * 10) / 10,
        Math.round((y0 + fit * (arc * vx + orbit * vy)) * 10) / 10];
    });
    let face = "M", walls = "";
    for (let i = 0; i < vertices.length; i++) {
      const [x, y] = vertices[i], [u, v] = vertices[(i + 1) % vertices.length];
      face += `${x} ${y} `;
      if ((x - u) * dy + (v - y) * dx > 0) {
        walls += `M${x} ${y}L${u} ${v}l${dx} ${dy}L${x + dx} ${y + dy}Z`;
      }
    }
    side.setAttribute("d", walls);
    top.setAttribute("d", face + "Z");
    finish.setAttribute("d", face + "Z");
    finish.setAttribute("fill-opacity", String(finishT));
    finish.setAttribute("stroke-opacity", String(.62 * finishT + .33 * spread));
  }
  return { group, draw };
}

export function createAssembly() {
  const layer = svg("g");
  layer.classList.add("unfold-beams");
  const beams = parts.map(makeBeam);
  layer.append(...beams.map(beam => beam.group));
  return {
    layer,
    draw(p: number, box: Registration) {
      for (const beam of beams) beam.draw(p, box);
      layer.style.opacity = String(1 - phase(p, .755, .8));
    },
  };
}
