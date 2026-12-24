import { forwardRef } from "react";
import { DNA_SCULPTURE_GEOMETRY } from "./innovationDnaGeometry";

/**
 * Non-interactive, aria-hidden material transformation stage for The Innovation Fold.
 * Renders:
 *  1) The curved golden folding sheet with physically engraved IDEON typography.
 *  2) The three emerging material ribbons converging into the exact settled IDEON monogram geometry.
 * All transforms & path properties are driven directly from Home.tsx via CSS variables (--fold-*) in rAF.
 */
export const InnovationFold = forwardRef<HTMLDivElement>(function InnovationFold(_, ref) {
  const { strands, patches, thicknessOffset, viewBox } = DNA_SCULPTURE_GEOMETRY;
  const extrude = `translate(${thicknessOffset.dx} ${thicknessOffset.dy})`;

  return (
    <div ref={ref} className="innovation-fold-overlay" aria-hidden="true">
      {/* Layer A: Curved Golden Folding Surface + Engraved IDEON Wordmark */}
      <svg
        className="fold-sheet-svg"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        fill="none"
        focusable="false"
      >
        <defs>
          {/* Contact shadow cast onto the incoming #17100D About canvas */}
          <linearGradient id="fold-cast-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090605" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#090605" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#090605" stopOpacity="0" />
          </linearGradient>

          {/* Shaded underside of the folding golden sheet */}
          <linearGradient id="fold-underside-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6B3014" />
            <stop offset="38%" stopColor="#9E4A24" />
            <stop offset="76%" stopColor="#D49E52" />
            <stop offset="100%" stopColor="#ECC589" />
          </linearGradient>

          {/* Highlight lip along the folding crease */}
          <linearGradient id="fold-lip-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D49E52" />
            <stop offset="50%" stopColor="#F7F1EA" />
            <stop offset="100%" stopColor="#D49E52" />
          </linearGradient>
        </defs>

        {/* Soft shadow falling below the upward-folding edge */}
        <path className="fold-shadow-band" d="M0 600 Q500 540 1000 600 V600 H0 Z" fill="url(#fold-cast-grad)" />

        {/* Dimensional curved fold flap */}
        <path className="fold-flap-shape" d="M0 600 Q500 540 1000 600 L1000 600 Q500 540 0 600 Z" fill="url(#fold-underside-grad)" />

        {/* Bright golden highlight crease rim */}
        <path className="fold-crease-rim" d="M0 600 Q500 540 1000 600" stroke="url(#fold-lip-grad)" strokeWidth="3.5" fill="none" />
      </svg>

      {/* Physically engraved IDEON wordmark with preserveAspectRatio so mobile never stretches glyphs */}
      <svg
        className="fold-ideon-svg"
        viewBox="0 0 1000 180"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        focusable="false"
      >
        <g className="fold-engraved-ideon">
          <text
            x="500"
            y="90"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#F7F1EA"
            fillOpacity="0.48"
            transform="translate(0 2.5)"
            className="fold-ideon-glyphs"
          >
            IDEON
          </text>
          <text
            x="500"
            y="90"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#2B1409"
            fillOpacity="0.92"
            stroke="#090605"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            className="fold-ideon-glyphs"
          >
            IDEON
          </text>
        </g>
      </svg>

      {/* Layer B: Shared 3-Ribbon Monogram Reconstruction locked to exact #about InnovationDNA coordinates */}
      <div className="fold-dna-stage">
        <svg className="fold-dna-svg" viewBox={viewBox} fill="none" focusable="false">
          <defs>
            <linearGradient id="fold-gold" x1="8%" y1="6%" x2="92%" y2="94%">
              <stop offset="0%" stopColor="#F7F1EA" />
              <stop offset="22%" stopColor="#ECC589" />
              <stop offset="58%" stopColor="#D49E52" />
              <stop offset="100%" stopColor="#9A6824" />
            </linearGradient>
            <linearGradient id="fold-gold-edge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C4F16" />
              <stop offset="100%" stopColor="#3B2306" />
            </linearGradient>
            <linearGradient id="fold-clay" x1="10%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#D47E52" />
              <stop offset="46%" stopColor="#9E4A24" />
              <stop offset="100%" stopColor="#52210D" />
            </linearGradient>
            <linearGradient id="fold-clay-edge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5A240C" />
              <stop offset="100%" stopColor="#280D04" />
            </linearGradient>
            <linearGradient id="fold-cream" x1="12%" y1="6%" x2="88%" y2="94%">
              <stop offset="0%" stopColor="#F7F1EA" />
              <stop offset="45%" stopColor="#E8CEB5" />
              <stop offset="100%" stopColor="#9B7F69" />
            </linearGradient>
            <linearGradient id="fold-cream-edge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D5645" />
              <stop offset="100%" stopColor="#35281E" />
            </linearGradient>
            <radialGradient id="fold-base-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#090605" stopOpacity="0.82" />
              <stop offset="68%" stopColor="#090605" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#090605" stopOpacity="0" />
            </radialGradient>
            <filter id="fold-cast-shadow" x="-18%" y="-18%" width="136%" height="136%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <clipPath id="fold-onto-bow"><path d={strands.knowledge.outerBow} /></clipPath>
            <clipPath id="fold-onto-ring"><path d={strands.knowledge.innerRing} fillRule="evenodd" /></clipPath>
            <clipPath id="fold-onto-ndiag"><path d={strands.ideas.nDiagonal} /></clipPath>
            <clipPath id="fold-onto-nright"><path d={strands.ideas.nRightStem} /></clipPath>
            <clipPath id="fold-patch-cream"><polygon points={patches.creamOverNTop} /></clipPath>
            <clipPath id="fold-patch-tech"><polygon points={patches.techMidOverRing} /></clipPath>
            <clipPath id="fold-patch-ring"><polygon points={patches.ringOverNDiagLow} /></clipPath>
            <clipPath id="fold-patch-nright"><polygon points={patches.nRightOverCreamLow} /></clipPath>
          </defs>

          <ellipse className="fold-dna-plinth" cx="314" cy="442" rx="235" ry="18" fill="url(#fold-base-shadow)" />

          {/* Stream 03 — Knowledge (Cream D-Bow + Nested O-Ring) */}
          <g className="fold-strand fold-strand-knowledge">
            <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#fold-cream-edge)" transform={extrude} />
            <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#fold-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
            <path d={strands.knowledge.rimRing} fill="none" stroke="#F7F1EA" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
            <path d={strands.knowledge.outerBow} fill="url(#fold-cream-edge)" transform={extrude} />
            <path d={strands.knowledge.outerBow} fill="url(#fold-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
            <path d={strands.knowledge.rimOuter} fill="none" stroke="#F7F1EA" strokeOpacity="0.58" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Stream 02 — Technology (Terracotta Folded E-Ribbon) */}
          <g className="fold-strand fold-strand-technology">
            <path d={strands.technology.spineFold} fill="url(#fold-clay-edge)" />
            <path d={strands.technology.topArm} fill="url(#fold-clay-edge)" transform={extrude} />
            <path d={strands.technology.topArm} fill="url(#fold-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />
            <path d={strands.technology.bottomArm} fill="url(#fold-clay-edge)" transform={extrude} />
            <path d={strands.technology.bottomArm} fill="url(#fold-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />
            <g clipPath="url(#fold-patch-tech)">
              <g clipPath="url(#fold-onto-ring)">
                <path d={strands.technology.midArm} fill="#090605" opacity="0.72" filter="url(#fold-cast-shadow)" transform="translate(8 10)" />
              </g>
            </g>
            <path d={strands.technology.midArm} fill="url(#fold-clay-edge)" transform={extrude} />
            <path d={strands.technology.midArm} fill="url(#fold-clay)" stroke="#090605" strokeOpacity="0.32" strokeWidth="1" />
            <path d={strands.technology.rimMid} fill="none" stroke="#E8CEB5" strokeOpacity="0.52" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Stream 01 — Ideas (Golden Ochre I-Pillar + Interlocking N-Vault) */}
          <g className="fold-strand fold-strand-ideas">
            <path d={strands.ideas.nRightStem} fill="url(#fold-gold-edge)" transform={extrude} />
            <path d={strands.ideas.nRightStem} fill="url(#fold-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

            <g className="fold-lock-patches" clipPath="url(#fold-patch-cream)">
              <g clipPath="url(#fold-onto-nright)">
                <path d={strands.knowledge.outerBow} fill="#090605" opacity="0.72" filter="url(#fold-cast-shadow)" transform="translate(6 10)" />
              </g>
              <path d={strands.knowledge.outerBow} fill="url(#fold-cream-edge)" transform={extrude} />
              <path d={strands.knowledge.outerBow} fill="url(#fold-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
            </g>

            <g clipPath="url(#fold-onto-ring)">
              <path d={strands.ideas.nDiagonal} fill="#090605" opacity="0.72" filter="url(#fold-cast-shadow)" transform="translate(7 10)" />
            </g>
            <g clipPath="url(#fold-onto-bow)">
              <path d={strands.ideas.nDiagonal} fill="#090605" opacity="0.65" filter="url(#fold-cast-shadow)" transform="translate(7 10)" />
              <path d={strands.ideas.nLeftStem} fill="#090605" opacity="0.68" filter="url(#fold-cast-shadow)" transform="translate(7 10)" />
            </g>

            <path d={strands.ideas.nLeftStem} fill="url(#fold-gold-edge)" transform={extrude} />
            <path d={strands.ideas.nLeftStem} fill="url(#fold-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />
            <path d={strands.ideas.nDiagonal} fill="url(#fold-gold-edge)" transform={extrude} />
            <path d={strands.ideas.nDiagonal} fill="url(#fold-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

            <g className="fold-lock-patches" clipPath="url(#fold-patch-ring)">
              <g clipPath="url(#fold-onto-ndiag)">
                <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="#090605" opacity="0.74" filter="url(#fold-cast-shadow)" transform="translate(7 10)" />
              </g>
              <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#fold-cream-edge)" transform={extrude} />
              <path d={strands.knowledge.innerRing} fillRule="evenodd" fill="url(#fold-cream)" stroke="#090605" strokeOpacity="0.28" strokeWidth="1" />
            </g>

            <g className="fold-lock-patches" clipPath="url(#fold-patch-nright)">
              <g clipPath="url(#fold-onto-bow)">
                <path d={strands.ideas.nRightStem} fill="#090605" opacity="0.7" filter="url(#fold-cast-shadow)" transform="translate(6 10)" />
              </g>
              <path d={strands.ideas.nRightStem} fill="url(#fold-gold-edge)" transform={extrude} />
              <path d={strands.ideas.nRightStem} fill="url(#fold-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />
            </g>

            <path d={strands.ideas.iPillar} fill="url(#fold-gold-edge)" transform={extrude} />
            <path d={strands.ideas.iPillar} fill="url(#fold-gold)" stroke="#090605" strokeOpacity="0.3" strokeWidth="1" />

            <path d={strands.ideas.rimI} fill="none" stroke="#F7F1EA" strokeOpacity="0.86" strokeWidth="1.6" strokeLinecap="round" />
            <path d={strands.ideas.rimNDiag} fill="none" stroke="#F7F1EA" strokeOpacity="0.76" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
});
