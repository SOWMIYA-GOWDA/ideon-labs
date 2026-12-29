import { useLayoutEffect, useRef } from "react";
import { heroProgress } from "../components/hero/heroProgress";
import { InnovationFold } from "../components/ui/InnovationFold";
import { phase } from "../components/ui/architecturalUnfold";
import { createExhibitionReveal } from "../components/ui/exhibitionReveal";
import { createUnfold } from "../components/ui/unfoldScene";
import { About } from "../sections/About";
import { Hero } from "../sections/Hero";
import { HowItWorks } from "../sections/HowItWorks";
import { Projects } from "../sections/Projects";
import { Services } from "../sections/Services";
import { WhatWeDo } from "../sections/WhatWeDo";
import "../styles/about-transition.css";
import "../styles/exhibition-reveal.css";
import {
  applyHeaderThemeVars,
  clearHeaderThemeVars,
  HEADER_THEMES,
  interpolateHeaderTheme,
  resolveStaticHeaderTheme,
} from "../styles/headerThemes";
import "../styles/hero-transition.css";
import "../styles/unfold.css";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};

/**
 * Single unified scroll-progress coordinator driving:
 *  1) Hero -> WhatWeDo Circular Portal Reveal  [heroStart .. heroStart + heroDistance]
 *  2) Settled WhatWeDo dwell
 *  3) WhatWeDo -> About Innovation Fold       [foldStart .. foldStart + foldDistance]
 *  4) Natural About overflow and settled reading interval
 *  5) About -> Services Architectural Unfold [unfoldStart .. servicesY]
 *  6) Settled Services and optional Exhibition Reveal [exhibitionStart .. projectsY]
 * Non-overlapping ranges, 0 React state updates per scroll frame, full reverse support.
 */
