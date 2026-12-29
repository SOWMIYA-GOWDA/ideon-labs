import { studioBookingFixture } from "../../content/studioBooking";
import { phase } from "./architecturalUnfold";

type Point = readonly [number, number];
type Quad = readonly [Point, Point, Point, Point];
const svgNS = "http://www.w3.org/2000/svg";
const corners = (left: number, top: number, right: number, bottom: number): Quad => [
  [left, top], [right, top], [right, bottom], [left, bottom],
];
const lockEvent = "ideon:exhibition-lock";

// A homography preserves all four corners through CSS perspective. The input
// plane uses the monitor's own SVG viewBox units.
function projection(quad: Quad, width: number, height: number) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const determinant = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / determinant;
  const h = (dx1 * dy3 - dx3 * dy1) / determinant;
  return `matrix3d(${(x1 - x0 + g * x1) / width},${(y1 - y0 + g * y1) / width},0,${g / width},${(x3 - x0 + h * x3) / height},${(y3 - y0 + h * y3) / height},0,${h / height},0,0,1,0,${x0},${y0},0,1)`;
}

function createSurface() {
  const layer = document.createElement("div");
  layer.className = "exhibition-screen";
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  const face = document.createElementNS(svgNS, "svg");
  face.classList.add("exhibition-face");
  const material = document.createElement("div");
  material.className = "exhibition-material";
  const paper = document.createElement("div");
  paper.className = "exhibition-paper";
  const booking = document.createElement("div");
  booking.className = "exhibition-booking";
  // These few static elements are a view of the sample workflow. The actual
  // registered interface remains mounted in Projects with its own state.
  const { days, hours, occupied } = studioBookingFixture;
  const schedule = hours.map((hour, row) =>
    `<tr><th>${hour}</th>${[0, 1, 2].map(column => {
      const index = row * days.length + column;
      const reserved = occupied["02"].includes(index);
      return `<td><span class="booking-slot demo-control" data-status="${index === 7 ? "conflict" : reserved ? "reserved" : "open"}">${reserved ? "Reserved" : "Open"}</span></td>`;
    }).join("")}</tr>`,
  ).join("");
  booking.innerHTML = `<div class="preview-toolbar"><div><i></i><span>Studio Booking</span></div><span>Schedule</span></div>
    <div class="booking-preview"><div class="booking-context"><div class="booking-room"><span class="preview-eyebrow">Campus studios · 19–21 May</span>
    <span class="demo-control exhibition-booking-room">Studio 02</span></div><span class="demo-control">Reset</span></div><div class="booking-layout">
    <div class="booking-calendar"><table><caption>Room availability · Local time</caption>
    <thead><tr><th>Time</th>${days.map(day => `<th>${day}</th>`).join("")}</tr></thead><tbody>${schedule}</tbody></table></div>
    <div class="booking-summary"><p class="preview-eyebrow">Reservation summary</p>
    <svg viewBox="0 0 200 72" class="booking-plan"><path d="M18 12h164v48H18zM66 12v48m74-48v48m-74-16H18m122 0h42M88 27h29v18H88z" fill="none" stroke="#60422f" stroke-width="2" /></svg>
    <dl><div><dt>Room</dt><dd>Studio 02</dd></div><div><dt>Selected</dt><dd>Wed 20 · 14:00</dd></div></dl>
    <p class="booking-result booking-conflict"><strong>Booking conflict</strong></p><span class="demo-control booking-action-slot">Use Wed 20 · 15:00</span></div></div>
    <p class="booking-policy"><strong>Fixture check</strong> Reserved slots are predefined. A real API needs an atomic transaction and a database constraint.</p></div>`;
  paper.append(material, booking);
  layer.append(paper, face);
  const grid = booking.querySelector<HTMLElement>(".booking-layout")!;
  const summary = booking.querySelector<HTMLElement>(".booking-summary")!;
  return { layer, face, material, paper, booking, grid, summary };
}

