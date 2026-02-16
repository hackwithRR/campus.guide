export function getAngle(
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  return Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
}

export function getDistance(
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  return Math.hypot(x2 - x1, y2 - y1);
}
