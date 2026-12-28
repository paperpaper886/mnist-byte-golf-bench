# python bench.py entry.py [--external]
# entry.py finds one 28 x 28 uint8 image in X and leaves its digit in p.
# --external adds QMNIST and MNIST-C (200,000 images, a 250 MB download).
import gzip, hashlib, io, sys, urllib.request, zipfile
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
print("sha256 ", hashlib.sha256(source).hexdigest())
print("train  ", score(train_x, train_y))
print("test   ", score(test_x, test_y))
print("shifted", score([shift(x, *m) for m in moves for x in test_x], np.tile(test_y, 4)))

if "--external" in sys.argv:
    fetch = lambda url: urllib.request.urlopen(url).read()
    qmnist = "https://raw.githubusercontent.com/facebookresearch/qmnist/master/qmnist-test-"
    x = np.frombuffer(gzip.decompress(fetch(qmnist + "images-idx3-ubyte.gz")), np.uint8, offset=16).reshape(-1, 28, 28)
    y = np.frombuffer(gzip.decompress(fetch(qmnist + "labels-idx2-int.gz")), ">i4", offset=12).reshape(-1, 8)[:, 0]
    print("qmnist ", score(x[10000:], y[10000:]))  # the first 10,000 are the MNIST test images
    files = zipfile.ZipFile(io.BytesIO(fetch("https://zenodo.org/records/3239543/files/mnist_c.zip?download=1")))
    names = sorted(n for n in files.namelist() if n.endswith("test_images.npy") and "identity" not in n)
    x = np.concatenate([np.load(io.BytesIO(files.read(n)))[..., 0] for n in names])
    print("mnist-c", score(x, np.tile(test_y, len(names))))
