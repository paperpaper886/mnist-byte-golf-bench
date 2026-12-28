# MNIST byte golf

An unofficial scorecard for the smallest MNIST digit classifiers, counted in bytes: https://paperpaper886.github.io/mnist-byte-golf/

It started with [Miles Cranmer's 154-byte program](https://x.com/MilesCranmer/status/2137236204248764563) on 27 December 2026. The smallest program rerun so far that reads at least 95% of the test images is 128 bytes of Jelly, at 96.66%.

## Scores

Test is the 10,000 MNIST test images, train the 60,000 training images, and shifted the test images moved one pixel in each direction, averaged.

| Program | Language | Bytes | Test | Train | Shifted |
| --- | --- | ---: | ---: | ---: | ---: |
| [_Wolfino](https://x.com/_Wolfino/status/2137360517400588661) | Jelly | 128 | 96.66% | 96.77% | 94.43% |
| [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137352725448818863) | Jelly | 130 | 96.66% | 96.77% | 94.43% |
| [ajanraj25](https://x.com/ajanraj25/status/2137349217542668606) | PyLab | 143 | 95.31% | 94.50% | 92.75% |
| [ajanraj, printable](https://github.com/ajanraj/mnist) | NumPy | 147 | 95.31% | 94.50% | 92.75% |
| [ajanraj, Mac search](https://github.com/ajanraj/mnist) | NumPy | 147 | 95.29% | 94.53% | 93.00% |
| [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137307196853739661) | NumPy | 147 | 95.26% | 94.48% | 92.67% |
| [arkeshbora1-hue](https://github.com/arkeshbora1-hue/mnist-154-bytes) | NumPy | 147 | 94.15% | 93.80% | 91.54% |
| [ajanraj, add X](https://github.com/ajanraj/mnist) | NumPy | 149 | 95.30% | 94.51% | 92.72% |
| [MechovaVila](https://x.com/MechovaVila/status/2137325525714759845) | PyLab | 151 | 95.24% | 94.65% | 92.44% |
| [ajanraj, control bytes](https://github.com/ajanraj/mnist) | NumPy | 153 | 95.41% | 94.98% | 92.89% |
| [Miles Cranmer](https://x.com/MilesCranmer/status/2137236204248764563) | NumPy | 154 | 95.11% | 94.55% | 92.34% |
| [Philleo-993](https://github.com/jphilleo/mnist-golf-1000) | PyTorch, gzip | 993 | 99.25% | 99.33% | 99.08% |

## Score an entry

```sh
python bench.py entry.py
```

`entry.py` finds one 28 x 28 `uint8` image in `X` and leaves its digit in `p`. The script needs 64-bit NumPy. It downloads MNIST and prints the size in bytes, then train, test and shifted accuracy. It executes the entry, so read other people's files first. It does not run Jelly programs.

To add an entry, open an issue with the code or a link to it.

## Files

- `index.html`: the page
- `render.js`: draws the page from its template
- `engine.js`: JavaScript ports of 11 entries. Each gives the same answer as the original program on all 10,000 test images
- `data.js`: the bytes of each program and the test labels
- `t10k.png`: the MNIST test images in one sheet, 100 per row
- `bench.py`: the scoring script

## Credits

Not affiliated with any entrant. The programs and their weights belong to their authors, who are linked in the scorecard. MNIST is by Yann LeCun, Corinna Cortes and Christopher J.C. Burges, CC BY-SA 3.0.
