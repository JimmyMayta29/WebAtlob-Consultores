export interface PolarOrbitParams {
  index: number;
  total: number;
  angleRad: number;
  cx: number;
  cy: number;
  radiusX: number;
  verticalFactor: number;
}

export interface PolarCardPosition {
  x: number;
  y: number;
  theta: number;
  depth: number; // -1 (back) to +1 (front)
  scale: number;
  zIndex: number;
}

/**
 * Computes elliptical polar coordinates for an item in an orbital carousel.
 * x = cx + r * cos(theta)
 * y = cy + r * sin(theta) * verticalFactor
 */
export function computePolarCardPosition({
  index,
  total,
  angleRad,
  cx,
  cy,
  radiusX,
  verticalFactor,
}: PolarOrbitParams): PolarCardPosition {
  const safeTotal = Math.max(1, total);
  const theta = angleRad + (index * Math.PI * 2) / safeTotal;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const x = Number((cx + radiusX * cosT).toFixed(2));
  const y = Number((cy + radiusX * sinT * verticalFactor).toFixed(2));
  const depth = Number(sinT.toFixed(4));
  const scale = Number((0.96 + ((sinT + 1) / 2) * 0.08).toFixed(4));
  const zIndex = Math.round(10 + ((sinT + 1) / 2) * 10);

  return { x, y, theta, depth, scale, zIndex };
}

/**
 * Smooth scalar linear interpolation for angular velocity damping.
 */
export function lerpValue(current: number, target: number, alpha: number): number {
  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  return current + (target - current) * clampedAlpha;
}
