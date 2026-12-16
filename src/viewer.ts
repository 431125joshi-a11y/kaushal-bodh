import * as T from 'three'
import { createModel } from './model'

const labels: Record<string, [string, number, number]> = {
  leaf: ['Leaf', -1, 0.07],
  stem: ['Stem', 1, -0.048],
  soil: ['Soil', 1, 0.105],
  midrib: ['Midrib', 1, 0.06],
  veins: ['Veins', 1, -0.07],
  tip: ['Tip', -1, 0.025],
  petiole: ['Petiole', -1, -0.04],
  blade: ['Blade', -1, -0.06],
}

export function viewer(el: HTMLElement, select: (part: string) => void) {
  const canvas = el.querySelector('canvas')!
  const stage = el.querySelector<HTMLElement>('.stage')!
  const notes = el.querySelector<HTMLElement>('.markers')!
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 60)
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  const renderer =
    context && new T.WebGLRenderer({ canvas, context, alpha: true })
  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
  } else {
    el.querySelector('.hint')!.textContent = 'Tap to explore'
    canvas.setAttribute(
      'aria-label',
      'Plant diagram. Select a label for details.',
    )
    canvas.style.background = 'center / contain no-repeat'
  }
  const key = new T.DirectionalLight(0xfffae9, 2.56)
  key.position.set(-4, 8, 4)
  key.castShadow = true
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    bottom: -4,
    top: 6,
    near: 0.1,
    far: 24,
  })
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.bias = -0.00025
  key.shadow.normalBias = 0.015
  key.shadow.radius = 5
  const rim = new T.DirectionalLight(0xfff9cc, 1.96)
  rim.position.set(3, 5, -4)
  scene.add(key, rim, new T.HemisphereLight(0xfaffff, 0xffefd8, 1.46))
  const shadow = document.createElement('canvas')
  shadow.width = shadow.height = 512
  const ctx = shadow.getContext('2d')!
  ctx.scale(256, 256)
  ctx.translate(1, 1)
  function shade(
    x: number,
    y: number,
    w: number,
    h: number,
    opacity: number,
    hardness: number,
  ) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(w, h)
    const gradient = ctx.createRadialGradient(0, 0, hardness, 0, 0, 1)
    gradient.addColorStop(0, 'rgba(52,47,20,' + opacity + ')')
    gradient.addColorStop(0.5, 'rgba(52,47,20,' + opacity * 0.38 + ')')
    gradient.addColorStop(1, 'rgba(52,47,20,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  shade(0.25, -0.13, 0.76, 0.57, 0.27, 0.08)
  shade(0.04, 0, 0.56, 0.5, 0.34, 0.3)
  shade(0, 0, 0.36, 0.34, 0.85, 0.62)
  const floor = new T.Mesh(
    new T.PlaneGeometry(5.5, 5.5),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shadow),
      transparent: true,
      depthWrite: false,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)
  let model: ReturnType<typeof createModel>,
    detail = false,
    zoom = 1,
    angle = 0,
    pitch = 0.27
  let w = 0,
    h = 0,
    frame = 0
  const target = new T.Vector3(0, 2.28, 0)
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function draw() {
    frame = 0
    if (!w || !h || !model) return
    const size =
      Math.max((detail ? 6.05 : 5.97) / h, (detail ? 4.48 : 5.48) / w) / zoom
    camera.left = -(camera.right = (w * size) / 2)
    camera.bottom = -(camera.top = (h * size) / 2)
    camera.position
      .setFromSphericalCoords(14, Math.PI / 2 - pitch, angle)
      .add(target)
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    if (renderer) renderer.render(scene, camera)
    else {
      camera.updateMatrixWorld()
      scene.updateMatrixWorld()
      canvas.style.backgroundSize = (detail ? 6.05 : 5.97) / size + 'px'
    }
    for (const node of notes.querySelectorAll<HTMLElement>('.marker')) {
      const part = node.dataset.part!
      const pos = model.anchors[part].clone().project(camera)
      const px = ((1 + pos.x) * w) / 2,
        py = ((1 - pos.y) * h) / 2
      const [, sign, dy] = labels[part]
      const button = node.querySelector('button')!
      const half = button.offsetWidth / 2
      const edge = Math.max(half + 12, w * (detail ? 0.13 : 0.125))
      const x = sign < 0 ? edge : w - edge
      const y = Math.max(h > 510 ? 100 : 78, Math.min(h - 70, py + dy * h))
      node.hidden = px < 0 || px > w || py < 38 || py > h - 40
      node.style.transform = 'translate(' + px + 'px,' + py + 'px)'
      const line = node.querySelector('i')!
      line.style.width = Math.hypot(x - px, y - py) + 'px'
      line.style.transform = 'rotate(' + Math.atan2(y - py, x - px) + 'rad)'
      button.style.left = x - px + 'px'
      button.style.top = y - py + 'px'
    }
  }
  function reset() {
    angle = 0
    zoom = 1
    pitch = detail ? 0 : 0.27
    target.y = detail ? 2.36 : 2.28
    schedule()
  }
  function show(id: string, closeup: boolean) {
    if (model) {
      scene.remove(model.group)
      model.group.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose()
          obj.material.dispose()
          if (obj instanceof T.InstancedMesh) obj.dispose()
        }
      })
    }
    detail = closeup
    if (!renderer)
      canvas.style.backgroundImage =
        'url(./textures/' + id + (detail ? '-detail' : '') + '.webp)'
    floor.visible = !detail
    model = createModel(id, detail, schedule)
    scene.add(model.group)
    notes.replaceChildren()
    for (const part of Object.keys(model.anchors)) {
      const node = document.createElement('div')
      node.className = 'marker'
      node.dataset.part = part
      node.innerHTML =
        '<i></i><button>' +
        (id === 'spinach' && part === 'stem' ? 'Crown' : labels[part][0]) +
        '</button><span></span>'
      node.addEventListener('click', () => select(part))
      notes.append(node)
    }
    reset()
  }
  new ResizeObserver(() => {
    w = stage.clientWidth
    h = stage.clientHeight
    renderer?.setSize(w, h, false)
    schedule()
  }).observe(stage)
  const ray = new T.Raycaster()
  function hit(e: PointerEvent) {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.x) * 2) / w - 1,
        1 - ((e.clientY - r.y) * 2) / h,
      ),
      camera,
    )
    const pt = ray.intersectObjects(model.group.children, false)[0]
    if (!pt) return ''
    if (!detail) return pt.object.name === 'pot' ? 'soil' : pt.object.name
    return Object.keys(model.anchors).sort(
      (a, b) =>
        pt.point.distanceTo(model.anchors[a]) -
        pt.point.distanceTo(model.anchors[b]),
    )[0]
  }
  function scale(factor: number) {
    zoom = T.MathUtils.clamp(zoom * factor, 0.7, 2.5)
    schedule()
  }
  const pointers = new Map<number, T.Vector2>()
  const span = () =>
    [...pointers.values()][0].distanceTo([...pointers.values()][1])
  let moved = 0
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, new T.Vector2(e.clientX, e.clientY))
    moved = pointers.size > 1 ? 10 : 0
    canvas.style.cursor = 'grabbing'
  }
  canvas.onpointermove = (e) => {
    const p = pointers.get(e.pointerId)
    if (!p) {
      if (e.pointerType === 'mouse')
        canvas.style.cursor = hit(e) ? 'pointer' : 'grab'
      return
    }
    if (pointers.size === 2) {
      const d = span()
      p.set(e.clientX, e.clientY)
      if (d > 1) scale(span() / d)
    } else {
      const dx = e.clientX - p.x,
        dy = e.clientY - p.y
      moved += Math.hypot(dx, dy)
      if (!renderer) return
      angle -= dx * 0.011
      pitch = T.MathUtils.clamp(pitch + dy * 0.006, detail ? -0.9 : 0.07, 1.22)
      p.set(e.clientX, e.clientY)
      schedule()
    }
  }
  canvas.onpointercancel = (e) => {
    pointers.delete(e.pointerId)
  }
  canvas.onpointerup = (e) => {
    pointers.delete(e.pointerId)
    canvas.style.cursor = 'grab'
    if (moved < 5) {
      const part = hit(e)
      if (part) select(part)
    }
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    scale(Math.exp(-e.deltaY * 0.0015))
  }
  canvas.onkeydown = (e) => {
    if (!renderer) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      angle += e.key === 'ArrowLeft' ? 0.22 : -0.22
      schedule()
    }
  }
  return { show, scale, reset, interactive: !!renderer }
}
