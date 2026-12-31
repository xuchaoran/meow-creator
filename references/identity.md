# Species identity and native style

Compare the [79 measured coats](style-samples.md) before choosing a palette and reference family.

## Decide what the design must communicate

1. Select a nearby native reference for overall mass and a second one for facial treatment or gait. Record the two most diagnostic features of the silhouette, one facial or coat feature, one motion cue and the closest competing species. Use clear front and side photographs for anatomy. Leave external images out of the package.
2. Start with an unmarked silhouette. Compare front, back, both profiles and three-quarter poses with the reference at the same camera and scale. Keep Meow’s rounded volumes, restrained shading, smooth joints and coherent eye highlights. Look for floating parts and hidden feet before applying markings.
3. First inspect the stills described in [self-check](self-check.md) and complete steps 4–5 for static approval. Defer all moving checks until `begin-motion` succeeds. During motion review, inspect each coat in flat colour and with lighting, on light and dark backgrounds, at desktop scale and at full size. Include a blink, a walk cycle, a turn through the rear view, a fast reversal and the closest limb overlap. Compare timing with the nearest native body type. See the [art criteria](art-direction.md) and [motion review](motion.md).
4. From the Skill directory run `scripts/board /path/to/Review /new/path/A.png 1` on your own trusted SDK report. Coat numbers start at 1. Only pass trusted local preview code to WebKit. The last two rows use 0.64× scale. Keep filenames and paths neutral.
5. Show the image alone to an independent reviewer who has not seen the name, target, source or report. Ask which animal they see, why and what else it could be. Then reveal the target. If they confuse species, record the competing features, revise and repeat. Use a fresh reviewer when the identity is already known.
6. After the blind identification, require independent [colour checks](self-check.md#compare-colours-across-poses) alongside the static assembly decision. Compare the same body regions at matching headings across the resting poses in flat colour and under lighting. Review [both profile-to-rear arcs](self-check.md#compare-colours-across-angles) at a fixed pose, identifying a visible boundary on each side and explaining the most difficult overlap. In motion, inspect disappearances and reappearances through limb, tail or wing overlaps. Require the reviewer to resolve every colour finding individually in `review.json` with observed evidence. Withhold approval if the reviewer cannot explain a change.
7. Record the file digest, coat, view, clip, frame, evidence and review outcome separately. Require both recognizable anatomy and a convincing match to the native art style. A visible defect, missing visual evidence or a rejected design keeps the work in draft. Ask for visual approval before replacing a pet. A package that passes technical checks can still need art revisions.

## Read the report

`validate` checks the format and temporary library round trip. `preview`, `audit` and `export` also produce `report.json` and `report.md`. A blocking issue stops export. Warnings require inspection. Regenerate reports after modifying the profile.

### Species

- `species.checks` contains the rule, measurement and outcome for each structural test. Names may trigger checks but never count as anatomical evidence. For a distinct species derived from Studio or an articulated starter, a new label, size, palette or timing alone fails. The checker looks for changed geometry with a visible idle or walk silhouette change, or several distinct contrasting marks. A pattern-only change always needs a silhouette review.
- `structural-pass` means a dedicated rule set passed. `manual-review` means the identity still relies on an independent comparison. `blocked` means one or more prerequisites failed. Recolouring a native pet of the same species is allowed. It does not establish a new species.
- `visualReview` and `artReview` remain pending. Do not edit signs of approval into the report. Automated screening measures selected traits and rendered pixels. It cannot identify arbitrary animals, evaluate personality or measure live input latency.

### Native style

- `style.references` lists the built-in pets actually rendered. Their first coats provide live comparisons through the same renderer. Cats use feline peers, dogs use dog peers and spiders use other spiders. The crab is its own only native crustacean reference. The penguin uses compact native volumes from the hamster, rabbit and pug. The elephant uses the golden retriever, red panda and pug for large and compact masses.
- `style.coverage` counts a separate sample set for every coat, even in quick previews. Each set comprises idle and walk, eight directions, flat colour at 0.64× and lighting at 1.28×, with no outline or shadow. The 32 frames per coat use the phase one third into each clip. `style.baselines` and `style.coats[].samples` provide per-direction measurements and medians of foreground area, bounding-box fill, tonal contrast, saturation and strong interior edges. Compare like modes and phases. `style.coats[].deviations` includes the actual native range and the wider review limits.
- The [native art data](art-direction.md) anchors the palette guidance. Use the absolute difference in 8-bit luma for inner rim and body. Black cats with no pupil slot use body colour under the eye, and schnauzers use the iris slot. Native-style review begins outside 26–157 for rim contrast or below 106 for eye contrast. Values below 13 for rim contrast or 53 for eye contrast block export. Check the eye against the head width on Studio and independent rigs. A radius ratio outside 0.17–0.28 prompts review, and outside 0.12–0.35 blocks export.
- Nearly absent tonal variation, extreme saturation and overwhelming high-contrast texture in desktop samples are blocking issues. Other departures from the native family prompt a visual comparison. A long trunk or an upright body may legitimately change the silhouette. Preserve those traits and inspect the actual image. `style.status` is `screened`, `review` or `blocked`. These project limits are art checks in model and image units, with no claim to biological precision.

## Dedicated anatomy checks

### Snow Leopard

Use Studio with `species` set to `snow-leopard`. Look for low, widely spaced ears, pale patches on the back, a broad muzzle, large feet and a long, thick tail. Separate small facial and limb spots from pale-centred, irregular rosettes on the flanks. Avoid tiger stripes. Inspect the projected dark islands and clear-centre candidates under `species.rendered`. An open rosette or occlusion can alter these counts. Check the face against both bear cubs and domestic cats.

Compare the proportions with the [IUCN Cat Specialist Group](https://www.catsg.org/living-species-snowleopard) and the [Philadelphia Zoo](https://www.philadelphiazoo.org/animals/snow-leopard/).

### Penguin

Use the penguin rig for the upright model. Keep a central protruding bill, two lateral flippers, two broad feet and a light belly that remains distinct from the torso in every coat. Check side-to-side weight shifts and alternating foot lifts. Compare the silhouette and bill with a puffin or duck. See the [San Diego Zoo African penguin reference](https://animals.sandiegozoo.org/animals/african-penguin).

### Elephant

Use the elephant rig for the four-footed model. Place broad ears on either side of the head and build a connected, independently bending trunk that reaches forward and downward. Inspect the four distinct foot placements. Compare the muzzle with a tapir and the body mass with a rhinoceros. See the [San Diego Zoo elephant reference](https://animals.sandiegozoo.org/animals/elephant).

For both articulated species, preserve the semantic layer assignments from the starting rig. The anatomy checks reconstruct the neutral hierarchy in local coordinates. During walk and run, the solver samples 32 phases per cycle and measures support height, lift, forward travel and left-right separation of peak lift. Review the actual contact sequence, handoff between steps, moving appendages and occlusion in the interactive preview. Passing these samples does not rule out a single-frame glitch.

## Record a visual decision

Run a full export or audit with `--all-coats`. Keep the generated report.json, index.html and profile unchanged. The separate review.json starts pending. Enter the actual reviewer and record blindIdentification, closestAlternative, recognitionEvidence, referencePet, styleEvidence and motionEvidence for each coat. Use one of the IDs from style.references for referencePet. Include observed actions, directions, frames and visible details. Resolve each finding individually and preserve its order. Record approved for a coat and for the entire design only when the reviewer has approved them. Leave unresolved work pending.

Run `"$M" verify-delivery Pet.meow --report Review` on that exact version after completing the [mandatory self-check](self-check.md). It calls the SDK's `review` to verify coverage, file consistency, renderer, checks and independent review records, then checks the assistant's separate frame log. Neither command can verify the identity of the reviewer or the truth of a statement. The machine report's artReview remains pending by design. Keep the technical export internal until both reviews pass. Changes require fresh evidence.
