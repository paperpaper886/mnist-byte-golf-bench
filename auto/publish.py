"""Add a checked entry to the leaderboard: results.json, data.js and the table in README.md.

Usage: publish.py comments.json   (run in the repository; the file is the GitHub API's list of comments on the issue)
Only a result that the bot wrote is used. Running it with no argument checks that the files agree with each other.
"""
import json, re, sys

MARK = "<!-- bench "
KEYS = ("name", "source", "note", "language", "bytes", "test", "train", "shifted", "qmnist", "mnistc", "damage", "date", "port")
OF = {"test": 10000, "train": 60000, "shifted": 40000, "qmnist": 50000, "mnistc": 150000}


def order(entry):
    return entry["bytes"], -entry["test"]


def table(entries):
    ranked = [e for e in sorted(entries, key=order) if e["test"] >= 9500]
    rank = {id(e): i + 1 for i, e in enumerate(ranked)}
    return "\n".join(f"| {rank.get(id(e), '–')} | [{e['name']}]({e['source']}) | {e['bytes']} | {e['test'] / 100:.2f}% | {e['qmnist'] / 500:.2f}% | {e['mnistc'] / 1500:.1f}% | {e['train'] / 600:.2f}% | {e['shifted'] / 400:.2f}% | {e['language']} |"
                     for e in ranked + [e for e in entries if id(e) not in rank])


def result(comments):
    """The newest result from the bot. Other people's comments are ignored, whatever they contain."""
    for comment in reversed(comments):
        if comment["user"]["login"] == "github-actions[bot]" and comment["user"]["type"] == "Bot" and MARK in comment["body"]:
            return json.loads(comment["body"].split(MARK)[1].split(" -->")[0])
    raise SystemExit("no finished check was found on this issue")


def main():
    board = json.load(open("results.json", encoding="utf-8"))
    page, readme = open("data.js", encoding="utf-8").read(), open("README.md", encoding="utf-8").read()
    sweet_old = re.search(r"window\.sweet = (\{.*?\});\n", page, re.S)[1]
    rows_old = re.search(r"window\.sweet\.entries = (\[.*?\]);\n", page, re.S)[1]
    sweet, rows, entries = json.loads(sweet_old), json.loads(rows_old), board["entries"]
    table_old = re.search(r"\| ---: \| --- \|.*?\n(.*?)\n\n", readme, re.S)[1]
    dump = lambda value: json.dumps(value, ensure_ascii=False)
    assert table(entries) == table_old and dump(rows) == rows_old and json.dumps(sweet) == sweet_old, "the files do not agree with each other"
    assert [{k: r[k] for k in KEYS[:-1]} for r in rows] == [{k: e[k] for k in KEYS[:-1]} for e in entries], "data.js and results.json differ"
    if len(sys.argv) < 2:
        print("the files agree:", len(entries), "entries")
        return
    new = result(json.load(open(sys.argv[1], encoding="utf-8")))
    reads = new.pop("reads")
    assert re.fullmatch(r"[A-Za-z0-9-]{1,39}", new["name"]) and new["source"].startswith("https://github.com/") and re.fullmatch(r"[0-9a-f]{64}", new["sha256"])
    assert set(new) == set(entries[0]) and new["bytes"] > 0 and all(0 <= new[k] <= n for k, n in OF.items()) and len(new["damage"]) == 15 and sum(new["damage"]) == new["mnistc"]
    if any(e["sha256"] == new["sha256"] for e in entries):
        raise SystemExit("this file is already on the leaderboard")
    entries.append(new)
    entries.sort(key=order)
    rows.append({k: new.get(k) for k in KEYS})                 # port stays null: there is no JavaScript version
    rows.sort(key=order)
    if new["bytes"] <= 154:                                    # the wall shows the images that every program up to 154 bytes misses
        sweet["small"] += 1
        sweet["missed"] = [i for i in sweet["missed"] if i not in reads]
    board["measured"] = max(board["measured"], new["date"][:10])
    page = page.replace(rows_old, dump(rows)).replace(sweet_old, json.dumps(sweet))
    open("README.md", "w", encoding="utf-8").write(readme.replace(table_old, table(entries)))
    open("data.js", "w", encoding="utf-8").write(page)
    json.dump(board, open("results.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"added {new['name']}, {new['bytes']} bytes")


if __name__ == "__main__":
    main()
