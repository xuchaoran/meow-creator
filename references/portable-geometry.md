# Portable geometry

[Meow Pet Format 1.0](pet-format.md) uses this structure for all portable pets. Only pets with a valid [plug-in table](hybrid.md) may call restricted hooks in geometry and animation. Legacy R4 uses data only. Legacy R5 supports API 1 hooks.

Start from the SDK's portable example so the skeleton, eye layout, motion, coats and effects already agree. See [movement and effect tracks](portable-motion.md) for timing. The shape graph reads the resulting pose once per frame. Keep the shape graph declarative. Reference any permitted functions by name and declare their source only in the plug-in table. Omit external resources and arbitrary callbacks.

## Build the silhouette first

Use a small set of wide, overlapping volumes. Each part joins adjacent nodes into one continuous shape. Place a joint where a form really bends. Use a patch for a colour boundary on that form. Attaching a separate solid for every colour tends to break the contour as the pet turns.

This example shows the four required fields of `geometry`. It is a torso and head exercise. Retain the example pet's animated limbs in a finished pet. Set `style.dim.skull` to match the head radii and keep all referenced colour slots present in every coat.

```json
{
  "params": {"span": 16},
  "vars": [["height", ["-", "span", 1]]],
  "points": [
    ["rear", ["trunk", 0, 0, -6]],
    ["front", ["trunk", 0, 0, 5]]
  ],
  "parts": [
    {
      "id": "body", "layer": 0, "color": "fur", "at": "center",
      "nodes": [
        ["rear", ["span", "height", 14], "trunk"],
        ["front", ["span", "span", 15], "trunk"]
      ],
      "patches": [
        {
          "frame": "trunk", "center": [0, 0, 5], "radii": ["span", "span", 15],
          "axis": [0, -0.6, 0.8], "cut": 0.66, "fade": 0.04, "color": "paw"
        }
      ]
    },
    {
      "id": "head", "parent": "body", "layer": 6, "color": "fur",
      "front": -9, "nodes": [[["skull", 0, 0, 0], [23, 21, 21], "skull"]]
    }
  ]
}
```

## Resolve values and positions

1. Put up to 48 finite numeric controls in `params`. For example, a size used in several places should have one name.
2. Bind up to 96 computed scalars in `vars` as ordered `[name, scalar]` pairs. Use parameters, earlier scalars and pose channels.
3. Bind up to 96 anchors in `points` as ordered `[name, point]` pairs. The built-in points are `pelvis`, `chest`, `head` and `center` (the midpoint of pelvis and chest). Point names and scalar names have separate scopes.
4. Define 1–64 `parts` in parent-first order. Identifiers start with an ASCII letter and contain up to 40 ASCII letters, digits, hyphens or underscores. Avoid reserved object names. Repeated bindings, forward references and unknown object fields fail validation.

### Scalar expressions

An expression can be a finite number in −512…512, a scalar name, a supported pose channel or an operator array. The first item in an operator array is a literal string. Geometry has its own small operator set.

| Form | Result |
|---|---|
| `["+",a,b]`, `["-",a,b]`, `["*",a,b]` | Sum, difference or product |
| `["min",a,b]`, `["max",a,b]` | Smaller or larger value |
| `[">",a,b]`, `[">=",a,b]` | One when true and zero otherwise |
| `["sin",a]`, `["cos",a]` | Sine or cosine of radians |
| `["clamp",a]` | Restrict to 0…1 |
| `["depth","skull.z"]` | Signed projected depth of a local axis |

Read channels with a dot, as in `legFL.y`. Missing values become zero. The geometric bindings support these channels.

| Group | Fields |
|---|---|
| `root`, `pelvis`, `chest`, `head` | `x y z roll yaw pitch` |
| `legFL`, `legFR`, `legBL`, `legBR` | `x y z curl` |
| `earL`, `earR` | `pitch splay` |
| `tail` | `ground side lift curlUp curlSide wave phase` |
| `mouth` | `open` |
| `eyes` | `open happy dizzy lookX lookY` |

### Points and axes

Each point is an anchor name or one of the following arrays. Sample coordinates in the frame that moves with the surface. A foot target typically uses `root`, a chest marking uses `trunk`, and a muzzle uses `skull`. Positive y is up and positive z is forward in the rest pose.

