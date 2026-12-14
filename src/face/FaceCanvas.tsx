import { useEffect, useRef, useState, type RefObject } from 'react'
import { faces, person, releaseFaces, rig, type FaceKey } from '../content'
import { FaceEngine } from './engine'

export type Mood = { face: FaceKey; patience: number; pulls: number }

type Props = {
  stageRef: RefObject<HTMLDivElement | null>
  discColor: string
  onMood: (mood: Mood) => void
}

type Finger = { t: number; x: number; y: number; moved: number; u: number; v: number; mouse: boolean }

const TAP_MS = 240
const TAP_PX = 8
const CALM_MS = 5000
const SLEEP_MS = 6000
/** Patience (0–100) below which the face turns intense: a 30% drop from full. */
const INTENSE_BELOW = 70
/** Cursor above this height (fraction of the face, 0 = top of head) makes the face look up. */
const LOOK_UP_V = 0.3

const load = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })

const pct = (n: number) => `${n * 100}%`

const { disc } = rig
const fallbackMask = `linear-gradient(#000 ${pct(disc.y)}, transparent ${pct(disc.y)}), radial-gradient(ellipse ${pct(disc.r)} ${pct(disc.r)} at ${pct(disc.x)} ${pct(disc.y)}, #000 99.5%, transparent 100%)`

