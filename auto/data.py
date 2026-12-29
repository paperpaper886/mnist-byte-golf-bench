"""Download the images and labels, check them, and write them as plain bytes.

Usage: data.py outdir   (images go to outdir/images, labels to outdir/labels, so that a program can be shown only the images)
"""
import gzip, hashlib, io, os, sys, urllib.request, zipfile
import numpy as np

MNIST = "https://storage.googleapis.com/cvdf-datasets/mnist/"
QMNIST = "https://raw.githubusercontent.com/facebookresearch/qmnist/master/"
FILES = {
    "tx": (MNIST + "t10k-images-idx3-ubyte.gz", "8d422c7b0a1c1c79245a5bcf07fe86e33eeafee792b84584aec276f5a2dbc4e6"),
    "ty": (MNIST + "t10k-labels-idx1-ubyte.gz", "f7ae60f92e00ec6debd23a6088c31dbd2371eca3ffa0defaefb259924204aec6"),
    "rx": (MNIST + "train-images-idx3-ubyte.gz", "440fcabf73cc546fa21475e81ea370265605f56be210a4024d2ca8f203523609"),
    "ry": (MNIST + "train-labels-idx1-ubyte.gz", "3552534a0a558bbed6aed32b30c495cca23d567ec52cac8be1a0730e8010255c"),
    "qx": (QMNIST + "qmnist-test-images-idx3-ubyte.gz", "43fc22bf7498b8fc98de98369d72f752d0deabc280a43a7bcc364ab19e57b375"),
    "qy": (QMNIST + "qmnist-test-labels-idx2-int.gz", "9fbcbe594c3766fdf4f0b15c5165dc0d1e57ac604e01422608bb72c906030d06"),
    "c": ("https://zenodo.org/records/3239543/files/mnist_c.zip?download=1", "af9ee8c6a815870c7fdde5af84c7bf8db0bcfa1f41056db83871037fba70e493"),
}


def get(name):
    url, digest = FILES[name]
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "mnist-byte-golf-bench"}), timeout=600).read()
    if hashlib.sha256(data).hexdigest() != digest:
        raise SystemExit("unexpected checksum for " + url)
    return data


def main():
    out = sys.argv[1]
    for part in ("images", "labels"):
        os.makedirs(os.path.join(out, part), exist_ok=True)

    def save(name, x, y):
        x, y = np.asarray(x, np.uint8), np.asarray(y, np.uint8)
        assert x.shape == (len(y), 28, 28), (name, x.shape, y.shape)
        x.tofile(os.path.join(out, "images", name))
        y.tofile(os.path.join(out, "labels", name))

    unzip = lambda name, skip, kind=np.uint8: np.frombuffer(gzip.decompress(get(name)), kind, offset=skip)
    tx, ty = unzip("tx", 16).reshape(-1, 28, 28), unzip("ty", 8)
    save("test", tx, ty)
    save("train", unzip("rx", 16).reshape(-1, 28, 28), unzip("ry", 8))
    pad = np.pad(tx, ((0, 0), (1, 1), (1, 1)))
    save("shifted", np.concatenate([pad[:, 1 - y:29 - y, 1 - x:29 - x] for y, x in ((0, 1), (0, -1), (1, 0), (-1, 0))]), np.tile(ty, 4))
    save("qmnist", unzip("qx", 16).reshape(-1, 28, 28)[10000:], unzip("qy", 12, ">i4").reshape(-1, 8)[10000:, 0])
    with zipfile.ZipFile(io.BytesIO(get("c"))) as files:
        for name in sorted(files.namelist()):
            if name.endswith("/test_images.npy") and "identity" not in name:
                kind = name.split("/")[-2]
                labels = np.load(io.BytesIO(files.read(name.replace("images", "labels"))))
                assert (labels == ty).all(), kind
                save("c_" + kind, np.load(io.BytesIO(files.read(name)))[..., 0], labels)
    print(sorted(os.listdir(os.path.join(out, "images"))))


if __name__ == "__main__":
    main()
