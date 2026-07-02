export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** frame-rate independent damping toward a target */
export const damp = (current: number, target: number, lambda: number, dt: number) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt))

/** map x from [a,b] to [c,d] */
export const mapRange = (x: number, a: number, b: number, c: number, d: number) =>
  c + ((d - c) * (x - a)) / (b - a)

/** 0..1 ramp between edge0 and edge1 (no smoothing) */
export const range01 = (x: number, edge0: number, edge1: number) =>
  clamp((x - edge0) / (edge1 - edge0))

export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/** hex string -> [r,g,b] in 0..1 */
export const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
