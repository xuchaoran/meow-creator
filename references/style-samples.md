# SDK 6 · Native style samples

Meow 1.0.0 (Build 1) uses reference measurements of 24 unedited templates across 82 coats in WebKit. The 2,624 samples cover idle and walk at one phase per action, eight directions, flat colour at 0.64× and lighting at 1.28×. No sticker outline or ground shadow was included. These samples complement the [earlier full motion study](benchmarks.md).

Use this table to compare a design with a close anatomical reference at desktop scale. Each entry is the median across directions in flat colour. Area counts foreground pixels. Fill describes the fraction of the bounding rectangle covered by the animal. Contrast measures luma variation. Edges count strong internal transitions relative to sampled interior pixels. The first five measurements describe idle. The final column gives a second pose for comparison.

Check the complete gallery report for individual views and lit measurements. Orange cats and some dachshund and jumping spider coats exceed their family's usual saturation. Grey and cream cats can have low contrast. Tiger stripes can raise edge density. Inspect those features directly before changing a coat. Preserve the species silhouette even if it differs from a family reference. See the [visual review protocol](identity.md).

| Template | Coat | Area | Fill | Contrast | Saturation | Edges | Walk fill |
|---|---|---:|---:|---:|---:|---:|---:|
| cat | black | 1412 | 57.7% | 24.7 | 1.0% | 9.0% | 53.9% |
| cat | orange | 1414.5 | 57.2% | 18.1 | 77.6% | 7.7% | 54.0% |
| cat | cat-grey | 1412 | 57.7% | 12.1 | 12.2% | 3.1% | 53.9% |
| cat | cat-white | 1412 | 57.7% | 16.4 | 4.0% | 4.1% | 53.9% |
| cat | cat-cream | 1412 | 57.7% | 14.1 | 24.4% | 3.2% | 53.9% |
| cat | cat-brown | 1414.5 | 57.2% | 19.3 | 46.6% | 10.1% | 54.0% |
| mainecoon | mainecoon | 2139.5 | 58.9% | 38.6 | 51.0% | 9.7% | 52.2% |
| mainecoon | mainecoon-silver | 2139.5 | 58.9% | 32.1 | 6.5% | 9.6% | 52.2% |
| mainecoon | mainecoon-red | 2139.5 | 58.9% | 32.8 | 67.8% | 7.5% | 52.2% |
| mainecoon | mainecoon-smoke | 2138 | 58.9% | 36.5 | 10.2% | 6.7% | 52.2% |
| mainecoon | mainecoon-blue | 2138 | 58.9% | 31.4 | 22.7% | 5.7% | 52.2% |
| mainecoon | mainecoon-white | 2138 | 58.9% | 18.0 | 4.8% | 2.3% | 52.2% |
| longhair | blue-white | 2167.5 | 49.6% | 60.6 | 21.5% | 5.4% | 48.3% |
| siamese | siamese | 1340.5 | 51.1% | 71.1 | 30.3% | 16.2% | 45.1% |
| siamese | siamese-blue | 1340.5 | 51.1% | 42.9 | 18.7% | 10.5% | 45.1% |
| siamese | siamese-chocolate | 1340.5 | 51.1% | 51.1 | 34.4% | 12.3% | 45.1% |
| siamese | siamese-lilac | 1340.5 | 51.1% | 23.3 | 8.6% | 3.0% | 45.1% |
| siamese | siamese-red | 1340.5 | 51.1% | 31.2 | 46.3% | 7.1% | 45.1% |
| dog | dog | 1409 | 64.7% | 35.8 | 56.5% | 7.2% | 57.1% |
| dog | dog-golden | 1409 | 64.7% | 27.4 | 58.1% | 4.1% | 57.1% |
| dog | dog-black | 1409 | 64.7% | 35.9 | 19.0% | 7.3% | 57.1% |
| dog | dog-white | 1409 | 64.7% | 45.1 | 11.7% | 6.7% | 57.1% |
| dog | dog-grey | 1409 | 64.7% | 33.5 | 10.0% | 6.1% | 57.1% |
| dog | dog-red | 1409 | 64.7% | 38.0 | 70.9% | 6.8% | 57.1% |
| pug | pug | 1255.5 | 64.5% | 47.5 | 26.7% | 8.4% | 62.6% |
| pug | pug-black | 1255.5 | 64.5% | 20.6 | 9.5% | 7.6% | 62.6% |
| pug | pug-apricot | 1255.5 | 64.5% | 42.6 | 53.1% | 7.8% | 62.6% |
| pug | pug-silver | 1255.5 | 64.5% | 43.4 | 2.4% | 7.9% | 62.6% |
| pug | pug-chocolate | 1255.5 | 64.5% | 21.3 | 47.4% | 6.3% | 62.6% |
| dachshund | dachshund | 1241 | 51.7% | 39.7 | 38.5% | 9.6% | 47.7% |
| dachshund | dachshund-red | 1241 | 51.7% | 24.7 | 72.5% | 5.9% | 47.7% |
| dachshund | dachshund-chocolate | 1241 | 51.7% | 34.7 | 54.3% | 8.7% | 47.7% |
| dachshund | dachshund-cream | 1241 | 51.7% | 24.2 | 29.1% | 4.8% | 47.7% |
| dachshund | dachshund-grey | 1241 | 51.7% | 27.6 | 20.4% | 6.1% | 47.7% |
| golden | golden | 1865.5 | 57.3% | 29.2 | 57.8% | 4.1% | 53.5% |
| schnauzer | pepper | 1517.5 | 63.8% | 46.2 | 6.4% | 9.2% | 61.7% |
| schnauzer | silver | 1517.5 | 63.8% | 66.2 | 13.7% | 11.6% | 61.7% |
| schnauzer | black | 1517.5 | 63.8% | 27.9 | 11.2% | 6.8% | 61.7% |
| hamster | hamster | 1077 | 67.3% | 17.0 | 47.5% | 2.4% | 67.8% |
| hamster | hamster-grey | 1077 | 67.3% | 21.6 | 7.1% | 4.5% | 67.8% |
| hamster | hamster-white | 1077 | 67.3% | 19.9 | 6.7% | 3.4% | 67.8% |
| hamster | hamster-brown | 1077 | 67.3% | 31.0 | 50.1% | 8.2% | 67.8% |
| hamster | hamster-black | 1077 | 67.3% | 49.1 | 13.0% | 12.6% | 67.8% |
| mouse | mouse | 1274 | 43.2% | 29.3 | 8.0% | 8.0% | 48.0% |
| mouse | mouse-white | 1274 | 43.2% | 29.9 | 8.8% | 7.7% | 48.0% |
| mouse | mouse-brown | 1274 | 43.2% | 36.9 | 44.0% | 10.4% | 48.0% |
| mouse | mouse-black | 1274 | 43.2% | 49.0 | 11.8% | 13.0% | 48.0% |
| mouse | mouse-champagne | 1274 | 43.2% | 27.0 | 23.7% | 6.1% | 48.0% |
| mouse | mouse-fawn | 1274 | 43.2% | 25.4 | 53.8% | 6.3% | 48.0% |
| rabbit | rabbit | 1304 | 56.7% | 16.4 | 12.7% | 2.9% | 55.8% |
| rabbit | rabbit-white | 1304 | 56.7% | 15.4 | 3.3% | 2.3% | 55.8% |
| rabbit | rabbit-brown | 1304 | 56.7% | 20.0 | 44.7% | 4.7% | 55.8% |
| rabbit | rabbit-black | 1304 | 56.7% | 26.7 | 4.4% | 7.2% | 55.8% |
| rabbit | rabbit-cream | 1304 | 56.7% | 13.7 | 29.2% | 1.1% | 55.8% |
| fox | fox | 1653 | 44.9% | 58.7 | 57.5% | 9.3% | 43.3% |
| redpanda | redpanda | 1603 | 55.6% | 49.3 | 62.6% | 13.0% | 48.1% |
| tiger | orange | 2296 | 53.3% | 59.9 | 62.8% | 23.2% | 46.4% |
| tiger | white | 2296 | 53.3% | 61.7 | 6.8% | 22.2% | 46.4% |
| tiger | golden | 2296 | 53.3% | 39.9 | 45.5% | 17.1% | 46.4% |
| jumping | jumping | 2088 | 59.9% | 53.8 | 12.4% | 17.4% | 59.4% |
| jumping | jumping-orange | 2088 | 59.9% | 26.4 | 69.9% | 10.4% | 59.4% |
| jumping | jumping-grey | 2088 | 59.9% | 26.7 | 8.2% | 9.1% | 59.4% |
| jumping | jumping-red | 2088 | 59.9% | 31.0 | 28.1% | 12.7% | 59.4% |
| jumping | jumping-peacock | 2088 | 59.9% | 20.7 | 72.0% | 5.6% | 59.4% |
| jumping | jumping-green | 2088 | 59.9% | 16.5 | 49.0% | 6.0% | 59.4% |
| tarantula | tarantula | 2614 | 56.4% | 50.8 | 26.7% | 16.2% | 58.4% |
| tarantula | tarantula-blue | 2607.5 | 56.4% | 20.6 | 66.8% | 3.3% | 58.3% |
| tarantula | tarantula-gold | 2608.5 | 56.5% | 32.9 | 46.5% | 8.3% | 58.3% |
| tarantula | tarantula-pink | 2613 | 56.4% | 35.1 | 20.8% | 11.5% | 58.4% |
| tarantula | tarantula-green | 2613 | 56.4% | 28.1 | 62.0% | 6.0% | 58.4% |
| tarantula | tarantula-rose | 2607.5 | 56.4% | 24.4 | 42.1% | 6.7% | 58.3% |
| widow | widow | 2127.5 | 42.8% | 30.0 | 21.1% | 18.0% | 44.7% |
| widow | widow-red | 2127.5 | 42.8% | 44.1 | 62.6% | 10.2% | 44.7% |
| widow | widow-brown | 2127.5 | 42.8% | 21.5 | 47.8% | 6.2% | 44.7% |
| widow | widow-white | 2127.5 | 42.8% | 35.4 | 18.5% | 13.5% | 44.7% |
| widow | widow-plum | 2127.5 | 42.8% | 35.3 | 40.7% | 11.5% | 44.7% |
| crab | crab | 1221.5 | 58.9% | 22.5 | 71.2% | 7.4% | 57.1% |
| studio | oat | 2056.5 | 51.1% | 30.6 | 22.7% | 5.6% | 45.7% |
| penguin | midnight | 1181 | 71.8% | 57.0 | 35.6% | 9.0% | 70.2% |
| elephant | pebble | 1738.5 | 67.5% | 16.5 | 19.4% | 2.3% | 65.1% |
| portable | cream | 882 | 69.3% | 27.5 | 40.8% | 5.1% | 62.0% |
| hybrid | cream | 886 | 69.8% | 27.5 | 40.8% | 5.3% | 62.5% |
