import * as T from 'three'

type Point = [number, number, number]
type Leaf = [Point, Point, number, number, number]
const vec = (p: Point) => new T.Vector3(...p)
const white = new T.Color(0xffffff)
const maps = new Map<string, T.Texture>()
const loader = new T.TextureLoader()

function surface(name: string, refresh: () => void) {
  if (!maps.has(name)) {
    const texture = loader.load('./textures/' + name + '.webp', refresh)
    if (!name.includes('relief')) texture.colorSpace = T.SRGBColorSpace
    texture.anisotropy = 4
    texture.wrapS = texture.wrapT = T.RepeatWrapping
    if (name.startsWith('clay')) texture.repeat.set(3, 1)
    maps.set(name, texture)
  }
  return maps.get(name)!
}

// Each blade grows from an attachment point along a curved midrib.
// The final fields control twist, marbling and arch height.
const pothos: Leaf[] = [
  [[-0.29, 3.19, -0.46], [-0.58, 1.22, -0.88], -0.56, 2, 0.125],
  [[0.12, 3.35, -0.51], [1.33, 0.57, -0.74], 0.52, 0, 0.205],
  [[-0.25, 3.53, 0.63], [-0.15, -1.08, 1.05], -0.15, 2, 0.171],
  [[-0.71, 3.1, -0.13], [-1.38, -0.37, 0.36], 0.18, 0, 0.21],
  [[0.66, 3.02, -0.41], [1.45, -0.41, 0.48], -0.45, 2, 0.26],
  [[0.94, 3.03, 0.55], [0.1, -1.03, 0.84], -0.08, 0, 0.195],
  [[-1.05, 2.51, 0.35], [-0.72, -1.02, 0.49], 0.21, 1, 0.205],
  [[-1.19, 2.54, -0.28], [-0.97, -0.6, -0.59], -0.69, 2, 0.18],
  [[1.16, 2.37, -0.16], [0.87, -0.88, 0.16], -0.36, 1, 0.24],
  [[-0.38, 2.23, -0.73], [-0.74, -0.93, -0.97], 0.22, 1, 0.26],
  [[0.55, 2.52, -0.73], [0.85, -0.85, -0.79], -0.18, 2, 0.21],
  [[-0.12, 2.83, -0.62], [0.22, 0.05, -1.43], 0.3, 0, 0.25],
  [[-0.78, 2.28, 0.74], [-0.08, -0.93, 0.86], -0.16, 0, 0.22],
  [[1.08, 1.95, 0.45], [0.28, -1.02, 0.63], -0.22, 0, 0.26],
  [[0.55, 3.55, 0.08], [0.2, -0.58, 0.9], 0.51, 3, 0.21],
]
const lily: Leaf[] = [
  [[-0.1, 2.67, -0.24], [-0.37, 2.05, -0.5], -0.24, 0, 0.17],
  [[0.18, 2.63, -0.35], [1.13, 1.67, -0.38], 0.32, 0, 0.16],
  [[-0.23, 2.52, -0.27], [-1.42, 1.08, -0.51], 0.5, 0, 0.21],
  [[0.35, 2.61, 0.1], [1.64, 0.41, 0.22], -0.61, 0, 0.24],
  [[-0.17, 2.75, 0.2], [-1.04, 0.92, 1], 0.1, 0, 0.21],
  [[-0.37, 2.43, 0.01], [-1.59, -0.31, 0.04], 0.58, 0, 0.25],
  [[0.36, 2.52, 0.17], [0.68, -0.2, 1.53], 0.12, 0, 0.26],
  [[-0.31, 2.45, 0.22], [-1.22, -0.55, 1.06], -0.7, 0, 0.23],
  [[-0.23, 2.39, 0.41], [-0.88, -0.76, 1.32], 0.2, 0, 0.28],
  [[0.34, 2.27, -0.26], [1.58, -0.9, -0.16], -0.23, 0, 0.27],
  [[-0.45, 2.23, -0.26], [-1.36, -0.78, -0.3], 0.69, 0, 0.24],
  [[0.1, 2.4, -0.42], [0.22, 0.53, -1.57], 0.27, 0, 0.21],
  [[-0.3, 2.34, -0.28], [-0.75, -0.12, -1.36], -0.26, 0, 0.26],
  [[0.43, 2.41, -0.25], [0.94, -0.26, -1.46], -0.31, 0, 0.25],
]

