import { useEffect, useRef, useState, type CSSProperties } from "react";
import "../../styles/hero-journey.css";

const FACILITY_SCENES = [
  { id: 1, label: "Glass Atelier" },
  { id: 2, label: "Research & Design Workspace" },
  { id: 3, label: "Prototyping Workshop" },
  { id: 4, label: "Project Showcase Gallery" },
  { id: 5, label: "Daylight Innovation Atrium" },
] as const;

/**
 * Hybrid 2.5D Photorealistic + Transparent WebGL Studio Hero
 * pairing progressive photographic depth with the 5-stage Evolution of an Idea
 * centerpiece and text-only storytelling beats (Scenes 02–05).
 */
export function HeroJourney() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const controller = useRef<{ dispose: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const node = host.current!;
    const rootEl = node.closest<HTMLElement>(".hero-section") ?? node.parentElement!;

    // Preload upcoming AVIF/WebP scene plates smoothly after initial mount
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const preloadTimer = window.setTimeout(() => {
      for (const s of FACILITY_SCENES) {
        if (s.id === 1) continue;
        const img = new Image();
        img.decoding = "async";
        img.src = `/assets/hero/scene-0${s.id}${isDesktop ? "" : "-sm"}.avif`;
      }
    }, 180);

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { createStudioHeroScene } = await import("./studioScene");
          if (cancelled) return;
          controller.current = await createStudioHeroScene(node, rootEl, (value) => {
            if (!cancelled) setReady(value);
          });
          if (cancelled) controller.current?.dispose();
        } catch (error) {
          node.dataset.error = error instanceof Error ? error.message : "WebGL unavailable";
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
      observer.disconnect();
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  return (
    <>
      <div className={`canyon-environment ${ready ? "is-rendered" : ""}`} aria-hidden="true">
        {/* Layer 1: Progressive 2.5D Photorealistic Innovation Facility Plates */}
        <div className="studio-photo-stack">
          {FACILITY_SCENES.map((s) => (
            <picture key={s.id} className={`studio-plate studio-plate-${s.id}`}>
              <source
                media="(min-width: 768px)"
                srcSet={`/assets/hero/scene-0${s.id}.avif`}
                type="image/avif"
              />
              <source
                media="(min-width: 768px)"
                srcSet={`/assets/hero/scene-0${s.id}.webp`}
                type="image/webp"
              />
              <source
                srcSet={`/assets/hero/scene-0${s.id}-sm.avif`}
                type="image/avif"
              />
              <img
                src={`/assets/hero/scene-0${s.id}-sm.webp`}
                alt=""
                loading={s.id === 1 ? "eager" : "lazy"}
                fetchPriority={s.id === 1 ? "high" : "auto"}
                decoding={s.id === 1 ? "sync" : "async"}
              />
            </picture>
          ))}
        </div>

        {/* Layer 2: Foreground Architectural Glass-Mullion Depth Occlusion & Natural Sunlight Alignment */}
        <div className="studio-fg-occlusion">
          <div className="studio-fg-mullion left" />
          <div className="studio-fg-mullion right" />
        </div>
        <div className="studio-sunlight-beam" />

        {/* Fallback spark visible briefly before WebGL or if WebGL unavailable */}
        <div className="canyon-fallback">
          <div className="canyon-fallback-spark" />
        </div>

        {/* Layer 3: Transparent Real-Time Three.js Central Prototype */}
        <div className="canyon-canvas" ref={host} />

        {/* Layer 4: Subtle Readability Scrim & Seamless Daylight Atrium -> What We Do Transition */}
        <div className="canyon-vignette" />
        <div className="studio-atrium-bloom" />
        <span className="canyon-portal-anchor" data-innovation-core />
      </div>

      {/* Layer 5: Sequential Story Beats 02–05 (only one visible at a time) */}
      <div className="story-stage">
        <div className="story-scene story-scene-2" data-scene="2">
          <h2 className="story-headline">
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 0 } as CSSProperties}>
                Curiosity becomes
              </span>
            </span>
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 1 } as CSSProperties}>
                <em className="story-italic">discovery.</em>
              </span>
            </span>
          </h2>
          <p className="story-support">Explore. Research. Imagine.</p>
        </div>

        <div className="story-scene story-scene-3" data-scene="3">
          <h2 className="story-headline">
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 0 } as CSSProperties}>
                Knowledge
              </span>
            </span>
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 1 } as CSSProperties}>
                becomes <em className="story-italic">creation.</em>
              </span>
            </span>
          </h2>
          <p className="story-support">Engineering ideas into working solutions.</p>
        </div>

        <div className="story-scene story-scene-4" data-scene="4">
          <h2 className="story-headline">
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 0 } as CSSProperties}>
                Ambition becomes
              </span>
            </span>
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 1 } as CSSProperties}>
                <em className="story-italic">achievement.</em>
              </span>
            </span>
          </h2>
          <p className="story-support">Real projects. Meaningful innovation.</p>
        </div>

        <div className="story-scene story-scene-5" data-scene="5">
          <h2 className="story-headline">
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 0 } as CSSProperties}>
                Ideas become
              </span>
            </span>
            <span className="story-line-mask">
              <span className="story-line" style={{ "--line": 1 } as CSSProperties}>
                <em className="story-italic">reality.</em>
              </span>
            </span>
          </h2>
          <p className="story-support story-brand-tag">IDEON LABS</p>
        </div>
      </div>
    </>
  );
}