export function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portalSlotRef = useRef<HTMLDivElement>(null);
  const foldSlotRef = useRef<HTMLDivElement>(null);
  const servicesSlotRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const foldOverlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current!;
    const stage = stageRef.current!;
    const portalSlot = portalSlotRef.current!;
    const foldSlot = foldSlotRef.current!;
    const ring = ringRef.current!;
    const foldOverlay = foldOverlayRef.current!;
    const whatWeDo = portalSlot.querySelector<HTMLElement>("#what-we-do")!;
    const about = foldSlot.querySelector<HTMLElement>("#about")!;
    const services = servicesSlotRef.current!.querySelector<HTMLElement>("#services")!;
    const journey = journeyRef.current!;
    const projects = projectsRef.current!;
    const unfold = createUnfold(about, services);
    const exhibition = createExhibitionReveal(services, projects);
    let unfoldStart = 0;
    let servicesY = 1;
    let projectsY = Number.POSITIVE_INFINITY;
    let exhibitionStart = Number.POSITIVE_INFINITY;
    let exhibitionDistance = 0;
    let lastExhibitionProgress = 0;
    let exhibitionBackground = "";
    let pendingHistoryAnchor: string | null = null;
    const aboutDna = about.querySelector<HTMLElement>(".innovation-dna")!;
    const scene = stage.querySelector<HTMLElement>(".hero-visual-transform")!;
    const copy = stage.querySelector<HTMLElement>(".hero-copy")!;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector("header");

    // Fold SVG elements cached once (zero per-frame querySelector)
    const foldShadowBand = foldOverlay.querySelector<SVGPathElement>(".fold-shadow-band")!;
    const foldFlapShape = foldOverlay.querySelector<SVGPathElement>(".fold-flap-shape")!;
    const foldCreaseRim = foldOverlay.querySelector<SVGPathElement>(".fold-crease-rim")!;
    const foldIdeonSvg = foldOverlay.querySelector<SVGSVGElement>(".fold-ideon-svg")!;
    const foldDnaStage = foldOverlay.querySelector<HTMLElement>(".fold-dna-stage")!;
    const foldPlinth = foldOverlay.querySelector<SVGEllipseElement>(".fold-dna-plinth")!;
    const foldKnowledge = foldOverlay.querySelector<SVGGElement>(".fold-strand-knowledge")!;
    const foldTech = foldOverlay.querySelector<SVGGElement>(".fold-strand-technology")!;
    const foldIdeas = foldOverlay.querySelector<SVGGElement>(".fold-strand-ideas")!;
    const foldLockPatches = Array.from(foldOverlay.querySelectorAll<SVGGElement>(".fold-lock-patches"));

    let frame = 0;
    let width = 0;
    let height = 0;
    let portalTop = 64;

    // Range 1: Hero Transition
    let heroStart = 0;
    let heroDistance = 1;
    let whatWeDoHeight = 0;

    // Range 2: Innovation Fold
    let foldStart = 1;
    let foldDistance = 1;
    let foldOutgoingTop = 64;
    let foldSpacer = 0;
    let aboutHeight = 0;
    let dnaLeft = 0;
    let dnaTopRel = 0;
    let dnaWidth = 540;
    let dnaHeight = 410;
    type SectionHref = "#home" | "#about" | "#services" | "#projects" | "#how-it-works";
    let lastSectionHref: "" | SectionHref = "";

    const emitSection = (href: SectionHref) => {
      if (href === lastSectionHref) return;
      lastSectionHref = href;
      window.dispatchEvent(new CustomEvent("ideon:section-change", { detail: href }));
    };

    const syncReducedMotionHeader = () => {
      const headerHeight = Math.round(header?.getBoundingClientRect().height ?? 64);
      const triggerY = headerHeight + 24;
      const aboutRect = about.getBoundingClientRect();
      const whatWeDoRect = whatWeDo.getBoundingClientRect();
      if (journey.getBoundingClientRect().top <= triggerY) {
        applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("howItWorks"));
        emitSection("#how-it-works");
      } else if (projects.getBoundingClientRect().top <= triggerY) {
        applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("projects"));
        emitSection("#projects");
      } else if (services.getBoundingClientRect().top <= triggerY) {
        applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("services"));
        emitSection("#services");
      } else if (aboutRect.top <= triggerY) {
        applyHeaderThemeVars(
          document.documentElement,
          resolveStaticHeaderTheme("about")
        );
        emitSection("#about");
      } else if (whatWeDoRect.top <= triggerY) {
        document.documentElement.classList.remove("is-hero-header");
        if (header) header.style.backgroundColor = "";
        applyHeaderThemeVars(
          document.documentElement,
          resolveStaticHeaderTheme("whatWeDo")
        );
        emitSection("#home");
      } else {
        document.documentElement.classList.add("is-hero-header");
        if (header) header.style.backgroundColor = "transparent";
        applyHeaderThemeVars(
          document.documentElement,
          resolveStaticHeaderTheme("about")
        );
        emitSection("#home");
      }
    };

    const clearPortal = (preserveShared = false) => {
      whatWeDo.classList.remove("is-portal-pinned");
      whatWeDo.style.removeProperty("--portal-top");
      whatWeDo.style.transform = "";
      whatWeDo.style.opacity = "";
      if (!preserveShared) {
        whatWeDo.style.clipPath = "";
        whatWeDo.style.maskImage = "";
        whatWeDo.style.webkitMaskImage = "";
        whatWeDo.inert = false;
        portalSlot.style.height = "";
      }
      // The decorative layers are hidden by CSS outside their active ranges.
      if (ring.hasAttribute("style")) ring.removeAttribute("style");
    };

    const clearFold = (preserveShared = false) => {
      whatWeDo.classList.remove("is-fold-outgoing");
      whatWeDo.style.filter = "";
      whatWeDo.style.removeProperty("--fold-outgoing-top");
      about.classList.remove("is-fold-incoming");
      about.style.removeProperty("--fold-top");
      about.style.opacity = "";
      about.style.removeProperty("--about-fold-reveal");
      about.style.removeProperty("--about-fold-shift");
      about.style.removeProperty("--about-dna-settled");
      about.inert = false;
      if (!preserveShared) {
        whatWeDo.style.clipPath = "";
        whatWeDo.style.maskImage = "";
        whatWeDo.style.webkitMaskImage = "";
        whatWeDo.inert = false;
        portalSlot.style.height = "";
      }
      foldSlot.style.height = "";
      if (foldOverlay.style.display === "block") {
        foldOverlay.removeAttribute("style");
        for (const layer of [foldIdeonSvg, foldDnaStage, foldKnowledge, foldTech, foldIdeas, foldPlinth, ...foldLockPatches]) {
          layer.removeAttribute("style");
        }
      }
    };

    const sectionTarget = (hash: string) => hash === "#home" ? 0
      : hash === "#what-we-do" ? heroStart + heroDistance
      : hash === "#about" ? foldStart + foldDistance
      : hash === "#services" ? servicesY
      : hash === "#how-it-works" ? journey.getBoundingClientRect().top + window.scrollY - portalTop
      : hash === "#projects" ? projectsY : undefined;

    const render = () => {
      frame = 0;
      if (pendingHistoryAnchor) {
        const target = pendingHistoryAnchor;
        pendingHistoryAnchor = null;
        const position = sectionTarget(target);
        if (!media.matches && window.location.hash === target && position !== undefined) {
          window.scrollTo({ top: position, behavior: "instant" });
        }
      }
      if (media.matches) {
        syncReducedMotionHeader();
        return;
      }

      const scroll = window.scrollY;
      const heroReleaseY = heroStart + heroDistance;
      const foldReleaseY = foldStart + foldDistance;

      // Compute mutually exclusive active states before mutating or cleaning up shared properties
      const p = clamp((scroll - heroStart) / heroDistance);
      heroProgress.value = p;
      const heroReleased = scroll >= heroReleaseY - 0.5;
      const heroActive = scroll > heroStart && !heroReleased;
      const portalActive = heroActive && p > 0.905;
      const foldActive = heroReleased && scroll > foldStart && scroll < foldReleaseY - 0.5;
      const foldP = clamp((scroll - foldStart) / foldDistance);
      const unfoldActive = scroll > unfoldStart && scroll < servicesY - .5;
      const unfolded = scroll >= servicesY - .5;
      const unfoldP = clamp((scroll - unfoldStart) / (servicesY - unfoldStart));
      const exhibitionActive = unfolded && exhibitionDistance > 0 && scroll > exhibitionStart && scroll < projectsY - .5;
      const exhibitionP = exhibitionActive ? clamp((scroll - exhibitionStart) / exhibitionDistance) : 0;

      // Exhibition shares Services with Unfold. Release it before Unfold paints.
      if (!exhibitionActive) {
        const settled = unfolded ? (scroll >= projectsY - .5 ? projects : services) : undefined;
        exhibition.clear(settled);
        if (exhibitionBackground && header) header.style.backgroundColor = "";
        exhibitionBackground = "";
      }

      // Release the outgoing About before Fold can claim it on a large reverse jump.
      if (!unfoldActive) unfold.clear();

      // Synchronize floating header overlay seamlessly with Daylight Atrium -> #D49E52 bloom
      if (!heroReleased) {
        const headerT = smooth((p - 0.86) / 0.08);
        const headerBgT = smooth((p - 0.895) / 0.045);
        const headerVars =
          headerT <= 0
            ? resolveStaticHeaderTheme("about")
            : interpolateHeaderTheme(
                HEADER_THEMES.about,
                HEADER_THEMES.whatWeDo,
                headerT
              );
        document.documentElement.classList.toggle("is-hero-header", headerBgT < 0.04);
        if (header) {
          header.style.backgroundColor =
            headerBgT <= 0.01 ? "transparent" : `rgba(212, 158, 82, ${headerBgT.toFixed(3)})`;
        }
        applyHeaderThemeVars(document.documentElement, headerVars);
        emitSection("#home");
      } else if (scroll <= foldStart) {
        document.documentElement.classList.remove("is-hero-header");
        if (header) header.style.backgroundColor = "";
        applyHeaderThemeVars(
          document.documentElement,
          resolveStaticHeaderTheme("whatWeDo")
        );
        emitSection("#home");
      } else if (scroll < foldReleaseY - 0.5) {
        document.documentElement.classList.remove("is-hero-header");
        if (header) header.style.backgroundColor = "";
        const headerT = smooth((foldP - 0.12) / 0.70);
        const headerVars =
          headerT <= 0
            ? resolveStaticHeaderTheme("whatWeDo")
            : headerT >= 1
              ? resolveStaticHeaderTheme("about")
              : interpolateHeaderTheme(
                  HEADER_THEMES.whatWeDo,
                  HEADER_THEMES.about,
                  headerT
                );
        applyHeaderThemeVars(document.documentElement, headerVars);
        emitSection(foldP >= 0.52 ? "#about" : "#home");
      } else if (exhibitionActive) {
        const palette = interpolateHeaderTheme(HEADER_THEMES.services, HEADER_THEMES.projects, phase(exhibitionP, .30, .82));
        // These two themes share their ink and accents. Scope changing paper
        // color to the header and scene instead of invalidating the entire tree.
        if (!exhibitionBackground) applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("services"));
        exhibitionBackground = palette.bg;
        if (header) header.style.backgroundColor = exhibitionBackground;
        emitSection(exhibitionP >= .76 ? "#projects" : "#services");
      } else if (unfolded && scroll >= projectsY - 1 && journey.getBoundingClientRect().top <= portalTop + 24) {
        applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("howItWorks"));
        emitSection("#how-it-works");
      } else if (unfolded && scroll >= projectsY - 1) {
        applyHeaderThemeVars(document.documentElement, resolveStaticHeaderTheme("projects"));
        emitSection("#projects");
      } else {
        const environment = phase(unfoldP, .32, .55);
        const palette = unfolded || environment === 1
          ? resolveStaticHeaderTheme("services")
          : environment === 0
            ? resolveStaticHeaderTheme("about")
            : interpolateHeaderTheme(HEADER_THEMES.about, HEADER_THEMES.services, environment);
        applyHeaderThemeVars(document.documentElement, palette);
        emitSection(unfoldP >= .5 ? "#services" : "#about");
      }

      // -----------------------------------------------------------------------
      // RANGE 1: HERO CIRCULAR PORTAL [heroStart .. heroReleaseY]
      // -----------------------------------------------------------------------
      stage.classList.toggle("is-pinned", heroActive);
      stage.classList.toggle("is-released", heroReleased);

      // Soft feathered optical emergence directly over exact #D49E52 What We Do canvas color
      scene.style.transform = "none";
      scene.style.opacity = "1";
      scene.inert = p >= 0.92;
      scene.style.removeProperty("--label-opacity");
      copy.style.opacity = "";
      copy.inert = p >= 0.20;

      if (portalActive) {
        const openT = smooth((p - 0.905) / 0.085);

        if (!portalSlot.style.height && whatWeDoHeight > 0) {
          portalSlot.style.height = `calc(${whatWeDoHeight}px + var(--wwd-rest, 0px))`;
        }
        whatWeDo.classList.add("is-portal-pinned");
        whatWeDo.style.setProperty("--portal-top", `${portalTop}px`);

        if (openT >= 0.99) {
          whatWeDo.style.clipPath = "none";
          whatWeDo.style.maskImage = "none";
          whatWeDo.style.webkitMaskImage = "none";
        } else {
          // Soft wide-feathered radial light dissolve (no hard circle cut or white outline)
          const innerStop = (-20 + openT * 115).toFixed(1);
          const outerStop = (18 + openT * 122).toFixed(1);
          const maskGrad = `radial-gradient(circle at 50% 44%, #000 ${innerStop}%, rgba(0, 0, 0, 0.45) ${((Number(innerStop) + Number(outerStop)) * 0.5).toFixed(1)}%, transparent ${outerStop}%)`;
          whatWeDo.style.clipPath = "none";
          whatWeDo.style.maskImage = maskGrad;
          whatWeDo.style.webkitMaskImage = maskGrad;
        }

        const innerScale = 1.028 - 0.028 * openT;
        whatWeDo.style.transform = innerScale > 1.0005 ? `scale(${innerScale.toFixed(4)})` : "";
        whatWeDo.style.opacity = String(smooth((p - 0.905) / 0.055));
        whatWeDo.setAttribute("data-visible", "");
        whatWeDo.inert = p < 0.955;

        if (ring.style.display !== "none") ring.style.display = "none";
      } else {
        clearPortal(foldActive);
      }

      // -----------------------------------------------------------------------
      // RANGE 2: THE INNOVATION FOLD [foldStart .. foldReleaseY]
      // -----------------------------------------------------------------------
      if (foldActive) {

        // Hold document scroll height steady while pinning outgoing WhatWeDo & incoming About
        if (whatWeDoHeight > 0) portalSlot.style.height = `calc(${whatWeDoHeight}px + var(--wwd-rest, 0px))`;
        if (aboutHeight > 0) foldSlot.style.height = `calc(${foldSpacer + aboutHeight}px + var(--about-rest))`;

        // Phase 01 (0–12%): Subtle dimensional tension at lower edge before fold lifts
        const prepT = smooth(foldP / 0.12);
        // Phase 02–03 (12–74%): Golden surface folds upward along curved horizon
        const foldT = smooth((foldP - 0.12) / 0.62);
        const curveFactor = Math.sin(Math.PI * clamp((foldP - 0.05) / 0.72));

        // Normalized 1000x600 SVG fold coordinates across the content viewport
        const creaseY = 600 * (1 - foldT) - 18 * prepT * (1 - foldT);
        const archLift = 86 * curveFactor + 18 * prepT * (1 - foldT);
        const flapHeight = (128 * smooth((foldP - 0.06) / 0.24)) * (1 - smooth((foldP - 0.68) / 0.18)) + 26 * curveFactor;
        const flapTopY = creaseY - flapHeight;

        // Map viewport fold crease into WhatWeDo's own box coordinates (handles taller WhatWeDo on mobile)
        const contentH = Math.max(1, height - portalTop);
        const wwdH = Math.max(contentH, whatWeDoHeight);
        const viewportCreasePx = (creaseY / 600) * contentH;
        const wwdOffsetPx = portalTop - foldOutgoingTop;
        const pts: string[] = ["0% 0%", "100% 0%"];
        const edgePct = (((wwdOffsetPx + viewportCreasePx) / wwdH) * 100).toFixed(2);
        pts.push(`100% ${edgePct}%`);
        for (let i = 8; i >= 0; i--) {
          const u = i / 8;
          const px = (u * 100).toFixed(2);
          const archPx = ((archLift * 4 * u * (1 - u)) / 600) * contentH;
          const pyPct = (((wwdOffsetPx + viewportCreasePx - archPx) / wwdH) * 100).toFixed(2);
          pts.push(`${px}% ${pyPct}%`);
        }

        whatWeDo.classList.add("is-fold-outgoing");
        whatWeDo.style.setProperty("--fold-outgoing-top", `${foldOutgoingTop}px`);
        whatWeDo.style.clipPath = foldT >= 0.995 ? "inset(0 0 100% 0)" : `polygon(${pts.join(", ")})`;
        whatWeDo.style.filter = foldP > 0.04 ? `brightness(${1 - 0.08 * foldT})` : "";
        whatWeDo.inert = foldP > 0.08;

        // Incoming real About section revealed directly beneath the fold
        const aboutReveal = smooth((foldP - 0.22) / 0.44);
        const aboutShift = (1 - smooth((foldP - 0.22) / 0.50)) * 22;
        about.classList.add("is-fold-incoming");
        about.style.setProperty("--fold-top", `${portalTop}px`);
        about.style.setProperty("--about-fold-reveal", String(aboutReveal));
        about.style.setProperty("--about-fold-shift", `${aboutShift}px`);
        about.style.setProperty("--about-dna-settled", foldP >= 0.93 ? "1" : "0");
        about.inert = foldP < 0.90;

        // Update curved SVG golden fold sheet + engraved IDEON wordmark
        foldOverlay.style.display = "block";
        foldOverlay.style.setProperty("--fold-top", `${portalTop}px`);
        foldOverlay.style.setProperty("--fold-dna-left", `${dnaLeft}px`);
        foldOverlay.style.setProperty("--fold-dna-top", `${dnaTopRel}px`);
        foldOverlay.style.setProperty("--fold-dna-width", `${dnaWidth}px`);
        foldOverlay.style.setProperty("--fold-dna-height", `${dnaHeight}px`);
        foldOverlay.style.opacity = String(smooth(foldP / 0.06));

        const midY = creaseY - archLift;
        const flapMidY = flapTopY - archLift * 0.65;
        const shadowDepth = 64 * (1 - foldT * 0.6) + 18;

        foldCreaseRim.setAttribute("d", `M 0 ${creaseY} Q 500 ${midY} 1000 ${creaseY}`);
        foldFlapShape.setAttribute(
          "d",
          `M 0 ${creaseY} Q 500 ${midY} 1000 ${creaseY} L 1000 ${flapTopY} Q 500 ${flapMidY} 0 ${flapTopY} Z`,
        );
        foldShadowBand.setAttribute(
          "d",
          `M 0 ${creaseY} Q 500 ${midY} 1000 ${creaseY} L 1000 ${creaseY + shadowDepth} Q 500 ${midY + shadowDepth} 0 ${creaseY + shadowDepth} Z`,
        );

        // Engraved IDEON sits inside the curved golden fold with clean aspect-locked typography
        const ideonCenterY = (creaseY + flapTopY) * 0.5 - archLift * 0.42;
        const ideonTopPx = (ideonCenterY / 600) * contentH;
        const ideonScaleY = clamp(flapHeight / 108) * (1 - smooth((foldP - 0.56) / 0.16));
        const ideonOpacity = smooth((foldP - 0.10) / 0.14) * (1 - smooth((foldP - 0.52) / 0.18));
        foldIdeonSvg.style.opacity = String(Math.max(0, ideonOpacity));
        foldIdeonSvg.style.transform = `translate3d(0, ${ideonTopPx.toFixed(1)}px, 0) translateY(-50%) scaleY(${Math.max(0.18, ideonScaleY).toFixed(3)})`;

        // Phase 03–04 (32–95%): Three material ribbons emerge from the fold and construct the IDEON monogram
        const reconT = smooth((foldP - 0.32) / 0.60);
        const strandFade = smooth((foldP - 0.30) / 0.14);
        const stageVisible = foldP >= 0.30 && foldP < 0.95;

        foldDnaStage.style.opacity = stageVisible ? String(strandFade) : "0";

        if (stageVisible) {
          const inv = 1 - reconT;
          // Fold lip vertical offset relative to the settled monogram box
          const foldScreenY = (creaseY / 600) * contentH;
          const originPullY = Math.min(-40, foldScreenY - dnaTopRel - 120);

          // 03 Knowledge (Warm Cream D-bow + O-ring) unfolds from the cream highlight crease
          foldKnowledge.style.opacity = String(smooth((reconT - 0.0) / 0.32));
          foldKnowledge.style.transform = `translate(${(-42 * inv).toFixed(1)}px, ${(originPullY * 0.48 * inv).toFixed(1)}px) scale(${(0.76 + 0.24 * reconT).toFixed(3)})`;

          // 02 Technology (Terracotta E-ribbon) unfolds horizontally from the shaded terracotta fold underside
          foldTech.style.opacity = String(smooth((reconT - 0.08) / 0.34));
          foldTech.style.transform = `translate(${(-78 * inv).toFixed(1)}px, ${(originPullY * 0.35 * inv).toFixed(1)}px) scale(${(0.72 + 0.28 * reconT).toFixed(3)}, ${(0.84 + 0.16 * reconT).toFixed(3)})`;

          // 01 Ideas (Golden Ochre I-pillar + N-vault) reconstructs directly from the golden IDEON fold crest
          foldIdeas.style.opacity = String(smooth((reconT - 0.04) / 0.30));
          foldIdeas.style.transform = `translate(${(26 * inv).toFixed(1)}px, ${(originPullY * 0.65 * inv).toFixed(1)}px) scale(${(0.80 + 0.20 * reconT).toFixed(3)})`;

          const lockOpacity = String(smooth((reconT - 0.72) / 0.26));
          for (const patch of foldLockPatches) {
            patch.style.opacity = lockOpacity;
          }
          foldPlinth.style.opacity = String(smooth((reconT - 0.68) / 0.30));
        }
      } else {
        clearFold(portalActive);
      }

      // Range 3 owns About and Services only after both earlier owners release.
      if (unfoldActive) unfold.draw(unfoldP);
      if (exhibitionActive) {
        lastExhibitionProgress = exhibitionP;
        if (!exhibition.draw(exhibitionP, exhibitionBackground)) {
          exhibition.reset();
          exhibitionDistance = 0;
          exhibitionStart = Number.POSITIVE_INFINITY;
          exhibitionBackground = "";
          if (header) header.style.backgroundColor = "";
          emitSection("#services");
        }
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const measure = () => {
      if (media.matches) {
        syncReducedMotionHeader();
        return;
      }

      // Temporarily reset pinned classes only if needed to get true untransformed layout metrics
      const previousStart = exhibitionStart;
      const previousEnd = projectsY;
      const previousProgress = exhibition.active ? lastExhibitionProgress : null;
      const wasFoldOut = whatWeDo.classList.contains("is-fold-outgoing");
      const wasFoldIn = about.classList.contains("is-fold-incoming");
      const wasPortal = whatWeDo.classList.contains("is-portal-pinned");
      const wasUnfold = foldSlot.classList.contains("is-unfolding");
      if (wasUnfold) unfold.clear();
      if (wasFoldOut || wasFoldIn) clearFold();
      // Leaving the scale on an unpinned section widens the mobile document
      // and inflates window.innerHeight while computing both scroll ranges.
      if (wasPortal) clearPortal();

      scene.style.transform = "none";
      const trackRect = track.getBoundingClientRect();
      const headerHeight = Math.round(header?.getBoundingClientRect().height ?? 64);

      width = window.innerWidth;
      height = window.innerHeight;
      portalTop = headerHeight;
      // Fullscreen Hero sits behind the sticky header from y = 0 to 100dvh.
      const heroOverflow = Math.max(0, stage.offsetHeight - height);
      heroDistance = Math.max(stage.offsetHeight, Math.round(height * (width < 768 ? 2.4 : 3.2)));
      heroStart = Math.max(0, Math.round(trackRect.top + window.scrollY)) + heroOverflow;

      track.style.setProperty("--stage-height", `${stage.offsetHeight}px`);
      track.style.setProperty("--scroll-distance", `${heroDistance + heroOverflow + portalTop}px`);
      track.style.setProperty("--pin-top", `${-heroOverflow}px`);
      track.classList.add("is-ready");

      whatWeDoHeight = whatWeDo.offsetHeight;
      aboutHeight = about.offsetHeight;

      // Measure settled InnovationDNA screen box relative to About top (= portalTop when settled)
      const aboutRect = about.getBoundingClientRect();
      const dnaRect = aboutDna.getBoundingClientRect();
      dnaLeft = Math.round(dnaRect.left);
      dnaTopRel = Math.round(dnaRect.top - aboutRect.top);
      dnaWidth = Math.round(dnaRect.width);
      dnaHeight = Math.round(dnaRect.height);

      // Fold starts after What We Do's overflow and a settled reading/interaction dwell
      const contentViewport = Math.max(1, height - portalTop);
      const wwdOverflow = Math.max(0, whatWeDoHeight - contentViewport);
      const wwdRest = Math.round(contentViewport * 0.28);
      portalSlot.style.setProperty("--wwd-overflow", `${wwdOverflow}px`);
      portalSlot.style.setProperty("--wwd-rest", `${wwdRest}px`);
      foldOutgoingTop = portalTop - wwdOverflow;
      foldStart = heroStart + heroDistance + wwdOverflow + wwdRest;
      foldDistance = Math.max(contentViewport, Math.round(height * (width < 768 ? 0.92 : 1.05)));
      foldSpacer = Math.max(0, foldDistance - contentViewport);

      foldSlot.style.setProperty("--fold-spacer", `${foldSpacer}px`);

      const overflow = Math.max(0, aboutHeight - contentViewport);
      const { rest, distance } = unfold.measure(contentViewport, overflow, width <= 900);
      unfoldStart = foldStart + foldDistance + overflow + rest;
      servicesY = unfoldStart + distance;
      const eligibleForReveal = exhibition.measure(portalTop, contentViewport);
      projectsY = Math.round(projects.getBoundingClientRect().top + window.scrollY - portalTop);
      // Consume the existing in-flow Services span. The reveal adds no scroll spacer.
      exhibitionStart = eligibleForReveal ? servicesY : Number.POSITIVE_INFINITY;
      exhibitionDistance = eligibleForReveal ? Math.max(0, projectsY - servicesY) : 0;
      if (previousProgress !== null && (previousStart !== exhibitionStart || previousEnd !== projectsY)) {
        const next = exhibitionDistance > 0 ? exhibitionStart + previousProgress * exhibitionDistance
          : previousProgress < .5 ? servicesY : projectsY;
        window.scrollTo({ top: next, behavior: "instant" });
      }

      // ResizeObserver can run after the frame callback. Restore the measured
      // transition before paint so its temporary in-flow layout never appears.
      if (wasPortal || wasFoldOut || wasFoldIn || wasUnfold || previousProgress !== null) {
        window.cancelAnimationFrame(frame);
        render();
      } else {
        schedule();
      }
    };

    const scrollToTarget = (hash: string) => {
      if (media.matches) {
        if (hash === "#home") window.scrollTo({ top: 0, behavior: "instant" });
        else if (hash === "#about" || hash === "#what-we-do" || hash === "#services" || hash === "#projects" || hash === "#how-it-works") {
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
        }
        return;
      }
      const target = sectionTarget(hash);
      if (target === undefined) return;
      // Section links go straight to the settled composition. Wheel and
      // touch scrolling continue to own the cinematic progression.
      window.scrollTo({ top: target, behavior: "instant" });
      window.cancelAnimationFrame(frame);
      render();
    };

    const handleHashClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (href === "#home" || href === "#what-we-do" || href === "#about" || href === "#services" || href === "#projects" || href === "#how-it-works") {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (window.location.hash !== href) window.history.pushState(null, "", href);
        // Closing the drawer restores the scrollbar before ResizeObserver
        // refreshes the section heights used by the anchor destinations.
        if (anchor?.closest("#mobile-navigation") && !media.matches) measure();
        scrollToTarget(href);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!media.matches && sectionTarget(hash) !== undefined) {
        // Chrome can still apply fragment scrolling after hashchange. Use the
        // next coordinator frame, after native scroll restoration has run.
        pendingHistoryAnchor = hash;
        schedule();
      } else {
        scrollToTarget(hash);
      }
    };

    const reset = () => {
      if (media.matches) {
        const revealDestination = exhibition.active
          ? (lastExhibitionProgress < .5 ? "#services" : "#projects")
          : window.location.hash;
        exhibition.reset();
        heroProgress.value = 0;
        if (header) header.style.backgroundColor = "";
        exhibitionBackground = "";
        exhibitionDistance = 0;
        exhibitionStart = Number.POSITIVE_INFINITY;
        track.classList.remove("is-ready");
        stage.classList.remove("is-pinned", "is-released");
        scene.style.transform = "";
        scene.style.opacity = "";
        scene.inert = false;
        scene.style.removeProperty("--label-opacity");
        copy.style.opacity = "";
        copy.inert = false;
        portalSlot.style.removeProperty("--wwd-overflow");
        portalSlot.style.removeProperty("--wwd-rest");
        foldSlot.style.removeProperty("--fold-spacer");
        clearPortal();
        clearFold();
        unfold.reset();
        scrollToTarget(revealDestination);
        syncReducedMotionHeader();
      } else {
        measure();
        if (window.location.hash === "#how-it-works" || window.location.hash === "#projects" || window.location.hash === "#services") {
          scrollToTarget(window.location.hash);
        } else if (window.location.hash === "#about" || window.location.hash === "#what-we-do") {
          const targetY = window.location.hash === "#about" ? foldStart + foldDistance : heroStart + heroDistance;
          window.scrollTo({ top: targetY, behavior: "instant" });
          render();
        }
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(whatWeDo);
    observer.observe(about);
    observer.observe(services);
    observer.observe(projects);
    observer.observe(exhibition.aperture);
    if (header) observer.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleHashClick);
    media.addEventListener("change", reset);
    exhibition.desktop.addEventListener("change", measure);
    reset();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleHashClick);
      media.removeEventListener("change", reset);
      exhibition.desktop.removeEventListener("change", measure);
      window.cancelAnimationFrame(frame);
      track.classList.remove("is-ready");
      stage.classList.remove("is-pinned", "is-released");
      scene.style.transform = "";
      scene.style.opacity = "";
      scene.inert = false;
      scene.style.transformOrigin = "";
      scene.style.removeProperty("--label-opacity");
      copy.style.opacity = "";
      copy.inert = false;
      portalSlot.style.removeProperty("--wwd-overflow");
      portalSlot.style.removeProperty("--wwd-rest");
      foldSlot.style.removeProperty("--fold-spacer");
      clearPortal();
      clearFold();
      unfold.reset();
      exhibition.reset();
      if (header) header.style.backgroundColor = "";
      document.documentElement.classList.remove("is-hero-header");
      clearHeaderThemeVars(document.documentElement);
    };
  }, []);

  return (
    <main className="min-h-[calc(100vh-var(--header-height,64px))] bg-light text-text">
      <div className="hero-scroll-track" ref={trackRef}>
        <div className="hero-sticky-stage" ref={stageRef}>
          <Hero />
        </div>
        <div className="hero-portal-ring" ref={ringRef} aria-hidden="true" />
      </div>
      <div className="what-we-do-portal-slot" ref={portalSlotRef}>
        <WhatWeDo />
      </div>
      <div className="about-fold-slot" ref={foldSlotRef}>
        <About />
      </div>
      <div className="services-slot" ref={servicesSlotRef}>
        <Services />
      </div>
      <Projects sectionRef={projectsRef} />
      <HowItWorks sectionRef={journeyRef} />
      <InnovationFold ref={foldOverlayRef} />
    </main>
  );
}
