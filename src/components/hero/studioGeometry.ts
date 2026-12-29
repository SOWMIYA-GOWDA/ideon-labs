import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  EdgesGeometry,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  type Material,
} from "three";

export type StudioQuality = "high" | "medium" | "low";

function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export interface IdeaEvolutionRig {
  root: Group;
  sparkMat: MeshStandardMaterial;
  edgeGlowMat: LineBasicMaterial;
  pathwayMat: LineBasicMaterial;
  groundShadowMat: MeshBasicMaterial;
  updateStage: (p: number, t: number) => void;
  dispose: () => void;
}

/**
 * Generates a soft elliptical ground shadow + warm specular pool texture
 * so the suspended prototype feels physically present over the facility's floor.
 */
function createFloorContactTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0.0, "rgba(9, 6, 5, 0.56)");
  grad.addColorStop(0.32, "rgba(9, 6, 5, 0.34)");
  grad.addColorStop(0.68, "rgba(212, 158, 82, 0.06)");
  grad.addColorStop(1.0, "rgba(9, 6, 5, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/** Smooth circular optical bokeh & central spark flare texture (eliminates pixelated square points). */
function createGlowSpriteTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0.0, "rgba(255, 249, 238, 1.0)");
  grad.addColorStop(0.22, "rgba(243, 213, 160, 0.85)");
  grad.addColorStop(0.55, "rgba(212, 158, 82, 0.28)");
  grad.addColorStop(1.0, "rgba(212, 158, 82, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/**
 * Builds the continuous 5-stage sculptural centerpiece: THE EVOLUTION OF AN IDEA.
 * Integrated into the photorealistic facility with matched lighting & floor shadow:
 *  - Stage 1 (0–20%): The Spark (warm incandescent core + halo + buoyant idea motes)
 *  - Stage 2 (20–40%): Research & Planning (particles align into vertices & illuminated paths)
 *  - Stage 3 (40–60%): Engineering & Development (precision metallic trusses & caliper rings)
 *  - Stage 4 (60–80%): Successful Innovation (chamfered glass enclosure + machined bronze plates)
 *  - Stage 5 (80–100%): The Realization (smoothly dissolves into warm golden light)
 */
export function buildIdeaEvolution(quality: StudioQuality): IdeaEvolutionRig {
  const root = new Group();
  const geometries: BufferGeometry[] = [];
  const materials: Material[] = [];

  const track = <G extends BufferGeometry>(g: G) => {
    geometries.push(g);
    return g;
  };
  const trackMat = <M extends Material>(m: M) => {
    materials.push(m);
    return m;
  };

  // Subtle soft floor grounding pool directly beneath the centerpiece
  const contactTex = createFloorContactTexture();
  const glowTex = createGlowSpriteTexture();
  const groundGeo = track(new PlaneGeometry(3.8, 3.8));
  groundGeo.rotateX(-Math.PI / 2);
  const groundShadowMat = trackMat(
    new MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  const groundShadow = new Mesh(groundGeo, groundShadowMat);
  groundShadow.position.set(0, -1.62, 0);
  root.add(groundShadow);

  // --- Stage 1: Radiant Faceted Idea Core (replaces plain ball + Saturn ring) ---
  const sparkGroup = new Group();
  root.add(sparkGroup);

  const sparkGeo = track(new OctahedronGeometry(0.18, 0));
  const sparkMat = trackMat(
    new MeshStandardMaterial({
      color: "#fff8ed",
      emissive: "#f3d5a0",
      emissiveIntensity: 2.5,
      roughness: 0.08,
      metalness: 0.25,
    })
  );
  const sparkMesh = new Mesh(sparkGeo, sparkMat);
  sparkMesh.scale.set(0.95, 1.24, 0.95);
  sparkGroup.add(sparkMesh);

  // Counter-rotated inner golden lattice prism & champagne facet edge highlight
  const innerPrismGeo = track(new OctahedronGeometry(0.24, 0));
  const innerPrismEdgeGeo = track(new EdgesGeometry(innerPrismGeo));
  const innerPrismMat = trackMat(
    new LineBasicMaterial({
      color: "#f3d5a0",
      transparent: true,
      opacity: 0.78,
    })
  );
  const innerPrismEdges = new LineSegments(innerPrismEdgeGeo, innerPrismMat);
  innerPrismEdges.rotation.y = Math.PI * 0.25;
  sparkGroup.add(innerPrismEdges);

  // Three-axis thin astrolabe/precision gyroscope arcs (balanced engineering silhouette, not Saturn)
  const arcGeo = track(new TorusGeometry(0.32, 0.0055, 8, 48));
  const haloMat = trackMat(
    new MeshStandardMaterial({
      color: "#f3d5a0",
      emissive: "#d49e52",
      emissiveIntensity: 1.4,
      transparent: true,
      opacity: 0.62,
    })
  );
  const arcInstances = new InstancedMesh(arcGeo, haloMat, 3);
  const aMat = new Matrix4();
  const aPos = new Vector3();
  const aScale = new Vector3(1, 1, 1);
  const q1 = new Quaternion().setFromAxisAngle(new Vector3(1, 0.3, 0).normalize(), Math.PI * 0.34);
  const q2 = new Quaternion().setFromAxisAngle(new Vector3(0.2, 1, -0.4).normalize(), Math.PI * 0.56);
  const q3 = new Quaternion().setFromAxisAngle(new Vector3(-0.3, 0.2, 1).normalize(), Math.PI * 0.24);
  aMat.compose(aPos, q1, aScale);
  arcInstances.setMatrixAt(0, aMat);
  aMat.compose(aPos, q2, new Vector3(1.16, 1.16, 1.16));
  arcInstances.setMatrixAt(1, aMat);
  aMat.compose(aPos, q3, new Vector3(0.86, 0.86, 0.86));
  arcInstances.setMatrixAt(2, aMat);
  arcInstances.instanceMatrix.needsUpdate = true;
  sparkGroup.add(arcInstances);

  // Optical warm champagne aura flare behind the faceted core
  const flareMat = trackMat(
    new SpriteMaterial({
      map: glowTex,
      color: "#f3d5a0",
      transparent: true,
      opacity: 0.72,
      blending: AdditiveBlending,
      depthWrite: false,
    })
  );
  const flareSprite = new Sprite(flareMat);
  flareSprite.scale.set(1.25, 1.25, 1);
  sparkGroup.add(flareSprite);

  const orbitCount = quality === "high" ? 90 : quality === "medium" ? 60 : 36;
  const orbitStartPos = new Float32Array(orbitCount * 3);
  const orbitTargets = new Float32Array(orbitCount * 3);
  const orbitCurr = new Float32Array(orbitCount * 3);
  const orbitDrift = new Float32Array(orbitCount * 3);

  const sides = 8;
  const vertices: Vector3[] = [
    new Vector3(0, 0.64, 0),
    new Vector3(0, -0.64, 0),
  ];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    vertices.push(new Vector3(Math.cos(a) * 0.72, 0.34, Math.sin(a) * 0.72));
  }
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    vertices.push(new Vector3(Math.cos(a) * 0.72, -0.34, Math.sin(a) * 0.72));
  }

  for (let i = 0; i < orbitCount; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / orbitCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const rad = 0.46 + hash3(i, 2, 7) * 0.78;
    const sx = Math.sin(phi) * Math.cos(theta) * rad;
    const sy = Math.cos(phi) * rad * 0.88;
    const sz = Math.sin(phi) * Math.sin(theta) * rad;
    orbitStartPos[i * 3] = sx;
    orbitStartPos[i * 3 + 1] = sy;
    orbitStartPos[i * 3 + 2] = sz;
    orbitCurr[i * 3] = sx;
    orbitCurr[i * 3 + 1] = sy;
    orbitCurr[i * 3 + 2] = sz;

    const targetVertex = vertices[i % vertices.length];
    orbitTargets[i * 3] = targetVertex.x + (hash3(i, 5, 1) - 0.5) * 0.04;
    orbitTargets[i * 3 + 1] = targetVertex.y + (hash3(i, 8, 3) - 0.5) * 0.04;
    orbitTargets[i * 3 + 2] = targetVertex.z + (hash3(i, 4, 9) - 0.5) * 0.04;

    orbitDrift[i * 3] = sx * 2.2 + (hash3(i, 9, 2) - 0.5) * 1.2;
    orbitDrift[i * 3 + 1] = 0.9 + Math.abs(sy) * 1.7;
    orbitDrift[i * 3 + 2] = sz * 1.4 - 2.2 - hash3(i, 3, 6) * 2.0;
  }

  const orbitGeo = track(new BufferGeometry());
  orbitGeo.setAttribute("position", new BufferAttribute(orbitCurr, 3));
  const orbitMat = trackMat(
    new PointsMaterial({
      color: "#f7f1ea",
      map: glowTex,
      size: 0.095,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  );
  const orbitPoints = new Points(orbitGeo, orbitMat);
  root.add(orbitPoints);

  // --- Stage 2: Spatial Datum Nodes & Illuminated Exploration Pathways ---
  const nodeGeo = track(new OctahedronGeometry(0.032, 0));
  const nodeMat = trackMat(
    new MeshStandardMaterial({
      color: "#f3d5a0",
      emissive: "#d49e52",
      emissiveIntensity: 1.25,
      metalness: 0.85,
      roughness: 0.2,
    })
  );
  const nodeInstances = new InstancedMesh(nodeGeo, nodeMat, vertices.length);
  root.add(nodeInstances);

  const edges: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const topIdx = 2 + i;
    const nextTop = 2 + ((i + 1) % sides);
    const botIdx = 2 + sides + i;
    const nextBot = 2 + sides + ((i + 1) % sides);

    edges.push([0, topIdx]);
    edges.push([1, botIdx]);
    edges.push([topIdx, nextTop]);
    edges.push([botIdx, nextBot]);
    edges.push([topIdx, botIdx]);
    if (i % 2 === 0) edges.push([topIdx, nextBot]);
  }

  const pathwayPositions = new Float32Array(edges.length * 6);
  const pathwayGeo = track(new BufferGeometry());
  pathwayGeo.setAttribute("position", new BufferAttribute(pathwayPositions, 3));
  const pathwayMat = trackMat(
    new LineBasicMaterial({
      color: "#f3d5a0",
      transparent: true,
      opacity: 0,
    })
  );
  const pathwayLines = new LineSegments(pathwayGeo, pathwayMat);
  root.add(pathwayLines);

  // --- Stage 3: Precision Metallic Framework & Orthogonal Caliper Rings ---
  const strutGeo = track(new CylinderGeometry(0.014, 0.014, 1, 6));
  const strutMat = trackMat(
    new MeshStandardMaterial({
      color: "#d49e52",
      emissive: "#9e4a24",
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0,
    })
  );
  const strutInstances = new InstancedMesh(strutGeo, strutMat, edges.length);
  root.add(strutInstances);

  const caliperGroup = new Group();
  const caliperGeo = track(new TorusGeometry(0.62, 0.012, 8, 48));
  const caliperMat = trackMat(
    new MeshStandardMaterial({
      color: "#f3d5a0",
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0,
    })
  );
  const caliperA = new Mesh(caliperGeo, caliperMat);
  caliperA.rotation.x = Math.PI * 0.5;
  const caliperB = new Mesh(caliperGeo, caliperMat);
  caliperB.scale.setScalar(0.84);
  caliperB.rotation.z = Math.PI * 0.25;
  caliperGroup.add(caliperA, caliperB);
  root.add(caliperGroup);

  const upVec = new Vector3(0, 1, 0);
  const edgeMidpoints: Vector3[] = [];
  const edgeQuats: Quaternion[] = [];
  const edgeLengths: number[] = [];
  const tmpDir = new Vector3();
  const tmpScale = new Vector3();
  const tmpMat = new Matrix4();

  for (let i = 0; i < edges.length; i++) {
    const a = vertices[edges[i][0]];
    const b = vertices[edges[i][1]];
    edgeMidpoints.push(new Vector3().addVectors(a, b).multiplyScalar(0.5));
    tmpDir.subVectors(b, a);
    edgeLengths.push(tmpDir.length());
    tmpDir.normalize();
    edgeQuats.push(new Quaternion().setFromUnitVectors(upVec, tmpDir));
  }

  // --- Stage 4: Engineered Optical Prototype Housing + Machined Bronze Caps ---
  const enclosureGroup = new Group();
  root.add(enclosureGroup);

  const housingGeo = track(new CylinderGeometry(0.88, 0.88, 1.38, 8, 1, false));
  const housingMat = trackMat(
    new MeshPhysicalMaterial({
      color: "#f7ead2",
      metalness: 0.14,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.45,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );
  const housingMesh = new Mesh(housingGeo, housingMat);
  enclosureGroup.add(housingMesh);

  const capGeo = track(new CylinderGeometry(0.68, 0.90, 0.14, 8));
  const capMat = trackMat(
    new MeshStandardMaterial({
      color: "#9e4a24",
      emissive: "#3b1b0e",
      emissiveIntensity: 0.28,
      metalness: 0.88,
      roughness: 0.22,
      transparent: true,
      opacity: 0,
    })
  );
  const capInstances = new InstancedMesh(capGeo, capMat, 2);
  const cMat = new Matrix4();
  const cQuatTop = new Quaternion();
  const cQuatBot = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.PI);
  const cScale = new Vector3(1, 1, 1);
  cMat.compose(new Vector3(0, 0.76, 0), cQuatTop, cScale);
  capInstances.setMatrixAt(0, cMat);
  cMat.compose(new Vector3(0, -0.76, 0), cQuatBot, cScale);
  capInstances.setMatrixAt(1, cMat);
  capInstances.instanceMatrix.needsUpdate = true;
  enclosureGroup.add(capInstances);

  const edgeGeo = track(new EdgesGeometry(housingGeo, 15));
  const edgeGlowMat = trackMat(
    new LineBasicMaterial({
      color: "#f3d5a0",
      transparent: true,
      opacity: 0,
    })
  );
  const housingEdges = new LineSegments(edgeGeo, edgeGlowMat);
  enclosureGroup.add(housingEdges);

  // --- Stage 5: Controlled Golden Realization Dissolution ---
  const realizeCount = quality === "high" ? 130 : quality === "medium" ? 85 : 48;
  const realizeOrigin = new Float32Array(realizeCount * 3);
  const realizeCurr = new Float32Array(realizeCount * 3);
  const realizeVel = new Float32Array(realizeCount * 3);

  for (let i = 0; i < realizeCount; i++) {
    const a = hash3(i, 1, 7) * Math.PI * 2;
    const h = (hash3(i, 3, 5) - 0.5) * 1.9;
    const r = 0.45 + hash3(i, 6, 4) * 0.45;
    const ox = Math.cos(a) * r;
    const oz = Math.sin(a) * r;
    realizeOrigin[i * 3] = ox;
    realizeOrigin[i * 3 + 1] = h;
    realizeOrigin[i * 3 + 2] = oz;
    realizeCurr[i * 3] = ox;
    realizeCurr[i * 3 + 1] = h;
    realizeCurr[i * 3 + 2] = oz;

    realizeVel[i * 3] = Math.cos(a + 0.6) * (1.6 + hash3(i, 7, 4) * 1.8);
    realizeVel[i * 3 + 1] = 0.7 + hash3(i, 2, 9) * 2.2;
    realizeVel[i * 3 + 2] = -1.8 - hash3(i, 8, 6) * 2.8;
  }

  const realizeGeo = track(new BufferGeometry());
  realizeGeo.setAttribute("position", new BufferAttribute(realizeCurr, 3));
  const realizeMat = trackMat(
    new PointsMaterial({
      color: "#fff8ed",
      map: glowTex,
      size: 0.11,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  );
  const realizePoints = new Points(realizeGeo, realizeMat);
  root.add(realizePoints);

  const tmpPos = new Vector3();
  let warmed = false;

  const updateStage = (p: number, t: number) => {
    const exploreT = smooth(0.14, 0.36, p);
    const constructT = smooth(0.36, 0.58, p);
    const innovateT = smooth(0.56, 0.74, p);
    // Begin dissolving solid metallic housing cleanly across 74%..84% so Scene 05 (80%) reads
    // through luminous rising golden particles rather than competing with solid geometry.
    const dissolveT = smooth(0.74, 0.87, p);
    const remainT = 1 - dissolveT;

    // Ground contact shadow fades smoothly during Stage 5 realization
    groundShadowMat.opacity = (0.68 + innovateT * 0.22) * (1 - smooth(0.75, 0.88, p));
    groundShadow.scale.setScalar(0.84 + innovateT * 0.32 + dissolveT * 0.45);

    // 1. Core Spark, Prism Frame, Precision Gyroscope Arcs & Optical Flare
    const pulse = Math.sin(t * 2.4) * 0.055;
    const sparkScale = (0.8 + exploreT * 0.16 + innovateT * 0.24) * (1 - dissolveT * 0.72) + pulse * remainT;
    sparkGroup.scale.setScalar(Math.max(0.001, sparkScale));
    sparkMesh.rotation.y = t * 0.45;
    innerPrismEdges.rotation.y = -t * 0.35 + p * Math.PI * 0.5;
    innerPrismEdges.rotation.x = Math.sin(t * 0.5) * 0.18;
    arcInstances.rotation.y = t * 0.28;
    arcInstances.rotation.z = -t * 0.16;
    const sparkFade = 1 - smooth(0.86, 0.96, p);
    sparkMat.emissiveIntensity = (2.4 + Math.sin(t * 2.4) * 0.45) * (1 + dissolveT * 0.7) * sparkFade;
    innerPrismMat.opacity = (0.78 - innovateT * 0.24) * (1 - smooth(0.78, 0.88, p));
    haloMat.opacity = (0.62 - innovateT * 0.18) * (1 - smooth(0.78, 0.88, p));
    flareMat.opacity = (0.72 + Math.sin(t * 2.4) * 0.12) * (1 - smooth(0.88, 0.98, p));
    flareSprite.scale.setScalar(1.28 + Math.sin(t * 2.4) * 0.08 + dissolveT * 0.6);

    // 2. Orbit Particles
    const orbitAttr = orbitGeo.attributes.position as BufferAttribute;
    for (let i = 0; i < orbitCount; i++) {
      const i3 = i * 3;
      const sx = orbitStartPos[i3];
      const sy = orbitStartPos[i3 + 1];
      const sz = orbitStartPos[i3 + 2];

      const angle = t * (0.28 + (i % 5) * 0.04) * (1 - exploreT * 0.85);
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      const rx = sx * ca - sz * sa;
      const rz = sx * sa + sz * ca;

      const bx = lerp(rx, orbitTargets[i3], exploreT);
      const by = lerp(sy + Math.sin(t * 1.1 + i) * 0.05 * (1 - exploreT), orbitTargets[i3 + 1], exploreT);
      const bz = lerp(rz, orbitTargets[i3 + 2], exploreT);

      orbitCurr[i3] = bx + orbitDrift[i3] * dissolveT;
      orbitCurr[i3 + 1] = by + orbitDrift[i3 + 1] * dissolveT;
      orbitCurr[i3 + 2] = bz + orbitDrift[i3 + 2] * dissolveT;
    }
    orbitAttr.needsUpdate = true;
    orbitMat.opacity = (0.9 - constructT * 0.42 + dissolveT * 0.55) * (1 - smooth(0.92, 1.0, p));

    // 3. Engineering Vertex Nodes
    const nodeScale = smooth(0.16, 0.34, p) * (1 - smooth(0.74, 0.84, p));
    nodeInstances.visible = !warmed || nodeScale > 0.005;
    if (nodeInstances.visible) {
      tmpScale.setScalar(Math.max(0.001, nodeScale));
      for (let i = 0; i < vertices.length; i++) {
        tmpPos.copy(vertices[i]).multiplyScalar(1 + dissolveT * 0.45);
        tmpMat.compose(tmpPos, edgeQuats[0], tmpScale);
        nodeInstances.setMatrixAt(i, tmpMat);
      }
      nodeInstances.instanceMatrix.needsUpdate = true;
    }

    // 4. Illuminated Exploration Pathways
    const lineDrawT = smooth(0.18, 0.40, p);
    const lineOpacity = smooth(0.16, 0.28, p) * (1 - constructT * 0.45) * remainT;
    pathwayLines.visible = !warmed || lineOpacity > 0.01;
    pathwayMat.opacity = lineOpacity * 0.88;
    if (pathwayLines.visible) {
      const pAttr = pathwayGeo.attributes.position as BufferAttribute;
      for (let i = 0; i < edges.length; i++) {
        const stagger = clamp01((lineDrawT - (i / edges.length) * 0.38) / 0.62);
        const a = vertices[edges[i][0]];
        const b = vertices[edges[i][1]];
        const i6 = i * 6;
        pathwayPositions[i6] = a.x;
        pathwayPositions[i6 + 1] = a.y;
        pathwayPositions[i6 + 2] = a.z;
        pathwayPositions[i6 + 3] = lerp(a.x, b.x, stagger);
        pathwayPositions[i6 + 4] = lerp(a.y, b.y, stagger);
        pathwayPositions[i6 + 5] = lerp(a.z, b.z, stagger);
      }
      pAttr.needsUpdate = true;
    }

    // 5. Precision Metallic Struts & Caliper Rings
    const strutVis = constructT * (1 - smooth(0.74, 0.83, p));
    strutInstances.visible = !warmed || strutVis > 0.01;
    strutMat.opacity = strutVis * 0.92;
    if (strutInstances.visible) {
      for (let i = 0; i < edges.length; i++) {
        const grow = clamp01((constructT - (i / edges.length) * 0.34) / 0.66) * (1 - dissolveT * 0.5);
        tmpPos.copy(edgeMidpoints[i]).multiplyScalar(1 + dissolveT * 0.34);
        tmpScale.set(Math.max(0.001, strutVis), Math.max(0.001, edgeLengths[i] * grow), Math.max(0.001, strutVis));
        tmpMat.compose(tmpPos, edgeQuats[i], tmpScale);
        strutInstances.setMatrixAt(i, tmpMat);
      }
      strutInstances.instanceMatrix.needsUpdate = true;
    }
    caliperGroup.visible = !warmed || strutVis > 0.01;
    caliperMat.opacity = strutVis * 0.85;
    caliperGroup.scale.setScalar(0.55 + constructT * 0.45);
    caliperA.rotation.z = t * 0.28;
    caliperB.rotation.y = -t * 0.36;

    // 6. Engineered Optical Housing + Machined Bronze Caps
    const encOp = innovateT * (1 - smooth(0.73, 0.82, p));
    enclosureGroup.visible = !warmed || encOp > 0.01;
    if (enclosureGroup.visible) {
      enclosureGroup.scale.setScalar((0.86 + innovateT * 0.14) * (1 + dissolveT * 0.12));
      housingMat.opacity = encOp * 0.26;
      capMat.opacity = encOp * 0.92;
      edgeGlowMat.opacity = encOp * 0.72;
    }

    // 7. Golden Light Dispersion
    const rVis = smooth(0.73, 0.83, p) * (1 - smooth(0.93, 1.0, p));
    realizePoints.visible = !warmed || rVis > 0.005;
    if (realizePoints.visible) {
      const rAttr = realizeGeo.attributes.position as BufferAttribute;
      const spread = Math.pow(dissolveT, 1.15);
      for (let i = 0; i < realizeCount; i++) {
        const i3 = i * 3;
        realizeCurr[i3] = realizeOrigin[i3] + realizeVel[i3] * spread;
        realizeCurr[i3 + 1] = realizeOrigin[i3 + 1] + realizeVel[i3 + 1] * spread;
        realizeCurr[i3 + 2] = realizeOrigin[i3 + 2] + realizeVel[i3 + 2] * spread;
      }
      rAttr.needsUpdate = true;
      realizeMat.opacity = rVis * 0.95;
    }

    warmed = true;
  };

  updateStage(0.5, 0);
  warmed = true;

  return {
    root,
    sparkMat,
    edgeGlowMat,
    pathwayMat,
    groundShadowMat,
    updateStage,
    dispose: () => {
      contactTex.dispose();
      glowTex.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
