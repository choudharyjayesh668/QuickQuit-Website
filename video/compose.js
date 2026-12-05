// Composes the real QuickQuit screen recording into a 3D scene, one deterministic frame at a time.
// render.mjs calls window.renderAt(t) for every output frame and saves the canvas.
import '@fontsource-variable/reddit-sans'
import {
  BoxGeometry, CanvasTexture, Group, LinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three'
import { CLIP_START, events as E, FRAME_COUNT, FPS, HEIGHT, INTRO, regions, shots, toSource, WIDTH } from './timeline.js'

const SW = 16
const SH = SW * 1248 / 1920
const ORANGE = '#ff4a1f'
const FONT = '"Reddit Sans Variable", system-ui, sans-serif'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ramp = (s, start, duration) => clamp((s - start) / duration)
const easeOut = t => 1 - (1 - t) ** 3
const easeInOut = t => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
const backOut = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2

function texture(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function plane(w, h, map, order, extra = {}) {
  const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, ...extra }))
  mesh.renderOrder = order
  return mesh
}

const backdrop = () => texture(2400, 1600, (g, w, h) => {
  const base = g.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, '#2c292c')
  base.addColorStop(0.57, '#251d1a')
  base.addColorStop(1, '#39231c')
  g.fillStyle = base
  g.fillRect(0, 0, w, h)
  const glow = g.createRadialGradient(w * 0.52, h * 0.5, 0, w * 0.52, h * 0.5, w * 0.42)
  glow.addColorStop(0, '#844832b0')
  glow.addColorStop(1, '#84483200')
  g.fillStyle = glow
  g.fillRect(0, 0, w, h)
  g.strokeStyle = '#fce1d910'
  for (let x = 0; x <= w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke() }
  for (let y = 0; y <= h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke() }
})

// White rounded rectangle on black: the screen's alpha mask.
const roundMask = (w, h, r) => texture(w, h, (g) => {
  g.fillStyle = '#000'
  g.fillRect(0, 0, w, h)
  g.fillStyle = '#fff'
  g.beginPath()
  g.roundRect(0, 0, w, h, r)
  g.fill()
})

const halo = (w, h, color, blur, pad) => texture(w + pad * 2, h + pad * 2, (g, cw) => {
  g.shadowColor = color
  g.shadowBlur = blur
  g.shadowOffsetX = cw * 2
  g.beginPath()
  g.roundRect(pad - cw * 2, pad, w, h, 28)
  g.fill()
})

const bezel = (w, h) => texture(w, h, (g) => {
  g.beginPath()
  g.roundRect(1, 1, w - 2, h - 2, 34)
  g.fillStyle = '#0c0c0e'
  g.fill()
  g.strokeStyle = '#ffffff2a'
  g.lineWidth = 2
  g.stroke()
})

const ring = (w, h) => texture(w + 80, h + 80, (g) => {
  g.shadowColor = ORANGE
  g.shadowBlur = 22
  g.strokeStyle = ORANGE
  g.lineWidth = 7
  g.beginPath()
  g.roundRect(40, 40, w, h, 18)
  g.stroke()
})

function keyFace(glyph, label, light) {
  return texture(320, 320, (g, w, h) => {
    const fill = g.createLinearGradient(0, 0, 0, h)
    fill.addColorStop(0, light ? '#f4f1ea' : '#3b3c41')
    fill.addColorStop(1, light ? '#dcd7cc' : '#26272b')
    g.fillStyle = fill
    g.beginPath()
    g.roundRect(0, 0, w, h, 46)
    g.fill()
    g.strokeStyle = light ? '#ffffff' : '#66676c'
    g.lineWidth = 4
    g.stroke()
    g.fillStyle = light ? '#19191b' : '#f0f0f2'
    if (label) {
      g.font = `600 112px ${FONT}`
      g.fillText(glyph, 34, 128)
      g.font = `500 44px ${FONT}`
      g.fillStyle = light ? '#4a4741' : '#d6d6d7'
      g.fillText(label, 36, h - 40)
    } else {
      g.font = `650 170px ${FONT}`
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillText(glyph, w / 2, h / 2 + 8)
    }
  })
}

function makeKey(glyph, label, light) {
  const side = new MeshBasicMaterial({ color: light ? '#a8a296' : '#121215' })
  const face = new MeshBasicMaterial({ map: keyFace(glyph, label, light) })
  const mesh = new Mesh(new BoxGeometry(1.7, 1.7, 0.55), [side, side, side, side, face, side])
  mesh.renderOrder = 40
  return mesh
}

const at = (u, v) => new Vector3((u - 0.5) * SW, (0.5 - v) * SH, 0)

// Camera framing between shot keys, eased.
function framing(s) {
  let i = 0
  while (i < shots.length - 2 && shots[i + 1][0] <= s) i++
  const [s0, x0, y0, z0] = shots[i]
  const [s1, x1, y1, z1] = shots[i + 1]
  const p = easeInOut(clamp((s - s0) / (s1 - s0)))
  return { x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p, zoom: z0 + (z1 - z0) * p }
}

