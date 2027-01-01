#!/bin/bash
# Keeps "claude remote-control" running for one folder, as your own user, on Linux with systemd.
#
#   claude-connection.sh install <folder> <name>   start it with the computer, and again if it stops
#   claude-connection.sh status [name]             what it does now
#   claude-connection.sh off <name>                no automatic start any more; an open connection stays
#
# It needs no administrator rights, and changes no Claude setting, sign-in, or folder trust. Two connections for one
# folder never run together: while any "claude remote-control" runs there, whoever started it, this one waits.
set -u
BASE=${XDG_DATA_HOME:-$HOME/.local/share}/claude-connection
UNITS=${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user
LOOK=${CONNECTION_LOOK:-60}          # seconds between two looks for another connection, or for the network
FIRST=${CONNECTION_FIRST:-30}        # seconds before the first restart; each one after it waits twice as long
MOST=${CONNECTION_MOST:-1800}        # but never longer than this
STEADY=${CONNECTION_STEADY:-600}     # a connection that ran this long starts again with the first wait
LOG_BYTES=${CONNECTION_LOG_BYTES:-500000}   # the log, and one older log, are at most this large

die() { echo "claude-connection: $*" >&2; exit 1; }
check_name() { [[ $1 =~ ^[A-Za-z0-9][A-Za-z0-9_-]{0,40}$ ]] || die "the name can have letters, digits, - and _ only"; }

# ---- What the service runs --------------------------------------------------

say() {
  local size
  size=$(stat -c %s "$DIR/log.txt" 2>/dev/null || echo 0)
  if [ "$size" -gt "$LOG_BYTES" ]; then mv -f "$DIR/log.txt" "$DIR/log.txt.old"; fi
  printf '%s %s\n' "$(date '+%F %T')" "$1" >> "$DIR/log.txt"
}
state() {
  [ "${STATE:-}" = "$1" ] && return
  STATE=$1; printf '%s\n' "$1" > "$DIR/state"; say "$1"
}
# Sleeps in short steps, so that "off" works at once.
nap() {
  local i
  for ((i = 0; i < $1; i++)); do [ -e "$DIR/off" ] && return; sleep 1 9>&-; done
}

# The process ids of every "claude remote-control" whose folder is $1.
others() {
  local proc pid i arg
  local -a args
  for proc in /proc/[0-9]*; do
    pid=${proc#/proc/}
    [ "$(readlink "$proc/cwd" 2>/dev/null)" = "$1" ] || continue
    args=()
    mapfile -d '' -t args 2>/dev/null < "$proc/cmdline" || continue
    # "claude remote-control", also when node or a shell runs the claude file. A command line that only has those words
    # somewhere in it, such as that of tmux, isn't one.
    for i in 1 2; do
      arg=${args[i - 1]:-}
      if [[ ${args[i]:-} = remote-control && ( ${arg##*/} = claude* || $arg = */claude/* ) ]]; then
        echo "$pid"; break
      fi
    done
  done
}

network() {
  [ -n "${HTTPS_PROXY:-${https_proxy:-}}" ] && return 0
  timeout 10 bash -c 'exec 3<>/dev/tcp/api.anthropic.com/443' 2>/dev/null
}

# Its output, for the log: without colors, and with no links or ids, which could open the connection. Its screen is drawn
# again about once a second, so one sed cleans every line, and a line that was logged less than an hour ago is left out.
clean() {
  local line at
  local -A logged=()
  LC_ALL=C sed -u -E \
    -e 's/\r/ /g' -e 's/\x1b\][^\x07\x1b]*(\x07|\x1b\\)?//g' -e 's/\x1b\[[0-9;?]*[@-~]//g' -e 's/[[:cntrl:]]//g' \
    -e 's#[A-Za-z][A-Za-z0-9+.-]*://[^ ]*#[link]#g' -e 's/[A-Za-z0-9_-]{20,}/[id]/g' -e 's/ +$//' |
  while IFS= read -r line || [ -n "$line" ]; do
    line=${line:0:300}
    [[ $line =~ [[:alnum:]] ]] || continue
    at=${logged[$line]:-}   # never the line itself inside (( )): an older bash could run what stands in it
    [ -n "$at" ] && [ $((SECONDS - at)) -lt 3600 ] && continue
    [ "${#logged[@]}" -lt 200 ] || logged=()
    logged[$line]=$((SECONDS + 1)); say "  | $line"
  done
}

run() {
  local name=$1 folder=$2 claude=$3 wait_for=$FIRST began ran code pids
  DIR=$BASE/$name
  cd "$folder" || exit 1
  # One of these for a folder, whatever its name is.
  mkdir -p "$BASE/locks"
  exec 9> "$BASE/locks/$(printf '%s' "$folder" | cksum | tr ' ' -)"
  while ! flock -w 5 9; do
    state "waiting: another claude-connection has this folder"; nap "$LOOK"; [ -e "$DIR/off" ] && exit 0
  done
  while [ ! -e "$DIR/off" ]; do
    pids=$(others "$folder" | tr '\n' ' ')
    if [ -n "$pids" ]; then
      state "waiting: a connection for this folder is already open (process ${pids% })"; nap "$LOOK"; continue
    fi
    if ! network; then state "waiting for the network"; nap "$LOOK"; continue; fi
    # The network can take a while, so this looks again just before the start.
    [ -z "$(others "$folder")" ] || continue
    [ -e "$DIR/off" ] && break
    began=$SECONDS
    state "connected: started claude remote-control"
    "$claude" remote-control --name "$name" < /dev/null 9>&- > >(exec 9>&-; clean) 2>&1
    code=$?; ran=$((SECONDS - began))
    [ "$ran" -ge "$STEADY" ] && wait_for=$FIRST
    [ -e "$DIR/off" ] && break
    state "stopped after $ran seconds with exit code $code; starting again in $wait_for seconds"
    nap "$wait_for"
    wait_for=$((wait_for * 2 > MOST ? MOST : wait_for * 2))
  done
  state "off"
}

# ---- The commands -------------------------------------------------------------

# A word in a systemd unit file.
quote() {
  local s=$1
  s=${s//\\/\\\\}; s=${s//\"/\\\"}; s=${s//%/%%}; s=${s//\$/\$\$}
  printf '"%s"' "$s"
}
# The same in Environment=, where a dollar sign is nothing special.
quote_env() {
  local s=$1
  s=${s//\\/\\\\}; s=${s//\"/\\\"}; s=${s//%/%%}
  printf '"%s"' "$s"
}

install_it() {
  local folder name claude unit dir path pid
  [ $# = 2 ] || die "usage: install <folder> <name>"
  folder=$(realpath -e -- "$1") && [ -d "$folder" ] || die "there is no folder $1"
  name=$2; check_name "$name"
  [[ $folder != *$'\n'* ]] || die "the folder's name has a line break"
  [ "$(id -u)" != 0 ] || die "run this as yourself, without sudo"
  command -v flock > /dev/null || die "flock is missing (package util-linux)"
  systemctl --user show-environment > /dev/null 2>&1 || die "systemd doesn't run services for this user here"
  # The commands that an open connection finds, or else those that this shell finds.
  path=$PATH
  pid=$(others "$folder" | head -1)
  if [ -n "$pid" ]; then
    path=$(tr '\0' '\n' < "/proc/$pid/environ" | sed -n 's/^PATH=//p' | head -1); path=${path:-$PATH}
  fi
  claude=$(PATH=$path command -v claude) || die "there is no claude command"
  dir=$BASE/$name; unit=claude-connection-$name.service
  mkdir -p "$dir" "$UNITS"; chmod 700 "$BASE" "$dir"
  if [ "$(realpath -- "$0")" != "$(realpath -m -- "$dir/claude-connection.sh")" ]; then
    # A new file in place of the old one: bash reads a script while it runs it.
    cp -- "$0" "$dir/claude-connection.sh.new" && mv -f -- "$dir/claude-connection.sh.new" "$dir/claude-connection.sh"
  fi
  : > "$dir/off"; rm -f -- "${dir:?}/off" "${dir:?}/state"
  cat > "$UNITS/$unit" <<UNIT
# Made by claude-connection.sh. To turn it off: bash $dir/claude-connection.sh off $name
[Unit]
Description=Claude Remote Control for $(printf '%s' "$folder" | sed 's/%/%%/g')
StartLimitIntervalSec=0

[Service]
ExecStart=/bin/bash $(quote "$dir/claude-connection.sh") run $(quote "$name") $(quote "$folder") $(quote "$claude")
Environment=$(quote_env "PATH=$path")
Restart=on-failure
RestartSec=30
# Stopping the service stops only this script, never what a session started, such as a long build.
KillMode=process
OOMPolicy=continue
TasksMax=infinity

[Install]
WantedBy=default.target
UNIT
  systemctl --user daemon-reload && systemctl --user enable "$unit" && systemctl --user start "$unit" || die "systemd refused it"
  sleep 3; status "$name"
  if [ "$(loginctl show-user "$(id -un)" -p Linger --value 2> /dev/null)" != yes ]; then
    echo
    echo "It starts when you log in, not before. To start it with the computer, run this once yourself:"
    echo "  sudo loginctl enable-linger $(id -un)"
  fi
}

status() {
  local dir name unit
  for dir in "$BASE"/${1:-*}/; do
    name=$(basename "$dir"); [ -f "$dir/claude-connection.sh" ] || continue
    unit=claude-connection-$name.service
    if systemctl --user -q is-enabled "$unit" 2> /dev/null; then echo "$name: starts by itself"; else echo "$name: doesn't start by itself"; fi
    if systemctl --user -q is-active "$unit" 2> /dev/null; then echo "  now:  $(cat "$dir/state" 2> /dev/null || echo starting)"; else echo "  now:  not running"; fi
    echo "  log:  ${dir}log.txt"
    tail -n 4 "$dir/log.txt" 2> /dev/null | sed 's/^/        /'
  done
  [ -n "${name:-}" ] && [ -f "$BASE/$name/claude-connection.sh" ] || echo "nothing is installed here"
}

off() {
  local name dir unit
  [ $# = 1 ] || die "usage: off <name>"
  name=$1; check_name "$name"; dir=$BASE/$name; unit=claude-connection-$name.service
  [ -d "$dir" ] || die "there is no $name here"
  : > "$dir/off"      # the script ends by itself, once an open connection has ended
  systemctl --user disable "$unit" 2> /dev/null
  rm -f -- "${UNITS:?}/${unit:?}"
  systemctl --user daemon-reload
  echo "$name doesn't start by itself any more. A connection that is open stays open until you close it."
}

case ${1:-} in
  install) shift; install_it "$@" ;;
  status) shift; if [ $# -gt 0 ]; then check_name "$1"; fi; status "$@" ;;
  off) shift; off "$@" ;;
  run) shift; [ $# = 3 ] || die "run is for the service"; run "$@" ;;
  others) shift; others "$(realpath -e -- "$1")" ;;
  *) sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
esac