// Upright inner leaves and spreading outer leaves share one short crown.
const spinach: Leaf[] = [
  [[-0.21, 2.39, -0.3], [-0.61, 1.83, -0.62], -0.23, 0, 0.128],
  [[0.24, 2.37, -0.27], [0.81, 1.43, -0.81], 0.47, 0, 0.136],
  [[-0.48, 2.23, -0.07], [-1.39, 1.09, -0.36], 0.24, 0, 0.156],
  [[0.44, 2.18, 0.08], [1.38, 1.01, 0.34], -0.46, 0, 0.157],
  [[-0.25, 2.18, 0.25], [-0.92, 0.94, 1.24], -0.23, 0, 0.152],
  [[0.29, 2.04, 0.35], [0.73, 0.63, 1.28], 0.03, 0, 0.183],
  [[-0.55, 1.92, 0.03], [-1.55, 0.05, 0.53], 0.33, 0, 0.188],
  [[0.53, 1.88, -0.06], [1.54, 0.18, -0.34], -0.18, 0, 0.187],
  [[0.04, 2.28, 0.05], [0.02, 1.21, 0.73], 0.42, 0, 0.104],
  [[-0.39, 1.88, 0.38], [-0.88, -0.06, 1.31], -0.42, 0, 0.19],
  [[0.5, 1.78, 0.39], [0.98, -0.12, 1.23], 0.11, 0, 0.173],
  [[-0.02, 2, -0.55], [-0.12, 0.51, -1.53], 0.16, 0, 0.174],
  [[0.36, 1.89, -0.44], [1.2, 0.02, -1.02], 0.11, 0, 0.164],
  [[-0.39, 1.91, -0.43], [-0.93, 0.04, -1.28], -0.12, 0, 0.192],
]

