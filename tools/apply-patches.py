#!/usr/bin/env python3
"""Apply one or more Web Platform Incubator patches to a Chromium checkout.

Usage, from Chromium's src folder:  python3 apply-patches.py path/to/a.patch [path/to/b.patch ...]

Each patch applies on its own. Patches also stack: they share the same chrome://flags switch code, which
`git am -3` merges cleanly, and each adds its own entries to shared lists such as runtime_enabled_features.json5.
When two patches insert entries at the same spot in a list, git can't tell which goes first and stops. This script
resolves exactly that case by keeping both insertions, and stops on any other conflict.
"""
import re
import subprocess
import sys

# A diff3 conflict whose base section is empty: both sides only inserted lines at the same spot.
INSERT_CONFLICT = re.compile(
    r"^<<<<<<< [^\n]*\n(.*?)^\|\|\|\|\|\|\| [^\n]*\n^=======\n(.*?)^>>>>>>> [^\n]*\n", re.M | re.S)
MARKER = re.compile(r"^(<<<<<<<|\|\|\|\|\|\|\||=======|>>>>>>>)( |$)", re.M)


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True)


def resolve_insertions(path):
    with open(path, encoding="utf-8", newline="") as f:
        text = f.read()
    merged = INSERT_CONFLICT.sub(lambda m: m.group(1) + m.group(2), text)
    if MARKER.search(merged):
        return False  # a conflict that isn't two plain insertions: leave it to a person
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(merged)
    return True


def apply(patch):
    if git("-c", "merge.conflictStyle=diff3", "am", "-3", patch).returncode == 0:
        return True
    files = git("diff", "--name-only", "--diff-filter=U").stdout.split()
    if not files or not all(resolve_insertions(f) for f in files):
        print(f"{patch}: conflict needs a person. Fix it and run `git am --continue`, "
              f"or undo it with `git am --abort`.\nFiles: {', '.join(files) or 'see git status'}")
        return False
    git("add", *files)
    if git("-c", "core.editor=true", "am", "--continue").returncode != 0:
        print(f"{patch}: `git am --continue` failed. See `git status`.")
        return False
    print(f"{patch}: merged with other patches in {', '.join(files)}")
    return True


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for p in sys.argv[1:]:
        if not apply(p):
            sys.exit(1)
        print(f"Applied {p}")
