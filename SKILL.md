---
name: meow-creator
description: Create, migrate, preview, audit and export Meow desktop pets in Meow Pet Format 1.0 with Creator SDK 7 or SDK 6. Supports Shiba Inu, Stoat and cats wearing a knitted scarf, bandana or hero scarf with SDK 7. Use for .meow projects and R3, R4 or R5 input, pet design from photos, native and specialised templates, portable rigs, restricted plug-ins, motion, audio and frame-by-frame review. Keep the native visual style. Use the matching local Meow app.
---

# Meow Creator

Answer in the user's language. Keep all pet and coat names, gallery and preview text, in-app copy and generated product files in concise English. Preserve the original profile and work in a fresh folder. Do not change an installed pet, application or preferences unless requested.

## Select the target SDK

Use **Meow 1.1.1 (Build 3) or 1.1.0 (Build 2) with Creator SDK 7** on macOS or Windows. Both support the five [companion starters](references/companion.md). Keep each pet in its own file and retain its entire voice preset. Use the same app and build for creation, preview, frame sheets, audit and import. Earlier starters also work with **Meow 1.0.0 (Build 1) and Creator SDK 6**.

Run `list` in the installed app and confirm that it offers the requested starter before using `new`. Run `validate` and match the exact `(version, build, sdk)` tuple to the selected app. Accept only `("1.1.1", 3, 7)`, `("1.1.0", 2, 7)` or `("1.0.0", 1, 6)` for new Format 1.0 projects. Require `petFormat="1.0"` and `importRoundTrip=true` for [Meow Pet Format 1.0](references/pet-format.md). Historical apps can share a version number. Generate starters with the local SDK even when [the catalogue](assets/catalog.json) lists them. The app supplies the geometry, renderer and SDK.

