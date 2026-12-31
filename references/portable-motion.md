# Portable movement and effect tracks

[Meow Pet Format 1.0](pet-format.md) uses this structure for all portable pets. Only pets with a valid [plug-in table](hybrid.md) may call restricted hooks in geometry and animation. Legacy R4 uses data only. Legacy R5 supports API 1 hooks.

Keep the entire `animation` object in the pet profile. The engine supplies the event clock, interpolator, inverse kinematics, pose blending and painting. The package chooses the pose, timing envelope, gait, layer order and effects for each state. Imported data cannot run callbacks.

## Start with motion you can see

1. Start from the portable SDK example. Set the animal's rest anchors and feet in `skeleton`. The four foot targets in `home` are x and z pairs. The front left limb is `legFL`, the front right is `legFR`, the back left is `legBL` and the back right is `legBR`. Left and right refer to the animal. Keep the targets available even if a limb is hidden by the design.
2. Establish a plain idle pose. For profile views keep the foot pads on the ground and check that the neck and skull meet without a seam. At a direction change, the lifted foot must stay on the same side of the body as it travels.
3. Design a walk with a longer contact phase than the run. Give the legs their own offsets. Check the full cycle and the last to first frame. Match body bounce and shadow compression to contact. Watch the silhouette when a rear foot crosses a tail.
4. Use shared key poses for lying down, sleeping and waking up. Settle the head and tail just after the torso. Inspect both transition endpoints and the visible colours inside each compressed pose.
5. Review all actions with lighting off and on. Check contact effects at the host's paw event, the vocal expression, speech bubble, eye direction and footprint against the expected side. Include the loading animation and a sustained hold even though the standard action grid excludes loading and shows only one stretch duration.

## Animation object

All five fields are required.

| Field | Meaning |
|---|---|
| `swish` | Tail swing during a turn, multiplied by a value from 0 to 4 |
| `beat` | Scalar expression, clamped to 0–1, modulates the vocal mouth opening |
| `cry` | Channel assignments applied to a pose during a call |
| `hold` | Pose parameters during a stretch. The host blends in the front paws and eyes |
| `clips` | One entry for each required action |

The required actions are `idle`, `walk`, `run`, `sit`, `loading`, `lieDown`, `sleep`, `wake`, `pawLeft`, `pawRight`, `pawBoth`, `spinFall`, `purr360` and `roll`. The host derives `stretch` and `meow` from the hold and vocal tracks. It controls trigger timing and blends between actions.

An example `walk` entry follows. It spaces the four footfalls a quarter cycle apart, lowers the shadow slightly at peak lift and inherits eye movements.

```json
{
  "pose": {
    "y": ["*", 1.2, ["-", 1, ["cos", ["*", 2, "t"]]]],
    "wag": ["*", 0.18, ["sin", "t"]]
  },
  "inherit": ["eyes"],
  "channels": {
    "shadow.alpha": ["-", 0.9, ["*", 0.08, ["-", 1, ["cos", ["*", 2, "t"]]]]]
  },
  "gait": {
    "speed": 34,
    "frequency": 1,
    "duty": 0.62,
    "lift": 8,
    "phases": {"legFL": 0, "legFR": 0.5, "legBL": 0.25, "legBR": 0.75}
  }
}
```

A clip has one source. Use a continuous `pose` or use `keys` for a sequence of poses. The optional layers run in this order.

1. `inherit` copies whole groups from the matching base action, such as eyes, shadow, spinner or fx. Leave out any group that must retain custom animation.
2. `channels` assigns individual fields. In each expression, `value` means the field's own value after inheritance.
3. `gait` sets each foot's y and z from its rest anchor and phase. Speed is travel per normalized clip, 0–200. Frequency is cycles per clip, 0.5–8. Duty is the planted fraction, 0.05–0.95. Lift is 0–60. Each phase adds 0–1 cycle before wrapping. Use an integer frequency for a seamless loop.

Use 2–24 strictly ascending keys. Include 0 and 1 as endpoints. Separate times by at least 0.0001. Each key takes a normalized time, a parameter object and an optional third item `"hit"` for abrupt impact. Parameters at a key are evaluated at that key's time. The engine interpolates full poses with monotone cubic curves. Optional `lag` offsets named pose groups by 0–0.3 of the clip.

```json
{
  "keys": [
    [0, {}],
    [0.45, {"y": -4, "legs": 0.6}],
    [1, {"y": -10, "legs": 0, "fold": 0.48}]
  ],
  "lag": {"head": 0.04, "tail": 0.08},
  "inherit": ["eyes", "fx", "shadow"]
}
```

## Scalar expressions

Use finite numbers from −512 to 512, the strings `t` and `tau`, or one of the arrays below. Ordinary clips receive a normalized time. The hold and vocal hooks receive their host time. Only `hold` has the additional variable `hold` for the duration. Only `cry` receives `amount` and `loud`. In `cry` and `channels` use `value` to add to, multiply or cap an existing value. Keep every expression within ten nesting levels and the whole animation within 4,096 expression nodes.

| Expression | Result |
|---|---|
| `["+", x, y]`, `["-", x, y]`, `["*", x, y]` | Scalar arithmetic |
| `["/", x, divisor]` | Divide by a numeric literal in 0.0001–512 |
| `["min", x, y]`, `["max", x, y]` | Smaller or larger value |
| `["sin", x]`, `["cos", x]` | Periodic wave in cycles. One cycle equals tau radians |
| `["clamp", x]` | Limit to 0–1 |
| `["bump", center, width]` | Raised cosine pulse centered at the chosen time |
| `["smooth", start, end]` | Cubic rise over a time interval |
| `["window", start, end, fade]` | Fade up and down around a plateau |

Pulse and interval arguments are numeric literals. Positions range from 0 to 1. Intervals, widths and fades must span at least 0.0001 and at most 1.

## Pose parameters and output channels

Pose parameters are `x y z` for the body, `tilt roll` for torso rotation, `hx hy hz` for head offset, `yaw pitch hroll` for head rotation, `wl wr` for ear pitch, `tail wag wave` for tail movement, `legs` for the tail’s ground constraint, `fold` for head compression and `open` for mouth opening. Defaults are zero except `legs`, which defaults to one. Use local units for positions, radians for rotations and 0–1 for ground contact, compression and opening. To retract a foot, animate its own leg channels. Setting `legs` to zero only changes `tail.ground`.

Each channel name is a group, a dot and a field such as `fx.stars` or `legFR.curl`. For example, use `{"fx.stars": ["*", "amount", ["bump", 0.4, 0.18]]}` in `cry` to place a star pulse during vocalization. The `effects` section separately supplies the character's static effect design. Inspect the resulting picture with effects enabled.

| Group | Fields |
|---|---|
| root | x y z yaw pitch roll pivotY squash |
| pelvis, chest | x y z roll |
| head | x y z yaw pitch roll |
| earL, earR | pitch splay |
| legFL, legFR, legBL, legBR | x y z curl |
| tail | lift side curlUp curlSide wave phase ground |
| eyes | open lookX lookY happy dizzy phase |
| mouth | open |
| spinner | alpha phase |
| shadow | alpha scale |
| fx | zzz hearts stars impactL impactR purr meow loud boil phase |

Use 0–1 for effect strength. Keep `fx.boil` at 0, 1 or 2. Never depend on clamping to conceal an implausible movement. Unknown fields, actions, operators and variables fail validation.
