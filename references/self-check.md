# Required pet self-check

The creating assistant must decide whether the pet looks finished and belongs alongside the native animals. Start with stills. **If any view looks assembled from separate pieces, reject the design immediately. Do not start motion or frame acceptance.** Require an independent visual decision as well. The creator remains responsible for the final judgment.

On Windows follow the [PowerShell commands](workflow.md#windows) for every step below. Use `node $tool --exe $exe` for the Skill command and `node $tool --exe $exe board` for the board command. The same checks and evidence fields apply on both platforms. Record platform-specific behaviour separately.

## Prepare one candidate

Screen the first preview before a full export. Use the [export and review commands](../SKILL.md#export-and-review) in a fresh private work folder for a promising candidate. Keep the exact pet, report.json and index.html unchanged. `"$M" checklist Review` creates a blank static inspection in `Review/self-check.json` alongside the SDK's separate `review.json`. Resume an interrupted check only for the same candidate and report. Start over if older records lack pose or angle evidence. Use the same SDK and build throughout. For [companions](companion.md), the app must report SDK 7. Complete its additional surface, transition and voice observations before delivery. Earlier starters support both SDK 6 and SDK 7. For legacy Longhair use Meow 1.5.0, 1.3.0 or 1.2.0. Meow 1.1.4 (Build 14), 1.1.3 (Build 13) and 1.1.2 (Build 12) also support delivery if all checks pass. Builds 10 and 11 can lose light areas in resting poses and their Longhair reports cannot pass. Never transfer earlier approvals.

For [portable pets with plug-ins](hybrid.md), keep the same SDK throughout. Format 1.0 stores `template=portable` with a `plugins` table. The report uses the starter key `hybrid` for these pets, as it does for R5. Review [all active modules](hybrid.md#verify-active-modules) in addition to the portable checks. The SDK reports each function's name, kind and call count. Reject any missing, unused or never-invoked function. In `self-check.json`, keep the generated `pluginReview` array intact. Fill each row's `observation` with a distinct observation of the actual output and where you inspected it. A nonzero call count alone proves no visual result. Inspect visibility thresholds, the handoff to the host's effects, transitions between clips and reappearance after occlusion.

For every [portable profile](portable.md), with or without plug-ins, complete all checks below for each coat. Before final verification, also document the five [portable component observations](portable.md#document-portable-checks) in the top-level `portableReview` of `self-check.json`. Review clips, sound triggers and effects separately from frame counts.

## Verify a migrated pet

Keep the source intact. For an unchanged migration compare the two files after accounting for the [header mapping](pet-format.md). Check each numeric value and every ordered list, including palettes, tracks, joints, layer order and module source. Compare embedded audio bytes, call lists, strengths, loop choices and triggers. Render the source and candidate with matched ID, coat, settings, phase, size, lighting and heading in separate previews. Confirm the same pose, colour boundaries, occlusion, effect timing and local plug-in output throughout the sequences. Verify audible playback in a compatible test app separately. For a comparison to an older app, also use the original in that build. Record any differences or untested conditions.

Use the exact exported file for the final evidence. A legacy input and its Format 1.0 export have different headers and file hashes. An SDK 5 or SDK 6 report cannot qualify an SDK 7 export, even when the app versions match. If an ID collision might replace a library entry, stop before installation. Preserve both versions in separate files.

## Compare colours across poses

Check **every template and coat**, including solid colours, birds and invertebrates. Use the first preview to catch defects early. After `checklist`, compare stills from the exact export in `Review`. Set `M` to the absolute path of `scripts/meow`. For coat 1, run these commands in the work folder.

```sh
B="$(dirname "$M")/board"
"$B" Review poses.png 1 continuity 0 flat
"$B" Review poses-lit.png 1 continuity 0 lit
```

The `0` argument is fixed for `continuity`. Each board compares poses side by side in all eight directions. Repeat with a new filename and coat number for each coat. These are stills for diagnosis. Only inspect and mark the full sequences after `begin-motion`.

1. In flat colour with outlines off, use `idle` at each heading as the reference. Map the primary and secondary regions, facial markings, chest, belly, back, left and right limbs and tail. Use the actual anatomy for each species, including wings, feet, shell or claws. On a solid animal track the exposed base colour and any accents. Never invent a second colour to satisfy the check.
2. At the same heading compare `lieDown`, `sleep` and `wake`, then static overlaps from `spinFall` and `roll`. Open the preview to check additional phases. Compare identical frames with lighting enabled. Track a boundary against its body part as the pose changes. Shading can alter brightness and perspective can alter the area. Inspect both sides and nearby poses when a surface is hidden.
3. A region may vanish behind another surface only when the overlap explains it. Check the last visible edge, what covers it, and the first exposed edge. A sock must reappear on the same paw. A light belly still facing the camera must not turn into back colour. Reject a lost patch, swapped side, shifted marking, colour leak or flash on even one frame. If the evidence is ambiguous, withhold approval.

Keep the two pose records separate in `self-check.json`. `staticReview.colourContinuity` judges the visible joins and colours in stills. The separate `colourContinuity` object follows that coat through poses. Record **four distinct observations**, each with specific views, frames and visible features. Use the sheet's one-based frame numbers and directions 0–7.

| Before | Field under `coats[i].colourContinuity` | Evidence |
|---|---|---|
| `begin-motion` | `reference` | Identify an `idle` direction and frame and describe the locations, colours and boundaries being tracked. |
| `begin-motion` | `resting` | Compare `lieDown`, `sleep` and `wake` against that heading. Record frame numbers, exposed surfaces and any change in coverage. |
| `verify-delivery` | `occlusion` | Identify the covering part and show when a specific marking vanishes and reappears. Include a head, limb, tail or other appendage crossing. For an unobscured surface document its closest overlap. |
| `verify-delivery` | `transitions` | Trace regions across action boundaries, continuous turning and rapid reversals. Include the difficult phases and the return to the baseline. |

Keep `decision` at `pending` during still review. Set it to `pass` only after the full motion inspection, with all four observations and a separate `colourObservation` for each sequence. Generic assurances, repeated text and unverified explanations cannot support approval.

### Check the SDK findings

In Builds 12, 13, 14 and 16, read `report.json` from the audit or export. A quick preview alone has no `colourContinuity` measurements. Each coat has 19 flat, outline-free samples, each with separate counts for directions 0–7. The samples cover a representative frame from all 15 actions plus `lieDown` 18, `sleep` 1, `wake` 8 and `spinFall` 43. These frame numbers start at 1, matching the boards.

The SDK pools opaque pixels across the eight headings. It tracks colours covering at least 5% of the `idle` pixels and flags the worst sampled pose if a colour's share drops to a quarter of its standing share or less. It also flags coats without a dominant colour. The pooled result can hide a one-sided defect or a misplaced marking, and a real overlap can reduce the share. Inspect every flagged view and neighbouring frames in both modes. Have the independent reviewer explain each corresponding finding in `review.json` in its original order. A real defect or an unresolved finding blocks delivery. Even with no warnings, complete all visual checks. For older builds and supported non-Longhair templates, perform the full comparison manually.

## Compare colours across angles

Lock each pose first so that a change in stride or breathing cannot explain a moving marking. In a trusted export, render these four still sheets for **each coat and species**. Replace both instances of the coat number and use fresh files each time.

```sh
B="$(dirname "$M")/board"
for mode in flat lit; do
  for side in 2 6; do
    "$B" Review "angles-1-$side-$mode.png" 1 angles "$side" "$mode"
  done
done
```

The renderer freezes each pose at its front heading and changes only the root rotation. Follow each row from front to rear via D2 (0° through +90° to +180°) and via D6 (0° through −90° to −180°). Each arc includes 13 views in 15° steps. The six rows are `idle-11`, `walk-6`, `run-5`, `sit-11`, `lieDown-18` and `sleep-1`. These 312 still cells per coat include shared endpoints. Keep them separate from the 7,008 motion frames.

1. **Trace an exposed surface.** With lighting and outlines off, identify a marking by its anatomical landmarks, such as the bib edge below the cheek, the flank just behind the shoulder or the sock above a joint. Track the same patch through adjacent views, including 90°, 105°, 120° and 135° on both arcs. Review the front and back where the arcs meet. Respect deliberate asymmetry. For plain coats, shells, wings or other anatomy, follow the base colour and real accents on visible parts.
2. **Explain any loss of area.** Enlarge the last visible edge and the next view. Identify the surface that covers or turns away from it. Read back along the row to see what reappears. Check the colour on exposed interiors as well as the location of the boundary. Foreshortening and occlusion can change visible area. A similar percentage can also hide a moving patch. Neither colour totals nor the same screen pixel can establish a match.
3. **Repeat with light.** Match each cell to the flat sheet. Distinguish smooth shading from a colour swap. Reject an exposed patch sliding to a different landmark, disappearing, changing sides or flashing. Investigate any ambiguous edge in nearby angles and actual motion before approval. A hidden point gives no evidence about its colour. Withhold approval if a discrepancy remains unexplained.

Record the static verdict in `coats[i].angleContinuity` before `begin-motion`. In **both** `flat` and `lit`, fill the following fields.

| Field in each mode | Required observation |
|---|---|
| `D2.views` and `D6.views` | Each pose key has 13 marks in sheet order. Change a dot to `+` only after checking that cell. Use `!` for a defect. Leave unclear or unseen cells as dots. |
| `D2.surface` and `D6.surface` | Describe a specific pose, angle pair and colour boundary or visible landmark along each arc. Include the difficult side-to-rear transition. |
| `occlusion` | Describe the most difficult overlap, the angles involved, what hides or exposes the region and where its colour returns. If it remains visible, explain the closest approach. |

Use separate observations for both arcs and both modes. Do not auto-fill approvals. Set `angleContinuity.decision` to `pass` only when every cell and observation is complete. A defect requires `failed` and an entry in `openIssues`. Keep any uncertainty pending. A renderer fault requires a corrected renderer and a fresh export. Do not hide it by changing the coat.

## Decide whether each coat works in stills

Inspect the actual SDK rendering beside two [native peers](art-direction.md) at matched scale, action and phase. Include a neutral pose, a compressed pose such as sitting and a pose with overlapping limbs. Check front, rear, both profiles and obliques at desktop size and enlarged. Inspect flat colour without outline first, then lighting, outline on and off, light and dark backgrounds. Follow the inside edges as well as the outer silhouette. For a photo, check the priority features at the closest angle.

Check both rear three-quarter views and intermediate angles where markings disappear behind the head, shoulder or foreleg. From your own trusted `Look` preview, render numbered stills for coat 1 and repeat with fresh paths for every coat.

```sh
B="$(dirname "$M")/board"
for mode in flat lit; do
  "$B" Look "still-turn-1-$mode.png" 1 turn 0 "$mode"
  "$B" Look "still-reverse-1-$mode.png" 1 reverse 0 "$mode"
done
```

Enlarge the numbered cells and compare each overlap with its neighbours. For a bicolour longhair, inspect turn 28–36 and 62–69 for a dark hook splitting the white chest from the foreleg or an isolated white dot on the cheek. Inspect reverse 26–28, 46–48 and 87–89 for a dark triangle opening in the bib as a paw retracts. Check the equivalent poses wherever they occur on the current rig. Reject these artefacts even if visible in only one still. These samples do not count towards later frame acceptance.

For Longhair, use Build 1 to check both markings and lighting. Compare the same still in flat and lit modes. Then, during motion review, follow the crown and each ear root separately through slow turns and fast reversals. Check the frames before and after the ear silhouettes cross or the tail passes behind the head. A change in the visible area can be natural. Reject an unexplained one-frame flash, a sharp light seam at an ear root or a jump across the whole crown. A flat colour scan cannot detect these lighting defects.

Apply all four criteria to these stills as well as the fixed views. For each coat, fill each criterion under `staticReview` separately. Record a specific view, pose and visible detail in each `evidence` field. Include the most difficult intermediate frame number. Set its `decision` to `pass` only after inspecting all required views.

| Criterion | What to inspect | Reasons to reject |
|---|---|---|
| `silhouetteIntegrity` | Trace the outline and identify the animal at desktop size. Check the face and the relation of each appendage to its root. | Broken or clipped contours, unexplained lumps, a tail that reads as part of the trunk, lost identity |
| `volumeIntegration` | Trace transitions across cheeks, neck, chest, shoulders, hips and limb roots, adapting to the anatomy. Check overlap order and the flow of highlights. | Piled-up balls, doubled outlines, jagged gaps, floating limbs, visible construction seams |
| `colourContinuity` | Follow each marking across joints in flat colour, then inspect the same boundary under lighting. | Fragmented patches, stray wedges, colour leaks, shading or outline needed to hide a split |
| `nativeStyle` | Compare the unlabelled candidate and native peers for rounded shapes, proportions, eye treatment, detail density and readability. | A visibly different construction or finish, even if the species is easy to identify |

Ask yourself whether any part looks pasted on. Record `assemblyVisible` as `yes`, `no` or `uncertain`. A natural joint or fur marking must make anatomical sense in adjacent views. A crack that persists across frames still fails. If a feature needs an explanation to look intentional, rework it.

Start the [blind review](identity.md#decide-what-the-design-must-communicate) with the anonymous board alone. After identification, show the independent reviewer both pose boards, all four angle sheets and the least convincing view. Have them explain the profile-to-rear transition on both sides. Ask which regions remain exposed in the resting poses and whether the colours follow the same body parts. Include their assessment in `independentEvidence`. Ask them to name any seams, judge whether the parts read as one animal and explicitly approve or reject the static design. Record the actual `reviewer`, `independentEvidence`, `independentAssemblyVisible` and `independentDecision`. Only two explicit `no` answers on assembly, an independent `approved` decision, both static pose observations, a complete angle pass and all four static passes allow `art` to be marked `pass`. Write the creator's own verdict and comparisons in `artEvidence`.

For a failure, mark the affected criterion and `art` as `failed`, record the location in `openIssues` and stop. Leave uncertain criteria pending. Preserve rejections. Fix the design and start fresh. Once **every** coat qualifies, run `"$M" begin-motion Review` once to append blank motion and frame records. It refuses to reset an existing record.

## Inspect movement and every frame

1. **Motion.** Play all 15 actions in all eight directions in both modes. Compare with the closest native gait at normal speed and slow down to diagnose changes. Follow each foot through lift, contact and weight transfer, including far limbs and tail occlusion. Check blinking, expression changes, acceleration, continuous turns, rapid reversals, recovery, all 56 loop seams and transitions such as lie down → sleep → wake. Inspect trigger timing and effects in the preview. Reject sliding, popping, implausible overlaps, unexplained pauses, discontinuous poses or flashes. Record examples with action, direction and frame numbers in `motionEvidence`.
2. **Every frame.** Inspect each sequence in order, including the first and last frames and adjacent transitions. For each coat, review 3,312 action frames **in each** of lit and flat modes, plus 96 turn and 96 reversal frames per mode. That is 7,008 visual checks per coat. Check fine edges, eyes, markings, limb order, foot contact, exposure and silhouette against neighbours. Reopen suspect frames at full size and compare their phase with the native reference. Inspect slow local changes as carefully as the peaks. The SDK's full action metric covers lit frames only. Its 480 sampled comparisons, peak statistics and neutral board cannot establish full visual coverage.

## Inspect and record sequences

Use only your own trusted SDK preview. From the work folder with `M` set to the absolute path of `scripts/meow`, render numbered sheets as needed.

```sh
B="$(dirname "$M")/board"
"$B" Review walk-1-7-lit.png 1 walk 7 lit
"$B" Review walk-1-7-flat.png 1 walk 7 flat
"$B" Review turn-1-lit.png 1 turn 0 lit
"$B" Review reverse-1-flat.png 1 reverse 0 flat
```

Repeat for each coat, sequence, direction and mode listed in the checklist. Coat numbers and sheet frames start at 1. Direction rows are 0–7. Turn and reverse each use a single row at 0 for the full moving sequence. The two simulated sequences do not measure desktop input. Use preview playback as well as the sheets. Inspect large sheets in readable sections. Generating or counting images alone does not complete inspection.

- In each `sequences` entry, `lit` and `flat` hold one string per direction. Each character is one frame in playback order. Replace a dot with `+` only after seeing and passing that frame. Use `!` for a defect and keep `.` for uninspected or unclear frames. Never auto-fill passes. Write a concrete `observation` for each sequence, including a direction or phase and what happened there.
- Also fill `sequences[name].colourObservation` once per action and for `turn` and `reverse`. Each entry must describe both `flat` and `lit`. Include a direction or turning phase, frame numbers, the tracked surface and what stayed visible or emerged. Inspect all eight directions per action, every frame in both modes, the seams of loops and the cuts between actions. Check the fall and recovery in `spinFall` and the inverted view in `roll`. Use these sequences to finish `occlusion` and `transitions` for that coat.
- For `sequences.turn` and `sequences.reverse`, also fill `angleObservation.flat` and `angleObservation.lit` separately. Track the landmarks from the frozen poses through the moving turn and the reversal. Cite the actual frame range, remaining exposed surface, overlap and return. Recheck the neighbours of every suspected jump. Do not copy the pose or movement notes into these fields.
- Add defects and unresolved warnings to `openIssues` with location and evidence. Stop delivery on any missing view, failing frame, unresolved issue or failed check. Correct the cause, export into a new folder and repeat **all** checks for changed artwork, data, renderer or preview. Never reuse prior pass marks.
- Recheck the four static criteria through turns, compression and limb crossings. Record `motionAssemblyVisible` as `yes`, `no` or `uncertain`. A new seam in even one pose blocks delivery. Mark `motion` and `frames` separately as `pass` only when supported.
- Read every SDK warning and inspect the actual affected frames against the native references. Resolve each finding individually. Complete the [independent review](identity.md#record-a-visual-decision) with motion evidence in `review.json`. The same independent reviewer may continue after the static review. Identify the actual reviewer, including an independent AI reviewer if used. Never invent approval or ask the user to perform these checks.

## Release decision

Look at the least flattering still and motion segment again beside the native peers. Would you include this coat in the same set without reservations about the finish? Set the coat's `overall` to `pass` only if you would, with no assembly visible, passing `colourContinuity.decision` and `angleContinuity.decision` records and no unresolved issues. Reject any visual flaw regardless of coverage or another reviewer's approval.

Run `"$M" verify-delivery Pet.meow --report Review`. It runs the SDK's review, then checks the matching self-check record for complete coverage, findings and decisions. It can detect missing evidence and cannot judge visual quality. Withhold delivery if either verification or actual inspection is incomplete. A requested early visual preview is for feedback only. Deliver the exact checked file without re-exporting. Report actual counts and distinguish offline inspection, independent review, user approval and any desktop tests.