export function createModel(id: string, detail: boolean, refresh: () => void) {
  const group = new T.Group()
  const isLily = id === 'peace-lily'
  const isSpinach = id === 'spinach'
  const phil = id === 'heartleaf'
  const anchors: Record<string, T.Vector3> = {}
  const tex = (name: string) => surface(name, refresh)
  function add(geo: T.BufferGeometry, mat: T.Material, part: string) {
    const mesh = new T.Mesh(geo, mat)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.name = part
    group.add(mesh)
    return mesh
  }
  function stalk(points: T.Vector3[], r: number, color: number, part = 'stem') {
    const line = new T.CatmullRomCurve3(points)
    add(
      new T.TubeGeometry(line, 24, r, 10),
      new T.MeshStandardMaterial({ color, roughness: 0.6 }),
      part,
    )
    return line
  }
  function blade([base, delta, roll, pattern, arch]: Leaf, i: number) {
    const origin = vec(base),
      axis = vec(delta),
      length = axis.length()
    axis.normalize()
    const view = detail
      ? vec([0, 0, 1])
      : vec([base[0] * 0.39, 0.64, base[2] < -0.6 ? -0.83 : 0.93])
    const side = axis.clone().cross(view).normalize().applyAxisAngle(axis, roll)
    const normal = side.clone().cross(axis)
    const pos: number[] = [],
      uv: number[] = [],
      faces: number[] = [],
      colors: number[] = []
    const width = isSpinach ? 0.327 : isLily ? 0.232 : phil ? 0.425 : 0.474
    function point(t: number, q: number, write = false) {
      const f = Math.sin(
        Math.PI * Math.pow(t, isSpinach ? 1.13 : isLily ? 0.97 : 0.65),
      )
      const x =
        q *
        width *
        (isSpinach
          ? Math.pow(f, 0.57) * (1 + 0.033 * Math.sin(23 * t + q + i))
          : Math.pow(f, 0.79) * (isLily ? 1 : 1 - 0.44 * t))
      const y =
        t -
        (isLily || isSpinach ? 0 : 0.29) *
          Math.sqrt(f) *
          Math.pow(1 - t, 3) *
          q *
          q
      const edge = Math.pow(Math.abs(q), 3)
      const corrugation =
        0.009 * Math.sin(36 * y - 21 * Math.abs(x) + i) * Math.abs(q)
      const fold =
        (-0.126 * Math.abs(q) +
          0.09 * q * q * q * q +
          0.044 * q * Math.sin(5 * t + i) +
          edge * 0.026 * Math.sin(14 * t + 3 * q + i) +
          corrugation) *
        f
      const z =
        arch * Math.sin(Math.PI * y) +
        fold +
        (isSpinach
          ? 0.012 *
            f *
            q *
            Math.sin(35 * t - 12 * Math.abs(q) + i) *
            Math.cos(9 * q)
          : 0) +
        0.004 * Math.exp(-Math.abs(x) * 150)
      if (write) {
        uv.push(0.5 + x / 1.1, 1 - (y + 0.25) / 1.3)
        const shade = detail
          ? 1
          : (0.64 + 0.43 * t) * Math.min(1.13, 0.44 + 0.28 * (base[1] - 1))
        colors.push(shade, shade, shade)
      }
      return origin
        .clone()
        .addScaledVector(axis, length * y)
        .addScaledVector(side, length * (x + 0.047 * Math.sin(5 * t + i) * f))
        .addScaledVector(normal, length * z)
    }
    const rows = 80,
      cols = 48
    for (let j = 0; j <= rows; j++)
      for (let k = 0; k <= cols; k++) {
        const n = j * (cols + 1) + k
        pos.push(...point(j / rows, (2 * k) / cols - 1, true).toArray())
        if (j < rows && k < cols)
          faces.push(n, n + 1, n + cols + 1, n + 1, n + cols + 2, n + cols + 1)
      }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geo.setIndex(faces)
    geo.computeVertexNormals()
    const material = new T.MeshStandardMaterial({
      map: tex(
        isSpinach
          ? 'spinach-blade'
          : isLily
            ? 'lily'
            : 'leaf' + (phil ? 4 : pattern),
      ),
      bumpMap: tex(
        (isSpinach ? 'spinach-blade' : isLily ? 'lily' : 'leaf0') + '-relief',
      ),
      bumpScale: detail ? 0.019 : 0.008,
      vertexColors: true,
      side: T.DoubleSide,
      roughness: isSpinach ? 0.56 : 0.436,
      color: isSpinach
        ? [0xebffcd, 0xddffe9, 0xffffff][i % 3]
        : phil
          ? 0xb8f4cf
          : i % 4 === 1
            ? 0xeaffb2
            : i % 3 === 0
              ? 0xc9f3ed
              : white,
    })
    add(geo, material, 'leaf')
    if (detail) {
      anchors.tip = point(0.966, 0)
      anchors.blade = point(0.6, -0.68)
      anchors.midrib = point(0.35, 0)
      anchors.veins = point(0.51, 0.62)
      anchors.petiole = origin.clone().add(new T.Vector3(-0.045, -0.56, 0))
      stalk(
        [origin, anchors.petiole, vec([-0.2, 0.12, 0])],
        0.048,
        isSpinach ? 0xa4c65b : 0x80a333,
        'petiole',
      )
      return
    }
    if (i === (isLily ? 4 : 0)) anchors.leaf = point(0.55, 0)
    if (isSpinach) {
      const crown = vec([0, 1.41, 0])
      const mid = crown.clone().lerp(origin, 0.5)
      mid.y += 0.08
      stalk([crown, mid, origin], 0.041, 0x91b744)
      return
    }
    let start = vec([base[0] * 0.22, 1.27, base[2] * 0.27])
    if (!isLily && i < 6) start = vec([-0.08, 2.13, 0])
    const mid = start.clone().lerp(origin, 0.52)
    mid.y += 0.16
    mid.x -= 0.13 * Math.sign(base[0])
    stalk(
      [start, mid, origin],
      isLily ? 0.035 : 0.027,
      i % 3 === 1 ? 0x659322 : 0x7e9f2d,
    )
  }
  if (detail) {
    blade([[0, 1.14, 0], [0.04, 3.52, 0], 0, 0, 0.053], 0)
    return { group, anchors }
  }
  if (isSpinach) {
    anchors.stem = vec([0, 1.5, 0.09])
    stalk(
      [vec([0, 1.28, 0]), vec([0, 1.41, 0]), vec([0, 1.5, 0])],
      0.091,
      0x84a742,
    )
  } else if (!isLily) {
    const stem = stalk(
      [
        vec([0.04, 1.3, 0]),
        vec([-0.08, 2.13, 0]),
        vec([0.04, 2.71, -0.02]),
        vec([-0.29, 3.19, -0.46]),
      ],
      0.055,
      0x608a26,
    )
    anchors.stem = stem.getPoint(0.225)
  } else anchors.stem = vec([0.12, 2.105, 0.125])
  ;(isSpinach ? spinach : isLily ? lily : pothos).forEach(blade)
  const profile = [
    [0, 0],
    [0.728, 0],
    [0.749, 0.01],
    [0.758, 0.03],
    [0.91, 1.054],
    [0.923, 1.079],
    [0.996, 1.079],
    [1.009, 1.089],
    [1.014, 1.11],
    [1.034, 1.39],
    [1.032, 1.413],
    [1.019, 1.431],
    [1.005, 1.436],
    [0.94, 1.436],
    [0.924, 1.427],
    [0.913, 1.41],
    [0.871, 0.99],
    [0, 0.99],
  ]
  const pot = new T.LatheGeometry(
    profile.map(([x, y]) => new T.Vector2(x, y)),
    128,
  )
  const tint = []
  for (let n = 0; n < pot.attributes.position.count; n++) {
    const k = n % profile.length
    const a = [
      0.4, 0.55, 0.64, 0.74, 0.61, 0.47, 0.45, 0.75, 0.97, 1, 1, 1, 1, 1, 0.82,
      0.56, 0.33, 0.33,
    ][k]
    tint.push(a, a, a)
  }
  pot.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  add(
    pot,
    new T.MeshStandardMaterial({
      map: tex('clay'),
      bumpMap: tex('clay-relief'),
      bumpScale: 0.008,
      roughness: 0.91,
      vertexColors: true,
    }),
    'pot',
  )
  const soil = add(
    new T.CircleGeometry(0.909, 96),
    new T.MeshStandardMaterial({ map: tex('soil') }),
    'soil',
  )
  soil.rotation.x = -Math.PI / 2
  soil.position.y = 1.348
  anchors.soil = isSpinach ? vec([0.36, 1.36, 0.44]) : vec([0.44, 1.362, 0])
  // Separate grains make the potting mix readable from above.
  let seed = 29
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const bits = new T.InstancedMesh(
    new T.DodecahedronGeometry(1),
    new T.MeshStandardMaterial(),
    520,
  )
  const grain = new T.Object3D()
  for (let i = 0; i < bits.count; i++) {
    const r = 0.885 * Math.sqrt(random()),
      theta = random() * Math.PI * 2,
      s = 0.013 + 0.047 * random()
    grain.position.set(r * Math.cos(theta), 1.347, r * Math.sin(theta))
    grain.rotation.set(random(), random(), random())
    grain.scale.set(s, s * 0.54, s * 0.82)
    grain.updateMatrix()
    bits.setMatrixAt(i, grain.matrix)
    bits.setColorAt(
      i,
      new T.Color(
        [0x25160c, 0x402d19, 0x583827, 0x342313, 0x513624, 0x9d805e][i % 6],
      ),
    )
  }
  bits.name = 'soil'
  bits.receiveShadow = true
  group.add(bits)
  return { group, anchors }
}
