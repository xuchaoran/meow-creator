# Companion starters on macOS and Windows

Use **Meow 1.1.1 (Build 3) or 1.1.0 (Build 2) with Creator SDK 7** for all five starters. Meow 1.0.0 with SDK 6 cannot import these files.

| Starter | Original coats | Details to inspect in flat colour and light |
| --- | ---: | --- |
| `shiba` | 4 | Check the curl, cream tail underside, cheeks and snout through both side-to-back turns. Follow the tail where it crosses the back and when the dog lies down. |
| `stoat` | 4 | Track the long body, tail tip, paws, muzzle, arched running gait and the moult patch across sleep, wake and roll. |
| `knitscarf` | 6 | Follow the knitted collar, dark edge, highlights and loose end as the chin covers the neck. Inspect the neck during sleep. |
| `bandana` | 6 | Track the point crossing the chest and both front paws. Check the knot and rear edge at shallow angles. |
| `heroscarf` | 6 | Follow the long free end through reversals, spin, impact and recovery. Check the fabric under both paws and the chin. |

## Select the build

On macOS, run these commands from the Skill folder. On [Windows](workflow.md#windows), open a fresh work folder in PowerShell and use `node $tool --exe $exe` in place of `"$M"` for each command from `list` onward.

```sh
M="$PWD/scripts/meow"
work="$(mktemp -d)" && cd "$work" || exit 1
"$M" list
"$M" new heroscarf --id maple --name Maple --out maple.json
"$M" validate maple.json
"$M" preview maple.json --out FirstLook
```

Require `sdk=7`, `petFormat="1.0"` and `importRoundTrip=true`. Match the exact version and build to the selected app, either `("1.1.1", 3)` or `("1.1.0", 2)`. Generate fresh evidence when switching builds. The report's template name is the starter key. The file itself uses `template="companion"` and `model` equal to that key.

## Edit only supported fields

- Keep one UTF-8 JSON file within 131,072 bytes. Keep `format="meow.pet"`, `version="1.0"`, `template`, `model` and `sounds` unchanged. The app supplies the matching model, lighting, motion, cloth and voice routing.
- Use a unique lowercase ID and short English name when making a new design. The ID starts with a letter and contains up to 24 lowercase letters, digits or hyphens. For an exact migration retain the original identifiers, colour order, names and scale.
- For a custom design set `scale` between 0.8 and 1.2 inclusive. Retain one or more original coat IDs in any order, without repeats. The first is the default. Each item has `id`, `name` and `colors`. Use the exact pigment keys for that coat, six-digit hex colours with a leading #, and short English labels. A label such as “Black & red” is valid.
- Check `outline` on pale coats and `tabbyBand` on orange cats where supplied. Keep scarf light and dark pigments distinct. Never add arbitrary paths, texture links, scripts, plug-ins, new colour slots or executable callbacks.
- Stoat embeds three loud calls, two soft calls and one happy loop. Keep the complete preset, including the loop range, sleep sound and call interval. Other companions select built-in cat or dog audio. For custom calls and independent geometry choose a [portable](portable.md) model.

## Review the rendered pet

Follow the [full self-check](self-check.md) for every coat. Compare against the original and independent native references. The SDK's starter comparison can detect drift from the starter. A full comparison against an external reference requires that separate reference. Never describe a starter-only comparison as external validation.

Inspect the first and last frames and adjacent transitions at eight directions. Keep both modes, all 15 actions, loading, continuous turns and fast reversals in scope. Test the desktop version separately, including changing a coat while moving. Do not infer real audio from a silent preview or input latency from a frame sheet. For scarf models look for jumps when walking becomes a sprint, stopping, moving again or entering a spin.

Before delivery complete the three distinct `companionReview` observations in `self-check.json`.

| Field | Evidence |
| --- | --- |
| `surface` | Document the model-specific details above, their visibility in both modes, and the hardest occlusion. |
| `transitions` | Identify a precise phase or frame at a transition. Record pose and accessory continuity across the incoming and outgoing frames. |
| `voice` | Record trigger, sample set, playback and stop behaviour on the desktop. For Stoat check a loop starting at 0.1 s and lasting 2.0 s (Web Audio loopEnd = 2.1 s), the sleep sound and the 0.26 s repeat. |

Run `verify-delivery` on the exact candidate and its own completed review. A report from another build or an earlier render cannot approve the file.