| Form | Result |
|---|---|
| `["root",x,y,z]`, `["trunk",x,y,z]`, `["skull",x,y,z]` | Local coordinates in the selected frame |
| `["joint","tip",x,y,z]` | Coordinates attached to the bone with ID `tip` in `skeleton.joints` |
| `["shift",p,"joint.tip.x",distance]` | Offset along an axis of a frame |
| `["mix",p,q,t]` | Linear interpolation between points |
| `["bez",p,control,q,t]` | Quadratic Bézier interpolation |

Interpolation clamps `t` to 0…1. Frames use `root`, `trunk`, `skull` or `joint.ID`. Append `.x`, `.y` or `.z` for an axis. Use projection depth to hide a detail behind a surface. Never use it to move the physical boundary of a coat patch.

## Solids and materials

Every solid needs `id`, `layer`, `color` and `nodes`. The first solid is the root. All other entries have a `parent` naming an earlier solid. Layer numbers identify body regions for the renderer. Use 0 for torso, 1–4 for FL, FR, BL and BR limbs, 5 for tail, 6 for skull, 7 and 8 for left and right ear regions. Each colour is a coat slot whose value must be a six-digit hexadecimal colour with a leading hash.

- Supply 1–20 nodes. A sphere uses `[point,radius]`. An oriented ellipsoid uses `[point,[rx,ry,rz],frame]`. Sizes use scalar expressions and stay within 0.01…96. `grow` adds 0…8 units to the painted outline and defaults to 1.
- `at` sets the depth anchor. The default is the middle node at index floor(length / 2). `bias` adjusts sibling depth sorting and `front` shifts the depth threshold relative to the parent. Both range from −100 to 100. Optional `over` fixes the foreground blend at 0…1. Start without overrides. Check the back and sides before adding one.
- Optional `patches` holds 1–10 clipped ellipsoid caps. Give each one a local `frame` (trunk, skull or joint), three-scalar `center` and `radii`, a nonzero numeric `axis` triple with components in −4…4, a `cut` in −0.98…0.99, a `fade` in 0.001…0.5 and a `color`. Keep `cut - fade` above −0.999. Align the patch to the underlying volume. A higher cutoff narrows the cap. Test hard and soft edges.

## Projected details

A decoration is a leaf with `id`, `parent`, `at` and a `draw` list of 1–8 marks. It can also use `bias`, `front` and `over`. It contributes no collision volume or silhouette. Each mark sets `type` and `color`, plus optional `when`, a scalar that hides the mark at zero. Keep painted details small and verify that distant marks disappear when facing away.

| Type | Additional fields |
|---|---|
| `disc` | `at` point and scalar radii `width` and `height` |
| `curve` | `points` containing start, quadratic control and end, plus numeric stroke `width` in 0.01…12 |
| `helix` | Surface spiral using the fields below |

For a spiral supply a `frame`, local `origin` and `delta` triples, start and end `radius` values in 0.01…96, scalar size `scale` and numeric `inset` in −5…5. The centre follows origin + delta × t. The x and z coordinates turn around it with linearly interpolated radius × scale + inset. Set `range` to [start, span] with nonnegative start, positive span and sum at most 1. Use `turns` in −12…12 and initial `angle` in −7…7 radians. Visibility compares the projected radial depth plus `pitch` times local y depth against `cut`. Use `pitch` in −4…4 and `cut` in −1…1. `steps` and `width` are pairs in high-detail, low-detail order. Steps are integers in 2…128 and widths are numbers in 0.01…12.

## Check limits and appearance

Maximum nesting is 12 scalar levels and 10 point levels beyond each expression's root. The combined budget is 2,048 scalar and point entries. Part depth starts at 0 and ends at 7. The limit across all solids is 220 nodes. The weighted drawing budget is 960. Extreme joint or anchor offsets can reduce contour and lighting resolution, so keep the full pose near its reference scale. Count each node once and each patch twice, multiplied by 2 to the power of the solid depth. Each decoration mark costs 2 to the power of its own depth.

Review a full rotation at rest, during a stride and in compressed poses. Compare both directions of each turn. Trace a coat boundary against the same local landmark in every view. Check the close limb, far limb and body as separate silhouettes. Reject any flashing seam, detached detail or abrupt colour swap before the [full quality review](self-check.md).
