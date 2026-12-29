"""Score the answers and write the comment for the issue. Runs nothing from the entry: answers are read as plain bytes.

Usage: report.py meta.json answers labels results.json data.js comment.md
"""
import json, os, re, sys

import numpy as np

SETS = {"test": 10000, "qmnist": 50000, "train": 60000, "shifted": 40000}
PYTHON = ("NumPy", "PyLab", "PyTorch")
MARK = "<!-- bench "
CHECKED = {"Jelly": "original program, Jelly interpreter, on GitHub Actions", "PyTorch": "original program, PyTorch 2.8.0, on GitHub Actions"}
CHECKED.update(dict.fromkeys(("NumPy", "PyLab"), "original program, NumPy 2.0.2, on GitHub Actions"))


def percent(right, count):
    return f"{100 * right / count:.2f}%"


def order(entry):
    return entry["bytes"], -entry["test"]


def manual(meta):
    return (f"Thanks. The automatic check could not run this entry: {re.sub(r'[^A-Za-z0-9 .,:_()-]', '', meta['why']) or 'unknown reason'}.\n\n"
            "It handles Python (`.py`, `.py.gz`) and Jelly (`.jelly`) files that are linked on GitHub. "
            "If yours is one of these, please edit the issue so that the first link goes straight to the file. Otherwise it will be checked by hand.\n")


def main():
    meta, answers, labels = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
    board, page, out = json.load(open(sys.argv[4], encoding="utf-8")), open(sys.argv[5], encoding="utf-8").read(), sys.argv[6]
    if meta["kind"] == "manual":
        open(out, "w").write(manual(meta))
        return

    def read(name, count):
        """The answers for one set, or None if the run did not finish. Anything but a digit counts as wrong."""
        path = os.path.join(answers, name)
        if not os.path.isfile(path) or os.path.getsize(path) != count:
            return None
        return np.fromfile(path, np.uint8)

    label = lambda name: np.fromfile(os.path.join(labels, name), np.uint8)
    kinds = ["c_" + k.lower().replace(" ", "_") for k in board["damage_kinds"]]
    right, silent = {}, 0
    for name, count in list(SETS.items()) + [(k, 10000) for k in kinds]:
        got = read(name, count)
        if got is not None:
            right[name], silent = int((got == label(name)).sum()), silent + int((got > 9).sum())
    if "test" not in right:
        meta["why"] = "the program did not finish the 10,000 test images within the time limit"
        open(out, "w").write(manual(meta))
        return
    damage = [right.get(k) for k in kinds]
    total = None if None in damage else sum(damage)
    lines = [("MNIST test", right["test"], 10000), ("QMNIST-50k", right.get("qmnist"), 50000), ("MNIST-C, mean of 15", total, 150000),
             ("MNIST train", right.get("train"), 60000), ("Shifted one pixel", right.get("shifted"), 40000)]
    text = ["Rerun automatically, from the file at the commit you linked.", "",
            f"- **Size:** {meta['bytes']:,} bytes ({meta['language']})", f"- **SHA-256:** `{meta['sha256']}`", "", "| Images | Right | Accuracy |", "| --- | ---: | ---: |"]
    text += [f"| {name} | {n:,} of {count:,} | {percent(n, count)} |" if n is not None else f"| {name} | did not finish | |" for name, n, count in lines]
    text.append("")
    if silent:
        text += [f"The program gave no single digit for {silent:,} images. These count as wrong.", ""]
    twin = next((e for e in board["entries"] if e["sha256"] == meta["sha256"]), None)
    entry = {"bytes": meta["bytes"], "test": right["test"]}
    if twin:
        text.append(f"This file is already on the leaderboard, as {twin['name']} ({twin['bytes']:,} bytes).")
    elif right["test"] < 9500:
        text.append("A ranked program needs at least 95% on the test images, so this one would be listed without a rank.")
    else:
        ranked = [e for e in board["entries"] if e["test"] >= 9500]
        text.append(f"It would be **rank {1 + sum(order(e) <= order(entry) for e in ranked)} of {len(ranked) + 1}**.")
        for words, fits in (("at 95% or better", lambda e: True), ("in Python", lambda e: e["language"] in PYTHON), ("at 99% or better", lambda e: e["test"] >= 9900)):
            if fits({**entry, "language": meta["language"]}) and meta["bytes"] < min(e["bytes"] for e in ranked if fits(e)):
                text.append(f"That is a new record for the smallest program {words}.")
    complete = total is not None and all(right.get(k) is not None for k in SETS)
    if complete and not twin:
        text += ["", "Next, a person looks at the program and adds it to the leaderboard."]
        missed = json.loads(re.search(r"window\.sweet = (\{.*?\});\n", page, re.S)[1])["missed"]
        got, truth = read("test", 10000), label("test")
        result = dict(name=meta["author"], source=meta["source"], note="", language=meta["language"], bytes=meta["bytes"], test=right["test"], train=right["train"], shifted=right["shifted"],
                      qmnist=right["qmnist"], mnistc=total, damage=damage, date=meta["date"], sha256=meta["sha256"], checked=CHECKED[meta["language"]], reads=[i for i in missed if got[i] == truth[i]])
        text += ["", MARK + json.dumps(result).replace("--", "\\u002d\\u002d") + " -->"]
    open(out, "w").write("\n".join(text) + "\n")


if __name__ == "__main__":
    main()
