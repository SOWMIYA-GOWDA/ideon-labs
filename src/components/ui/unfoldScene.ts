import { createAssembly, phase, type Registration } from "./architecturalUnfold";

// No clock or listeners. Home owns progress, including the two endpoints.
export function createUnfold(about: HTMLElement, services: HTMLElement) {
  const slot = services.parentElement!;
  const foldSlot = about.parentElement!;
  const dna = about.querySelector<HTMLElement>(".innovation-dna")!;
  const art = services.querySelector<SVGSVGElement>(".service-architecture")!;
  let assembly: ReturnType<typeof createAssembly> | undefined;
  let box: Registration;
  let rise = 0;
  let active = false;

  function clear() {
    if (!active) return;
    active = false;
    assembly?.layer.remove();
    foldSlot.classList.remove("is-unfolding");
    slot.classList.remove("is-unfolding");
    about.removeAttribute("style");
    services.removeAttribute("style");
    services.inert = false;
  }

  function measure(contentHeight: number, overflow: number, compact: boolean) {
    // Use the settled sculpture box even before the one-time About reveal.
    const col = dna.parentElement!;
    col.classList.add("measure-sculpture");
    const source = dna.getBoundingClientRect();
    const target = art.getBoundingClientRect();
    const a = about.getBoundingClientRect();
    const s = services.getBoundingClientRect();
    col.classList.remove("measure-sculpture");
    const unit = target.width / art.viewBox.baseVal.width;
    const top = target.top - s.top;
    rise = compact ? Math.max(0, top + target.height - contentHeight + 48) : 0;
    box = {
      compact,
      x: (source.left - target.left) / unit,
      y: (source.top - a.top - overflow - top + rise) / unit,
      scale: source.width / dna.querySelector("svg")!.viewBox.baseVal.width / unit,
    };
    const rest = Math.round(contentHeight * .12);
    const distance = Math.round(contentHeight * (compact ? 1.25 : 1.45));
    foldSlot.style.setProperty("--about-rest", rest + "px");
    foldSlot.style.setProperty("--about-overflow", overflow + "px");
    foldSlot.style.setProperty("--about-size", a.height + "px");
    slot.style.setProperty("--services-size", s.height + "px");
    slot.style.setProperty("--unfold-spacer", distance - contentHeight + "px");
    return { rest, distance };
  }

  function draw(p: number) {
    if (!active) {
      active = true;
      foldSlot.classList.add("is-unfolding");
      slot.classList.add("is-unfolding");
      services.inert = true;
    }
    const out = about.style;
    const incoming = services.style;
    out.setProperty("--copy", String(1 - phase(p, .17, .385)));
    out.setProperty("--light", String(1 + .13 * phase(p, 0, .085) * (1 - phase(p, .085, .12))));
    out.setProperty("--locks", String(1 - phase(p, .04, .12)));
    out.setProperty("--sculpture", p < .12 ? "1" : "0");
    incoming.setProperty("--copy", String(phase(p, .403, .565)));
    incoming.setProperty("--index", String(phase(p, .54, .75)));
    incoming.setProperty("--rows", String(phase(p, .6, .96)));
    incoming.setProperty("--detail", String(phase(p, box.compact ? .96 : .8, 1)));
    incoming.setProperty("--rise", -rise * (1 - phase(p, .87, .995)) + "px");
    incoming.setProperty("--base", String(phase(p, .36, .59)));
    incoming.setProperty("--seat", String(phase(p, .46, .78)));
    incoming.setProperty("--plates", String(phase(p, .745, .755)));
    incoming.setProperty("--artifacts", String(phase(p, .8, .94)));
    incoming.setProperty("--selected", String(phase(p, .91, .99)));

    if (p >= .12 && p < .8) {
      assembly ??= createAssembly();
      if (!assembly.layer.parentNode) art.append(assembly.layer);
      assembly.draw(p, box);
    } else {
      assembly?.layer.remove();
    }
  }

  function reset() {
    clear();
    for (const key of ["--about-rest", "--about-overflow", "--about-size"]) foldSlot.style.removeProperty(key);
    slot.style.removeProperty("--services-size");
    slot.style.removeProperty("--unfold-spacer");
  }

  return { measure, draw, clear, reset };
}
