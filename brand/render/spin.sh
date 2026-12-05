#!/bin/sh
# 360 turntable frames for the shop viewer (PNG masters -> brand/render/spin/<variant>/NN.png)
# Then: node brand/render/finish-spin.mjs  (WebP -> public/spin)
cd "$(dirname "$0")"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.3/blender.exe}"
UI="$(cd ../ui && pwd -W 2>/dev/null || pwd)"
for v in kreda grafit szalwia; do
  mkdir -p "spin/$v"
  OUT="$(cd "spin/$v" && pwd -W 2>/dev/null || pwd)"
  "$B" -b -P render_device.py -- "$v" spin "$UI/01_ekran_glowny.png" "$OUT/{i}.png" 64 1200 900 36 2>&1 | grep -c RENDERED
done
