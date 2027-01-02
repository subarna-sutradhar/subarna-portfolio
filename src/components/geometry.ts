// Precompute a family of parallel lines along a twisting ribbon. Animating the
// camera only needs a rotation and projection of the resulting vertices.
export const figures = ['Trefoil', 'Orbit', 'Wave'] as const
const { sin, cos, hypot, PI } = Math
const tau = PI * 2
const steps = 300
const threads = 64

function curve(kind: number, t: number) {
  if (kind === 1) return [2.36 * cos(t), 2.36 * sin(t), 1.3 * sin(3 * t)]
  if (kind === 2) return [2.44 * sin(t), 1.4 * sin(2 * t), -1.1 * cos(t)]
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.14 * sin(3 * t)]
}

export function makeFigure(kind: number) {
  const points = new Float32Array(steps * threads * 3)
  for (let n = 0; n < steps; n++) {
    const t = tau * n / steps
    const [x, y, z] = curve(kind, t)
    const [u, v, w] = curve(kind, t + 0.0001)
    const d = hypot(u - x, v - y, w - z)
    const tx = (u - x) / d, ty = (v - y) / d, tz = (w - z) / d
    const len = hypot(tx, ty)
    // Normal and binormal span the plane of each cross-section.
    const nx = ty / len, ny = -tx / len
    const radius = kind === 0 ? 1.36 + 0.16 * sin(3 * t + 0.7) : 1.02 + 0.28 * sin(4 * t)
    for (let k = 0; k < threads; k++) {
      const offset = k / (threads - 1)
      const a = t + .6 + .65 * sin(3 * t) + .48 * offset
      const distance = radius * (2 * offset - 1)
      let i = (k * steps + n) * 3
      const r = distance * cos(a), s = distance * sin(a)
      points[i++] = x + nx * r - tz * ny * s
      points[i++] = y + ny * r + tz * nx * s
      points[i++] = z - len * s
    }
  }
  return { points, xy: new Float32Array(steps * threads * 2) }
}

export function drawFigure(ctx: CanvasRenderingContext2D, { points, xy }: ReturnType<typeof makeFigure>,
  yaw: number, pitch: number, roll: number, dark: boolean) {
  const { width, height } = ctx.canvas
  ctx.clearRect(0, 0, width, height)
  const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch)
  const cr = cos(roll), sr = sin(roll)
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity

  for (let i = 0, j = 0; i < points.length; i += 3) {
    const x = cy * points[i] + sy * points[i + 2]
    const z = cy * points[i + 2] - sy * points[i]
    const y = cx * points[i + 1] - sx * z
    const scale = 1 / (1 - (sx * points[i + 1] + cx * z) * 0.048)
    const u = (cr * x - sr * y) * scale
    const v = (sr * x + cr * y) * scale
    left = Math.min(left, u)
    right = Math.max(right, u)
    top = Math.min(top, v)
    bottom = Math.max(bottom, v)
    xy[j++] = u
    xy[j++] = v
  }
  const size = Math.min(width * .97 / (right - left), height * .95 / (bottom - top))
  ctx.save()
  ctx.translate(width / 2, height / 2)
  ctx.scale(size, size)
  ctx.translate(-(right + left) / 2, -(top + bottom) / 2)
  ctx.strokeStyle = dark ? '#759aff' : '#143eff'
  ctx.lineWidth = 0.022
  ctx.globalAlpha = dark ? .78 : .93
  for (let j = 0; j < xy.length;) {
    ctx.beginPath()
    ctx.moveTo(xy[j++], xy[j++])
    for (let k = 1; k < steps; k++) ctx.lineTo(xy[j++], xy[j++])
    ctx.closePath()
    ctx.stroke()
  }
  ctx.restore()
}