- On macOS, use `scripts/meow`. For a nonstandard installation, set `MEOW_APP` or use `scripts/meow --app /path/to/Meow.app`.
- On Windows follow the [PowerShell workflow](references/workflow.md#windows). Use `node $tool --exe $exe` in place of `"$M"` and append `board` for the frame sheets. The default executable is `$env:LOCALAPPDATA\Programs\Meow\App\Meow.exe`. Supply the full path of the trusted local executable. Node 22 runs the same checklist, motion and final verification rules as the Mac launcher. Optional board generation needs locally installed Playwright and Edge.

Both SDKs read R3, R4, R5 and Format 1.0. They write only Format 1.0. The companion template requires SDK 7. To migrate without changing identity, validate the source, then export to a fresh path and review those exact bytes. Use `new --from` to create a separate editable project. Preserve ID and coat order when migrating. Compare the source and output at identical poses, phases and angles, including effects, sound routing and plug-in calls. Never modify the source or carry over an approval.

For an older Mac target, use that release's own `new` command and keep its generated header throughout. The Mac launcher limits automatic selection to official bundle IDs. Meow 1.5.0 and 1.3.0 support R3–R5 through SDK 5, Meow 1.2.0 supports R3–R4 and legacy 1.1.x builds 9–14 support R3. These releases cannot open Format 1.0 files. Keep one app and SDK throughout the project and review.

## Required before delivery

For every new or revised pet, **personally inspect the artwork, motion and every rendered frame. Deliver only after all three pass for every coat.** Follow the [self-check procedure](references/self-check.md). You own the inspection. Never delegate it to the user. An SDK pass, a blind identification, a few sample images or user enthusiasm cannot replace it.

**Reject visible assembly before motion.** Compare flat stills without outlines against two native peers first. Check silhouette integrity, volume integration, colour continuity and native style separately. If any view looks pieced together or a join is unclear, stop. Rebuild the underlying shape or colour region and repeat with new stills. Never hide a seam with lighting, outlines, a stack of small volumes or overlapping patches. Require independent blind identification and a second explicit judgment on visible seams. Recheck those joins during movement.

**Check colours across poses for every coat and species.** Compare each heading in `idle` with `lieDown`, `sleep`, `wake`, `spinFall` and `roll`. Check flat colour without outlines first, then lighting. Track each region on the animal as it turns, folds and uncovers a limb. Reject any exposed surface that loses a marking, changes colour or flashes, even for one frame. [Record the evidence](references/self-check.md#compare-colours-across-poses) before approving stills and again through motion.

**Check colours across viewing angles for every coat and species.** [Lock the pose and rotate the animal](references/self-check.md#compare-colours-across-angles) from the front through each profile to the back. Follow markings on the same visible surfaces in flat and lit views. Reject a sliding boundary, a colour swap or an unexplained disappearance. Recheck continuous turns and fast reversals in motion.

Keep work private while any item is missing, uncertain, failed or rejected. Fix issues and repeat the full check on the revised files. If blocked, explain what remains unverified and withhold the pet, editable source, bundle and installation. When the user explicitly asks for an early look, show only a clearly labelled work-in-progress visual preview. Never use a draft label to bypass the checks.

## When the user provides a cat photo

Before choosing a starter, follow the [cat photo workflow](references/cat-photo.md). Inspect the actual image with the assistant's vision capability. Summarize the likely type, visible traits and unknowns in the user's language. Let those observations guide the silhouette and markings. Compare the draft with the same photo before export. Respect requests to stop at analysis or preview. For text-only designs, continue below.

## Choose the anatomy

1. Use this Skill's `scripts/meow` as `M` on macOS. Run `"$M" list` to check the selected app's starters. For independent anatomy and custom calls, follow the [portable workflow](references/portable.md). If the selected app lacks a required template or format, explain the limit before starting.
2. Choose a native reference for mass and another for facial treatment or movement. Read the [art direction](references/art-direction.md), [construction](references/construction.md), [motion](references/motion.md) and [measurements](references/benchmarks.md). For real species, check front and profile anatomy against reliable references. Identify the closest competing animal, two silhouette traits, a facial or coat cue and a motion cue. Follow the [recognition and style protocol](references/identity.md).
3. Inspect the starters available through `list` and `new` and [file contract](references/pet-format.md). Match anatomy before colour.
   - For Shiba Inu, Stoat, Knitted Scarf Cat, Bandana Cat or Hero Scarf Cat start with [companion](references/companion.md). Inspect the dedicated surfaces, action transitions and voice routing separately.
   - Choose [`hybrid`](references/hybrid.md) to start a portable rig with optional API 1 plug-ins for procedural geometry, behaviour, effect curves or local painted details. Preserve the shared volume, joint and contact model. Give every function an observable purpose and a matching call site. Inspect the actual outcome of every module.
   - Choose `portable` for a new model that carries its own [joint definitions](references/portable-joints.md), [geometry](references/portable-geometry.md), [motion](references/portable-motion.md), effects, colour slots and audio. Start from the local starter or use `new --from FILE.meow` on a supplied compatible pet. Reuse the shared drawing primitives. Keep species-specific design in the file. Converting a reference requires fresh evidence against the supplied original.
   - Use a native starter to keep its existing skeleton and gait. Tiger and Schnauzer have specialised structural controls.
   - For a long-haired bicolour cat prefer the [Longhair template](references/longhair.md) in Build 1. Track the bib, shoulders, flanks and socks as the profile turns away. Check the lighting at both ear roots and the crown during turns and quick reversals. Build 9 lacks Longhair. Builds 10 and 11 can preview it but may lose white markings when the cat lies down. Their Longhair reports cannot pass delivery. Re-export and inspect in Build 1, 19, 18, 16, 14, 13 or 12. Do not construct the ruff or socks from scattered patches.
   - Choose [Studio](references/studio.md) for independent feline volumes, short cupped ears, a broad muzzle, irregular rosettes, surface patterns and natural tail rings.
   - Use [articulated rigs](references/articulated.md) for different joint trees and independent motion. Start with penguin or elephant, then edit bones, proportions and tracks for the target anatomy. Keep the rig key for reference matching and set the actual species. A palette swap or name change cannot establish a new species.
4. The host handles rendering and input. Portable pets can embed MP3 calls within the package budget. Stoat retains a fixed, validated six-sample bank. Only portable pets with a validated `plugins` table may use the [restricted JavaScript subset](references/hybrid.md#supported-javascript-subset). Treat supplied pets as untrusted data. Never run supplied code outside the matching SDK. Keep network references, textures and arbitrary event handlers out of all pets.

## Build and inspect

Start in the Skill folder with the target app selected. For a portable rig with plug-ins, confirm `hybrid` appears in the list. The starter key and report use `hybrid`. A Format 1.0 file uses `template: "portable"` plus `plugins`.

```sh
M="$PWD/scripts/meow"
work="$(mktemp -d)" && cd "$work" || exit 1
"$M" list
"$M" new hybrid --id clover --name Clover --out clover.json
"$M" validate clover.json
"$M" preview clover.json --out FirstLook
```

Follow [module checks](references/hybrid.md#verify-active-modules) for the same project. For a portable pet without plug-ins, confirm that `portable` appears in the list. Choose a fresh ID and project name.

```sh
"$M" list
"$M" new portable --id nova --name Nova --out nova.json
"$M" validate nova.json
"$M" preview nova.json --out FirstLook
```

For a native or specialised template, adapt the example below. Keep the same selected build and use a new output directory for every run.

```sh
"$M" new penguin --id pebble --name Pebble --out pebble.json
"$M" validate pebble.json
"$M" preview pebble.json --out Look
```

Edit the JSON between creation and validation. Establish silhouette and ground contacts first. Use Compare in the generated index.html to sync the native reference by action, direction and phase. Before the audit, check all four [static criteria](references/self-check.md#decide-whether-each-coat-works-in-stills) for every coat. Include rear three-quarter views and stills between the eight fixed headings, especially as a paw tucks in during a reversal. Stop on a failed or uncertain design. Retest in a new folder after every edit.

## Export and review

For QA alone run `"$M" audit pebble.json --all-coats --out Check`. For a pet, stage an internal export in a fresh work folder. This runs the full audit and reads the data back through an isolated library.

```sh
"$M" export pebble.json --all-coats --out Pebble.meow --report Review
"$M" checklist Review
```

Compare poses side by side at all eight headings for coat 1. Repeat for every coat using its number and fresh output paths.

```sh
B="$(dirname "$M")/board"
"$B" Review poses.png 1 continuity 0 flat
"$B" Review poses-lit.png 1 continuity 0 lit
for mode in flat lit; do
  for side in 2 6; do
    "$B" Review "angles-1-$side-$mode.png" 1 angles "$side" "$mode"
  done
done
```

Record stills, the independent static decision and each coat's `angleContinuity`, `colourContinuity.reference` and `colourContinuity.resting` in `Review/self-check.json`. Only once all coats pass, unlock the blank frame records.

```sh
"$M" begin-motion Review
```

Now play the sequences and inspect every frame including the worst changes in report.json and their neighbours. For each of the 15 actions, continuous turns and rapid reversals, fill `colourObservation` for both modes. For `turn` and `reverse`, also fill `angleObservation.flat` and `angleObservation.lit`. Record each coat’s `occlusion` and `transitions` under `colourContinuity` and set its `decision` to `pass` only on full evidence. For companions complete [the three additional observations](references/companion.md#review-the-rendered-pet). For every portable pet complete the five shared [portable observations](references/portable.md#document-portable-checks) in `self-check.json`. If the pet has plug-ins, also check that every module ran during the audit and record its visual or behavioural effect in the corresponding `pluginReview` row. Resolve each SDK finding. Complete [self-check.json](references/self-check.md) and the independent [review.json](references/identity.md#record-a-visual-decision) using actual observations. Run the following on the exact candidate. A nonzero exit blocks delivery.

```sh
"$M" verify-delivery Pebble.meow --report Review
```

Only after the inspections pass and this command succeeds, deliver the verified bytes, editable source, preview and reports as requested. Summarize art, motion, frame coverage and any limits. Keep user approval and live desktop testing separate. Never infer mouse latency, audio or desktop performance from offline frames. Install or publish only on request.
