import bpy, sys, os
from mathutils import Vector
d = r"C:\lumi\hardware\obudowa_v3"
files = ["przod_docelowy.stl","tyl_docelowy.stl","przod_prototyp.stl","przyciski.stl","galka.stl",
         r"podglad3d\przod.stl", r"podglad3d\tyl.stl", r"podglad3d\szare.stl", r"podglad3d\dzwon.stl", r"podglad3d\ekran.stl", r"podglad3d\galka.stl"]
bpy.ops.wm.read_factory_settings(use_empty=True)
for f in files:
    bpy.ops.wm.stl_import(filepath=os.path.join(d,f))
    o = bpy.context.selected_objects[0]
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
    mn = [round(min(v[i] for v in bb),1) for i in range(3)]
    mx = [round(max(v[i] for v in bb),1) for i in range(3)]
    print("BB", f, mn, mx, len(o.data.polygons))
    bpy.data.objects.remove(o)
