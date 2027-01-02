# Longhair

**Use Meow 1.1.1 (Build 3) or 1.1.0 (Build 2) with SDK 7, or Meow 1.0.0 with SDK 6 for Format 1.0.** For legacy R3 use Meow 1.5.0, 1.3.0 or 1.2.0. Builds 1, 2 and 3 keep the chest and leg markings attached during turns and retain the ear and crown lighting correction. Meow 1.1.4 (Build 14), 1.1.3 (Build 13) and 1.1.2 (Build 12) remain supported. If a marking drifts with the view in an older renderer, stop delivery and repeat in Build 3. Build 9 does not support Longhair. Meow 1.1.1 (Build 11) and the explicitly selected Longhair Test (Build 10) can preview this template, but the older renderer may lose white markings in resting poses. Their Longhair reports cannot pass delivery. Select Build 3, 2, 1, 19, 18, 16, 14, 13 or 12 in the [workflow](workflow.md), export again and repeat the entire inspection.

Set `M` to the absolute path of this Skill's `scripts/meow`. Work in a fresh folder.

```sh
"$M" list
"$M" new longhair --id willow --name Willow --out willow.json
"$M" validate willow.json
"$M" preview willow.json --out Look
```

Check that the list includes `longhair`. If the template is absent, stop and check the selected app. Edit the generated copy before validation. See the generated `willow.json` for the Format 1.0 layout. The starter shows one Blue and White coat.

## Anatomy

The renderer uses the native Maine Coon body, gait, paw placement, depth ordering and eight-segment tail. The cheeks share the head contour. The ruff follows the neck and chest. The plume has a narrow root, a full middle and a tapered tip. Keep the native Maine Coon as a reference throughout.

**Never construct a body from spots, repeated patches or stacked shapes.** Use the common coat colour across the trunk and limbs. Shape the ruff and cheeks before widening the blaze or raising the socks. If a reference has markings the template cannot express, say which ones and keep the silhouette intact. Do not switch to Studio to disguise seams.

## Longhair fields

All listed fields are required. Extra keys are invalid at every level. Use `"format":"meow.pet"`, `"version":"1.0"` and `"template":"longhair"`. Legacy R3 uses `"schema":2` and `"revision":3` in place of `version`. Supply the pet's `id` and English `name` using the [common rules](pet-format.md). Omit `base`, `patterns` and `source`. The following numeric ranges include both endpoints.

| Field | Range | Default | Effect |
|---|---|---|---|
| `scale` | 0.88–1.12 | 1 | Overall size relative to the Maine Coon |
| `shape.cheeks` | 0.90–1.14 | 1 | Cheek width at the sides of the head |
| `shape.ruff` | 0.86–1.18 | 1 | Fullness of the chest ruff and surrounding mane |
| `shape.plume` | 0.85–1.24 | 1 | Tail fullness away from the root |
| `shape.earHeight` | 0.80–1.08 | 1 | Ear height above the skull |
| `shape.blaze` | 0–1.30 | 1 | Width of the tapered facial marking. Zero removes the blaze |
| `shape.socks` | 0–1 | 0.47 | Extension of the light paws up the limbs. Zero keeps only the light paws |
| `shape.tailDrop` | 0–28° | 10° | Lowering of the tail in degrees, reduced in compressed poses. Enter a number without a degree sign |
| `motion.bounce` | 0.85–1.15 | 1 | Vertical movement in walk and run |
| `motion.tilt` | 0.85–1.15 | 1 | Roll and head pitch in walk and run |

Keep motion at its defaults until the shape works. These multipliers preserve the native cadence and contact timing.

Provide 1–16 `coats`. Each coat has a distinct `id`, an English `name` and nine direct `#RRGGBB` fields. The first coat is the default. Keep the colours at the same level as the coat ID.

| Fields | Purpose |
|---|---|
| `fur`, `rim` | Main coat and internal edge accents |
| `light` | Shared light colour for the muzzle, blaze, ruff and paws |
| `eye`, `lid`, `pupil` | Eye colour, eyelid and pupil |
| `nose`, `mouth` | Nose and mouth |
| `outline` | Outer contour when the outline is enabled |

Use the [schema](meow.schema.json) while editing. Validate with the selected app to catch duplicate coat IDs, label restrictions and other file checks.

## Acceptance

Follow the [self-check](self-check.md) for every coat. Compare matched views with the Maine Coon and a second native peer. Start in flat colour with the outline off, then inspect lighting, outlines and both backgrounds at desktop size and enlarged.

1. **Silhouette integrity.** Check both profiles and the rear. The tail must separate clearly from the body and retain its taper.
2. **Volume integration.** Follow the cheek into the neck, chest and shoulder in front and seated oblique views. Reject loose balls of fur, doubled contours and gaps around the legs.
3. **Colour continuity.** Trace the blaze and the light muzzle into the ruff. Check socks against crossing legs. Reject wedges, stray toes or any boundary that needs lighting to hide a split.
4. **Native style.** Compare unlabelled faces, proportions and detail density. Check the least flattering angle alongside the native peers.

Use the [pose comparison boards](self-check.md#compare-colours-across-poses) for each coat. At each heading match `idle` to the crouch and curl in `lieDown`, the compressed `sleep` pose and the stretch in `wake`. Check the same markings in `spinFall` and `roll`. A tucked paw can hide its sock. As it emerges, the sock must return on that paw at the same boundary. If an exposed chest changes from `light` to `fur` while the head lowers, reject the render even if the colour returns on standing. Check the side of the ruff visible behind the cheek, the dark back under the tail and the feet as they separate. Never add patches to compensate for a renderer fault.

Compare the [fixed poses across angles](self-check.md#compare-colours-across-angles). On each side follow the bib where it meets the shoulder, the dark flank above the foreleg and the sock boundary relative to the paw. Compare the profile at 90° with 105°, 120°, 135° and the rear view, then follow the opposite arc. A far leg may hide behind the body or plume. Reject the bib sliding across the exposed shoulder, fading as the body turns or moving up the flank. Reject any change in sock height on a still-visible leg. A reduced visible area alone cannot decide this.

Stop before motion if any criterion fails or either reviewer sees or suspects an assembly seam. Complete the [independent review](identity.md) in the prescribed order. Only after all coats pass the static checks, run `"$M" begin-motion Review`.

Inspect both ear roots and the crown at desktop size. Follow the same patch of fur through idle, walking, turns and fast reversals. Compare matching frames in flat and lit modes before judging a change in brightness. Note which ear faces the viewer and whether another surface crosses it. If you also checked the app avatar, record that result separately from the SDK preview.

Inspect all 15 actions in eight directions, continuous turns and rapid reversals in lit and flat modes. Track the facial marking through profile, each paw passing the ruff, the tail crossing the back legs and the transition into a curled pose. Check all 7,008 frames per coat. A single visible seam or uninspected frame blocks delivery. Run `verify-delivery` on the exact reviewed export and tell the recipient which build you used so they can import it with that same build.
