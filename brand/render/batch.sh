#!/bin/sh
# Renders every still device view used on the website (PNG masters -> brand/render/png).
# Screens come from the firmware simulator (brand/ui, see brand/sim/README.md).
# Override the Blender path with BLENDER=... if it is installed elsewhere.
cd "$(dirname "$0")"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.3/blender.exe}"
E="$(cd ../ui && pwd -W 2>/dev/null || pwd)"
O="$(mkdir -p png && cd png && pwd -W 2>/dev/null || pwd)"
r() { "$B" -b -P render_device.py -- "$@" 2>&1 | grep -E "RENDERED|Traceback|Error:"; }
r kreda   hero  "$E/01_ekran_glowny.png"         "$O/kreda-hero.png"      128 2000 1500
r grafit  hero  "$E/02_kontakty.png"             "$O/grafit-hero.png"     128 1600 1200
r szalwia hero  "$E/05_pogoda.png"               "$O/szalwia-hero.png"    128 1600 1200
r kreda   front "$E/01_ekran_glowny.png"         "$O/kreda-front.png"     128 1600 1200
r grafit  front "$E/01_ekran_glowny.png"         "$O/grafit-front.png"    128 1600 1200
r szalwia front "$E/01_ekran_glowny.png"         "$O/szalwia-front.png"   128 1600 1200
r kreda   front "$E/08_rozmowa_przychodzaca.png" "$O/kreda-call.png"      128 1600 1200
r szalwia side  "$E/04_radio_gra.png"            "$O/szalwia-side.png"    128 1600 1200
r kreda   top   "$E/22_przypomnienie.png"        "$O/kreda-top.png"       128 1600 1200
r grafit  hero  "$E/25_wiadomosc.png"            "$O/grafit-message.png"  128 1600 1200
r kreda   hero  "$E/12_komunikat_zmiany.png"     "$O/kreda-sync.png"      128 1600 1200
r grafit  front "$E/21_ustawienia_aplikacja.png" "$O/grafit-pair.png"     128 1600 1200
r szalwia front "$E/13_duzy_kontrast_glowny.png" "$O/szalwia-contrast.png" 128 1600 1200
r szalwia front "$E/00_parowanie_wifi.png"     "$O/szalwia-wifi.png"    128 1600 1200
r grafit  side  "$E/11_glosnosc.png"             "$O/grafit-volume.png"   128 1600 1200
r kreda   side  "$E/09_rozmowa_trwa.png"         "$O/kreda-talk.png"      128 1600 1200
