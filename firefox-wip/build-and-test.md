# Build and test the first Firefox patch (matchvalue-attribute)

Written 2026-12-29, for Remote on 2026-12-30. The patch has never been compiled.

| What | Value |
|---|---|
| Patch | `matchvalue-attribute-firefox.patch`, sha256 `fc6094cbde695047ec6b773eeef74ee3b8b61e19d8343ebd191ab6c792b47b4c` |
| Where to get it | HTML-Additions, branch `claude/project-thread-0uqv69`, folder `firefox-wip/` (never merge that branch) |
| Firefox source | github.com/mozilla-firefox/firefox, commit `9975a48108caefa3dcf47a16051709f4f54144ce` (164.0a1) |
| Preference | `dom.input.matchvalue.enabled`, off by default |

## Before starting

- Order: after the no-flag trial compile, scroll-sync's round and batch 7. Don't build it next to a Chromium build: 4 cores.
- Disk: Mozilla asks for at least 30 GB free. Allow 45 GB, a guess that covers the source, the tools in `~/.mozbuild` and one debug build. Stop and report if there is less.
- Memory: 8 GB or more, so 31 GB is plenty. Python 3.10 or later.
- Time, all guesses, since Firefox was never built there: downloads 15 to 60 minutes, first build 1.5 to 3 hours, tests 30 to 60 minutes. A rebuild after fixing a .cpp file is minutes, and after `HTMLInputElement.h` longer.
- No sudo. `--no-system-changes` keeps the setup inside the home folder. If it says a system package is missing, stop and report its name: installing it needs approval first.

## 1. Get the source and the patch

```bash
df -h ~
mkdir -p ~/src/firefox && cd ~/src/firefox
git init -q
git remote add origin https://github.com/mozilla-firefox/firefox.git
git fetch --depth 1 origin 9975a48108caefa3dcf47a16051709f4f54144ce
git checkout -q -b matchvalue FETCH_HEAD
curl -fLo ~/src/matchvalue-attribute-firefox.patch https://raw.githubusercontent.com/arronei/HTML-Additions/claude/project-thread-0uqv69/firefox-wip/matchvalue-attribute-firefox.patch
echo "fc6094cbde695047ec6b773eeef74ee3b8b61e19d8343ebd191ab6c792b47b4c  $HOME/src/matchvalue-attribute-firefox.patch" | sha256sum -c
git apply --index ~/src/matchvalue-attribute-firefox.patch
```

## 2. Set up the tools

```bash
cd ~/src/firefox
./mach --no-interactive bootstrap --application-choice browser --no-system-changes --no-agentic-tools
```

## 3. Build

Debug first. The serious bug that the review found is an assertion, which only a debug build shows.

```bash
cd ~/src/firefox
cat > mozconfig <<'EOF'
mk_add_options MOZ_OBJDIR=@TOPSRCDIR@/obj-debug
ac_add_options --enable-debug
ac_add_options --enable-optimize
EOF
./mach build 2>&1 | tee ~/src/firefox-build.log
```

Run it as a detached script, as with Chromium. On an error in one of the patch's files, send every distinct error with its file and line, then fix, rebuild and carry on. Never change a test to make it pass.

## 4. Test

The patch's own tests. Their folder turns the preference on.

```bash
cd ~/src/firefox
./mach wpt --headless testing/web-platform/mozilla/tests/html/semantics/forms/matchvalue-attribute
```

Then Firefox's existing form tests, with the preference off as shipped. They must match Firefox without the patch.

```bash
cd ~/src/firefox
./mach wpt --headless testing/web-platform/tests/html/semantics/forms
./mach mochitest --headless dom/html/test/forms
```

If one of them fails, run that test alone again, then with the patch taken out, before blaming the patch.

Then the same constraint tests with the preference on, which should change nothing:

```bash
cd ~/src/firefox
./mach wpt --headless --setpref dom.input.matchvalue.enabled=true testing/web-platform/tests/html/semantics/forms/constraints
```

`html/dom/idlharness` isn't run with it on: the new members aren't in the HTML Standard.

To try it by hand, open the proposal's demo in:

```bash
cd ~/src/firefox
./mach run --setpref dom.input.matchvalue.enabled=true
```

## 5. What to look at first

- `disconnected.html`, "inserting and removing a tree with both controls, paired through matchValueElement". It covers the crash that was fixed after the review.
- "typing in either field" in the live update tests. It needs focus, so it is the likeliest to fail for a reason other than the patch.
- The build's check that `HTMLInputElement` stays within 512 bytes. It was estimated, not measured.

## 6. Report back

Build result and time, disk used, and for each command the counts and the names of failures. Nothing is published, and the Firefox entry in the download menu stays off, until this has passed and it has been approved.

## Known gaps

- In a tree outside any document, Firefox can't watch IDs. There, `form.checkValidity()`, a `ValidityState` object that script kept, and `:valid`/`:invalid` can be out of date. `checkValidity()`, `validity` and `validationMessage` on the control itself are right.
- Changes to a shadow root's reference target aren't followed. That feature is off by default in Firefox.
- The message names the other field by its first label, an approximation of its accessible name, as in the Chromium patch.
- Later: an address sanitizer build, as for the Chromium patches.
