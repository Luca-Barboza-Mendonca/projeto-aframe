# Computer Lab — Minimal A-Frame Build Plan

## Goal

Create a small explorable computer lab based on the reference photo: warm sunlight enters through curtained windows, rows of workstations fill the room, and the visitor can walk to the front whiteboard/projection area.

Keep the scene small, reusable, and fast. Use downloaded 3D assets only for detailed objects; construct the room and repeated architectural forms from A-Frame primitives.

## Scene Structure

```text
a-scene
├── a-assets                 # GLB models and image textures
├── room-shell               # floor, ceiling, walls, windows
├── lighting                 # ambient light + window-side directional sunlight
├── furniture                # desk rows, chairs, monitor/workstation assets
├── front-of-room            # whiteboard, projection screen, desk
├── window-treatment          # curtains and bright exterior blocker
└── player                   # camera + WASD/look controls
```

## Build from A-Frame Primitives

| Area | Primitive(s) | Notes |
|---|---|---|
| Floor | `a-plane` | Rotate `-90 0 0`; use a neutral tile/vinyl material. |
| Ceiling | `a-plane` | Optional for the first version; include if ceiling lights are visible. |
| Left/right/back walls | `a-box` | Very thin boxes are easier than planes when receiving shadows. |
| Front wall / whiteboard surround | `a-box` | Keep the main teaching wall mostly blank. |
| Windows | `a-plane` or thin `a-box` | Place along the curtain wall; do not model an exterior. |
| Overexposed exterior | `a-plane` | Place just outside the windows; pale warm white/yellow, optionally emissive. This blocks the outdoor view. |
| Curtains | Repeated thin `a-box` panels | Use 5–8 panels, each with a tiny gap and a slight alternating rotation. Dark brown or warm neutral. |
| Desk tops | `a-box` | Reuse one desk module. Reddish wood material/texture. |
| Desk legs/supports | `a-box` | Pale wood or muted yellow. Keep geometry simple. |
| Whiteboard / projector screen | `a-plane` or very thin `a-box` | Use an off-white material; add one projected image only if needed. |
| Fluorescent fixtures | long thin `a-box` + `a-entity light` | Use two or three; keep their light intensity low because sunlight is the key mood. |
| Baseboards / window frames | thin `a-box` | Optional detail pass only. |

## Use Downloaded 3D Assets For

- Office chair — instance the same asset at each desk, with small rotation/position variations.
- Monitor + keyboard + mouse workstation, if available as one asset. If monitors are separate, build only one monitor module and reuse it.
- Small variation props: one backpack, notebook, bottle, or phone per several desks—not every desk.
- Optional ceiling projector or wall-mounted projector.

Avoid importing a separate model for every chair, monitor, or desk. Load each unique model once in `a-assets` and reference it repeatedly with `gltf-model`.

## Layout

1. Make the room shell first at a believable scale: ceiling around `3 m` high and desk height around `0.75 m`.
2. Place 3–4 long desk rows running horizontally across the room, with an aisle between rows.
3. Place workstations facing the front whiteboard. Use a fixed spacing and duplicate the module.
4. Keep the camera spawn near the rear entrance/aisle, not inside furniture.
5. Put the curtain/window wall to the visitor's left or right. Let the window light cut across the desk rows.

## Lighting and Materials

- Add one `ambient` light at low-to-medium intensity so dark surfaces remain readable.
- Add one `directional` light outside the window wall, angled down across the desks. Enable shadows only after the layout is working.
- Make the fake exterior plane brighter than the room; this suggests outdoor daylight without a landscape model.
- Use matte materials for desks, walls, curtains, and chairs. Reserve emissive material for monitor screens and the projection surface.
- Start with flat colors, then add only a few textures: wood desktop, floor, and optional curtain fabric.

## Interaction: One Required Feature

Implement only one interaction for the first finished version:

- Clicking the projected whiteboard changes between two slides, **or**
- Clicking the ceiling/projector control toggles the room between bright daylight and presentation lighting.

Use an A-Frame cursor/raycaster and a small custom component or event listener. Add a short on-screen instruction such as: `Click the screen to change the presentation.`

## Build Order

1. Create `index.html` with the A-Frame CDN script and an empty `a-scene`.
2. Add player camera, floor, room walls, and a plain sky/background.
3. Build one desk module from boxes; duplicate it into rows.
4. Import and position one chair and one workstation asset; confirm scale before duplicating.
5. Add windows, curtain panels, fake bright exterior, then sunlight.
6. Add the front whiteboard/projection area.
7. Add the single interaction and instruction text.
8. Test keyboard movement, collisions/clear paths, asset loading, and performance on a normal laptop browser.

## Completion Checklist

- [ ] The room loads from a local web server, not `file://`.
- [ ] The user can look with mouse and move with WASD/arrow keys.
- [ ] No camera spawn point intersects a desk or chair.
- [ ] The outside view is intentionally hidden by curtains and a bright exterior plane.
- [ ] All downloaded models are `.glb`/glTF and loaded through `a-assets`.
- [ ] Repeated furniture uses instances of the same asset.
- [ ] There is one working interaction.
- [ ] The scene remains understandable without a VR headset.