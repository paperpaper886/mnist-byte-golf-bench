"""Find the program that an issue links to and download it. Nothing is run here.

Usage: fetch.py issue.json outdir   (issue.json is the GitHub API's description of the issue)
Writes outdir/program and outdir/meta.json. meta["kind"] is python, jelly or manual.
"""
import gzip, hashlib, json, os, re, sys, urllib.parse, urllib.request

LIMIT = 200_000
API = "https://api.github.com/repos/"
KINDS = {".py": "python", ".gz": "python", ".jelly": "jelly"}


def get(url, raw=False):
    request = urllib.request.Request(url, headers={"User-Agent": "mnist-byte-golf-bench"})
    if url.startswith(API) and os.environ.get("GH_TOKEN"):
        request.add_header("Authorization", "Bearer " + os.environ["GH_TOKEN"])
    with urllib.request.urlopen(request, timeout=60) as reply:
        data = reply.read(LIMIT + 1)
    if raw and len(data) > LIMIT:
        raise ValueError("the file is larger than 200 KB")
    return data if raw else json.loads(data)


def links(body):
    """Files on GitHub in the text, in the order they appear: owner, repository, branch or commit, path."""
    found = []
    pattern = r"https://(?:github\.com/([\w.-]+)/([\w.-]+)/(?:blob|raw)|raw\.githubusercontent\.com/([\w.-]+)/([\w.-]+))/([^\s)\]>\"'`]+)"
    for a, b, c, d, rest in re.findall(pattern, body):
        rest = urllib.parse.unquote(rest.split("?")[0].split("#")[0])
        rest = re.sub(r"^refs/heads/", "", rest)
        ref, _, path = rest.partition("/")
        item = (a or c, b or d, ref, path)
        if path and item not in found:
            found.append(item)
    return found


def main():
    issue, out = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]
    os.makedirs(out, exist_ok=True)
    meta = {"issue": issue["number"], "author": issue["user"]["login"], "date": issue["created_at"][:16] + "Z", "kind": "manual", "why": ""}
    body = issue.get("body") or ""
    first = body.split("### Size in bytes")[0]                 # the form's first field is the link to the code
    files = [f for f in links(first) + links(body) if os.path.splitext(f[3])[1] in KINDS]
    try:
        if not files:
            raise ValueError("no link to a .py, .py.gz or .jelly file on GitHub was found")
        owner, repo, ref, path = files[0]
        if not re.fullmatch(r"[\w./ +-]+", path) or ".." in path:
            raise ValueError("the path of the file has unusual characters")
        commit = get(f"{API}{owner}/{repo}/commits/{urllib.parse.quote(ref, safe='')}")["sha"]
        data = get(f"https://raw.githubusercontent.com/{owner}/{repo}/{commit}/{urllib.parse.quote(path)}", raw=True)
        kind, text = KINDS[os.path.splitext(path)[1]], data
        if kind == "python" and data[:2] == b"\x1f\x8b":
            text = gzip.GzipFile(fileobj=__import__("io").BytesIO(data)).read(LIMIT * 5)
        language = "Jelly" if kind == "jelly" else "PyTorch" if b"torch" in text else "PyLab" if b"pylab" in text else "NumPy"
        open(os.path.join(out, "program"), "wb").write(data)
        meta.update(kind=kind, language=language, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                    source=f"https://github.com/{owner}/{repo}/blob/{commit}/{urllib.parse.quote(path)}", file=os.path.basename(path))
    except Exception as error:                                 # a missing file, a private repository, a wrong link
        meta["why"] = str(error)[:200]
    json.dump(meta, open(os.path.join(out, "meta.json"), "w"), indent=1)
    print(json.dumps(meta, indent=1))
    if os.environ.get("GITHUB_OUTPUT"):
        open(os.environ["GITHUB_OUTPUT"], "a").write(f"kind={meta['kind']}\ntorch={'1' if meta.get('language') == 'PyTorch' else ''}\n")


if __name__ == "__main__":
    main()
