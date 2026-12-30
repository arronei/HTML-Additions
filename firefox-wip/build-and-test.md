# Build and test the first Firefox patch (matchvalue-attribute)

Written 2026-12-29, updated 2026-12-30 after the first build. The first version (sha256 fc6094cb…) built without errors and passed 138 of 138 of its own tests. This version fixes three gaps that a second review found, and adds three tests. It hasn't been compiled yet.

| What | Value |
|---|---|
| Patch | `matchvalue-attribute-firefox.patch`, sha256 `1d41c89a2a798467940bce581c2bffc4f8935201842bfb3d2ae0ced8cadb4b8b` |
| Where to get it | HTML-Additions, branch `claude/project-thread-0uqv69`, folder `firefox-wip/` (never merge that branch) |
| Firefox source | github.com/mozilla-firefox/firefox, commit `9975a48108caefa3dcf47a16051709f4f54144ce` (164.0a1) |
| Preference | `dom.input.matchvalue.enabled`, off by default |

## Before starting

- Order: after the no-flag trial compile, scroll-sync's round and batch 7. Don't build it next to a Chromium build: 4 cores.
- Disk: allow 50 GB. The first run used 42 GB for the source with a second plain copy, 4.6 GB in `~/.mozbuild` and 1.6 GB in `~/.rustup`.
- Memory: 8 GB or more, so 31 GB is plenty. Python 3.10 or later.
- Time: the first build took 1 h 40 min, and the existing wpt form tests 18 minutes. A rebuild after a change to a widely used header takes longer than after a .cpp file.
- Code goes in `~/firefox`, tools in Mozilla's default `~/.mozbuild` (Arron, 2026-12-29). Don't set `MOZBUILD_STATE_PATH`. Timeshift must leave out both `~/firefox` and `~/.mozbuild`: check its settings before starting.
- No sudo. `--no-system-changes` keeps the setup inside the home folder. If it says a system package is missing, stop and report its name: installing it needs approval first. It also installs Rust in `~/.cargo` and `~/.rustup`, and adds a line to `~/.bashrc` and `~/.profile`.
- `mach wpt` needs Python's header files (`python3-dev`). Without sudo, unpack them in the home folder and name that folder in `CPATH` for the wpt commands.

## 1. Get the source and the patch

```bash
df -h ~
mkdir -p ~/firefox && cd ~/firefox
git init -q
git remote add origin https://github.com/mozilla-firefox/firefox.git
git fetch --depth 1 origin 9975a48108caefa3dcf47a16051709f4f54144ce
git checkout -q -b matchvalue FETCH_HEAD
curl -fLo ~/matchvalue-attribute-firefox.patch https://raw.githubusercontent.com/arronei/HTML-Additions/claude/project-thread-0uqv69/firefox-wip/matchvalue-attribute-firefox.patch
echo "1d41c89a2a798467940bce581c2bffc4f8935201842bfb3d2ae0ced8cadb4b8b  $HOME/matchvalue-attribute-firefox.patch" | sha256sum -c
git apply --index ~/matchvalue-attribute-firefox.patch
```

## 2. Set up the tools

```bash
cd ~/firefox
./mach --no-interactive bootstrap --application-choice browser --no-system-changes --no-agentic-tools
```

## 3. Build

Debug first. The serious bug that the review found is an assertion, which only a debug build shows.

```bash
cd ~/firefox
cat > mozconfig <<'EOF'
mk_add_options MOZ_OBJDIR=@TOPSRCDIR@/obj-debug
ac_add_options --enable-debug
ac_add_options --enable-optimize
EOF
./mach build --keep-going 2>&1 | tee ~/firefox-build.log
```

Run it as a detached script, as with Chromium. On an error in one of the patch's files, send every distinct error with its file and line, then fix, rebuild and carry on. Never change a test to make it pass.

## 4. Test

The patch's own tests. Their folder turns the preference on.

```bash
cd ~/firefox
./mach wpt --headless testing/web-platform/mozilla/tests/html/semantics/forms/matchvalue-attribute
```

Then Firefox's existing form tests, with the preference off as shipped. They must match Firefox without the patch.

```bash
cd ~/firefox
./mach wpt --headless testing/web-platform/tests/html/semantics/forms
./mach mochitest --headless dom/html/test/forms
```

In the first run, 4 tests in the first command failed, and the same 4 fail in Firefox without the patch: dynamic-content-change-rendering, select-display-block.tentative, select-picker-icon-content-image and select-picker-icon-content-none.

If another one fails, run that test alone again, then with the patch taken out, before blaming the patch.

Then the same constraint tests with the preference on, which should change nothing:

```bash
cd ~/firefox
./mach wpt --headless --setpref dom.input.matchvalue.enabled=true testing/web-platform/tests/html/semantics/forms/constraints
```

`html/dom/idlharness` isn't run with it on: the new members aren't in the HTML Standard.

To try it by hand, open the proposal's demo in:

```bash
cd ~/firefox
./mach run --setpref dom.input.matchvalue.enabled=true
```

## 5. What to look at first

- `disconnected.html`, "inserting and removing a tree with both controls, paired through matchValueElement". It covers the crash that was fixed after the review.
- The three new tests in `disconnected.html`: a form built up outside a document, a `ValidityState` object that script keeps, and a script inserted just before the matched control.
- "typing in either field" in the live update tests. It needs focus, so it is the likeliest to fail for a reason other than the patch.

## 6. Report back

Build result and time, disk used, and for each command the counts and the names of failures. Nothing is published, and the Firefox entry in the download menu stays off, until this has passed and it has been approved.

## Known gaps

- In a tree outside any document, Firefox can't watch IDs. There, `:valid` and `:invalid` can be out of date until script asks for validity or the form is checked.
- Changes to a shadow root's reference target aren't followed. That feature is off by default in Firefox.
- The message names the other field by its first label, an approximation of its accessible name, as in the Chromium patch.
- Later: an address sanitizer build, as for the Chromium patches.
