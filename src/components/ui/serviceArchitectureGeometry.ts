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

function bay(index: number, height: number, material: Material, label: Point) {
  const next = (index + 1) % 6;
  const outline = [perimeter[index], perimeter[next], court[next], court[index]];
  const cx = outline.reduce((sum, [x]) => sum + x, 0) / 4;
  const cy = outline.reduce((sum, [, y]) => sum + y, 0) / 4;
  const inset = outline.map(([x, y]): Point => [cx + (x - cx) * .982, cy + (y - cy) * .97 - height]);
  return { ...solid(inset, height + 47), material, label };
}

export const bays = {
  guidance: bay(4, 2, "ochre", [126, 370]),
  development: bay(5, 17, "clay", [102, 286]),
  implementation: bay(0, 32, "ochre", [390, 128]),
  explanation: bay(1, 9, "ivory", [895, 291]),
  documentation: bay(2, 0, "clay", [887, 366]),
  demo: bay(3, 12, "ivory", [369, 525]),
} satisfies Record<ServiceId, ReturnType<typeof bay>>;

// Back to front for the raised faces and upright artwork.
export const paintOrder: ServiceId[] = [
  "implementation", "development", "explanation", "guidance", "documentation", "demo",
];
