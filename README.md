# MNIST byte golf bench

An unofficial leaderboard for the smallest MNIST digit classifiers, counted in bytes: https://paperpaper886.github.io/mnist-byte-golf-bench/

It started with [Miles Cranmer's 154-byte program](https://x.com/MilesCranmer/status/2137236204248764563) on 27 December 2026.

## Leaderboard

Ranked by bytes, then test accuracy, for programs that get at least 95% of the test images right. Every score here was rerun.

| Rank | Program | Bytes | Test | QMNIST | MNIST-C | Train | Shifted | Language |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | [csgbwk](https://github.com/Gabfuwak/lambda-m) | 48 | 95.35% | 95.26% | 70.6% | 95.23% | 95.35% | λM |
| 2 | [SanderGi](https://github.com/SanderGi/MNIST-Golf/blob/3cb60bd6fa8adf074290ebf0f9da72812c0c1a39/model88.jelly) | 88 | 95.23% | 94.45% | 67.6% | 94.65% | 92.42% | Jelly |
| 3 | [ke_vgeniy](https://x.com/ke_vgeniy/status/2137479075799208140) | 96 | 95.13% | 94.38% | 76.5% | 94.68% | 93.12% | Jelly |
| 4 | [SanderGi](https://github.com/SanderGi/MNIST-Golf/blob/3cb60bd6fa8adf074290ebf0f9da72812c0c1a39/model126.jelly) | 126 | 97.21% | 96.89% | 71.7% | 97.21% | 95.44% | Jelly |
| 5 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137422133123063925) | 128 | 97.18% | 96.86% | 72.4% | 97.26% | 95.43% | Jelly |
| 6 | [_Wolfino](https://x.com/_Wolfino/status/2137360517400588661) | 128 | 96.66% | 96.61% | 73.2% | 96.77% | 94.43% | Jelly |
| 7 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137352725448818863) | 130 | 96.66% | 96.61% | 73.2% | 96.77% | 94.43% | Jelly |
| 8 | [ajanraj25](https://x.com/ajanraj25/status/2137349217542668606) | 143 | 95.31% | 94.47% | 70.1% | 94.50% | 92.75% | PyLab |
| 9 | [Kane1440, d143](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/d143.py) | 143 | 95.25% | 94.60% | 70.2% | 94.69% | 92.88% | PyLab |
| 10 | [Kane1440, m145](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m145.py) | 145 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | PyLab |
| 11 | [Kane1440, m146](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m146.py) | 146 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | PyLab |
| 12 | [Kane1440, j147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/j147.jelly) | 147 | 97.54% | 97.09% | 72.9% | 97.40% | 95.64% | Jelly |
| 13 | [Kane1440, m147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m147.py) | 147 | 95.38% | 94.53% | 70.1% | 94.58% | 92.78% | PyLab |
| 14 | [ajanraj, printable](https://github.com/ajanraj/mnist) | 147 | 95.31% | 94.47% | 70.1% | 94.50% | 92.75% | NumPy |
| 15 | [ajanraj, Mac search](https://github.com/ajanraj/mnist) | 147 | 95.29% | 94.45% | 70.5% | 94.53% | 93.00% | NumPy |
| 16 | [SolsticeEm73365](https://x.com/SolsticeEm73365/status/2137307196853739661) | 147 | 95.26% | 94.48% | 69.8% | 94.48% | 92.67% | NumPy |
| 17 | [Kane1440, d147](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/d147.py) | 147 | 95.19% | 94.62% | 69.9% | 94.73% | 92.86% | PyLab |
| 18 | [Kane1440, m148](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m148.py) | 148 | 95.39% | 94.52% | 70.1% | 94.58% | 92.77% | PyLab |
| 19 | [Kane1440, g149](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/entries/g149.py) | 149 | 95.40% | 94.52% | 70.1% | 94.58% | 92.77% | PyLab |
| 20 | [Kane1440, m149](https://github.com/Kane1440/ByteDigits/blob/30dea3e727f9159e062832f3b0a45afedcc7dc4e/m149.py) | 149 | 95.34% | 94.47% | 70.2% | 94.50% | 92.79% | NumPy |
| 21 | [ajanraj, add X](https://github.com/ajanraj/mnist) | 149 | 95.30% | 94.44% | 69.8% | 94.51% | 92.72% | NumPy |
| 22 | [MechovaVila](https://x.com/MechovaVila/status/2137325525714759845) | 151 | 95.24% | 94.36% | 68.8% | 94.65% | 92.44% | PyLab |
| 23 | [ajanraj, control bytes](https://github.com/ajanraj/mnist) | 153 | 95.41% | 94.63% | 60.6% | 94.98% | 92.89% | NumPy |
| 24 | [Miles Cranmer](https://x.com/MilesCranmer/status/2137236204248764563) | 154 | 95.11% | 94.20% | 68.3% | 94.55% | 92.34% | NumPy |
| 25 | [paul-tian, 196](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte200/model_under200.py) | 196 | 95.57% | 95.27% | 72.9% | 95.56% | 92.87% | NumPy |
| 26 | [paul-tian, 200](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte200/model_all.py) | 200 | 95.98% | 95.45% | 74.4% | 95.73% | 93.59% | NumPy |
| 27 | [paul-tian, 468](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte500/final_shape0.py) | 468 | 98.30% | 97.98% | 81.8% | 97.98% | 97.44% | NumPy |
| 28 | [paul-tian, 497](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte500/avg_final_shape0.py) | 497 | 98.31% | 97.99% | 81.9% | 97.99% | 97.44% | NumPy |
| 29 | [SanderGi](https://github.com/SanderGi/MNIST-Golf/blob/3cb60bd6fa8adf074290ebf0f9da72812c0c1a39/pytorch760/model760.py.gz) | 760 | 99.00% | 98.85% | 75.9% | 99.10% | 98.86% | PyTorch |
| 30 | [Philleo-993](https://github.com/jphilleo/mnist-golf-1000) | 993 | 99.25% | 99.08% | 74.8% | 99.33% | 99.08% | PyTorch |
| 31 | [ynishi2015](https://github.com/ynishi2014/tiny-mnist-exe) | 1024 | 96.06% | 95.54% | 69.1% | 95.68% | 96.06% | x86 |
| 32 | [paul-tian, 1361](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte500/net2_30_0.py) | 1361 | 99.03% | 98.76% | 87.3% | 99.08% | 98.42% | NumPy |
| 33 | [paul-tian, 2788](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte200/low96_40_4.py) | 2788 | 99.03% | 98.75% | 84.1% | 99.47% | 98.48% | NumPy |
| 34 | [paul-tian, 2905](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte500/net2_48_1.py) | 2905 | 99.18% | 98.89% | 87.6% | 99.54% | 98.63% | NumPy |
| 35 | [paul-tian, 4380](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte5000/s60000_7_1_86_1.py) | 4380 | 99.61% | 99.44% | 71.2% | 99.72% | 99.56% | NumPy |
| 36 | [paul-tian, 9814](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte10k/m60000_0_2__one.py) | 9814 | 99.66% | 99.55% | 68.9% | 99.89% | 99.64% | NumPy |
| 37 | [paul-tian, 9990](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte10k/m60000_1_2__51_5.py) | 9990 | 99.58% | 99.54% | 72.0% | 99.89% | 99.61% | NumPy |
| 38 | [paul-tian, 10148](https://github.com/paul-tian/mnist-154/blob/b915b1af269b2d21a078763866fa603d7c5f8489/experiments/byte10k/m60000_0_2__48_all.py) | 10148 | 99.69% | 99.59% | 69.7% | 99.93% | 99.69% | NumPy |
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

Then [open an issue](https://github.com/paperpaper886/mnist-byte-golf-bench/issues/new?template=entry.yml) with a link straight to the `.py`, `.py.gz` or `.jelly` file. GitHub Actions reruns it on every image set and writes the scores on the issue. A person then adds it to the leaderboard. For other languages, add the command that runs it, and it is checked by hand.

## Files

- `index.html`: the page
- `render.js`: draws the page from its template
- `engine.js`: JavaScript ports of 25 entries. Each gives the same answer as the original program on all 10,000 test images
- `data.js`: the leaderboard, the bytes of each record program and the test labels
- `results.json`: the leaderboard for other programs to read
- `t10k.png`: the MNIST test images in one sheet, 100 per row
- `bench.py`: the scoring script
- `auto/`: the automatic check. `answers.py` runs an entry in a container that has no network and no labels, and `report.py` scores the answers. `publish.py` adds an entry once its issue has the label `approved`

## Credits

Not affiliated with any entrant. The programs and their weights belong to their authors, who are linked in the leaderboard. MNIST is by Yann LeCun, Corinna Cortes and Christopher J.C. Burges, CC BY-SA 3.0. QMNIST is by Chhavi Yadav and Léon Bottou, BSD licence. MNIST-C is by Norman Mu and Justin Gilmer, CC BY 4.0.