export default function FaceCanvas({ stageRef, discColor, onMood }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hitRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const hit = hitRef.current
    const ring = ringRef.current
    const stage = stageRef.current
    if (!canvas || !hit || !ring || !stage) return

    let alive = true
    let engine: FaceEngine | null = null
    let visible = true
    let mode: 'neutral' | 'held' | 'after' = 'neutral'
    let face: FaceKey = 'base'
    let cursor: { x: number; y: number } | null = null
    let releasedAt = 0
    let lastActive = performance.now()
    let lastRelease: FaceKey | null = null
    let pulls = 0
    let reported = ''
    const available = new Set<FaceKey>()
    const fingers = new Map<number, Finger>()

    const local = (clientX: number, clientY: number) => {
      const r = canvas.getBoundingClientRect()
      return { x: clientX - r.left, y: clientY - r.top }
    }

    const layout = () => {
      if (!alive) return
      const c = canvas.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const x = s.left - c.left
      const y = s.top - c.top
      Object.assign(hit.style, { left: `${x}px`, top: `${y}px`, width: `${s.width}px`, height: `${s.height}px` })
      engine?.resize(c.width, c.height, Math.min(2, window.devicePixelRatio || 1))
      engine?.setStage(x, y, s.width)
    }

    const report = () => {
      const patience = Math.round((1 - (engine?.flush ?? 0)) * 100)
      const key = `${face}|${patience}|${pulls}`
      if (key === reported) return
      reported = key
      onMood({ face, patience, pulls })
    }

    const show = (key: FaceKey) => {
      face = key
      engine?.setFace(key)
      report()
    }

    const idleFace = (): FaceKey => {
      if (!cursor) return 'base'
      const s = stage.getBoundingClientRect()
      const u = (cursor.x - s.left) / s.width
      const v = (cursor.y - s.top) / s.width
      if (Math.hypot(u - rig.nose.x, v - rig.nose.y) < rig.nose.r * 1.4) return 'x_cross'
      if (v < LOOK_UP_V) return 'l_up'
      const dx = u - 0.5
      return dx < -0.42 ? 'l_left' : dx > 0.42 ? 'l_right' : 'base'
    }

    // Resting expression: asleep if ignored, intense if patience ran out, otherwise follows the cursor.
    const neutralFace = (): FaceKey => {
      if (available.has('x_sleepy') && performance.now() - lastActive > SLEEP_MS) return 'x_sleepy'
      if (available.has('x_intense') && engine && (1 - engine.flush) * 100 < INTENSE_BELOW) return 'x_intense'
      return idleFace()
    }

    const wake = () => {
      lastActive = performance.now()
      if (mode === 'neutral') show(neutralFace())
    }

    const grabFace = (u: number, v: number): FaceKey => {
      const side = Math.abs(u - 0.5)
      let wanted: FaceKey = 'g_grimace'
      if (v < rig.hairLine || (side > rig.sides && v < 0.6)) wanted = 'g_ouch'
      else if (side > 0.07 && v > 0.44 && v < 0.66) wanted = 'g_squish'
      if (available.has(wanted)) return wanted
      return available.has('g_grimace') ? 'g_grimace' : 'base'
    }

    const releaseFace = (): FaceKey => {
      const options = releaseFaces.filter((k) => k !== lastRelease && available.has(k))
      const next = options[Math.floor(Math.random() * options.length)] ?? 'base'
      lastRelease = next
      return next
    }

    const setRing = (clientX: number, clientY: number, overHit: boolean) => {
      const held = [...fingers.values()].some((finger) => finger.mouse)
      const p = local(clientX, clientY)
      const on = held || (overHit && !!engine?.pick(p.x, p.y))
      ring.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      ring.dataset.on = on ? '1' : '0'
      ring.dataset.held = held ? '1' : '0'
      hit.style.cursor = on ? 'none' : ''
    }

    const onDown = (e: PointerEvent) => {
      lastActive = performance.now()
      if (!engine || fingers.size >= 4 || (e.pointerType === 'mouse' && e.button !== 0)) return
      layout()
      const p = local(e.clientX, e.clientY)
      const uv = engine.pick(p.x, p.y)
      if (!uv) return
      e.preventDefault()
      hit.setPointerCapture(e.pointerId)
      if (!engine.grab(e.pointerId, p.x, p.y, uv.u, uv.v)) return
      const mouse = e.pointerType === 'mouse'
      fingers.set(e.pointerId, { t: performance.now(), x: e.clientX, y: e.clientY, moved: 0, u: uv.u, v: uv.v, mouse })
      if (fingers.size === 1) {
        mode = 'held'
        show(grabFace(uv.u, uv.v))
      }
      if (mouse) setRing(e.clientX, e.clientY, true)
    }

    const onDrag = (e: PointerEvent) => {
      const finger = fingers.get(e.pointerId)
      if (!finger || !engine) return
      finger.moved = Math.max(finger.moved, Math.hypot(e.clientX - finger.x, e.clientY - finger.y))
      const p = local(e.clientX, e.clientY)
      engine.drag(e.pointerId, p.x, p.y)
    }

    const onUp = (e: PointerEvent) => {
      const finger = fingers.get(e.pointerId)
      if (!finger || !engine) return
      fingers.delete(e.pointerId)
      lastActive = performance.now()
      engine.release(e.pointerId)
      if (finger.mouse) setRing(e.clientX, e.clientY, document.elementFromPoint(e.clientX, e.clientY) === hit)
      if (fingers.size > 0) return
      mode = 'after'
      releasedAt = performance.now()
      if (e.type === 'pointerup' && releasedAt - finger.t < TAP_MS && finger.moved < TAP_PX) {
        engine.poke(finger.u, finger.v)
        show('x_shock')
      } else {
        pulls++
        show(engine.flush > 0.8 ? 'x_dizzy' : releaseFace())
      }
    }

    const onCursor = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        wake()
        return
      }
      cursor = { x: e.clientX, y: e.clientY }
      setRing(e.clientX, e.clientY, e.target === hit)
      wake()
    }

    const onLeave = () => {
      cursor = null
      ring.dataset.on = '0'
      if (mode === 'neutral') show(neutralFace())
    }

    const onTouchStart = (e: TouchEvent) => {
      for (const touch of Array.from(e.changedTouches)) {
        const p = local(touch.clientX, touch.clientY)
        if (engine?.pick(p.x, p.y)) {
          e.preventDefault()
          return
        }
      }
    }

    hit.addEventListener('pointerdown', onDown)
    hit.addEventListener('pointermove', onDrag)
    hit.addEventListener('pointerup', onUp)
    hit.addEventListener('pointercancel', onUp)
    hit.addEventListener('lostpointercapture', onUp)
    hit.addEventListener('touchstart', onTouchStart, { passive: false })
    window.addEventListener('pointermove', onCursor)
    document.documentElement.addEventListener('mouseleave', onLeave)

    const resizer = new ResizeObserver(layout)
    resizer.observe(canvas)
    resizer.observe(stage)
    void document.fonts.ready.then(layout)
    layout()

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) engine?.start()
      else engine?.stop()
    })
    watcher.observe(canvas)

    const timer = window.setInterval(() => {
      if (mode === 'after' && !engine?.held && performance.now() - releasedAt >= CALM_MS) {
        mode = 'neutral'
      }
      // Patience drains and recovers on its own, and sleep sets in without any events, so re-check each tick.
      if (mode === 'neutral') show(neutralFace())
      report()
    }, 120)

    const keys = Object.keys(faces) as FaceKey[]
    const requests = new Map<string, ReturnType<typeof load>>()
    for (const k of keys) {
      if (!requests.has(faces[k].src)) requests.set(faces[k].src, load(faces[k].src))
    }
    void Promise.all(keys.map((k) => requests.get(faces[k].src)!)).then((loaded) => {
      if (!alive) return
      const base = loaded[keys.indexOf('base')]
      if (!base) {
        setFailed(true)
        return
      }
      const images = {} as Record<FaceKey, HTMLImageElement>
      keys.forEach((k, i) => {
        images[k] = loaded[i] ?? base
        if (loaded[i]) available.add(k)
      })
      try {
        engine = new FaceEngine(canvas, images, discColor)
      } catch (error) {
        console.error(error)
        setFailed(true)
        return
      }
      layout()
      engine.warm()
      if (visible) engine.start()
    })

    return () => {
      alive = false
      clearInterval(timer)
      resizer.disconnect()
      watcher.disconnect()
      hit.removeEventListener('pointerdown', onDown)
      hit.removeEventListener('pointermove', onDrag)
      hit.removeEventListener('pointerup', onUp)
      hit.removeEventListener('pointercancel', onUp)
      hit.removeEventListener('lostpointercapture', onUp)
      hit.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('pointermove', onCursor)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      engine?.destroy()
    }
  }, [stageRef, discColor, onMood])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
      <div
        ref={hitRef}
        role="img"
        aria-label={`${person.name}. Grab and stretch the face to change the expression.`}
        className="absolute z-30 select-none [-webkit-touch-callout:none]"
      >
        {failed && (
          <>
            <div
              className="absolute rounded-full"
              style={{
                left: pct(disc.x - disc.r),
                top: pct(disc.y - disc.r),
                width: pct(disc.r * 2),
                height: pct(disc.r * 2),
                background: discColor,
              }}
            />
            <img
              src={faces.base.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full"
              style={{ maskImage: fallbackMask }}
            />
          </>
        )}
      </div>
      <div ref={ringRef} aria-hidden="true" className="grab-ring" />
    </>
  )
}
