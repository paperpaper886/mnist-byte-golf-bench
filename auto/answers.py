"""Run a program on images and write its answers. This is the only step that runs an entry.

It runs in a container without a network, and it never sees a label.
Usage: answers.py program kind images outdir set[,set...]
"""
import gzip, multiprocessing, os, sys, time

for name in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS"):
    os.environ[name] = "1"
import numpy as np

STEP = 250


def start(program, kind):
    """Return a function from one 28 x 28 uint8 image to an answer."""
    data = open(program, "rb").read()
    if kind == "python":
        if data[:2] == b"\x1f\x8b":
            data = gzip.decompress(data)
        if b"torch" in data:
            import torch
            torch.set_num_threads(1)
        code = compile(data, "entry", "exec")

        def read(image):
            scope = {"X": image}
            exec(code, scope)
            return int(scope["p"])
        return read
    sys.path.insert(0, os.environ.get("JELLY", "/jelly"))
    from jelly import interpreter
    chain = interpreter.parse_code("".join(interpreter.code_page[b] for b in data).replace("\u00b6", "\n"))[-1]

    def read(image):
        value = interpreter.variadic_chain(chain, [image.tolist()])
        while isinstance(value, list):                         # a list that holds one digit is an answer, a tie is not
            if len(value) != 1:
                return 255
            value = value[0]
        return int(value)
    return read


def setup(program, kind):
    global READ
    np.seterr(all="ignore")
    READ = start(program, kind)


def work(job):
    path, low, high = job
    images = np.memmap(path, np.uint8, "r").reshape(-1, 28, 28)[low:high]
    out = np.full(len(images), 255, np.uint8)                  # 255 means no answer
    for i, image in enumerate(images):
        try:
            value = READ(np.array(image))
            out[i] = value if 0 <= value <= 9 else 255
        except BaseException as error:                         # SystemExit too: a program must not stop the worker
            if low == i == 0:
                print("first image:", type(error).__name__, str(error)[:200], flush=True)
    return out


def main():
    program, kind, images, outdir, sets = sys.argv[1:6]
    try:
        start(program, kind)                                   # a program that cannot start would stop every worker, again and again
    except Exception as error:
        raise SystemExit(f"the program cannot start: {type(error).__name__}")
    with multiprocessing.get_context("spawn").Pool(int(os.environ.get("WORKERS") or os.cpu_count()), setup, (program, kind)) as pool:
        for name in sets.split(","):
            path, begun = os.path.join(images, name), time.time()
            count = os.path.getsize(path) // 784
            np.concatenate(pool.map(work, [(path, k, k + STEP) for k in range(0, count, STEP)], chunksize=1)).tofile(os.path.join(outdir, name))
            print(name, count, f"{time.time() - begun:.0f} s", flush=True)


if __name__ == "__main__":
    main()