async function setup() {
  await document.fonts.load(`600 40px ${FONT}`)
  const canvas = document.getElementById('stage')
  const renderer = new WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(2)
  renderer.setSize(WIDTH, HEIGHT, false)
  renderer.outputColorSpace = SRGBColorSpace

  const scene = new Scene()
  const camera = new PerspectiveCamera(30, WIDTH / HEIGHT, 0.1, 400)
  const back = plane(80, 52, backdrop(), 0)
  back.position.z = -10
  scene.add(back)

  const screen = new Group()
  scene.add(screen)
  const shadow = plane(SW + 4, SH + 4, halo(1600, 1040, '#000000d0', 90, 200), 1)
  shadow.position.set(0, -0.45, -0.2)
  const glow = plane(SW + 3, SH + 3, halo(1600, 1040, '#ff4a1f40', 120, 150), 2)
  glow.position.z = -0.15
  const frame = plane(SW + 0.42, SH + 0.42, bezel(1642, 1082), 3)
  frame.position.z = -0.02
  const display = plane(SW, SH, null, 4, { alphaMap: roundMask(1600, 1040, 22), transparent: true })
  display.material.toneMapped = false
  screen.add(shadow, glow, frame, display)

  function marker(rect) {
    const w = (rect.x1 - rect.x0) * SW
    const h = (rect.y1 - rect.y0) * SH
    const px = 120
    const mesh = plane(w * (1 + 80 / (w * px)), h * (1 + 80 / (h * px)), ring(Math.round(w * px), Math.round(h * px)), 10)
    mesh.position.copy(at((rect.x0 + rect.x1) / 2, (rect.y0 + rect.y1) / 2)).setZ(0.03)
    screen.add(mesh)
    return mesh
  }
  const rowRing = marker(regions.calculatorRow)
  const calcRing = marker(regions.calculator)

  const keys = new Group()
  keys.position.set(0, -SH * 0.26, 2.4)
  const keyShadow = plane(8.2, 3.4, halo(800, 300, '#000000c0', 60, 80), 30)
  keyShadow.position.set(0, -0.35, -0.5)
  keys.add(keyShadow)
  const caps = [makeKey('⌃', 'control', false), makeKey('⇧', 'shift', false), makeKey('Q', '', true)]
  caps.forEach((cap, i) => { cap.position.x = (i - 1) * 2.15; keys.add(cap) })
  screen.add(keys)

  const loader = new TextureLoader()
  let current = null
  let currentIndex = 0

  async function showFrame(index) {
    if (index === currentIndex) return
    const map = await loader.loadAsync(`./.cache/frames/${String(index).padStart(4, '0')}.jpg`)
    map.colorSpace = SRGBColorSpace
    map.generateMipmaps = false
    map.minFilter = LinearFilter
    display.material.map = map
    display.material.needsUpdate = true
    current?.dispose()
    current = map
    currentIndex = index
  }

  window.renderAt = async (t) => {
    const s = toSource(t)
    await showFrame(Math.min(FRAME_COUNT, Math.max(1, Math.round((s - CLIP_START) * FPS) + 1)))

    // Intro: the screen rises from flat to upright, as the site's demo card did on scroll.
    const rise = easeOut(clamp(t / INTRO))
    screen.rotation.set(-1.05 * (1 - rise) + 0.03 * Math.sin(t * 0.31), 0.06 * Math.sin(t * 0.23 + 0.6), 0)
    screen.position.set(0, -3.2 * (1 - rise), 0)
    for (const mesh of [display, frame, shadow, glow]) mesh.material.opacity = clamp(t / 0.45)

    // Settings shows Calculator on the Keep Open list; later Calculator is the app left running.
    rowRing.material.opacity = ramp(s, E.typing[3] + 0.2, 0.25) * (1 - ramp(s, E.settingsClose - 0.45, 0.25))
    rowRing.scale.setScalar(1 + 0.08 * (1 - easeOut(ramp(s, E.typing[3] + 0.2, 0.45))))
    calcRing.material.opacity = ramp(s, E.kept, 0.3) * (1 - ramp(s, 15.5, 0.3))
    calcRing.scale.setScalar(1 + 0.05 * (1 - easeOut(ramp(s, E.kept, 0.5))))

    // Control, Shift, Q pop up, press in order, then leave.
    const shown = s > E.keysIn - 0.1 && s < E.keysOut + 0.5
    keys.visible = shown
    if (shown) {
      caps.forEach((cap, i) => {
        const appear = backOut(ramp(s, E.keysIn + i * 0.06, 0.38))
        const leave = 1 - easeOut(ramp(s, E.keysOut + i * 0.04, 0.32))
        cap.scale.setScalar(Math.max(0.001, appear * leave))
        const down = easeOut(ramp(s, E.keys[i], 0.06)) * (1 - easeOut(ramp(s, E.keysUp + i * 0.03, 0.1)))
        cap.position.z = -0.28 * down
        cap.position.y = -0.06 * down
      })
      keyShadow.material.opacity = ramp(s, E.keysIn, 0.3) * (1 - ramp(s, E.keysOut, 0.3))
    }

    const view = framing(s)
    screen.updateMatrixWorld()
    const target = screen.localToWorld(at(view.x, view.y))
    const distance = (SH * 1.3 / 2) / Math.tan((camera.fov * Math.PI) / 360) / view.zoom
    camera.position.set(target.x + distance * 0.05, target.y - distance * 0.035, target.z + distance)
    camera.lookAt(target)
    renderer.render(scene, camera)
    return canvas.toDataURL('image/jpeg', 0.94)
  }
  window.ready = true
}

setup()
