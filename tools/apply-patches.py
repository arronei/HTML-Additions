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
import tempfile

# A diff3 conflict whose base section is empty: both sides only inserted lines at the same spot.
INSERT_CONFLICT = re.compile(
    r"^<<<<<<< [^\n]*\n(.*?)^\|\|\|\|\|\|\| [^\n]*\n^=======\n(.*?)^>>>>>>> [^\n]*\n", re.M | re.S)
LIST_ENTRY = re.compile(r"^(?=(?:interface|namespace|html element|svg element) )", re.M)   # each has indented lines under it
# The line end between two words of a wrapped comment or a split string, in a patch.
WRAP = r'(\s*"?\r?\n[+ -]?\s*(?://+|#|\*|")?\s*)'
MARKER = re.compile(r"^(<<<<<<<|\|\|\|\|\|\|\||=======|>>>>>>>)( |$)", re.M)


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True)


def rename(patch):
    """The patch's text with the project's new name in place of its old one, line for line. Shared code, such as the
    switch, has to be the same in every patch of a stack, and patches written before 2026-12-29 have the old name."""
    old = 'Project Incubator'
    head, start, body = patch.partition('\ndiff --git ')
    head = head.replace(f'[{old}]', '[WPI]').replace(old, 'Web Platform Incubator (WPI)', 1).replace(old, 'WPI')
    head = re.sub(r'Project(\r?\n)Incubator', r'Web Platform\1Incubator', head)
    body = body.replace(f'being explored by {old}.', 'being explored by Web Platform Incubator.').replace(old, 'WPI')
    return head + start + re.sub(rf'Project{WRAP}Incubator', r'Web Platform\1Incubator', body)


def is_shared(theirs, ours):
    """True when theirs is a run of whole lines already in ours and isn't generic (a lone brace or `break;`)."""
    return (("\n" + ours).find("\n" + theirs) != -1 and
            any(len(line.strip()) >= 12 for line in theirs.splitlines()))


def merge_blocks(text):
    # Keep ours, then theirs, except that a block already in ours (a hunk two patches share byte for byte, such as the
    # switch code or a shared feature) is kept once.
    return INSERT_CONFLICT.sub(lambda m: m.group(1) if is_shared(m.group(2), m.group(1)) else m.group(1) + m.group(2), text)


def merge_list(ours, theirs):
    # Chromium's lists of exposed names (web_tests/webexposed/) are sorted, and the tests compare them line by line.
    if not LIST_ENTRY.search(ours + theirs):
        return "".join(sorted({*ours.splitlines(True), *theirs.splitlines(True)}))
    if not (LIST_ENTRY.match(ours) and LIST_ENTRY.match(theirs)):
        # Part of one entry and the start of another: the order may be wrong, which the test shows. Stopping would leave
        # the whole patch out of the build.
        return ours if is_shared(theirs, ours) else ours + theirs
    entries = {}
    for entry in filter(None, LIST_ENTRY.split(ours) + LIST_ENTRY.split(theirs)):
        if entries.setdefault(entry.split("\n")[0], entry) != entry:
            return None  # the same entry with other lines
    return "".join(entries[name] for name in sorted(entries))


def resolve_insertions(path):
    with open(path, encoding="utf-8", newline="") as f:
        text = f.read()
    if re.search(r"/webexposed/.*-expected\.txt$", path):
        merged = INSERT_CONFLICT.sub(lambda m: m.group(0) if (b := merge_list(*m.groups())) is None else b, text)
    else:
        merged = merge_blocks(text)
    if MARKER.search(merged):
        return False  # a conflict that isn't two plain insertions: leave it to a person
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(merged)
    return True


def apply(patch):
    with open(patch, encoding="utf-8", errors="surrogateescape", newline="") as f:
        text = f.read()
    with tempfile.TemporaryDirectory() as tmp:
        file = patch
        if rename(text) != text:
            file = f"{tmp}/renamed.patch"
            with open(file, "w", encoding="utf-8", errors="surrogateescape", newline="") as f:
                f.write(rename(text))
        am = git("-c", "merge.conflictStyle=diff3", "am", "-3", file)
    if am.returncode == 0:
        return True
    files = git("diff", "--name-only", "--diff-filter=U").stdout.split()
    if not files:
        # run.ps1 and run-full3.ps1 look for these first words to know which patch to leave out.
        print(f"{patch}: conflict needs a person, or git stopped for another reason:\n{(am.stderr or am.stdout).strip()}")
        return False
    if not all(resolve_insertions(f) for f in files):
        print(f"{patch}: conflict needs a person. Fix it and run `git am --continue`, "
              f"or undo it with `git am --abort`.\nFiles: {', '.join(files)}")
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
