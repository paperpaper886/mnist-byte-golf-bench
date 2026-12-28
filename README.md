# MNIST byte golf

An unofficial scorecard for the smallest MNIST digit classifiers, counted in bytes: https://paperpaper886.github.io/mnist-byte-golf/

It started with [Miles Cranmer's 154-byte program](https://x.com/MilesCranmer/status/2137236204248764563) on 27 December 2026. The smallest program rerun so far that reads at least 95% of the test images is 128 bytes of Jelly, at 96.66%.

## Score an entry

```sh
python bench.py entry.py
```

`entry.py` finds one 28 x 28 `uint8` image in `X` and leaves its digit in `p`. The script needs 64-bit NumPy. It downloads MNIST and prints the size in bytes, then train, test and shifted accuracy. It executes the entry, so read other people's files first. It does not run Jelly programs.

To add an entry, open an issue with the code or a link to it.

## Files

- `index.html`: the page and its data
- `engine.js`: JavaScript ports of 11 entries. Each gives the same answer as the original program on all 10,000 test images
- `t10k.png`: the MNIST test images in one sheet, 100 per row
- `bench.py`: the scoring script

## Credits

Not affiliated with any entrant. The programs and their weights belong to their authors, who are linked in the scorecard. MNIST is by Yann LeCun, Corinna Cortes and Christopher J.C. Burges, CC BY-SA 3.0.
