@echo off
call "C:\Program Files\Microsoft Visual Studio\18\Community\VC\Auxiliary\Build\vcvars64.bat" >nul
cd /d "%~dp0"
set LV=.pio\libdeps\proto\lvgl
set AJ=.pio\libdeps\proto\ArduinoJson\src
set INC=/Isim\stubs /Iinclude /Isrc /I%LV% /I%AJ% /DLV_CONF_INCLUDE_SIMPLE /DLV_LVGL_H_INCLUDE_SIMPLE /FI"%~dp0compat.h"
if not exist obj mkdir obj
if not exist obj\lvgl.lib (
  for /r %LV%\src %%f in (*.c) do cl /nologo /c /O1 /w %INC% "%%f" /Foobj\lv_%%~nf_%%~zf.obj >nul || echo FAIL %%f
  lib /nologo /out:obj\lvgl.lib obj\lv_*.obj
)
for %%f in (src\ui\fonts\*.c) do cl /nologo /c /O1 /w %INC% "%%f" /Foobj\font_%%~nf.obj >nul || echo FAILFONT %%f
cl /nologo /std:c++20 /EHsc /O1 /w /utf-8 %INC% sim\sim.cpp src\app\App.cpp src\app\Screens.cpp src\app\Setup.cpp src\app\SelfTest.cpp src\ui\Ui.cpp src\core\*.cpp obj\font_*.obj obj\lvgl.lib /Foobj\ /Feobj\lumi_sim.exe > obj\cpp.log 2>&1
echo CPP_EXIT %ERRORLEVEL%
