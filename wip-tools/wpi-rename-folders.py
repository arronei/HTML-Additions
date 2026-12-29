#!/usr/bin/env python3
"""Renames every clone folder named project-incubator to wpi, with its GitHub address and the scripts that name it.

  wpi-rename-folders.py plan     changes nothing; says what it would do and what stops it
  wpi-rename-folders.py go       does it; each changed script keeps a copy in ~/wpi-rename-backup

Looks in the home folder, never inside a Chromium checkout, logs, results, or Claude's own files.
"""
import os, re, shutil, subprocess, sys
HOME = os.path.realpath(os.path.expanduser('~'))
OLD, NEW = 'project-incubator', 'wpi'
SKIP = {'chromium', 'depot_tools', 'node_modules', '.git', '.cache', '.claude', '.ssh', 'snap', 'results', 'logs', 'incubator-runs',
        'incubator-results', 'wpi-rename-backup', 'HTML-Additions', 'CSS-Additions', 'JavaScript-Additions', 'powershell', 'pwsh'}
KINDS = ('.sh', '.py', '.ps1', '.json', '.service', '.timer', '.conf', '.env', '.profile', '.bashrc', '.gitconfig', '.incubator.env')
URL = re.compile(r'(github\.com[/:]arronei/)project-incubator(?![\w-])')
PAGE = re.compile(r'(arronei\.github\.io/)project-incubator(?![\w-])')
PATH = re.compile(r'/project-incubator(?![\w-])')

def git(d, *a): return subprocess.run(['git', '-C', d, *a], capture_output=True, text=True)

clones, files = [], []
for d, dirs, names in os.walk(HOME):
    if d.count('/') - HOME.count('/') >= 5: dirs[:] = []
    dirs[:] = [x for x in dirs if x not in SKIP and not os.path.islink(f'{d}/{x}')]
    if OLD in dirs:
        clones.append(f'{d}/{OLD}'); dirs.remove(OLD)
    if os.path.exists(f'{d}/.git'): dirs[:] = []; continue      # another clone: git brings its changes
    files += [f'{d}/{n}' for n in names if n.endswith(KINDS) and not os.path.islink(f'{d}/{n}')]

def busy(folder):
    me = os.getpid()
    for p in filter(str.isdigit, os.listdir('/proc')):
        if int(p) in (me, os.getppid()): continue
        try:
            cwd = os.readlink(f'/proc/{p}/cwd'); cmd = open(f'/proc/{p}/cmdline', 'rb').read().replace(b'\0', b' ').decode(errors='replace')
        except OSError: continue
        if (cwd + '/').startswith(folder + '/') or folder + '/' in cmd: yield f'process {p} uses {folder}: {cmd[:100]}'

stop, edits, left = [], [], []
for c in clones:
    if not os.path.exists(f'{c}/.git'): stop.append(f"{c} isn't a git clone"); continue
    if os.path.lexists(f'{os.path.dirname(c)}/{NEW}'): stop.append(f'{os.path.dirname(c)}/{NEW} is there already')
    if git(c, 'status', '--porcelain', '--untracked-files=no').stdout: stop.append(f'{c} has uncommitted changes')
    if git(c, 'log', '--oneline', 'HEAD', '--not', '--remotes').stdout: stop.append(f'{c} has commits that GitHub lacks')
    stop += busy(c)
for f in files:
    try: old = open(f, encoding='utf-8').read()
    except (OSError, UnicodeDecodeError): continue
    if OLD not in old: continue
    new = PATH.sub('/' + NEW, PAGE.sub(r'\1web-platform-incubator', URL.sub(r'\1web-platform-incubator', old)))
    if new != old: edits.append((f, new))
    left += [f'{f}:{i}: {l.strip()[:140]}' for i, l in enumerate(new.splitlines(), 1) if OLD in l]

for c in clones: print('folder ', c, '->', NEW, '|', git(c, 'remote', 'get-url', 'origin').stdout.strip())
for f, _ in edits: print('edit   ', f)
for l in left: print('LOOK   ', l)
for s in stop: print('STOP   ', s)
if not clones: print('No folder with the old name.')
if sys.argv[1:] != ['go']: sys.exit(1 if stop else 0)
if stop: sys.exit('Nothing changed.')
for f, new in edits:
    b = f'{HOME}/wpi-rename-backup/{os.path.relpath(f, HOME)}'; os.makedirs(os.path.dirname(b), exist_ok=True); shutil.copy2(f, b)
    with open(f, 'r+', encoding='utf-8', newline='') as h: h.write(new); h.truncate()
for c in clones:
    n = f'{os.path.dirname(c)}/{NEW}'; os.rename(c, n)
    url = git(n, 'remote', 'get-url', 'origin').stdout.strip()
    git(n, 'remote', 'set-url', 'origin', URL.sub(r'\1web-platform-incubator', url)); git(n, 'worktree', 'repair')
    r = git(n, 'fetch', 'origin', 'main'); print('done   ', n, git(n, 'remote', 'get-url', 'origin').stdout.strip(), 'fetch', 'works' if r.returncode == 0 else 'FAILED: ' + r.stderr.strip())
