import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export type Stage = {
  show: (id: string) => Promise<void>
  lift: (off: boolean) => void
}

export function showcase(
  canvas: HTMLCanvasElement,
  ready: (on: boolean) => void,
): Stage | null {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = T.NeutralToneMapping

  const scene = new T.Scene()
  const pmrem = new T.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.7
  const sun = new T.DirectionalLight(0xfff4de, 1.6)
  sun.position.set(-3, 5, 6)
  scene.add(sun)
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 40)
  camera.position.z = 12

  const turn = new T.Group()
  scene.add(turn)
  const loader = new GLTFLoader()
  const loaded = new Map<string, Promise<T.Group>>()
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const start = { x: 0.08, y: -0.35 }
  let wanted = ''
  let span = 5
  let snap: T.Object3D | undefined
  let off = false
  let frame = 0

  function draw() {
    frame = 0
    let moving = false
    if (snap) {
      // The puck comes forward and to the side when it leaves the phone.
      const to = new T.Vector3(off ? 0.75 : 0, off ? -0.25 : 0, off ? 1.1 : 0)
      if (still.matches) snap.position.copy(to)
      else snap.position.lerp(to, 0.16)
      moving = snap.position.distanceTo(to) > 0.002
    }
    renderer.render(scene, camera)
    if (moving) redraw()
  }
  function redraw() {
    frame ||= requestAnimationFrame(draw)
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    const w = (span * Math.max(1, width / height)) / 2
    const h = (span * Math.max(1, height / width)) / 2
    Object.assign(camera, { left: -w, right: w, top: h, bottom: -h })
    camera.updateProjectionMatrix()
    redraw()
  }
  new ResizeObserver(resize).observe(canvas)

  function rotate(dx: number, dy: number) {
    turn.rotation.y = T.MathUtils.clamp(turn.rotation.y + dx, -1.25, 1.25)
    turn.rotation.x = T.MathUtils.clamp(turn.rotation.x + dy, -0.7, 0.7)
    redraw()
  }
  let last: { x: number; y: number } | null = null
  canvas.addEventListener('pointerdown', (e) => {
    last = { x: e.clientX, y: e.clientY }
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!last) return
    rotate((e.clientX - last.x) * 0.01, (e.clientY - last.y) * 0.007)
    last = { x: e.clientX, y: e.clientY }
  })
  for (const type of ['pointerup', 'pointercancel'] as const)
    canvas.addEventListener(type, () => (last = null))
  canvas.addEventListener('keydown', (e) => {
    const move = {
      ArrowLeft: [-0.2, 0],
      ArrowRight: [0.2, 0],
      ArrowUp: [0, -0.15],
      ArrowDown: [0, 0.15],
    }[e.key]
    if (!move) return
    e.preventDefault()
    rotate(move[0], move[1])
  })

  return {
    async show(id) {
      wanted = id
      if (!loaded.has(id))
        loaded.set(
          id,
          loader.loadAsync(`./products/${id}.glb`).then((g) => g.scene),
        )
      let model: T.Group
      try {
        model = await loaded.get(id)!
      } catch {
        // Keep the picture, and try the download again next time.
        loaded.delete(id)
        if (wanted === id) ready(false)
        return
      }
      if (wanted !== id) return
      snap = model.getObjectByName('snap')
      snap?.position.set(0, 0, 0)
      off = false
      const box = new T.Box3().setFromObject(model)
      const size = box.getSize(new T.Vector3())
      model.position.sub(box.getCenter(new T.Vector3()))
      span = Math.max(size.x, size.y) * 1.16
      turn.clear()
      turn.add(model)
      turn.rotation.set(start.x, start.y, 0)
      ready(true)
      resize()
    },
    lift(value) {
      off = value
      redraw()
    },
  }
}
