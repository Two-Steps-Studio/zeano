"""Product renders of the ZEANO device from the LUMI v3 enclosure STLs.

Usage (headless):
  blender -b -P render_device.py -- <variant> <view> <screen> <out.png> [samples] [width] [height]

variant: kreda | grafit | szalwia
view:    hero | front | side | top | knob | spin (turntable: OUT like .../{i}.png)
screen:  path to a 640x480 UI screenshot, or "off"
"""
import bpy, sys, os, math
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
VARIANT = argv[0] if len(argv) > 0 else "kreda"
VIEW = argv[1] if len(argv) > 1 else "hero"
SCREEN = argv[2] if len(argv) > 2 else "off"
OUT = argv[3] if len(argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "out.png")
SAMPLES = int(argv[4]) if len(argv) > 4 else 96
RW = int(argv[5]) if len(argv) > 5 else 1600
RH = int(argv[6]) if len(argv) > 6 else 1200
FRAMES = int(argv[7]) if len(argv) > 7 else 36  # spin: number of frames (OUT must contain {i})

# enclosure STLs (assembled view) - override with ZEANO_STL
SRC = os.environ.get("ZEANO_STL", r"C:\lumi\hardware\obudowa_v3\podglad3d")
S = 0.01  # 1 mm = 0.01 BU

PALETTE = {
    #            body        buttons     call        knob(metal tone, roughness)
    "kreda":   ("#ECEBE4", "#2B2C29", "#2F7A55", ("#CFCFCB", 0.32)),
    "grafit":  ("#3B3C38", "#1C1D1B", "#2F7A55", ("#2A2B29", 0.38)),
    "szalwia": ("#B9C7AE", "#2B2C29", "#2F7A55", ("#CFCFCB", 0.32)),
}

def srgb(h, a=1.0):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*lin, a)

def principled(name, color, rough=0.5, metal=0.0, coat=0.0, sheen=0.0, spec=0.5):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = srgb(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.12
    b.inputs["Specular IOR Level"].default_value = spec
    if sheen:
        b.inputs["Sheen Weight"].default_value = sheen
    return m

# ---------- scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.cycles.device = "CPU"
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for t in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
        try:
            prefs.compute_device_type = t
            prefs.get_devices()
            if any(d.type == t for d in prefs.devices):
                for d in prefs.devices: d.use = True
                sc.cycles.device = "GPU"
                break
        except Exception:
            pass
except Exception:
    pass
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = RW, RH
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Base Contrast"

world = bpy.data.worlds.new("w"); sc.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = srgb("#F4F4F0")
bg.inputs["Strength"].default_value = 0.32

# ---------- import ----------
body_c, btn_c, call_c, (knob_c, knob_r) = PALETTE[VARIANT]
m_body = principled("body", body_c, rough=0.42, coat=0.15, sheen=0.08)
m_btn = principled("btn", btn_c, rough=0.38, coat=0.25)
m_call = principled("call", call_c, rough=0.35, coat=0.3)
m_knob = principled("knob", knob_c, rough=knob_r, metal=1.0)

root = bpy.data.objects.new("device", None)
sc.collection.objects.link(root)

def imp(fname, mat):
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, fname))
    o = bpy.context.selected_objects[0]
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.0005)
    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(32))
    o.data.materials.clear(); o.data.materials.append(mat)
    o.parent = root
    return o

for f, m in (("przod.stl", m_body), ("tyl.stl", m_body), ("szare.stl", m_btn), ("dzwon.stl", m_call), ("galka.stl", m_knob)):
    imp(f, m)

# ---------- screen (active area 57.6 x 43.2 mm, centre -6.95 / 10.3, glass at z 36) ----------
bpy.ops.mesh.primitive_plane_add(size=1, location=(-6.95, 10.3, 36.05))
scr = bpy.context.active_object
scr.scale = (57.6, 43.2, 1)
bpy.ops.object.transform_apply(scale=True)
scr.parent = root
ms = bpy.data.materials.new("screen"); ms.use_nodes = True
nt = ms.node_tree; b = nt.nodes["Principled BSDF"]
b.inputs["Base Color"].default_value = srgb("#0B0D0C")
b.inputs["Roughness"].default_value = 0.35
b.inputs["Specular IOR Level"].default_value = 0.0
if SCREEN != "off" and os.path.exists(SCREEN):
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(SCREEN)
    tex.interpolation = "Cubic"
    nt.links.new(tex.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 1.15
scr.data.materials.append(ms)
# black surround behind the window chamfer
bpy.ops.mesh.primitive_plane_add(size=1, location=(-6.95, 10.3, 35.9))
blk = bpy.context.active_object
blk.scale = (66, 52, 1); bpy.ops.object.transform_apply(scale=True)
blk.parent = root
blk.data.materials.append(principled("bezel", "#0A0B0A", rough=0.3))

# ---------- pose ----------
if VIEW == "spin":
    # pivot in the middle of the body depth so the turntable doesn't wobble
    for ch in root.children:
        ch.location.z -= 19.25
root.scale = (S, S, S)
pose = {
    "hero":  (math.radians(76), 0, math.radians(-24)),
    "front": (math.radians(80), 0, 0),
    "side":  (math.radians(78), 0, math.radians(-58)),
    "top":   (math.radians(0), 0, math.radians(8)),
    "knob":  (math.radians(78), 0, math.radians(-62)),
    "spin":  (math.radians(80), 0, 0),
}[VIEW]
root.rotation_euler = Euler(pose, "XYZ")
bpy.context.view_layer.update()
pts = [o.matrix_world @ Vector(c) for o in root.children for c in o.bound_box]
mn = Vector([min(p[i] for p in pts) for i in range(3)])
mx = Vector([max(p[i] for p in pts) for i in range(3)])
if VIEW == "spin":
    root.location.z -= mn.z  # stand on the floor, keep the pivot on the vertical axis
else:
    root.location -= Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, mn.z))
