/**
 * Refined Concept 02 ("Nested Core & Diagonal Vault") — Sculptural IDEON Monogram.
 * Preserves 80% clear I-D-E-O-N geometry while adding ~20% continuous folded-ribbon fluidity.
 * Shared across settled InnovationDNA and Phase D's Innovation Fold transformation.
 */
export const DNA_SCULPTURE_GEOMETRY = {
  viewBox: "0 0 620 470",
  thicknessOffset: { dx: 5, dy: 6 },
  strands: {
    // 03 — Knowledge (Warm Cream): Sweeping outer D-bow + nested central O-ring
    knowledge: {
      outerBow:
        "M 148 74 H 322 C 448 74, 518 140, 518 234 C 518 328, 448 394, 322 394 H 148 V 352 H 320 C 418 352, 474 302, 474 234 C 474 166, 418 116, 320 116 H 148 Z",
      innerRing:
        "M 348 134 A 100 100 0 1 1 347.9 134 Z M 348 172 A 62 62 0 1 0 348.1 172 Z",
      rimOuter: "M 154 78 H 322 C 442 78, 513 142, 513 234",
      rimRing: "M 278 164 A 98 98 0 0 1 418 164",
    },

    // 02 — Technology (Terracotta): Continuous folded E-ribbon weaving top -> spine -> mid cantilever -> bottom
    technology: {
      // Top & bottom sculpted rails curving gently into the outer D-bow
      topArm: "M 144 74 H 288 C 296 74, 294 116, 274 116 H 144 Z",
      midArm: "M 144 214 H 294 C 304 214, 300 254, 280 254 H 144 Z",
      bottomArm: "M 144 352 H 292 C 300 352, 296 394, 278 394 H 144 Z",
      // Subtle folded rear spine linking the three E-beams into one unified terracotta ribbon
      spineFold:
        "M 144 74 C 158 74, 166 86, 166 102 V 366 C 166 382, 158 394, 144 394 Z",
      rimMid: "M 150 218 H 288",
    },

    // 01 — Ideas (Golden Ochre): Sculpted I-monolith + continuous folded S-curve N-ribbon
    ideas: {
      // Slightly bowed architectural I-monolith with smooth chamfered folds
      iPillar:
        "M 104 52 C 118 46, 134 40, 148 36 C 145 162, 145 292, 148 420 C 134 424, 118 430, 104 436 C 107 306, 107 180, 104 52 Z",
      // Left stem + fluidly curved folded diagonal vault + right vertical pillar as one sculptural N-fold
      nLeftStem:
        "M 194 74 H 236 C 234 180, 234 288, 236 394 H 194 C 196 288, 196 180, 194 74 Z",
      nDiagonal:
        "M 194 74 C 216 72, 234 74, 244 82 C 306 176, 368 278, 444 392 C 428 396, 410 396, 396 390 C 330 288, 266 184, 194 74 Z",
      nRightStem:
        "M 402 92 C 416 98, 432 106, 444 114 C 442 206, 442 300, 444 394 H 402 C 404 300, 404 206, 402 92 Z",
      rimI: "M 109 58 C 111 180, 111 300, 109 422",
      rimNDiag: "M 206 82 C 254 156, 290 214, 322 264",
    },
  },
  patches: {
    creamOverNTop: "375,60 475,60 475,148 375,148",
    techMidOverRing: "144,200 302,200 302,270 144,270",
    ringOverNDiagLow: "295,275 398,275 398,365 295,365",
    nRightOverCreamLow: "385,325 475,325 475,420 385,420",
  },
} as const;
