#!/usr/bin/env bash
# Builds the device UI simulator from C:\lumi\firmware in a scratch copy (repo stays clean)
# and copies the current screens to brand/ui/ in this repo.
# Run inside WSL from the repo root:  bash brand/render/build_sim.sh
# Needs once:      sudo apt update && sudo apt install -y build-essential python3-pil
set -euo pipefail
SRC=/mnt/c/lumi/firmware
WORK=$HOME/zeano-sim/firmware
OUT="$(cd "$(dirname "$0")/../.." && pwd)/brand/ui"

mkdir -p "$WORK"
# copy sources + the LVGL / ArduinoJson libraries the simulator needs
rsync -a --delete \
  --exclude '.pio/build' --exclude 'sim/obj' --exclude 'sim/out' \
  --include '.pio/' --include '.pio/libdeps/' --include '.pio/libdeps/proto/***' --exclude '.pio/**' \
  "$SRC/" "$WORK/"

cd "$WORK"
bash sim/build.sh || echo "UWAGA: symulator zgłosił różnice względem wzorców - zrzuty i tak powstały"

mkdir -p "$OUT"
cp sim/out/*.png "$OUT/"
ls "$OUT"
