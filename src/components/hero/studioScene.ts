import {
  ACESFilmicToneMapping,
  CatmullRomCurve3,
  Color,
  DataTexture,
  DirectionalLight,
  EquirectangularReflectionMapping,
  HemisphereLight,
  LinearFilter,
  PerspectiveCamera,
  PointLight,
  RGBAFormat,
  Scene,
  SRGBColorSpace,
  UnsignedByteType,
  Vector3,
  WebGLRenderer,
} from "three";
import { heroProgress } from "./heroProgress";
import { buildIdeaEvolution, type StudioQuality } from "./studioGeometry";

export interface StudioDiagnostics {
  frames: number;
  frameMs: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  initMs: number;
  progress: number;
  renderer: string;
  quality: StudioQuality;
  contextLost: boolean;
  suspended: boolean;
  shadersCompiled: boolean;
}

declare global {
  interface Window {
    __heroCanyon?: {
      metrics: StudioDiagnostics;
      setProgress: (value: number | null) => void;
      setTime: (seconds: number | null) => void;
    };
  }
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export async function createStudioHeroScene(
  host: HTMLElement,
  rootEl: HTMLElement,
  onReady: (ready: boolean) => void
) {
  const started = performance.now();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const isMobile = matchMedia("(max-width: 767px)").matches;
  const cores = navigator.hardwareConcurrency || 4;

  // Transparent WebGLRenderer composited smoothly over the 2.5D photorealistic studio layers
  const renderer = new WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: isMobile ? "low-power" : "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = false;
  renderer.info.autoReset = false;

  const gl = renderer.getContext();
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const device = debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : "unavailable";
  const isSoftware = /swiftshader|llvmpipe|software/i.test(device);

  const quality: StudioQuality =
    isMobile && cores <= 4
      ? "low"
      : isMobile || isSoftware || cores <= 4
        ? "medium"
        : "high";

  const scene = new Scene();
  const camera = new PerspectiveCamera(44, 16 / 9, 0.2, 60);

  // Instant procedural architectural daylight reflection map matching glass atrium + terrazzo floor
  let envTex: DataTexture | null = null;
  if (quality !== "low") {
    const w = 16;
    const h = 8;
    const data = new Uint8Array(w * h * 4);
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      const r = v > 0.65 ? 247 : v > 0.38 ? 226 : 32;
      const g = v > 0.65 ? 239 : v > 0.38 ? 194 : 24;
      const b = v > 0.65 ? 224 : v > 0.38 ? 148 : 20;
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    envTex = new DataTexture(data, w, h, RGBAFormat, UnsignedByteType);
    envTex.mapping = EquirectangularReflectionMapping;
    envTex.colorSpace = SRGBColorSpace;
    envTex.magFilter = LinearFilter;
    envTex.minFilter = LinearFilter;
    envTex.needsUpdate = true;
    scene.environment = envTex;
    scene.environmentIntensity = quality === "high" ? 0.52 : 0.38;
  }

  // --- Central Living Centerpiece: THE EVOLUTION OF AN IDEA ---
  const evolution = buildIdeaEvolution(quality);
  evolution.root.position.set(0, 0.08, 0);
  scene.add(evolution.root);

  // --- Matched Architectural Lighting Direction (Skylight & Atrium Right-Rear Light) ---
  const hemi = new HemisphereLight("#e8ceb5", "#1c1510", 0.98);
  scene.add(hemi);

  const keyLight = new DirectionalLight("#f7f1ea", 2.35);
  keyLight.position.set(3.2, 8.2, -7.8);
  scene.add(keyLight);

  const atriumRim = new PointLight("#d49e52", 24, 28, 1.5);
  atriumRim.position.set(0, 0.8, -5.8);
  scene.add(atriumRim);

  const coreLight = new PointLight("#f3d5a0", 12, 10, 1.5);
  evolution.root.add(coreLight);

  // --- Perspective-Matched Camera Spline (Locked to Facility Corridor Vanishing Point) ---
  const camPath = new CatmullRomCurve3([
    new Vector3(0.0, 0.24, 7.2),   // Scene 01 (0–20%) — Glass Atelier overview
    new Vector3(0.05, 0.20, 6.2),  // Scene 02 (20–40%) — Research workspace glide
    new Vector3(-0.04, 0.16, 5.4), // Scene 03 (40–60%) — Prototyping bays framing
    new Vector3(0.0, 0.08, 5.9),   // Scene 04 (60–80%) — Completed sculpture in Showcase
    new Vector3(0.0, 0.28, 3.2),   // Scene 05 (80–100%) — Daylight Atrium sunlight surge
  ]);

  const lookPath = new CatmullRomCurve3([
    new Vector3(0.0, 0.08, -2.0),
    new Vector3(0.0, 0.08, -3.0),
    new Vector3(0.0, 0.08, -4.0),
    new Vector3(0.0, 0.10, -5.0),
    new Vector3(0.0, 0.26, -10.0),
  ]);

  const cGold = new Color("#d49e52");
  const cChampagne = new Color("#f3d5a0");
  const cHemiStart = new Color("#e8ceb5");
  const cHemiWarm = new Color("#f7f1ea");
  const cKeyStart = new Color("#f7f1ea");
  const cKeyWarm = new Color("#fff5e6");
  const tmpCamPos = new Vector3();
  const tmpLook = new Vector3();

  // --- Adaptive Sizing & DPR (<= 1.5 max for consistent 60 FPS) ---
  let maxDpr = quality === "high" ? 1.5 : quality === "medium" ? 1.25 : 1.0;
  const resize = () => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.85 ? 56 : 44;
    camera.updateProjectionMatrix();
  };
  resize();
  host.appendChild(renderer.domElement);

  // --- Async Shader Precompilation (Zero Mid-Scroll Frame Spikes) ---
  let shadersCompiled = false;
  let disposed = false;
  if (typeof renderer.compileAsync === "function") {
    void renderer
      .compileAsync(scene, camera)
      .then(() => {
        if (!disposed) shadersCompiled = true;
      })
      .catch(() => {
        shadersCompiled = true;
      });
  } else {
    renderer.compile(scene, camera);
    shadersCompiled = true;
  }

  // --- Synchronized Parallax (Couples Camera & 2.5D Photographic Layers) ---
  let ptrX = 0;
  let ptrY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;
  const onPointerMove = (e: PointerEvent) => {
    if (!fine.matches) return;
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  // --- Context Loss / Restore ---
  let contextLost = false;
  const onLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    onReady(false);
  };
  const onRestored = () => {
    contextLost = false;
    onReady(true);
    wake();
  };
  renderer.domElement.addEventListener("webglcontextlost", onLost);
  renderer.domElement.addEventListener("webglcontextrestored", onRestored);

  // --- Smart RAF Suspension & Instant Reverse-Scroll Wake ---
  let visible = true;
  let raf = 0;
  let lastNow = performance.now();
  let elapsed = 0;
  let paused = false;
  let forcedProgress: number | null = null;
  let forcedTime: number | null = null;
  let smoothP = heroProgress.value;
  let frames = 0;
  let lastFrameMs = 0;
  let slowFrames = 0;
  let dprSteppedDown = false;
  let signaledReady = false;
  const initMs = Math.round(performance.now() - started);

  const shouldSuspend = () =>
    disposed || contextLost || !visible || (forcedProgress === null && heroProgress.value >= 0.998 && smoothP >= 0.997);

  const wake = () => {
    if (disposed || raf !== 0) return;
    lastNow = performance.now();
    raf = requestAnimationFrame(renderFrame);
  };

  const visTarget = rootEl.closest<HTMLElement>(".hero-scroll-track") ?? host;
  const visObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  visObserver.observe(visTarget);

  const onScrollWake = () => {
    // Wait 1 rAF so Home.tsx's coordinator updates heroProgress.value first on reverse scroll
    requestAnimationFrame(() => {
      if (!shouldSuspend()) wake();
    });
  };
  window.addEventListener("scroll", onScrollWake, { passive: true });

  let resizeObserver: ResizeObserver | null = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const updateDOMTimelines = (p: number) => {
    // Headlines: 100% unmasked before 20% / 40% / 60% / 80% milestones, zero overlap
    const s1In = 1;
    const s1Out = smoothstep(0.13, 0.165, p);
    const s1 = s1In * (1 - s1Out);

    const s2In = smoothstep(0.165, 0.195, p);
    const s2Out = smoothstep(0.33, 0.365, p);
    const s2 = s2In * (1 - s2Out);

    const s3In = smoothstep(0.365, 0.395, p);
    const s3Out = smoothstep(0.53, 0.565, p);
    const s3 = s3In * (1 - s3Out);

    const s4In = smoothstep(0.565, 0.595, p);
    const s4Out = smoothstep(0.73, 0.765, p);
    const s4 = s4In * (1 - s4Out);

    const s5In = smoothstep(0.765, 0.795, p);
    const s5Out = smoothstep(0.865, 0.905, p);
    const s5 = s5In * (1 - s5Out);

    // Seamless overlapping 2.5D architectural bay dolly-zoom & cross-dissolve
    const bg1Op = 1 - smoothstep(0.16, 0.24, p);
    const bg2Op = smoothstep(0.16, 0.24, p) * (1 - smoothstep(0.36, 0.44, p));
    const bg3Op = smoothstep(0.36, 0.44, p) * (1 - smoothstep(0.56, 0.64, p));
    const bg4Op = smoothstep(0.56, 0.64, p) * (1 - smoothstep(0.76, 0.84, p));
    const bg5Op = smoothstep(0.76, 0.84, p);

    const dolly = (start: number, span: number, fromS: number, toS: number) =>
      (fromS + (toS - fromS) * clamp01((p - start) / span)).toFixed(4);

    // Smoothly flood into exact #D49E52 What We Do surface by p = 0.93 before WhatWeDo fades in
    const atriumBloom = smoothstep(0.81, 0.93, p);
    const warmTextBoost = smoothstep(0.85, 0.94, p);

    const setSceneVars = (id: number, vis: number, inT: number, outT: number) => {
      rootEl.style.setProperty(`--s${id}-opacity`, vis.toFixed(3));
      rootEl.style.setProperty(`--s${id}-in`, inT.toFixed(3));
      rootEl.style.setProperty(`--s${id}-out`, outT.toFixed(3));
    };

    rootEl.style.setProperty("--hero-p", p.toFixed(4));
    rootEl.style.setProperty("--s4-warm", atriumBloom.toFixed(3));
    rootEl.style.setProperty("--bg-warm", warmTextBoost.toFixed(3));

    rootEl.style.setProperty("--bg1-op", bg1Op.toFixed(3));
    rootEl.style.setProperty("--bg2-op", bg2Op.toFixed(3));
    rootEl.style.setProperty("--bg3-op", bg3Op.toFixed(3));
    rootEl.style.setProperty("--bg4-op", bg4Op.toFixed(3));
    rootEl.style.setProperty("--bg5-op", bg5Op.toFixed(3));

    rootEl.style.setProperty("--bg1-s", dolly(0.0, 0.25, 1.0, 1.14));
    rootEl.style.setProperty("--bg2-s", dolly(0.15, 0.30, 0.98, 1.13));
    rootEl.style.setProperty("--bg3-s", dolly(0.35, 0.30, 0.98, 1.13));
    rootEl.style.setProperty("--bg4-s", dolly(0.55, 0.30, 0.98, 1.13));
    rootEl.style.setProperty("--bg5-s", dolly(0.75, 0.25, 0.99, 1.24));

    setSceneVars(1, s1, s1In, s1Out);
    setSceneVars(2, s2, s2In, s2Out);
    setSceneVars(3, s3, s3In, s3Out);
    setSceneVars(4, s4, s4In, s4Out);
    setSceneVars(5, s5, s5In, s5Out);
  };

  function renderFrame(now: number) {
    raf = 0;
    if (shouldSuspend()) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!paused && !reduced.matches) elapsed += dt;
    const t = forcedTime ?? elapsed;

    const targetP = forcedProgress ?? heroProgress.value;
    smoothP += (targetP - smoothP) * (forcedProgress !== null ? 1 : Math.min(1, dt * 10));
    const p = clamp01(smoothP);

    smoothPtrX += (ptrX - smoothPtrX) * Math.min(1, dt * 5);
    smoothPtrY += (ptrY - smoothPtrY) * Math.min(1, dt * 5);

    const parScale = (1 - smoothstep(0.78, 0.96, p)) * (reduced.matches ? 0 : 1);

    // Push unified pointer parallax to 2.5D CSS background & foreground mullions
    rootEl.style.setProperty("--bg-px", `${(-smoothPtrX * 14 * parScale).toFixed(2)}px`);
    rootEl.style.setProperty("--bg-py", `${(-smoothPtrY * 8 * parScale).toFixed(2)}px`);

    camPath.getPointAt(p, tmpCamPos);
    lookPath.getPointAt(p, tmpLook);
    const portraitAimOffset = camera.aspect < 0.85 ? 0.56 * (1 - smoothstep(0.16, 0.40, p)) : 0;
    camera.position.set(
      tmpCamPos.x + smoothPtrX * 0.28 * parScale,
      tmpCamPos.y - smoothPtrY * 0.14 * parScale + Math.sin(t * 0.42) * 0.03,
      tmpCamPos.z
    );
    camera.lookAt(tmpLook.x + smoothPtrX * 0.1, tmpLook.y + portraitAimOffset, tmpLook.z);

    // Physically grounded object choreography inside corridor axis
    const rise = smoothstep(0.56, 0.78, p) * 0.18;
    const exitForward = smoothstep(0.80, 1.0, p) * 2.8;
    const floatY = Math.sin(t * 0.95) * 0.07;
    evolution.root.position.set(0, 0.06 + rise + floatY, -exitForward);

    const rotBase = p * Math.PI * 1.25;
    evolution.root.rotation.set(
      0.12 + Math.sin(t * 0.42) * 0.06 + smoothPtrY * 0.08 * parScale,
      0.38 + t * 0.18 + rotBase + smoothPtrX * 0.1 * parScale,
      -0.05 + Math.cos(t * 0.37) * 0.04
    );

    evolution.updateStage(p, t);

    const warmT = smoothstep(0.80, 1.0, p);
    coreLight.intensity = 12 + smoothstep(0.55, 0.85, p) * 5 + Math.sin(t * 2.4) * 1.8;
    atriumRim.color.copy(cGold).lerp(cChampagne, warmT);
    hemi.color.copy(cHemiStart).lerp(cHemiWarm, warmT);
    keyLight.color.copy(cKeyStart).lerp(cKeyWarm, warmT);
    keyLight.intensity = 2.35 + warmT * 0.65;
    evolution.edgeGlowMat.color.copy(cGold).lerp(cChampagne, warmT);
    evolution.sparkMat.emissive.copy(cGold).lerp(cChampagne, warmT);
    evolution.pathwayMat.color.copy(cGold).lerp(cChampagne, warmT);
    renderer.toneMappingExposure = 1.06 + warmT * 0.16;

    updateDOMTimelines(p);

    const fStart = performance.now();
    renderer.info.reset();
    renderer.render(scene, camera);
    lastFrameMs = performance.now() - fStart;
    frames++;

    if (!isSoftware && !dprSteppedDown && frames > 15) {
      if (lastFrameMs > 26) {
        slowFrames++;
        if (slowFrames >= 8) {
          maxDpr = Math.min(maxDpr, 1.0);
          dprSteppedDown = true;
          resize();
        }
      } else {
        slowFrames = 0;
      }
    }

    if (!signaledReady) {
      signaledReady = true;
      onReady(true);
    }

    if (!shouldSuspend()) {
      raf = requestAnimationFrame(renderFrame);
    }
  }

  window.__heroCanyon = {
    get metrics(): StudioDiagnostics {
      return {
        frames,
        frameMs: Number(lastFrameMs.toFixed(2)),
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        initMs,
        progress: Number(smoothP.toFixed(3)),
        renderer: device,
        quality,
        contextLost,
        suspended: shouldSuspend(),
        shadersCompiled,
      };
    },
    setProgress: (val) => {
      forcedProgress = val;
      if (val !== null) {
        smoothP = val;
        updateDOMTimelines(val);
      }
      wake();
    },
    setTime: (val) => {
      forcedTime = val;
      wake();
    },
  };

  wake();

  return {
    pause: (val: boolean) => {
      paused = val;
      if (!val) wake();
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScrollWake);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onRestored);
      visObserver.disconnect();
      resizeObserver?.disconnect();
      resizeObserver = null;
      delete window.__heroCanyon;

      evolution.dispose();
      envTex?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