bpy.context.view_layer.update()
size = mx - mn
centre = Vector((0, 0, size.z / 2))

# shadow catcher
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
floor = bpy.context.active_object
floor.is_shadow_catcher = True

# ---------- lights ----------
def area(name, loc, energy, size, color="#FFFFFF", target=centre):
    l = bpy.data.lights.new(name, "AREA"); l.energy = energy; l.size = size
    l.color = srgb(color)[:3]
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = loc
    d = (target - Vector(loc)); o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return o

area("key", (-2.6, -2.2, 2.4), 150, 2.4, "#FFF8EE")
area("fill", (3.0, -2.0, 0.9), 40, 2.8, "#EEF2FF")
area("rim", (1.2, 2.4, 2.0), 110, 1.6)
area("top", (0, 0.8, 3.6), 30, 3.0)

# ---------- camera ----------
cam_d = bpy.data.cameras.new("cam")
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
cfg = {
    "hero":  ((0.0, -4.6, 1.35), 85),
    "front": ((0.0, -5.2, 0.95), 100),
    "side":  ((0.0, -4.6, 1.2), 85),
    "top":   ((0.0, -0.9, 5.0), 85),
    "knob":  ((0.0, -1.9, 0.75), 85),
    "spin":  ((0.0, -4.6, 1.0), 85),
}[VIEW]
cam.location = cfg[0]; cam_d.lens = cfg[1]
look = centre.copy()
if VIEW == "knob":
    # aim at the knob (right side of device)
    knob = [o for o in root.children if o.data and o.data.materials and o.data.materials[0].name.startswith("knob")][0]
    kp = [knob.matrix_world @ Vector(c) for c in knob.bound_box]
    look = sum(kp, Vector()) / 8
    cam.location = look + Vector((0.55, -1.55, 0.35))
d = look - cam.location
cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
cam_d.dof.use_dof = VIEW in ("knob",)
cam_d.dof.focus_distance = d.length
cam_d.dof.aperture_fstop = 2.8

if VIEW == "spin":
    # fixed framing that fits every angle: bounding sphere around the pivot axis
    bpy.context.view_layer.update()
    corners = [o.matrix_world @ Vector(c) for o in root.children for c in o.bound_box]
    pivot = Vector((root.location.x, root.location.y, sum(c.z for c in corners) / len(corners)))
    r_h = max(math.hypot(c.x - pivot.x, c.y - pivot.y) for c in corners)  # widest at any angle
    r_v = (max(c.z for c in corners) - min(c.z for c in corners)) / 2
    tan_h = (36 / 2) / cam_d.lens
    tan_v = (36 * RH / RW / 2) / cam_d.lens
    dist = max(r_h / tan_h, r_v / tan_v * 1.6) * 1.12
    direction = Vector((0, -1, 0.2)).normalized()
    cam.location = pivot + direction * dist
    d = pivot - cam.location
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

# frame the device (fit width/height with margin)
if VIEW not in ("knob", "spin"):
    bpy.context.view_layer.update()
    import bpy_extras
    corners = [o.matrix_world @ Vector(c) for o in root.children for c in o.bound_box]
    for _ in range(25):
        bpy.context.view_layer.update()
        co = [bpy_extras.object_utils.world_to_camera_view(sc, cam, p) for p in corners]
        span = max(max(c.x for c in co) - min(c.x for c in co), max(c.y for c in co) - min(c.y for c in co))
        target = 0.78
        if abs(span - target) < 0.01: break
        cam.location = look + (cam.location - look) * (span / target)
    # centre horizontally
    bpy.context.view_layer.update()
    co = [bpy_extras.object_utils.world_to_camera_view(sc, cam, p) for p in corners]
    cam_d.shift_x = ((min(c.x for c in co) + max(c.x for c in co)) / 2 - 0.5) * (1 if RW >= RH else RW / RH)
    cam_d.shift_y = ((min(c.y for c in co) + max(c.y for c in co)) / 2 - 0.5) * (RH / RW if RW >= RH else 1)

if VIEW == "spin":
    base = root.rotation_euler.copy()
    for i in range(FRAMES):
        root.rotation_euler = Euler((base.x, base.y, base.z + math.radians(i * 360 / FRAMES)), "XYZ")
        sc.render.filepath = OUT.replace("{i}", f"{i:02d}")
        bpy.ops.render.render(write_still=True)
        print("RENDERED", sc.render.filepath, flush=True)
else:
    sc.render.filepath = OUT
    bpy.ops.render.render(write_still=True)
    print("RENDERED", OUT, sc.cycles.device)
