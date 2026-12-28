# MNIST byte golf bench

An unofficial leaderboard for the smallest MNIST digit classifiers, counted in bytes: https://paperpaper886.github.io/mnist-byte-golf-bench/

It started with [Miles Cranmer's 154-byte program](https://x.com/MilesCranmer/status/2137236204248764563) on 27 December 2026.

## Leaderboard

Ranked by bytes, then test accuracy, for programs that get at least 95% of the test images right. Every score here was rerun.

| Rank | Program | Bytes | Test | QMNIST | MNIST-C | Train | Shifted | Language |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | [ke_vgeniy](https://x.com/ke_vgeniy/status/2137479075799208140) | 96 | 95.13% | 94.38% | 76.5% | 94.68% | 93.12% | Jelly |
| 2 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137422133123063925) | 128 | 97.18% | 96.86% | 72.4% | 97.26% | 95.43% | Jelly |
| 3 | [_Wolfino](https://x.com/_Wolfino/status/2137360517400588661) | 128 | 96.66% | 96.61% | 73.2% | 96.77% | 94.43% | Jelly |
| 4 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137352725448818863) | 130 | 96.66% | 96.61% | 73.2% | 96.77% | 94.43% | Jelly |
| 5 | [ajanraj25](https://x.com/ajanraj25/status/2137349217542668606) | 143 | 95.31% | 94.47% | 70.1% | 94.50% | 92.75% | PyLab |
| 6 | [Kane1440, d143](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/d143.py) | 143 | 95.25% | 94.60% | 70.2% | 94.69% | 92.88% | PyLab |
| 7 | [Kane1440, m145](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m145.py) | 145 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | PyLab |
| 8 | [Kane1440, m146](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m146.py) | 146 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | PyLab |
| 9 | [Kane1440, j147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/j147.jelly) | 147 | 97.54% | 97.09% | 72.9% | 97.40% | 95.64% | Jelly |
| 10 | [Kane1440, m147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m147.py) | 147 | 95.38% | 94.53% | 70.1% | 94.58% | 92.78% | PyLab |
| 11 | [ajanraj, printable](https://github.com/ajanraj/mnist) | 147 | 95.31% | 94.47% | 70.1% | 94.50% | 92.75% | NumPy |
| 12 | [ajanraj, Mac search](https://github.com/ajanraj/mnist) | 147 | 95.29% | 94.45% | 70.5% | 94.53% | 93.00% | NumPy |
| 13 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137307196853739661) | 147 | 95.26% | 94.48% | 69.8% | 94.48% | 92.67% | NumPy |
| 14 | [Kane1440, d147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/d147.py) | 147 | 95.19% | 94.62% | 69.9% | 94.73% | 92.86% | PyLab |
| 15 | [Kane1440, m148](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m148.py) | 148 | 95.39% | 94.52% | 70.1% | 94.58% | 92.77% | PyLab |
| 16 | [Kane1440, g149](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/g149.py) | 149 | 95.40% | 94.52% | 70.1% | 94.58% | 92.77% | PyLab |
| 17 | [Kane1440, m149](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m149.py) | 149 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | NumPy |
| 18 | [ajanraj, add X](https://github.com/ajanraj/mnist) | 149 | 95.30% | 94.44% | 69.8% | 94.51% | 92.72% | NumPy |
| 19 | [MechovaVila](https://x.com/MechovaVila/status/2137325525714759845) | 151 | 95.24% | 94.36% | 68.8% | 94.65% | 92.44% | PyLab |
| 20 | [ajanraj, control bytes](https://github.com/ajanraj/mnist) | 153 | 95.41% | 94.63% | 60.6% | 94.98% | 92.89% | NumPy |
| 21 | [Miles Cranmer](https://x.com/MilesCranmer/status/2137236204248764563) | 154 | 95.11% | 94.20% | 68.3% | 94.55% | 92.34% | NumPy |
| 22 | [Philleo-993](https://github.com/jphilleo/mnist-golf-1000) | 993 | 99.25% | 99.08% | 74.8% | 99.33% | 99.08% | PyTorch |
| – | [arkeshbora1-hue](https://github.com/arkeshbora1-hue/mnist-154-bytes) | 147 | 94.15% | 93.77% | 66.6% | 93.80% | 91.54% | NumPy |

Test is the 10,000 MNIST test images, train the 60,000 training images, and shifted the test images moved one pixel in each direction.

Two external tests are reported beside the score and do not change the rank:

- [QMNIST](https://github.com/facebookresearch/qmnist): the 50,000 MNIST test digits that were never released, rebuilt from the same source.
- [MNIST-C](https://zenodo.org/records/3239543): the test images with 15 kinds of damage, such as fog and blur. The column is the mean. The page has each kind.

[`results.json`](results.json) has the counts, a SHA-256 for each program and how it was checked.

## Rules

- **Task:** read one 28 x 28 MNIST image and give its digit.
- **Size:** the length of the file in bytes, with no final newline. Imports and weights count. The language and its libraries do not. Jelly is counted in its own one-byte code page.
- **Training:** choose weights on the 60,000 training images only.
- **Check:** the code must be public. The original program is rerun on all the test images before it is ranked.

## Submit an entry

```sh
python bench.py entry.py
python bench.py entry.py --external   # adds QMNIST and MNIST-C, a 250 MB download
```

`entry.py` finds one 28 x 28 `uint8` image in `X` and leaves its digit in `p`. The script needs 64-bit NumPy. It downloads MNIST and prints the size, SHA-256, train, test and shifted accuracy. It executes the entry, so read other people's files first.

Then [open an issue](https://github.com/paperpaper886/mnist-byte-golf-bench/issues/new?template=entry.yml) with a link to the code and the output. `bench.py` does not run Jelly or other languages. For those, post the code and the command that runs it.

## Files

- `index.html`: the page
- `render.js`: draws the page from its template
- `engine.js`: JavaScript ports of 22 entries. Each gives the same answer as the original program on all 10,000 test images
- `data.js`: the leaderboard, the bytes of each record program and the test labels
- `results.json`: the leaderboard for other programs to read
- `t10k.png`: the MNIST test images in one sheet, 100 per row
- `bench.py`: the scoring script

## Credits

Not affiliated with any entrant. The programs and their weights belong to their authors, who are linked in the leaderboard. MNIST is by Yann LeCun, Corinna Cortes and Christopher J.C. Burges, CC BY-SA 3.0. QMNIST is by Chhavi Yadav and Léon Bottou, BSD licence. MNIST-C is by Norman Mu and Justin Gilmer, CC BY 4.0.
