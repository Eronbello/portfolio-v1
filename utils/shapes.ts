// Point clouds for the hero particle field. Units: y spans about -1..1, origin at the centre.
export type Shape = 'photo' | 'wave' | 'chat' | 'issue' | 'rail'
type P = [number, number]

function arc(cx: number, cy: number, r: number, a0: number, a1: number, steps = 24): P[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = a0 + (a1 - a0) * i / steps
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P
  })
}

function roundRect(x0: number, y0: number, x1: number, y1: number, r: number): P[] {
  const h = Math.PI / 2
  return [...arc(x1 - r, y1 - r, r, 0, h), ...arc(x0 + r, y1 - r, r, h, 2 * h), ...arc(x0 + r, y0 + r, r, 2 * h, 3 * h), ...arc(x1 - r, y0 + r, r, 3 * h, 4 * h), [x1, y1 - r]]
}

const paths: Record<Shape, () => P[][]> = {
  // a phone playing the finished ad
  photo: () => [roundRect(-0.52, -0.95, 0.52, 0.95, 0.16), [[-0.14, 0.78], [0.14, 0.78]], [[-0.12, 0.22], [-0.12, -0.22], [0.24, 0], [-0.12, 0.22]], [[-0.38, -0.7], [0.38, -0.7]]],
  // a voice waveform
  wave: () => [0.3, 0.55, 0.8, 0.45, 0.95, 0.7, 0.35, 0.85, 0.6, 0.4, 0.75, 0.5, 0.25].map((h, i) => {
    const x = -1.2 + i * 0.2
    return [[x, -h], [x, h]] as P[]
  }),
  // a chat bubble with three dots
  chat: () => [roundRect(-1.05, -0.45, 1.05, 0.8, 0.3), [[-0.55, -0.45], [-0.8, -0.85], [-0.25, -0.45]], ...[-0.4, 0, 0.4].map(x => arc(x, 0.18, 0.09, 0, Math.PI * 2, 12))],
  // a passed check
  issue: () => [arc(0, 0, 0.9, 0, Math.PI * 2, 64), [[-0.42, 0.02], [-0.1, -0.32], [0.48, 0.34]]],
  // the machine's dashed rail
  rail: () => Array.from({ length: 12 }, (_, i) => [[-1.7 + i * 0.29, 0], [-1.55 + i * 0.29, 0]] as P[]),
}

// n points spread evenly along the shape's outline, with a little jitter so it reads as a cloud.
export function sampleShape(shape: Shape, n: number, rnd: () => number = Math.random): Float32Array {
  const segs: [P, P, number][] = []
  for (const path of paths[shape]()) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1]
      const b = path[i]
      segs.push([a, b, Math.hypot(b[0] - a[0], b[1] - a[1])])
    }
  }
  const total = segs.reduce((t, s) => t + s[2], 0)
  const out = new Float32Array(n * 3)
  let si = 0
  let acc = 0
  for (let i = 0; i < n; i++) {
    const at = (i + 0.5) / n * total
    while (si < segs.length - 1 && acc + segs[si][2] < at) acc += segs[si++][2]
    const [a, b, len] = segs[si]
    const t = len ? (at - acc) / len : 0
    out[i * 3] = a[0] + (b[0] - a[0]) * t + (rnd() - 0.5) * 0.05
    out[i * 3 + 1] = a[1] + (b[1] - a[1]) * t + (rnd() - 0.5) * 0.05
    out[i * 3 + 2] = 0
  }
  return out
}
