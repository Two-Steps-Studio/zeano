#!/bin/sh
# One consistent series: ZEANO Pocket (Kreda) from the front with each main screen.
# Used by the screen switcher on the device page. Then: node brand/render/finish.mjs
cd "$(dirname "$0")"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.3/blender.exe}"
E="$(cd ../ui && pwd -W 2>/dev/null || pwd)"
O="$(mkdir -p png && cd png && pwd -W 2>/dev/null || pwd)"
r() { "$B" -b -P render_device.py -- kreda front "$E/$1.png" "$O/screen-$2.png" 128 1600 1200 2>&1 | grep -E "RENDERED|Traceback|Error:"; }
r 01_ekran_glowny home
r 02_kontakty contacts
r 08_rozmowa_przychodzaca call
r 22_przypomnienie reminder
r 25_wiadomosc message
r 04_radio_gra radio
r 05_pogoda weather
r 13_duzy_kontrast_glowny contrast
