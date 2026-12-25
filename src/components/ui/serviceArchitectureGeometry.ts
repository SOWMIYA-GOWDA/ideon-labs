import type { ServiceId } from "../../content/services";

type Point = readonly [number, number];
type Material = "ochre" | "clay" | "ivory";

// Both contours run clockwise. Each bay shares its two radial seams with its neighbours.
const perimeter: Point[] = [[318, 116], [682, 116], [982, 332], [682, 572], [318, 572], [18, 332]];
const court: Point[] = [[425, 265], [575, 265], [659, 332], [575, 403], [425, 403], [341, 332]];
const points = (path: Point[]) => path.map(([x, y]) => `${x},${y}`).join(" ");

function chamfer(path: Point[], radius: number) {
  return path.flatMap(([x, y], i) =>
    [-1, 1].map((step): Point => {
      const [u, v] = path[(i + step + path.length) % path.length];
      const t = radius / Math.hypot(u - x, v - y);
      return [x + t * (u - x), y + t * (v - y)];
    })
  );
}

// Keep real faces separate so that the return edges retain their own light direction.
function solid(outline: Point[], depth: number) {
  const top = chamfer(outline, 10);
  const sides = top.flatMap(([x, y], i) => {
    const [u, v] = top[(i + 1) % top.length];
    if (x <= u) return [];
    return [{
      face: points([[x, y], [u, v], [u, v + depth], [x, y + depth]]),
      bevel: points([[x, y + 6], [u, v + 6]]),
      shade: (v - y) / (x - u) > 0,
    }];
  });
  return { top: points(top), sides, corners: top, depth };
}

export const foundation = solid(perimeter, 22);
export const well = points(chamfer(court, 10));

export const HUB_CENTER: Point = [500, 353];

function bay(index: number, height: number, material: Material, label: Point) {
  const next = (index + 1) % 6;
  const outline = [perimeter[index], perimeter[next], court[next], court[index]];
  const cx = outline.reduce((sum, [x]) => sum + x, 0) / 4;
  const cy = outline.reduce((sum, [, y]) => sum + y, 0) / 4;
  const inset = outline.map(([x, y]): Point => [cx + (x - cx) * .982, cy + (y - cy) * .97 - height]);

  // Compute structural conduit path linking central IDEON well rim to inner edge of each bay.
  const [innerA, innerB] = [court[next], court[index]];
  const courtMid: Point = [(innerA[0] + innerB[0]) / 2, (innerA[1] + innerB[1]) / 2];
  const bayInnerMid: Point = [(inset[2][0] + inset[3][0]) / 2, (inset[2][1] + inset[3][1]) / 2];
  const dx = courtMid[0] - HUB_CENTER[0];
  const dy = courtMid[1] - HUB_CENTER[1];
  const rx = 126;
  const ry = 53;
  const norm = Math.hypot(dx / rx, dy / ry) || 1;
  const hubRim: Point = [
    Math.round((HUB_CENTER[0] + dx / norm) * 10) / 10,
    Math.round((HUB_CENTER[1] + dy / norm) * 10) / 10,
  ];
  const entry: Point = [
    Math.round((bayInnerMid[0] + (cx - bayInnerMid[0]) * 0.22) * 10) / 10,
    Math.round((bayInnerMid[1] + (cy - bayInnerMid[1]) * 0.22) * 10) / 10,
  ];
  const conduitPath = `M${hubRim[0]} ${hubRim[1]} L${Math.round(courtMid[0])} ${Math.round(courtMid[1])} L${entry[0]} ${entry[1]}`;
  const angleDeg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);

  return {
    ...solid(inset, height + 47),
    material,
    label,
    hitPolygon: points(inset),
    conduitPath,
    hubRim,
    terminal: entry,
    angleDeg,
  };
}

export const bays = {
  guidance: bay(4, 2, "ochre", [122, 372]),
  development: bay(5, 17, "clay", [102, 286]),
  implementation: bay(0, 32, "ochre", [378, 134]),
  explanation: bay(1, 9, "ivory", [896, 291]),
  documentation: bay(2, 0, "clay", [888, 368]),
  demo: bay(3, 12, "ivory", [350, 536]),
} satisfies Record<ServiceId, ReturnType<typeof bay>>;

// Back to front for the raised faces and upright artwork.
export const paintOrder: ServiceId[] = [
  "implementation", "development", "explanation", "guidance", "documentation", "demo",
];
