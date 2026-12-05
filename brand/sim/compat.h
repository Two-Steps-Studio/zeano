// Windows/MSVC shims for the POSIX-flavoured simulator
#pragma once
#ifdef _MSC_VER
#include <direct.h>
#include <io.h>
#include <sys/stat.h>
#include <string.h>
#include <stdlib.h>
#include <time.h>
#define mkdir(p, m) _mkdir(p)
#define __attribute__(x)
#define strcasecmp _stricmp
#define strncasecmp _strnicmp
static inline struct tm* localtime_r(const time_t* t, struct tm* r) { return localtime_s(r, t) == 0 ? r : 0; }
static inline struct tm* gmtime_r(const time_t* t, struct tm* r) { return gmtime_s(r, t) == 0 ? r : 0; }
static inline time_t timegm(struct tm* t) { return _mkgmtime(t); }
static inline size_t strlcpy(char* d, const char* s, size_t n) { size_t l = strlen(s); if (n) { size_t c = l >= n ? n - 1 : l; memcpy(d, s, c); d[c] = 0; } return l; }
static inline size_t strlcat(char* d, const char* s, size_t n) { size_t dl = strnlen(d, n); if (dl == n) return n + strlen(s); return dl + strlcpy(d + dl, s, n - dl); }
static inline int setenv(const char* k, const char* v, int o) { (void)o; return _putenv_s(k, v); }
#endif
#if defined(_MSC_VER) && defined(__cplusplus)
// fonts are compiled as C; MSVC mangles C++ globals, so give the declarations C linkage
#include "lvgl.h"
#undef LV_FONT_DECLARE
#define LV_FONT_DECLARE(font_name) extern "C" const lv_font_t font_name;
#endif
