#!/bin/sh
# Hero (Kreda, 3/4 view) with different screens - the home page hero cycles through them.
# Then: node brand/render/finish.mjs
cd "$(dirname "$0")"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.3/blender.exe}"
E="$(cd ../ui && pwd -W 2>/dev/null || pwd)"
O="$(mkdir -p png && cd png && pwd -W 2>/dev/null || pwd)"
r() { "$B" -b -P render_device.py -- kreda hero "$E/$1.png" "$O/kreda-hero-$2.png" 128 2000 1500 2>&1 | grep -E "RENDERED|Traceback|Error:"; }
r 08_rozmowa_przychodzaca call
r 22_przypomnienie reminder
r 25_wiadomosc message