export function createExhibitionReveal(services: HTMLElement, projects: HTMLElement) {
  const slot = services.parentElement!;
  const stage = services.querySelector<HTMLElement>(".engine-stage")!;
  const screen = stage.querySelector<SVGGElement>('[data-anim="demo-screen"]')!;
  const face = screen.querySelector<SVGRectElement>("[data-exhibition-face]")!;
  const probes = [...screen.querySelectorAll<SVGRectElement>("[data-exhibition-corner]")];
  const inner = projects.querySelector<HTMLElement>(".projects-inner")!;
  const aperture = projects.querySelector<HTMLElement>("[data-project-preview-aperture]")!;
  const outgoing = [...services.querySelectorAll<HTMLElement>(".services-copy, .services-meta, .service-index, #service-detail, .services-signature")];
  const editorial = [...projects.querySelectorAll<HTMLElement>(".projects-meta, .projects-copy, .projects-signature")];
  const index = projects.querySelector<HTMLElement>(".projects-index")!;
  const preview = projects.querySelector<HTMLElement>(".project-preview")!;
  const width = face.width.baseVal.value;
  const height = face.height.baseVal.value;
  const desktop = matchMedia("(min-width: 901px) and (pointer: fine)");
  let target: Quad;
  let source: Quad;
  let surface: ReturnType<typeof createSurface> | undefined;
  let active = false;
  let paused = false;
  let headerTop = 0;
  let rightEdge = 0;
  let bottomEdge = 0;
  let radius = "4px";
  let innerHeight = 0;
  let returnFocus: HTMLElement | SVGElement | null = null;
  let focusAnchor: HTMLElement | null = null;

  function readSource(): Quad {
    const delta = headerTop - services.getBoundingClientRect().top;
    const points = probes.map(probe => {
      const rect = probe.getBoundingClientRect();
      return [rect.x + rect.width / 2, rect.y + rect.height / 2 + delta] as const;
    });
    return [points[0], points[1], points[2], points[3]];
  }

  function suitable(quad: Quad) {
    return quad.every(([x, y]) => x >= 0 && x <= rightEdge && y >= headerTop && y <= bottomEdge)
      && Math.abs(quad[1][0] - quad[0][0]) >= 54 && Math.abs(quad[3][1] - quad[0][1]) >= 26;
  }

  function measure(header: number, contentHeight: number) {
    headerTop = header;
    bottomEdge = header + contentHeight;
    rightEdge = document.documentElement.clientWidth;
    const rect = aperture.getBoundingClientRect();
    const innerRect = inner.getBoundingClientRect();
    innerHeight = innerRect.height;
    const top = header + rect.top - innerRect.top;
    target = corners(rect.left, top, rect.right, top + rect.height);
    radius = getComputedStyle(aperture).borderTopLeftRadius;
    source = readSource();
    // Decoration and footer spacing can make either section slightly taller
    // than the viewport. Only the source face and the interactive destination
    // must fit while pinned. Any remaining footer content stays in normal flow.
    const indexRect = index.getBoundingClientRect();
    const indexBottom = header + indexRect.bottom - innerRect.top;
    const eligible = desktop.matches && suitable(source) && suitable(target)
      && indexBottom <= bottomEdge + 1 && rect.width >= 440 && rect.height >= 320;
    slot.toggleAttribute("data-exhibition-eligible", eligible);
    if (!eligible) clear();
    else if (active) projects.style.setProperty("--exhibition-inner-size", `${innerHeight}px`);
    return eligible;
  }

  function mountScreen() {
    surface ??= createSurface();
    const { layer, face: image, material } = surface;
    image.setAttribute("width", String(width));
    image.setAttribute("height", String(height));
    image.setAttribute("viewBox", `0 0 ${width} ${height}`);
    material.style.width = `${width}px`;
    material.style.height = `${height}px`;
    // Leave the support, depth and shadow in the actual engine. Preserve the
    // current animated marks on the screen, including the service demo pose.
    const copy = document.createElementNS(svgNS, "g");
    copy.style.opacity = getComputedStyle(screen).opacity;
    for (const node of [...screen.children].filter(node => !node.matches("[data-exhibition-bezel], [data-exhibition-corner]"))) {
      const clone = node.cloneNode(true) as SVGElement;
      const live = [node, ...node.querySelectorAll("[data-anim]")];
      const cloned = [clone, ...clone.querySelectorAll<SVGElement>("[data-anim]")];
      live.forEach((original, index) => {
        if (!original.hasAttribute("data-anim")) return;
        const style = getComputedStyle(original);
        for (const key of ["opacity", "transform", "stroke-dasharray", "stroke-dashoffset"]) {
          cloned[index].style.setProperty(key, style.getPropertyValue(key));
        }
      });
      copy.append(clone);
    }
    image.replaceChildren(copy);
    services.closest("main")!.append(layer);
  }

  function draw(p: number, environment: string) {
    if (!active) {
      source = readSource();
      if (!suitable(source)) return false;
      active = true;
      slot.setAttribute("data-exhibition-pinned", "");
      services.setAttribute("data-exhibiting", "");
      projects.setAttribute("data-exhibiting", "");
      projects.style.setProperty("--exhibition-inner-size", `${innerHeight}px`);
      const focused = document.activeElement;
      if ((focused instanceof HTMLElement || focused instanceof SVGElement)
        && (services.contains(focused) || projects.contains(focused))) {
        returnFocus = focused;
        focusAnchor = document.querySelector<HTMLElement>('header a[aria-label="IDEON LABS Home"]');
        focusAnchor?.focus({ preventScroll: true });
      }
      const workspace = aperture.querySelector(".preview-content-layer");
      workspace?.getAnimations().forEach(animation => animation.cancel());
    }
    // Keep Services interactive during the settled deadband and release Projects once settled.
    const shouldPause = p >= .08;
    if (shouldPause !== paused) {
      paused = shouldPause;
      stage.dispatchEvent(new CustomEvent(lockEvent, { detail: paused ? "pause" : "resume" }));
    }
    services.inert = shouldPause;
    projects.inert = p < .92;

    services.style.backgroundColor = environment;
    const copyOpacity = String(1 - phase(p, .08, .42));
    const editorialOpacity = String(phase(p, .62, .91));
    outgoing.forEach(element => { element.style.opacity = copyOpacity; });
    editorial.forEach(element => { element.style.opacity = editorialOpacity; });
    stage.style.opacity = String(1 - phase(p, .25, .58));
    index.style.opacity = String(phase(p, .77, .98));
    preview.style.opacity = String(phase(p, .75, .89));
    aperture.style.opacity = p >= .90 ? "1" : "0";

    const detached = p >= .25 && p < .92;
    screen.toggleAttribute("data-exhibition-detached", detached);
    if (!detached) {
      surface?.layer.remove();
      return true;
    }
    if (!surface?.layer.isConnected) mountScreen();
    const { face: image, material, paper, booking, grid, summary } = surface!;
    const move = phase(p, .25, .90);
    const moveCorner = (index: number): Point => {
      const [x, y] = source[index];
      return [x + (target[index][0] - x) * move, y + (target[index][1] - y) * move];
    };
    const quad: Quad = [moveCorner(0), moveCorner(1), moveCorner(2), moveCorner(3)];
    const exact = move === 1;
    const left = Math.max(quad[0][0], quad[3][0]);
    const right = Math.min(quad[1][0], quad[2][0]);
    const top = Math.max(quad[0][1], quad[1][1]);
    const bottom = Math.min(quad[2][1], quad[3][1]);
    const w = target[1][0] - target[0][0];
    const h = target[3][1] - target[0][1];
    const scale = Math.min((right - left - 2) / (w - 2), (bottom - top - 2) / (h - 2));
    const paperOpacity = phase(p, .40, .51);
    const faceReveal = phase(p, .49, .61);
    const contentReveal = phase(p, .56, .69);
    const wipe = phase(p, .90, 1);
    const transform = projection(quad, width, height);
    image.style.transform = transform;
    image.style.opacity = String(1 - faceReveal);
    material.style.transform = transform;
    material.style.opacity = String(paperOpacity);
    // Keep the paper layer's layout box fixed. Only its paint is clipped for
    // the handoff, so crossing the dock does not move a layout box in either direction.
    paper.style.clipPath = exact
      ? `inset(${top + h * wipe}px ${rightEdge - right}px ${bottomEdge - bottom}px ${left}px round ${radius})`
      : "";
    booking.style.width = `${w - 2}px`;
    booking.style.height = `${h - 2}px`;
    booking.style.transform = `translate(${left + 1}px, ${top + 1}px) scale(${scale})`;
    // Resolve the miniature before bringing the full-size type into focus.
    booking.style.opacity = String(contentReveal);
    grid.style.opacity = String(phase(p, .60, .73));
    summary.style.opacity = String(phase(p, .66, .78));
    return true;
  }

  function clear(destination?: HTMLElement) {
    if (!active) return;
    active = false;
    paused = false;
    surface?.layer.remove();
    surface?.face.replaceChildren();
    slot.removeAttribute("data-exhibition-pinned");
    screen.removeAttribute("data-exhibition-detached");
    services.removeAttribute("data-exhibiting");
    projects.removeAttribute("data-exhibiting");
    services.style.backgroundColor = "";
    projects.style.removeProperty("--exhibition-inner-size");
    [...outgoing, ...editorial, stage, index, preview, aperture].forEach(element => { element.style.opacity = ""; });
    services.inert = projects.inert = false;
    stage.dispatchEvent(new CustomEvent(lockEvent, { detail: destination === services ? "resume" : "release" }));
    if (returnFocus?.isConnected && destination?.contains(returnFocus) && document.activeElement === focusAnchor) {
      returnFocus.focus({ preventScroll: true });
    }
    focusAnchor = returnFocus = null;
  }

  function reset() {
    clear();
    slot.removeAttribute("data-exhibition-eligible");
  }

  return { measure, draw, clear, reset, aperture, inner, desktop, get active() { return active; } };
}
