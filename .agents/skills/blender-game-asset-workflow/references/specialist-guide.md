# Blender Game Asset Workflow — Technical Reference

## Pre-Export Checklist in Blender
1. **Scale & transforms:** Apply Scale & Rotation (`Ctrl+A`) so scale is `(1, 1, 1)` and `1 unit = 1 meter`.
2. **Pivot point:** Place origin at bottom-center for ground props, axle center for wheels, hinge center for doors/booms.
3. **Normals:** Recalculate Outside (`Shift+N`); avoid negative scale mirrors (they invert face winding inside WebGL).
4. **Material baking:** glTF 2.0 exports Principled BSDF cleanly — bake procedural Noise/Musgrave nodes to 512/1024px image maps before exporting.
5. **Bone budget:** Keep mobile rigged characters `< 35` bones and avoid exporting unbaked constraints.
