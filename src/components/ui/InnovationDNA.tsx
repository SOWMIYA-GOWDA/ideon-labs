import { useEffect, useRef } from "react";
import { DNA_SCULPTURE_GEOMETRY } from "./innovationDnaGeometry";

export function InnovationDNA() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-inview", entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { strands, patches, thicknessOffset, viewBox } = DNA_SCULPTURE_GEOMETRY;
  const extrude = `translate(${thicknessOffset.dx} ${thicknessOffset.dy})`;

  return (
    <div ref={wrapRef} className="innovation-dna" aria-hidden="true">
      <svg
        className="dna-svg"
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <defs>
          {/* Subtle localized warm halo behind the monogram on #17100D */}
          <radialGradient id="dna-studio-glow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#D49E52" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#9E4A24" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#17100D" stopOpacity="0" />
          </radialGradient>

          {/* Strand 01 — Ideas (Golden Ochre metallic-matte + shaded extrusion) */}
          <linearGradient id="dna-gold" x1="8%" y1="6%" x2="92%" y2="94%">
            <stop offset="0%" stopColor="#F7F1EA" />
            <stop offset="22%" stopColor="#ECC589" />
            <stop offset="58%" stopColor="#D49E52" />
            <stop offset="100%" stopColor="#9A6824" />
          </linearGradient>
          <linearGradient id="dna-gold-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C4F16" />
            <stop offset="100%" stopColor="#3B2306" />
          </linearGradient>

          {/* Strand 02 — Technology (Terracotta architectural satin + deep edge) */}
          <linearGradient id="dna-clay" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#D47E52" />
            <stop offset="46%" stopColor="#9E4A24" />
            <stop offset="100%" stopColor="#52210D" />
          </linearGradient>
          <linearGradient id="dna-clay-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5A240C" />
            <stop offset="100%" stopColor="#280D04" />
          </linearGradient>

          {/* Strand 03 — Knowledge (Warm Cream sculpted porcelain-matte + edge) */}
          <linearGradient id="dna-cream" x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" stopColor="#F7F1EA" />
            <stop offset="45%" stopColor="#E8CEB5" />
            <stop offset="100%" stopColor="#9B7F69" />
          </linearGradient>
          <linearGradient id="dna-cream-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D5645" />
            <stop offset="100%" stopColor="#35281E" />
          </linearGradient>

          {/* Grounded plinth shadow */}
          <radialGradient id="dna-base-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#090605" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#090605" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#090605" stopOpacity="0" />
          </radialGradient>

          <filter id="dna-cast-shadow" x="-18%" y="-18%" width="136%" height="136%">
            <feGaussianBlur stdDeviation="7" />
          </filter>

          {/* Shadow target clips */}
          <clipPath id="onto-cream-bow">
            <path d={strands.knowledge.outerBow} />
          </clipPath>
          <clipPath id="onto-cream-ring">
            <path d={strands.knowledge.innerRing} fillRule="evenodd" />
          </clipPath>
          <clipPath id="onto-n-diag">
            <path d={strands.ideas.nDiagonal} />
          </clipPath>
          <clipPath id="onto-n-right">
            <path d={strands.ideas.nRightStem} />
          </clipPath>

          {/* Interweaving crossover patches */}
          <clipPath id="patch-cream-top">
            <polygon points={patches.creamOverNTop} />
          </clipPath>
          <clipPath id="patch-tech-mid">
            <polygon points={patches.techMidOverRing} />
          </clipPath>
          <clipPath id="patch-ring-low">
            <polygon points={patches.ringOverNDiagLow} />
          </clipPath>
          <clipPath id="patch-nright-low">
            <polygon points={patches.nRightOverCreamLow} />
          </clipPath>
        </defs>

        {/* Localized warm studio light & subtle architectural drafting lines */}
        <ellipse cx="314" cy="226" rx="260" ry="200" fill="url(#dna-studio-glow)" />
        <ellipse cx="314" cy="442" rx="235" ry="18" fill="url(#dna-base-shadow)" />
        <g stroke="#E8CEB5" strokeOpacity="0.075" strokeWidth="1">
          <line x1="54" y1="432" x2="568" y2="432" strokeDasharray="3 8" />
          <circle cx="348" cy="234" r="186" strokeDasharray="2 7" />
        </g>

        {/* 1. KNOWLEDGE (Warm Cream): Outer D-Bow & Nested O-Ring base */}
        <g>
          <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#dna-cream-edge)" transform={extrude} />
          <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#dna-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
          <path d={strands.knowledge.rimRing} fill="none" stroke="#F7F1EA" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
          <path d={strands.knowledge.outerBow} fill="url(#dna-cream-edge)" transform={extrude} />
          <path d={strands.knowledge.outerBow} fill="url(#dna-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
          <path d={strands.knowledge.rimOuter} fill="none" stroke="#F7F1EA" strokeOpacity="0.58" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* 2. TECHNOLOGY (Terracotta): Unified folded E-Frame (spine + 3 cantilevered beams) */}
        <g>
          <path d={strands.technology.spineFold} fill="url(#dna-clay-edge)" />
          <path d={strands.technology.topArm} fill="url(#dna-clay-edge)" transform={extrude} />
          <path d={strands.technology.topArm} fill="url(#dna-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />

          <path d={strands.technology.bottomArm} fill="url(#dna-clay-edge)" transform={extrude} />
          <path d={strands.technology.bottomArm} fill="url(#dna-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />

          {/* Cast shadow of Mid E-arm strictly onto Cream O-Ring */}
          <g clipPath="url(#patch-tech-mid)">
            <g clipPath="url(#onto-cream-ring)">
              <path d={strands.technology.midArm} fill="#090605" opacity="0.72" filter="url(#dna-cast-shadow)" transform="translate(8 10)" />
            </g>
          </g>
          <path d={strands.technology.midArm} fill="url(#dna-clay-edge)" transform={extrude} />
          <path d={strands.technology.midArm} fill="url(#dna-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />
          <path d={strands.technology.rimMid} fill="none" stroke="#E8CEB5" strokeOpacity="0.52" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* 3. IDEAS (Golden Ochre): Left I-Pillar + Interlocking N-Vault */}
        <g>
          {/* N-Right Stem (passes under D-bow top, over D-bow bottom) */}
          <path d={strands.ideas.nRightStem} fill="url(#dna-gold-edge)" transform={extrude} />
          <path d={strands.ideas.nRightStem} fill="url(#dna-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

          {/* Cream outer D-bow top weaves OVER N-Right Stem */}
          <g clipPath="url(#patch-cream-top)">
            <g clipPath="url(#onto-n-right)">
              <path d={strands.knowledge.outerBow} fill="#090605" opacity="0.72" filter="url(#dna-cast-shadow)" transform="translate(6 10)" />
            </g>
            <path d={strands.knowledge.outerBow} fill="url(#dna-cream-edge)" transform={extrude} />
            <path d={strands.knowledge.outerBow} fill="url(#dna-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
          </g>

          {/* N-Left Stem & Diagonal Vault (casts soft shadow onto O-Ring & D-Bow) */}
          <g clipPath="url(#onto-cream-ring)">
            <path d={strands.ideas.nDiagonal} fill="#090605" opacity="0.72" filter="url(#dna-cast-shadow)" transform="translate(7 10)" />
          </g>
          <g clipPath="url(#onto-cream-bow)">
            <path d={strands.ideas.nDiagonal} fill="#090605" opacity="0.65" filter="url(#dna-cast-shadow)" transform="translate(7 10)" />
            <path d={strands.ideas.nLeftStem} fill="#090605" opacity="0.68" filter="url(#dna-cast-shadow)" transform="translate(7 10)" />
          </g>

          <path d={strands.ideas.nLeftStem} fill="url(#dna-gold-edge)" transform={extrude} />
          <path d={strands.ideas.nLeftStem} fill="url(#dna-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

          <path d={strands.ideas.nDiagonal} fill="url(#dna-gold-edge)" transform={extrude} />
          <path d={strands.ideas.nDiagonal} fill="url(#dna-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

          {/* Cream O-Ring lower-right arc weaves OVER N-Diagonal for genuine 3D lock */}
          <g clipPath="url(#patch-ring-low)">
            <g clipPath="url(#onto-n-diag)">
              <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="#090605" opacity="0.74" filter="url(#dna-cast-shadow)" transform="translate(7 10)" />
            </g>
            <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#dna-cream-edge)" transform={extrude} />
            <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#dna-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
          </g>

          {/* Gold N-Right Stem bottom locks OVER Cream D-Bow bottom rail */}
          <g clipPath="url(#patch-nright-low)">
            <g clipPath="url(#onto-cream-bow)">
              <path d={strands.ideas.nRightStem} fill="#090605" opacity="0.7" filter="url(#dna-cast-shadow)" transform="translate(6 10)" />
            </g>
            <path d={strands.ideas.nRightStem} fill="url(#dna-gold-edge)" transform={extrude} />
            <path d={strands.ideas.nRightStem} fill="url(#dna-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />
          </g>

          {/* Extended Left I-Pillar */}
          <path d={strands.ideas.iPillar} fill="url(#dna-gold-edge)" transform={extrude} />
          <path d={strands.ideas.iPillar} fill="url(#dna-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />
        </g>

        {/* Crisp upper-left specular rim highlights on foreground Ideas */}
        <g fill="none" strokeLinecap="round">
          <path className="dna-sheen-rim" d={strands.ideas.rimI} stroke="#F7F1EA" strokeOpacity="0.86" strokeWidth="1.6" />
          <path d={strands.ideas.rimNDiag} stroke="#F7F1EA" strokeOpacity="0.76" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
