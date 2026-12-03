import { rig, type FaceKey } from '../content'

const GRID = 128
const SLOTS = 4
const SIGMA = 0.072
const SPRING = 260
const DAMPING = 11
const FADE = 0.09
const ALPHA_RES = 256

type Slot = {
  pointer: number | null
  ax: number
  ay: number
  ox: number
  oy: number
  vx: number
  vy: number
  tx: number
  ty: number
  live: boolean
}

const emptySlot = (): Slot => ({ pointer: null, ax: 0, ay: 0, ox: 0, oy: 0, vx: 0, vy: 0, tx: 0, ty: 0, live: false })

const f = (n: number) => n.toFixed(5)
const vec2 = (p: { x: number; y: number }) => `vec2(${f(p.x)}, ${f(p.y)})`

const FACE_VS = `#version 300 es
in vec2 aUv;
uniform vec3 uStage;
uniform vec2 uCanvas;
uniform vec4 uGrab[${SLOTS}];
out vec2 vUv;
out float vStretch;
void main() {
  vec2 p = uStage.xy + aUv * uStage.z;
  float stretch = 0.0;
  for (int i = 0; i < ${SLOTS}; i++) {
    vec4 g = uGrab[i];
    float len = length(g.zw) / uStage.z;
    float sig = ${f(SIGMA)} * (1.0 + 0.35 * len);
    vec2 d = aUv - g.xy;
    float w = exp(-dot(d, d) / (2.0 * sig * sig));
    p += g.zw * w;
    stretch += w * len;
  }
  vUv = aUv;
  vStretch = stretch;
  vec2 clip = p / uCanvas * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`

const FACE_FS = `#version 300 es
precision highp float;
in vec2 vUv;
in float vStretch;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uMix;
uniform float uFlush;
uniform float uAA;
out vec4 outColor;
float gauss(vec2 c, float s) {
  vec2 d = vUv - c;
  return exp(-dot(d, d) / (2.0 * s * s));
}
void main() {
  vec4 c = mix(texture(uTexA, vUv), texture(uTexB, vUv), uMix);
  float inDisc = 1.0 - smoothstep(${f(rig.disc.r)} - uAA, ${f(rig.disc.r)} + uAA, length(vUv - ${vec2(rig.disc)}));
  c *= max(step(vUv.y, ${f(rig.disc.y)}), inDisc);
  vec3 rgb = c.a > 0.0 ? c.rgb / c.a : vec3(0.0);
  float skin = smoothstep(0.04, 0.16, rgb.r - rgb.b);
  float blush = gauss(${vec2(rig.cheeks[0])}, 0.055) + gauss(${vec2(rig.cheeks[1])}, 0.055)
    + 0.8 * gauss(${vec2(rig.nose)}, ${f(rig.nose.r)});
  float face = 1.0 - smoothstep(0.55, 1.05, length((vUv - ${vec2(rig.face)}) / vec2(${f(rig.face.rx)}, ${f(rig.face.ry)})));
  float m = blush * smoothstep(0.0, 0.5, uFlush) + face * smoothstep(0.4, 1.0, uFlush) * 0.9
    + clamp(vStretch * 0.7, 0.0, 0.45);
  m = clamp(m, 0.0, 1.0) * skin;
  rgb *= mix(vec3(1.0), vec3(1.08, 0.56, 0.54), m);
  outColor = vec4(min(rgb, 1.0) * c.a, c.a);
}`

const DISC_VS = `#version 300 es
in vec2 aUv;
uniform vec3 uStage;
uniform vec2 uCanvas;
out vec2 vUv;
void main() {
  vUv = aUv;
  vec2 clip = (uStage.xy + aUv * uStage.z) / uCanvas * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`

