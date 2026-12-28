# python bench.py entry.py
# entry.py finds one 28 x 28 uint8 image in X and leaves its digit in p.
import gzip, sys, urllib.request
import numpy as np

def get(name, skip):
    url = "https://storage.googleapis.com/cvdf-datasets/mnist/" + name + ".gz"
    return np.frombuffer(gzip.decompress(urllib.request.urlopen(url).read()), np.uint8, offset=skip)

def shift(x, dy, dx):
    return np.pad(x, 1)[1 - dy:29 - dy, 1 - dx:29 - dx]

def score(images, labels):
    env, right = {}, 0
    for x, y in zip(images, labels):
        env["X"] = x
        exec(code, env)
        right += int(env["p"]) == y
    return f"{right:,} of {len(labels):,} = {right / len(labels):.2%}"

source = open(sys.argv[1], "rb").read()
code = compile(source, sys.argv[1], "exec")
train_x, train_y = get("train-images-idx3-ubyte", 16).reshape(-1, 28, 28), get("train-labels-idx1-ubyte", 8)
test_x, test_y = get("t10k-images-idx3-ubyte", 16).reshape(-1, 28, 28), get("t10k-labels-idx1-ubyte", 8)
moves = [(0, 1), (0, -1), (1, 0), (-1, 0)]

print("bytes  ", len(source))
print("train  ", score(train_x, train_y))
print("test   ", score(test_x, test_y))
print("shifted", score([shift(x, *m) for m in moves for x in test_x], np.tile(test_y, 4)))
