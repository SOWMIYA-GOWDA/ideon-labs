import { useLayoutEffect, useRef } from "react";
import { Hero } from "../sections/Hero";
import "../styles/hero-transition.css";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};

/** A single scroll clock drives the pinned scene and its aligned gold surface. */
export function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current!;
    const stage = stageRef.current!;
    const overlay = overlayRef.current!;
    const scene = stage.querySelector<HTMLElement>(".hero-visual-transform")!;
    const copy = stage.querySelector<HTMLElement>(".hero-copy")!;
    const core = stage.querySelector<SVGCircleElement>("[data-innovation-core]")!;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0;
    let distance = 1;
    let coreX = 0;
    let coreY = 0;
    let radius = 1;
    let width = 0;
    let height = 0;

    const render = () => {
      frame = 0;
      if (media.matches) return;
      const scroll = window.scrollY;
      const p = clamp((scroll - start) / distance);
      stage.classList.toggle("is-pinned", scroll > start && scroll < start + distance);
      stage.classList.toggle("is-released", scroll >= start + distance);
      const focus = smooth((p - .15) / .20);
      const zoom = smooth((p - .35) / .40);
      const tx = (width / 2 - coreX) * focus;
      const ty = (height / 2 - coreY) * focus;
      const scale = Math.pow(8, zoom);
      scene.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      scene.style.opacity = String(1 - smooth((p - .82) / .10));
      scene.style.setProperty("--label-opacity", String(1 - smooth((p - .30) / .16)));
      copy.style.opacity = String(1 - focus);
      copy.inert = p >= .35;
      stage.style.setProperty("--stage-gold", String(smooth((p - .94) / .03)));

      const cx = coreX + tx;
      const cy = coreY + ty;
      const cover = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 4;
      const expansion = smooth((p - .72) / .22);
      const r = radius * scale * Math.pow(Math.max(1, cover / (radius * 8)), expansion);
      overlay.style.display = p > .72 && p < 1 ? "block" : "none";
      overlay.style.opacity = String(smooth((p - .72) / .04));
      overlay.style.transform = `translate(${cx - r}px, ${cy - r}px) scale(${r / 50})`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const measure = () => {
      if (media.matches) return;
      // Measure the untransformed scene, even when resizing mid-transition.
      scene.style.transform = "none";
      const sceneRect = scene.getBoundingClientRect();
      const coreRect = core.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();
      const headerHeight = document.querySelector("header")?.offsetHeight ?? 80;
      width = window.innerWidth;
      height = window.innerHeight;
      const pinTop = Math.min(headerHeight, height - stage.offsetHeight);
      distance = Math.max(1, height * (width < 768 ? .70 : 1.8));
      start = trackRect.top + window.scrollY - pinTop;
      coreX = coreRect.left + coreRect.width / 2;
      coreY = pinTop + coreRect.top - stageRect.top + coreRect.height / 2;
      radius = Math.max(1, coreRect.width / 2);
      scene.style.transformOrigin = `${coreRect.left + coreRect.width / 2 - sceneRect.left}px ${coreRect.top + coreRect.height / 2 - sceneRect.top}px`;
      track.style.setProperty("--stage-height", `${stage.offsetHeight}px`);
      track.style.setProperty("--scroll-distance", `${distance}px`);
      track.style.setProperty("--pin-top", `${pinTop}px`);
      track.classList.add("is-ready");
      schedule();
    };
    const reset = () => {
      if (media.matches) {
        track.classList.remove("is-ready");
        stage.classList.remove("is-pinned", "is-released");
        scene.style.transform = "";
        scene.style.opacity = "";
        scene.style.removeProperty("--label-opacity");
        copy.style.opacity = "";
        copy.inert = false;
        stage.style.removeProperty("--stage-gold");
        overlay.style.display = "none";
      } else {
        measure();
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    media.addEventListener("change", reset);
    reset();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", reset);
      window.cancelAnimationFrame(frame);
      track.classList.remove("is-ready");
      stage.classList.remove("is-pinned", "is-released");
      scene.style.transform = "";
      scene.style.opacity = "";
      scene.style.transformOrigin = "";
      scene.style.removeProperty("--label-opacity");
      copy.style.opacity = "";
      copy.inert = false;
      stage.style.removeProperty("--stage-gold");
      overlay.style.display = "none";
    };
  }, []);

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-light text-text">
      <div className="hero-scroll-track" ref={trackRef}>
        <div className="hero-sticky-stage" ref={stageRef}>
          <Hero />
        </div>
        <div className="hero-core-transition" ref={overlayRef} aria-hidden="true" />
      </div>
      <section className="blank-destination" />
    </main>
  );
}
