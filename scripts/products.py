"""Builds the product models and their pictures.

Run from the project folder:
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/products.py
"""

import math
import os

import bmesh
import bpy
from mathutils import Vector

ROOT = os.getcwd()
OUT = os.path.join(ROOT, 'public', 'products')
os.makedirs(OUT, exist_ok=True)

# Everything is drawn facing the viewer: x is across, z is up, -y is out.
# Smaller y therefore means closer to the camera.


def linear(hex_colour):
    out = []
    for i in (0, 2, 4):
        c = int(hex_colour[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1)


def material(name, colour, rough=0.6, metal=0.0, alpha=1.0, texture=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    shader = nodes['Principled BSDF']
    shader.inputs['Base Color'].default_value = linear(colour)
    shader.inputs['Roughness'].default_value = rough
    shader.inputs['Metallic'].default_value = metal
    shader.inputs['Alpha'].default_value = alpha
    if alpha < 1:
        m.surface_render_method = 'BLENDED'
    if texture:
        node = nodes.new('ShaderNodeTexImage')
        node.image = bpy.data.images.load(
            os.path.join(ROOT, 'public', 'textures', texture))
        m.node_tree.links.new(node.outputs['Color'], shader.inputs['Base Color'])
    return m


def mesh(name, verts, faces, mat, uvs=None, smooth=False, parent=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    if uvs:
        layer = data.uv_layers.new()
        for poly in data.polygons:
            for li in poly.loop_indices:
                layer.data[li].uv = uvs[data.loops[li].vertex_index]
    data.materials.append(mat)
    for poly in data.polygons:
        poly.use_smooth = smooth
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    ob.parent = parent
    return ob


def slab(name, outline, front, depth, mat, bevel=0.02, parent=None):
    """A flat shape with rounded edges. outline runs counterclockwise."""
    bm = bmesh.new()
    face = bm.faces.new([bm.verts.new((x, front, z)) for x, z in outline])
    back = bmesh.ops.extrude_face_region(bm, geom=[face])
    bmesh.ops.translate(
        bm, vec=(0, depth, 0),
        verts=[v for v in back['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    data = bpy.data.meshes.new(name)
    bm.to_mesh(data)
    bm.free()
    data.materials.append(mat)
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    ob.parent = parent
    if bevel:
        mod = ob.modifiers.new('bevel', 'BEVEL')
        mod.width = bevel
        mod.segments = 3
        mod.limit_method = 'ANGLE'
        mod.angle_limit = math.radians(40)
        mod.harden_normals = False
        for poly in data.polygons:
            poly.use_smooth = True
        data.set_sharp_from_angle(angle=math.radians(55))
    return ob


def rounded(w, h, r, cx=0, cz=0, steps=10):
    pts = []
    for sx, sz, start in ((1, -1, -90), (1, 1, 0), (-1, 1, 90), (-1, -1, 180)):
        for i in range(steps + 1):
            a = math.radians(start + 90 * i / steps)
            pts.append((cx + sx * (w / 2 - r) + r * math.cos(a),
                        cz + sz * (h / 2 - r) + r * math.sin(a)))
    return pts


def circle(r, cx=0, cz=0, n=72):
    return [(cx + r * math.cos(2 * math.pi * i / n),
             cz + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def tube(name, points, radius, mat, parent=None, closed=False):
    curve = bpy.data.curves.new(name, 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = radius
    curve.bevel_resolution = 4
    curve.use_fill_caps = True
    spline = curve.splines.new('BEZIER')
    spline.bezier_points.add(len(points) - 1)
    for bp, p in zip(spline.bezier_points, points):
        bp.co = p
        bp.handle_left_type = bp.handle_right_type = 'AUTO'
    spline.use_cyclic_u = closed
    curve.materials.append(mat)
    ob = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(ob)
    ob.parent = parent
    return ob


def ring(name, r, y, thickness, mat, cx=0, cz=0, parent=None):
    pts = [(x, y, z) for x, z in circle(r, cx, cz, 24)]
    return tube(name, pts, thickness, mat, parent, closed=True)


FONT = '/System/Library/Fonts/Supplemental/Georgia.ttf'


def words(name, body, size, mat, x, y, z, parent=None):
    curve = bpy.data.curves.new(name, 'FONT')
    curve.body = body
    curve.size = size
    curve.align_x = 'CENTER'
    curve.align_y = 'CENTER'
    curve.extrude = 0.004
    if os.path.exists(FONT):
        curve.font = bpy.data.fonts.load(FONT, check_existing=True)
    curve.materials.append(mat)
    ob = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(ob)
    ob.location = (x, y, z)
    ob.rotation_euler = (math.radians(90), 0, 0)
    ob.parent = parent
    return ob


def leaf(name, length, width, y, cx, cz, angle=0, cup=0.02, parent=None, mat=None,
         frill=0.035):
    """A spinach blade and petiole, centred on (cx, cz)."""
    rows, cols = 40, 16
    a = math.radians(angle)
    middle = length * 0.39
    cx += middle * math.sin(a)
    base = cz - middle * math.cos(a)

    def place(x, z, lift):
        return (cx + x * math.cos(a) - z * math.sin(a), y - lift,
                base + x * math.sin(a) + z * math.cos(a))

    verts, uvs, faces = [], [], []
    for j in range(rows + 1):
        t = j / rows
        half = width / 2 * max(math.sin(math.pi * t ** 0.86), 0) ** 0.62
        half *= 1 + frill * math.sin(t * (19 + 90 * frill))
        for i in range(cols + 1):
            u = i / cols * 2 - 1
            ripple = 0.006 * math.sin(t * 31 + u * 4) * abs(u)
            lift = cup * u * u + ripple + 0.012 * (1 - abs(u)) ** 8
            verts.append(place(u * half, t * length, lift))
            uvs.append((0.5 + u * 0.46, t))
    for j in range(rows):
        for i in range(cols):
            k = j * (cols + 1) + i
            faces.append((k, k + 1, k + cols + 2, k + cols + 1))
    mesh(name, verts, faces, mat or LEAF, uvs, True, parent)
    stalk = [(0, -length * 0.22), (0.012, -length * 0.1), (0, 0.02),
             (0, length * 0.06)]
    tube(name + '-stalk', [place(x, z, 0.012) for x, z in stalk],
         length * 0.012, STALK, parent)


def dome(name, r, y, height, mat, cx=0, cz=0, parent=None):
    """The clear resin that seals a pressed leaf."""
    rows, n = 10, 72
    verts, faces = [], []
    for j in range(rows):
        t = j / rows
        rr = r * math.cos(t * math.pi / 2) ** 0.45
        lift = height * math.sin(t * math.pi / 2) ** 0.6
        for i in range(n):
            a = 2 * math.pi * i / n
            verts.append((cx + rr * math.cos(a), y - lift, cz + rr * math.sin(a)))
    verts.append((cx, y - height, cz))
    for j in range(rows - 1):
        for i in range(n):
            k, l = j * n + i, j * n + (i + 1) % n
            faces.append((k, l, l + n, k + n))
    top = (rows - 1) * n
    for i in range(n):
        faces.append((top + i, top + (i + 1) % n, len(verts) - 1))
    mesh(name, verts, faces, mat, smooth=True, parent=parent)


def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global LEAF, STALK, CREAM, FOREST, MOSS, SPROUT, GOLD, WHITE, RESIN, DARK
    LEAF = material('leaf', 'ffffff', 0.55, texture='spinach-blade.webp')
    STALK = material('stalk', '9dba55', 0.55)
    CREAM = material('paper', 'f4f0d8', 0.85)
    FOREST = material('forest', '19563c', 0.45)
    MOSS = material('moss', '699447', 0.55)
    SPROUT = material('sprout', 'b9cf7a', 0.6)
    GOLD = material('brass', 'd3ac54', 0.28, 0.9)
    WHITE = material('enamel', 'fbfaf2', 0.3)
    RESIN = material('resin', 'ffffff', 0.04, alpha=0.045)
    DARK = material('graphite', '26302b', 0.35, 0.4)


def bookmark():
    slab('card', rounded(1.5, 4.0, 0.22), 0, 0.07, FOREST, 0.022)
    slab('face', rounded(1.36, 3.86, 0.17), -0.008, 0.02, CREAM, 0.006)
    ring('eyelet', 0.105, -0.022, 0.028, GOLD, 0, 1.68)
    slab('hole', circle(0.085, 0, 1.68), -0.014, 0.006, DARK, 0)
    leaf('pressed', 1.85, 1.08, -0.02, 0.0, 0.3, angle=-7)
    words('title', 'Kaushal Bodh', 0.2, FOREST, 0, -0.014, -1.25)
    words('sub', 'grown in water', 0.115, MOSS, 0, -0.014, -1.53)
    # Cord through the eyelet, then a tassel.
    tube('cord', [(0, -0.05, 1.68), (0.22, -0.09, 2.0), (0.02, -0.06, 2.3),
                  (-0.16, -0.05, 2.04), (0, -0.06, 1.7)], 0.017, MOSS)
    tube('cord-drop', [(0, -0.07, 2.28), (0.5, -0.1, 2.32),
                       (0.9, -0.08, 1.95), (0.98, -0.08, 1.4)], 0.019, MOSS)
    slab('knot', rounded(0.17, 0.2, 0.07, 0.98, 1.32), -0.15, 0.14, GOLD, 0.03)
    for i in range(17):
        s = (i - 8) / 8
        tube(f'thread{i}', [(0.98 + s * 0.045, -0.08 - (i % 3) * 0.022, 1.24),
                            (0.98 + s * 0.11, -0.08, 0.96),
                            (0.98 + s * 0.16, -0.08 - (i % 2) * 0.025,
                             0.63 + abs(s) * 0.05)],
             0.014, MOSS if i % 4 else SPROUT)


def magsafe():
    body = material('phone', 'b7c8b0', 0.38, 0.35)
    glass = material('lens', '0c1a19', 0.06, 0.2)
    slab('phone', rounded(2.15, 4.35, 0.34), 0, 0.24, body, 0.07)
    slab('camera', rounded(0.94, 0.94, 0.25, -0.46, 1.52), -0.07, 0.08,
         material('plate', 'a7bba1', 0.25, 0.4), 0.025)
    for i, (x, z) in enumerate(((-0.66, 1.72), (-0.66, 1.33), (-0.25, 1.52))):
        slab(f'barrel{i}', circle(0.17, x, z), -0.11, 0.05, DARK, 0.012)
        slab(f'lens{i}', circle(0.11, x, z), -0.126, 0.02, glass, 0.008)
    slab('flash', circle(0.055, -0.2, 1.82), -0.082, 0.015, CREAM, 0.004)
    hint = material('coil', '829a82', 0.4, 0.5)
    ring('guide', 0.68, -0.001, 0.013, hint, 0, -0.32)
    slab('guide-bar', rounded(0.075, 0.4, 0.036, 0, -1.32), -0.006, 0.008,
         hint, 0)
    # Everything under "snap" lifts off the phone together.
    snap = bpy.data.objects.new('snap', None)
    bpy.context.collection.objects.link(snap)
    cz = -0.32
    slab('puck', circle(0.83, 0, cz), -0.17, 0.16, FOREST, 0.035, snap)
    slab('inlay', circle(0.75, 0, cz), -0.182, 0.02, CREAM, 0.006, snap)
    ring('rim', 0.775, -0.19, 0.027, GOLD, 0, cz, snap)
    leaf('charm', 0.98, 0.66, -0.198, 0.0, cz, angle=-24, cup=0.012,
         parent=snap)
    dome('seal', 0.748, -0.195, 0.13, RESIN, 0, cz, snap)


def magnets():
    door = material('door', 'dfe9d8', 0.28, 0.15)
    steel = material('steel', 'c3cbc2', 0.25, 0.9)
    slab('fridge', rounded(4.5, 4.1, 0.2), 0.02, 0.18, door, 0.05)
    tube('handle', [(1.94, -0.06, 1.35), (1.94, -0.22, 1.17),
                    (1.94, -0.22, -1.17), (1.94, -0.06, -1.35)], 0.075, steel)

    # A pressed leaf under resin.
    cx, cz = -1.08, 0.83
    slab('round', circle(0.82, cx, cz), -0.14, 0.15, FOREST, 0.04)
    slab('round-face', circle(0.73, cx, cz), -0.152, 0.02, CREAM, 0.006)
    ring('round-rim', 0.765, -0.16, 0.025, GOLD, cx, cz)
    leaf('round-leaf', 0.95, 0.65, -0.168, cx, cz, angle=18,
         cup=0.012)
    dome('round-seal', 0.728, -0.165, 0.12, RESIN, cx, cz)

    # The dino from the home page game, built as raised pixels.
    cx, cz = 0.68, 0.82
    slab('tile', rounded(1.72, 1.6, 0.24, cx, cz), -0.12, 0.13,
         material('sky', 'f4f0d8', 0.6), 0.04)
    art = [
        '.......GGGG.',
        '......GGWGGG',
        '......GGGGGG',
        '......GGGG..',
        'G....GGGGGG.',
        'GG..GGGGG...',
        'GGGGGGGGGG..',
        '.GGGGGGGG.G.',
        '..GGGGGG....',
        '...GG.GG....',
        '...G...G....',
    ]
    cell = 0.107
    left, top = cx - 6 * cell, cz + 5.5 * cell
    for r, row in enumerate(art):
        for c, ch in enumerate(row):
            if ch != '.':
                slab(f'px{r}-{c}',
                     rounded(cell, cell, 0.012, left + (c + .5) * cell,
                             top - (r + .5) * cell, 2),
                     -0.19, 0.075, WHITE if ch == 'W' else FOREST, 0.008)

    # A leaf cut to shape.
    leaf('shape', 1.45, 1.02, -0.14, -1.08, -0.93, angle=-32, cup=0.05)

    # A little potted sprout.
    cx, cz = 0.66, -1.02
    clay = material('clay', 'b66b45', 0.75)
    slab('pot', [(cx - 0.34, cz - 0.55), (cx + 0.34, cz - 0.55),
                 (cx + 0.47, cz + 0.08), (cx - 0.47, cz + 0.08)],
         -0.2, 0.21, clay, 0.05)
    slab('lip', rounded(1.1, 0.19, 0.06, cx, cz + 0.13), -0.24, 0.25, clay,
         0.035)
    for i, (angle, length) in enumerate(((48, 0.6), (-3, 0.78), (-52, 0.62))):
        leaf(f'sprout{i}', length, length * 0.62, -0.13 - i * 0.012,
             cx + (1 - i) * 0.08 - 0.39 * length * math.sin(math.radians(angle)),
             cz + 0.22 + 0.39 * length * math.cos(math.radians(angle)), angle=angle, cup=0.03)


def tank():
    """A floating raft with four leafy crops and their roots in water."""
    water = material('water', '9fd8cf', 0.05, alpha=0.24)
    glass = material('glass', 'ffffff', 0.03, alpha=0.05)
    roots = material('roots', 'efe6c4', 0.8)
    pot = material('netpot', '2f3d35', 0.6)
    lettuce = material('lettuce', 'a9cf55', 0.6)
    mint = material('mint', '4f9a4e', 0.6)
    herb = material('coriander', '78b044', 0.6)

    slab('base', rounded(7.6, 0.2, 0.08, 0, -2.05), -0.6, 1.2, FOREST, 0.05)
    slab('water', rounded(7.3, 1.75, 0.08, 0, -1.08), -0.42, 0.9, water, 0.03)
    slab('pane', rounded(7.4, 2.05, 0.1, 0, -0.95), -0.52, 0.03, glass, 0.01)
    for x in (-3.72, 3.72):
        slab(f'post{x}', rounded(0.14, 2.1, 0.06, x, -0.93), -0.58, 1.15,
             FOREST, 0.04)
    slab('raft', rounded(7.5, 0.28, 0.1, 0, 0.02), -0.62, 1.2, CREAM, 0.06)

    spots = (-2.7, -0.9, 0.9, 2.7)
    for k, x in enumerate(spots):
        slab(f'pot{k}', [(x - 0.25, -0.58), (x + 0.25, -0.58),
                         (x + 0.4, -0.1), (x - 0.4, -0.1)],
             -0.55, 0.3, pot, 0.04)
        for i in range(11):
            s = (i - 5) / 5
            sway = 0.11 * math.sin(i * 2.3 + k)
            end = -1.25 - 0.55 * abs(math.sin(i * 1.7 + k * 2))
            tube(f'root{k}-{i}', [(x + s * 0.18, -0.5, -0.55),
                                  (x + s * 0.34 + sway, -0.5, -1.0),
                                  (x + s * 0.45 - sway, -0.5, end)],
                 0.011, roots)

    def stem(name, x, z, y, mat):
        tube(name, [(x * 0.2 + name_x * 0.8, y + 0.02, 0.05),
                    ((x + name_x) / 2, y + 0.02, z * 0.55), (x, y, z)],
             0.022, mat)

    # Spinach: broad oval blades.
    name_x = spots[0]
    for i, (angle, length, rise) in enumerate((
            (58, 1.15, 0.6), (-55, 1.1, 0.62), (27, 1.35, 1.0),
            (-24, 1.3, 1.05), (3, 1.25, 1.25))):
        a = math.radians(angle)
        x, z = name_x - math.sin(a) * rise * 0.8, 0.1 + rise * math.cos(a * 0.6)
        stem(f'spinach-stem{i}', x, z, -0.2 - i * 0.04, STALK)
        leaf(f'spinach{i}', length, length * 0.6, -0.22 - i * 0.05, x, z,
             angle=angle, cup=0.06)

    # Lettuce: a ruffled rosette, pale green.
    name_x = spots[1]
    for i, angle in enumerate((72, -70, 46, -44, 20, -22, 0)):
        a = math.radians(angle)
        reach = 0.42 + 0.04 * i
        leaf(f'lettuce{i}', 1.0, 0.82, -0.2 - i * 0.055,
             name_x - math.sin(a) * reach, 0.2 + math.cos(a) * reach,
             angle=angle, cup=0.16, mat=lettuce, frill=0.11)

    # Mint: pairs of small toothed leaves up upright stems.
    name_x = spots[2]
    for i, (dx, top) in enumerate(((-0.45, 1.25), (0.05, 1.75), (0.5, 1.35))):
        stem(f'mint-stem{i}', name_x + dx, top, -0.25 - i * 0.02, mint)
        for j, z in enumerate((top * 0.5, top * 0.75, top)):
            x = name_x + dx * (0.4 + 0.3 * j)
            size = 0.46 - j * 0.05
            for side in (-1, 1):
                leaf(f'mint{i}-{j}-{side}', size, size * 0.66,
                     -0.3 - j * 0.03 - i * 0.04, x + side * 0.19, z,
                     angle=-side * 68, cup=0.04, mat=mint, frill=0.09)

    # Coriander: thin stems with little divided leaves.
    name_x = spots[3]
    for i, (dx, top) in enumerate(((-0.62, 0.95), (-0.3, 1.45), (0.05, 1.7),
                                   (0.38, 1.35), (0.66, 0.9))):
        x = name_x + dx
        stem(f'coriander-stem{i}', x, top, -0.25 - i * 0.02, herb)
        for j, angle in enumerate((64, -64, 0)):
            a = math.radians(angle)
            leaf(f'coriander{i}-{j}', 0.34, 0.3, -0.3 - i * 0.03,
                 x - math.sin(a) * 0.14, top + math.cos(a) * 0.14,
                 angle=angle, mat=herb, frill=0.22)


def aim(ob, at):
    ob.rotation_euler = (Vector(at) - ob.location).to_track_quat(
        '-Z', 'Y').to_euler()


def render(name, span, centre, size=(900, 900), turn=3.2, tilt=1.7):
    scene = bpy.context.scene
    cam = bpy.data.cameras.new('camera')
    cam.type = 'ORTHO'
    cam.ortho_scale = span
    camera = bpy.data.objects.new('camera', cam)
    scene.collection.objects.link(camera)
    camera.location = (centre[0] + turn, -10, centre[2] + tilt)
    aim(camera, centre)
    scene.camera = camera
    for where, power, width, tint in (
        ((-4, -5, 5), 320, 4, (1.0, 0.96, 0.88)),
        ((5, -4, 1), 100, 6, (0.9, 0.97, 1.0)),
        ((3, 2, 5), 150, 3, (1.0, 0.95, 0.75)),
    ):
        light = bpy.data.lights.new('area', 'AREA')
        light.energy, light.size, light.color = power, width, tint
        ob = bpy.data.objects.new('area', light)
        scene.collection.objects.link(ob)
        ob.location = where
        aim(ob, centre)
    world = bpy.data.worlds.new('sky')
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = (0.85, 0.9, 0.82, 1)
    bg.inputs['Strength'].default_value = 0.5
    scene.world = world
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 96
    scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.view_settings.view_transform = 'Standard'
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.render.image_settings.file_format = 'WEBP'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.image_settings.quality = 88
    scene.render.filepath = os.path.join(OUT, name + '.webp')
    bpy.ops.render.render(write_still=True)


for name, build, span, centre in (
    ('bookmark', bookmark, 4.7, (0.1, 0, 0.17)),
    ('magsafe', magsafe, 4.9, (0, 0, 0)),
    ('magnets', magnets, 5.2, (0, 0, 0)),
):
    fresh()
    build()
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(OUT, name + '.glb'),
        export_format='GLB',
        export_apply=True,
        export_image_format='WEBP',
    )
    render(name, span, centre)
    print('built', name)

fresh()
tank()
render('tank', 8.0, (0, 0, 0.05), (1600, 940), turn=0, tilt=0.9)
print('built tank')
