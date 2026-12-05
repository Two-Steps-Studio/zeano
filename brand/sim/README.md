# Ekrany ZEANO Pocket z symulatora firmware (Windows, MSVC)

Rendery pokazują prawdziwe UI z `C:\lumi\firmware`. Gdy UI się zmieni:

1. `git -C C:\lumi pull`
2. Skopiuj do folderu roboczego (np. `%TEMP%\zeano-sim`): `firmware\src`, `sim`, `data`, `include`
   oraz `firmware\.pio\libdeps\proto\lvgl` i `...\ArduinoJson` (ta sama struktura `.pio\libdeps\proto\...`),
   a obok `build.bat` i `compat.h` z tego folderu.
3. Uruchom `build.bat` (Visual Studio Community z MSVC) → `obj\lumi_sim.exe`.
4. W folderze roboczym: `mkdir sim\out\cfg\ph`, skopiuj `sim\fixtures\ania.565` jako `sim\out\cfg\ph\0123456789abcdef.565`,
   uruchom `obj\lumi_sim.exe`, potem `python sim\render.py` (PPM → PNG).
5. Skopiuj `sim\out\*.png` do `brand\ui\` w tym repozytorium.
6. `sh brand/render/batch.sh` (Blender) i `node brand/render/finish.mjs` (WebP do `public/renders`).

`compat.h` to zamienniki funkcji POSIX dla MSVC (strlcpy, localtime_r, mkdir…) — repozytorium lumi zostaje nietknięte.
