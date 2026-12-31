# Independent skeletons and motion

Use `new penguin` for an upright, two-footed example or `new elephant` for four feet and linked appendages. Both are complete editable data files. The host supplies the camera, rounded surface rendering, lighting, eyes, sticker outline, shadow, controller and event timing.

## Plan a new rig

Start with `new penguin` or `new elephant`. Keep `template` set to `articulated` and keep the starter key in `rig` for comparisons. Set `species` to an English identifier such as `puffin` if the animal changes. The joint tree comes from the file. The key does not prescribe a number of legs. A new species requires new visual evidence. Read the [identity checks](identity.md).

Use rounded uncluttered masses and overlap adjacent volumes. Let the largest volume carry the body's weight. Make the face legible at desktop size before adding secondary shapes. Preserve an eye highlight, soft shading and a clear separation of near and far feet. Use the starter coat slots across all coats. Choose `scale` within 0.6–1.35 and place eyes through `face.eyeAz`, `eyeEl` (radians) and `eyeR` (radius).

## Bones

Provide 3–42 uniquely named bones in parent-first order. Start with body under the implicit root. Include head. For these two bones use the matching part and radii of at least 8. The maximum depth is 12. The SDK checks a conservative path bound of 190 including animated translations and the largest radius.

- `offset` is the neutral centre relative to the parent, in model units, each component within ±65. X runs across the animal, Y upwards and Z forward. `r` holds the three ellipsoid radii, each 1.1–36.
- `part` chooses a surface group from body, head, fl, fr, bl, br, left, right and tail. `ink` is a coat slot. Use `join: true` only for a continuous segment with the same group and ink as its parent. For a separate marking or overlapping shape use false.
- Parent rotation carries all descendants. Name feet with a `foot-` prefix and author matching y and z channels for ground contact and stride estimation.

For example, append this bone to a copy of Penguin and add the track below to its tracks array. Inspect the crest against the head in profile and during sleep. Remove it if the species would lose its identifying outline.

```json
{"id":"crest","parent":"head","part":"head","offset":[0,21,-4],"r":[4,6,5],"ink":"fur","join":true}
```

```json
{"clip":"walk","bone":"crest","axis":"z","values":[0,1,0,-1,0]}
```

## Motion

Add 3–160 tracks. Each combination of clip, bone and axis is unique. Use 2–17 evenly spaced values over phase 0–1. Translation channels x, y, z add at most ±22 units. Pitch, yaw and roll use lowercase keys and degrees within ±65. Keys interpolate with a monotone cubic curve. Unspecified channels rest at zero. Provide a varying track for each of idle, walk and run.

- For idle, walk, run, sit, sleep, loading, stretch and roll repeat the first value at the end.
- Other clips are lieDown, wake, pawLeft, pawRight, pawBoth, purr360, spinFall and meow. Match recovery poses to the next state. Loading is separate from the 15 preview actions.
- Author a full weight transfer. Move a planted foot backward along z, lift it on the return, counterbalance the body and delay secondary joints behind the driver. Inspect contact from both profiles. Animate the remaining clips explicitly where the animal needs distinctive reactions. Shared action triggers and timing stay with Meow.

Use [the schema](meow.schema.json) for editing and validate with the matching app. These joints support rounded volumes and palette regions. Studio's surface pattern coordinates belong to the Studio template. The articulated template uses the host's sound set. For embedded calls, use [portable](portable.md) with or without [plug-ins](hybrid.md). All templates use the host's shaders, primitives and event types.