const DISC_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform vec3 uColor;
uniform float uAA;
out vec4 outColor;
void main() {
  float a = 1.0 - smoothstep(${f(rig.disc.r)} - uAA, ${f(rig.disc.r)} + uAA, length(vUv - ${vec2(rig.disc)}));
  outColor = vec4(uColor * a, a);
}`

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram()!
  const stages = [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const
  for (const [type, source] of stages) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? 'shader compile failed')
    }
    gl.attachShader(program, shader)
  }
  gl.bindAttribLocation(program, 0, 'aUv')
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'program link failed')
  }
  return program
}

function createMesh(gl: WebGL2RenderingContext, uvs: Float32Array, indices: Uint16Array) {
  const vao = gl.createVertexArray()!
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  gl.bindVertexArray(null)
  return { vao, count: indices.length }
}

function faceGeometry() {
  const side = GRID + 1
  const uvs = new Float32Array(side * side * 2)
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) uvs.set([x / GRID, y / GRID], (y * side + x) * 2)
  }
  const indices = new Uint16Array(GRID * GRID * 6)
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const a = y * side + x
      const b = a + side
      indices.set([a, b, a + 1, a + 1, b, b + 1], (y * GRID + x) * 6)
    }
  }
  return { uvs, indices }
}

function discGeometry() {
  const { x, y, r } = rig.disc
  const e = r + 0.01
  return {
    uvs: new Float32Array([x - e, y - e, x + e, y - e, x - e, y + e, x + e, y + e]),
    indices: new Uint16Array([0, 2, 1, 1, 2, 3]),
  }
}

function alphaMap(image: HTMLImageElement) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = ALPHA_RES
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('2d context unavailable')
  ctx.drawImage(image, 0, 0, ALPHA_RES, ALPHA_RES)
  const data = ctx.getImageData(0, 0, ALPHA_RES, ALPHA_RES).data
  const alpha = new Uint8Array(ALPHA_RES * ALPHA_RES)
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3]
  return alpha
}

export class FaceEngine {
  flush = 0
  private gl: WebGL2RenderingContext
  private canvas: HTMLCanvasElement
  private images: Record<FaceKey, HTMLImageElement>
  private textures = new Map<HTMLImageElement, WebGLTexture>()
  private faceProgram: WebGLProgram
  private discProgram: WebGLProgram
  private faceMesh: ReturnType<typeof createMesh>
  private discMesh: ReturnType<typeof createMesh>
  private uniforms: Record<
    'stage' | 'canvas' | 'grab' | 'texA' | 'texB' | 'mix' | 'flush' | 'aa' | 'discStage' | 'discCanvas' | 'discColor' | 'discAA',
    WebGLUniformLocation | null
  >
  private color: [number, number, number]
  private alpha: Uint8Array
  private texA: WebGLTexture
  private texB: WebGLTexture
  private mix = 1
  private slots = Array.from({ length: SLOTS }, emptySlot)
  private grabData = new Float32Array(SLOTS * 4)
  private stage = { x: 0, y: 0, size: 1 }
  private width = 1
  private height = 1
  private dpr = 1
  private raf = 0
  private last = 0
  private lastHeld = -Infinity
  private warmTimer = 0

  constructor(canvas: HTMLCanvasElement, images: Record<FaceKey, HTMLImageElement>, discColor: string) {
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true, alpha: true })
    if (!gl) throw new Error('WebGL2 unavailable')
    this.gl = gl
    this.canvas = canvas
    this.images = images

    this.faceProgram = createProgram(gl, FACE_VS, FACE_FS)
    this.discProgram = createProgram(gl, DISC_VS, DISC_FS)
    const face = faceGeometry()
    this.faceMesh = createMesh(gl, face.uvs, face.indices)
    const disc = discGeometry()
    this.discMesh = createMesh(gl, disc.uvs, disc.indices)

    const at = (p: WebGLProgram, name: string) => gl.getUniformLocation(p, name)
    this.uniforms = {
      stage: at(this.faceProgram, 'uStage'),
      canvas: at(this.faceProgram, 'uCanvas'),
      grab: at(this.faceProgram, 'uGrab'),
      texA: at(this.faceProgram, 'uTexA'),
      texB: at(this.faceProgram, 'uTexB'),
      mix: at(this.faceProgram, 'uMix'),
      flush: at(this.faceProgram, 'uFlush'),
      aa: at(this.faceProgram, 'uAA'),
      discStage: at(this.discProgram, 'uStage'),
      discCanvas: at(this.discProgram, 'uCanvas'),
      discColor: at(this.discProgram, 'uColor'),
      discAA: at(this.discProgram, 'uAA'),
    }

    const hex = parseInt(discColor.slice(1), 16)
    this.color = [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255]
    this.alpha = alphaMap(images.base)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    this.texA = this.texB = this.texture('base')
  }

  get held() {
    return this.slots.some((s) => s.live && s.pointer !== null)
  }

  /** Largest live offset, as a fraction of the stage size. */
  get stretch() {
    return this.slots.reduce((max, s) => (s.live ? Math.max(max, Math.hypot(s.ox, s.oy) / this.stage.size) : max), 0)
  }

  resize(width: number, height: number, dpr: number) {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    this.dpr = dpr
    const w = Math.round(this.width * dpr)
    const h = Math.round(this.height * dpr)
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w
      this.canvas.height = h
    }
  }

  setStage(x: number, y: number, size: number) {
    this.stage = { x, y, size: Math.max(1, size) }
    this.render()
  }

  /** Returns the rest-pose UV under a canvas-space point, or null if it misses the face. */
  pick(px: number, py: number) {
    const { x, y, size } = this.stage
    const tu = (px - x) / size
    const tv = (py - y) / size
    let u = tu
    let v = tv
    for (let i = 0; i < 5; i++) {
      let dx = 0
      let dy = 0
      for (const s of this.slots) {
        if (!s.live) continue
        const sig = SIGMA * (1 + (0.35 * Math.hypot(s.ox, s.oy)) / size)
        const w = Math.exp(-((u - s.ax) ** 2 + (v - s.ay) ** 2) / (2 * sig * sig))
        dx += s.ox * w
        dy += s.oy * w
      }
      u = tu - dx / size
      v = tv - dy / size
    }
    if (!(u >= 0 && u < 1 && v >= 0 && v < 1)) return null
    const { disc } = rig
    if (v > disc.y && Math.hypot(u - disc.x, v - disc.y) > disc.r) return null
    const a = this.alpha[Math.floor(v * ALPHA_RES) * ALPHA_RES + Math.floor(u * ALPHA_RES)]
    return a > 120 ? { u, v } : null
  }

  grab(pointer: number, px: number, py: number, u: number, v: number) {
    const slot = this.takeSlot()
    if (!slot) return false
    Object.assign(slot, emptySlot(), { pointer, ax: u, ay: v, live: true })
    this.drag(pointer, px, py)
    return true
  }

  drag(pointer: number, px: number, py: number) {
    const slot = this.slots.find((s) => s.pointer === pointer)
    if (!slot) return
    const { x, y, size } = this.stage
    const cx = Math.min(this.width - 4, Math.max(4, px))
    const cy = Math.min(this.height - 4, Math.max(4, py))
    let dx = cx - (x + slot.ax * size)
    let dy = cy - (y + slot.ay * size)
    const len = Math.hypot(dx, dy)
    if (len > 0) {
      const max = 1.1 * size
      const k = (max * Math.tanh(len / max)) / len
      dx *= k
      dy *= k
    }
    slot.tx = dx
    slot.ty = dy
  }

  release(pointer: number) {
    const slot = this.slots.find((s) => s.pointer === pointer)
    if (slot) slot.pointer = null
  }

  poke(u: number, v: number) {
    const slot = this.takeSlot()
    if (!slot) return
    const { size } = this.stage
    Object.assign(slot, emptySlot(), { ax: u, ay: v, vx: (0.5 - u) * size * 2.2, vy: size * 0.9, live: true })
  }

  setFace(key: FaceKey) {
    const next = this.texture(key)
    if (next === this.texB) return
    if (this.mix >= 0.5) this.texA = this.texB
    this.texB = next
    this.mix = 0
  }

  /** Uploads the remaining textures gradually so the first swap never hitches. */
  warm() {
    const pending = (Object.keys(this.images) as FaceKey[]).filter((k) => !this.textures.has(this.images[k]))
    const next = () => {
      const key = pending.shift()
      if (!key) return
      this.texture(key)
      this.warmTimer = window.setTimeout(next, 30)
    }
    this.warmTimer = window.setTimeout(next, 30)
  }

  start() {
    if (this.raf) return
    this.last = performance.now()
    const frame = (now: number) => {
      const dt = Math.min(1 / 30, (now - this.last) / 1000)
      if (dt > 0) {
        this.last = now
        this.step(dt, now / 1000)
      }
      this.render()
      this.raf = requestAnimationFrame(frame)
    }
    this.raf = requestAnimationFrame(frame)
  }

  stop() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  destroy() {
    this.stop()
    clearTimeout(this.warmTimer)
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }

  private takeSlot(): Slot | undefined {
    const free = this.slots.find((s) => !s.live)
    if (free) return free
    return this.slots
      .filter((s) => s.pointer === null)
      .sort((a, b) => Math.hypot(a.ox, a.oy) - Math.hypot(b.ox, b.oy))[0]
  }

  private texture(key: FaceKey) {
    const image = this.images[key]
    let tex = this.textures.get(image)
    if (tex) return tex
    const { gl } = this
    tex = gl.createTexture()!
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    this.textures.set(image, tex)
    return tex
  }

  private step(dt: number, now: number) {
    for (const s of this.slots) {
      if (!s.live) continue
      if (s.pointer !== null) {
        const k = Math.min(1, dt * 38)
        const dx = (s.tx - s.ox) * k
        const dy = (s.ty - s.oy) * k
        s.ox += dx
        s.oy += dy
        s.vx = dx / dt
        s.vy = dy / dt
        continue
      }
      const h = dt / 3
      for (let i = 0; i < 3; i++) {
        s.vx += (-SPRING * s.ox - DAMPING * s.vx) * h
        s.vy += (-SPRING * s.oy - DAMPING * s.vy) * h
        s.ox += s.vx * h
        s.oy += s.vy * h
      }
      if (Math.hypot(s.ox, s.oy) < 0.25 && Math.hypot(s.vx, s.vy) < 6) Object.assign(s, emptySlot())
    }

    if (this.held) {
      this.flush = Math.min(1, this.flush + dt * 0.3 * Math.min(1, this.stretch / 0.4 + 0.15))
      this.lastHeld = now
    } else if (now - this.lastHeld >= 1.6) {
      this.flush = Math.max(0, this.flush - dt * 0.07)
    }

    this.mix = Math.min(1, this.mix + dt / FADE)
  }

  private render() {
    const { gl, uniforms: u, stage } = this
    const aa = 1 / (stage.size * this.dpr)
    gl.viewport(0, 0, this.canvas.width, this.canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    gl.useProgram(this.discProgram)
    gl.uniform3f(u.discStage, stage.x, stage.y, stage.size)
    gl.uniform2f(u.discCanvas, this.width, this.height)
    gl.uniform3f(u.discColor, ...this.color)
    gl.uniform1f(u.discAA, aa)
    gl.bindVertexArray(this.discMesh.vao)
    gl.drawElements(gl.TRIANGLES, this.discMesh.count, gl.UNSIGNED_SHORT, 0)

    this.slots.forEach((s, i) => this.grabData.set([s.ax, s.ay, s.ox, s.oy], i * 4))
    gl.useProgram(this.faceProgram)
    gl.uniform3f(u.stage, stage.x, stage.y, stage.size)
    gl.uniform2f(u.canvas, this.width, this.height)
    gl.uniform4fv(u.grab, this.grabData)
    gl.uniform1f(u.mix, this.mix)
    gl.uniform1f(u.flush, this.flush)
    gl.uniform1f(u.aa, aa)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.texA)
    gl.uniform1i(u.texA, 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, this.texB)
    gl.uniform1i(u.texB, 1)
    gl.bindVertexArray(this.faceMesh.vao)
    gl.drawElements(gl.TRIANGLES, this.faceMesh.count, gl.UNSIGNED_SHORT, 0)
    gl.bindVertexArray(null)
  }
}
