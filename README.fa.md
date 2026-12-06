<div dir="rtl">

[🇬🇧 English Version](./README.md) | 🇮🇷 نسخه فارسی

# Swiss Layout Studio Pro

[![Version](https://img.shields.io/badge/Version-v1.0.0-FF5E00?style=flat-square)](./CHANGELOG.md)
[![After Effects](https://img.shields.io/badge/After%20Effects-CC%202018%2B-9999FF?style=flat-square)](https://www.adobe.com/products/aftereffects.html)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%26%20macOS-4B66F5?style=flat-square)](#نحوه-نصب)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)
[![ExtendScript ES3](https://img.shields.io/badge/Dependencies-Zero%20(ExtendScript%20ES3)-222222?style=flat-square)](#معماری-پروژه-و-خروجی-jsxbin)

> **ساخته‌شده توسط [MR-TRADER-co](https://github.com/MR-TRADER-co)** — یک مجموعه ماژولار و مهندسی‌شده با **۷۲ مدل گرید، گاید، پرسپکتیو تعاملی، اسنپ لایه و استایل‌دهی قابل رندر** برای Adobe After Effects.

![Swiss Layout Studio Pro Banner](./assets/banner.png)

پلاگین **Swiss Layout Studio Pro** دقت گریدبندی سوئیسی، کادرهای امن شبکه‌های اجتماعی و سینما، ریگ‌های پرسپکتیو متصل به Null، چسباندن خودکار لایه به سلول (Snap/Fit) و ابزارهای استایل‌دهی برداری را در قالب یک پنل داک‌پذیر ScriptUI و **بدون هیچ وابستگی خارجی** در اختیار طراحان موشن‌گرافیک و تدوینگران قرار می‌دهد.

---

## دمو و ویدئوی معرفی امکانات

![دموی Swiss Layout Studio Pro](./assets/demo.gif)

- [▶ **تماشای ویدئوی کامل معرفی و تست امکانات (فرمت MP4، کیفیت HD — ۳ دقیقه و ۱۳ ثانیه)**](./assets/demo.mp4)

---

## ویژگی‌های کلیدی و فلسفه طراحی دوحالته

### ۱. سبک، سریع و غیرقابل رندر به‌طور پیش‌فرض (Guide-First)
تمام تنظیمات اولیه طوری طراحی شده‌اند که روی پروژه‌های سنگین ۴K/8K و سیستم‌های ضعیف هم بدون کوچک‌ترین کندی اجرا شوند:
- **حالت راهنمای خالص در شروع:** تمام گریدها به‌صورت پیش‌فرض با `guideLayer = true`، خط توپر، حالت ترکیب `Normal`، بدون پرشدگی رنگی (`Tint = 0%`)، بدون کجی (`Skew = 0°`)، بدون گردی گوشه و بدون برچسب متنی ساخته می‌شوند تا هرگز وارد رندر نهایی نشوند.
- **موتور هندسی واحد (Single Source of Truth):** پیش‌نمایش‌های برداری پنل، لایه‌های Shape، گایدهای خط‌کش افتر افکت و مختصات Snap همگی از یک خروجی واحد (`GeometryEngine`) خوانده می‌شوند و صددرصد با هم منطبق هستند.
- **مقیاس‌پذیری درصدی و سقف ایمنی پریمیتیو:** تمام حاشیه‌ها و فاصله‌ها بر اساس درصد ابعاد کامپوزیشن محاسبه می‌شوند و با محدودیت تعداد خطوط (`30` در پیش‌نمایش و `120–150` در کامپوزیشن) از هنگ کردن در کامپ‌های بزرگ جلوگیری می‌شود.
- **رابط کاربری بدون پرش و تطبیقی:** کش کردن قلم‌ها و براش‌ها (`ThemeCache`)، بازترسیم هدفمند (`notify("onDraw")`) و چیدمان تطبیقی ستون‌ها (`۴ ← ۳ ← ۲ ← ۱` ستون) و منوها در پنل‌های باریک.

### ۲. تب مجزای `Style & Render` (بدون شلوغ کردن محیط اصلی)
اگر بخواهید گرید را به یک دارایی موشن‌گرافیک قابل رندر و انیمیشن‌دار تبدیل کنید، تمام کنترل‌های پیشرفته در تب چهارم (**`Style & Render`**) ایزوله شده‌اند تا تب‌های روزمره خلوت و سریع بمانند.

---

## کتابخانه کامل گریدها (۷۲ مدل در ۱۰ دسته‌بندی)

| دسته‌بندی | مدل‌های موجود | پشتیبانی Ruler Guide |
| :--- | :--- | :---: |
| **Composition** *(۱۱ مدل)* | Rule of Thirds، Golden Section، Golden Triangle (عادی و معکوس)، Golden Spiral، Spiral Section، Dynamic Symmetry (آرماتور ۱۴خطی)، V Arrangement، Diagonal Grid، Circles، Polar Grid | مدل‌های متعامد |
| **Modular & Columns** *(۱۹ مدل)* | Modular (`4×4`, `6×6`, `12×12`)، ستونی (`1-Col` تا `6-Col`)، ردیفی (`1-Row` تا `6-Row`)، Golden Rows، Isometric (`30°`)، Dimetric (`2:1`)، Triangles | مدل‌های متعامد |
| **Social Media** *(۷ مدل)* | IG Post (`4:5`)، IG Reels (`9:16 + 3:4`)، IG Story (`9:16`)، IG Reels Text Safe، TikTok Safe Zone، YT Shorts Safe Zone، YT End-Screen / Lower 3rd | بله |
| **Cinema & Broadcast** *(۸ مدل)* | Multi-Aspect (`16:9 + 4:5 + 9:16`)، Anamorphic `2.39:1`، CinemaScope `2.35:1`، Flat `1.85:1`، Classic `4:3`، SMPTE Action/Title Safe، Headroom & Eye-Line، Split / Manga Panels *(با قابلیت Letterbox Matte)* | کادر و منطقه امن |
| **Perspective** *(۳ مدل)* | پرسپکتیو ۱نقطه‌ای، ۲نقطه‌ای و ۳نقطه‌ای متصل به Nullهای زنده (`SwissGrid_VP1..3`) | — |
| **Typography & Logo** *(۷ مدل)* | Baseline Grid، Tschichold Canon (`9×9`)، Adv Van de Graaf (`9×9`)، Swiss Compound `3+4`، Dot Matrix Grid، Registration Crosshairs، Optical vs. Geometric Center | مدل‌های متعامد |
| **UI & Web** *(۴ مدل)* | Bento Box Grid، 4pt / 8pt Soft Grid، Device Chrome Safe (داینامیک آیلند iOS و مرورگر دسکتاپ)، Responsive 12-Col Web (`12 / 8 / 4`) | بله |
| **Editorial & Kinetic** *(۴ مدل)* | Slanted / Italic Grid (`12°`)، ستون‌های هارمونیک فیبوناچی (`1:2:3:5`)، Manuscript + Marginalia، Masonry Brick Grid | مدل‌های متعامد |
| **HUD & Blueprint** *(۴ مدل)* | CAD / Blueprint Frame (همراه با کادر مشخصات و مختصات)، HUD / Viewfinder (`15°`)، Logarithmic / Warp Grid، Curvilinear 5-Pt Fisheye | مدل‌های متعامد |
| **Generative & Arch** *(۵ مدل)* | Axonometric `45°`، Sacred Geometry / Mandala، Sine-Wave / Fluid Grid، Golden-Angle Scatter (Phyllotaxis `137.508°`)، Hexagonal Mesh | — |

---

## امکانات گردش کار و استایل‌دهی

### ابزارهای دقت و چیدمان در افتر افکت
- **تب اختصاصی `AE Ruler Guides`:** فقط گریدهای سازگار با خط‌کش افتر افکت را نمایش می‌دهد، دارای بررسی نسخه (`AE 16.1+`) و قابلیت **Show/Hide هوشمند متناسب با تب فعال** است.
- **حالت `Solo` در برابر `Stack`:** جایگزینی خودکار گرید با یک کلیک (`Solo`) یا روی‌هم‌گذاری هم‌زمان چند گرید (`Stack`).
- **تبدیل‌های هندسی زنده:** `Flip H`، `Flip V` و چرخش `90°` (`0° / 90° / 180° / 270°`) به همراه جبران خودکار نسبت پیکسل (**Pixel Aspect Ratio**).
- **محدوده هدف (`Full Comp` / `Selected Layer`):** اعمال گرید روی کل کامپوزیشن یا دقیقاً منطبق بر ابعاد واقعی لایه انتخاب‌شده (`sourceRectAtTime`).
- **ابزار `Snap & Fit` در تب `Custom & Snap`:** چسباندن مرکز لایه‌های انتخاب‌شده به نزدیک‌ترین تقاطع یا مرکز سلول گرید (`Snap Position to Grid`) و مقیاس‌دهی خودکار داخل سلول (`Fit & Center to Cell`).
- **سازنده گرید سفارشی و پریست‌های JSON:** ساخت گریدهای سفارشی تا `24×24` (خطی، نقطه‌ای یا بعلاوه) و ذخیره، حذف، خروجی و ورودی فایل‌های `.json`.
- **تایم‌لاین، KBar و لاگر:** پالت رنگ زنده + Color Picker، کنترل ضخامت و شفافیت، حالت `Shy`، پاک‌سازی سریع، پشتیبانی از اجرای بدون UI در KBar (`__SWISS_GRID_CMD__`) و سیستم لاگ دقیق در `(SwissGrid_Logs)`.

### تب مجزای `Style & Render`
- **سلسله‌مراتب خطوط و استایل‌ها:** کنترل مستقل `Major/Minor` (ضخامت، شفافیت و خط‌چین خطوط فرعی) به همراه ۵ استایل خط: `Solid`، `Dashed`، `Dotted Round`، `Corner Brackets` و `Edge Ticks`.
- **پرشدگی فیگمایی و کنتراست خودکار:** گزینه **Figma Tint Fill** (`5–40%` شفافیت) و تغییر زنده `Blending Mode` لایه (`Normal`, `Difference`, `Exclusion`, `Overlay`, `Screen`, `Multiply`).
- **تغییر هندسه:** تنظیم **Corner Radius** (`0–100px`) و **Global Skew** (`-35°` تا `+35°`) با محور مرکز کامپوزیشن.
- **حالت قابل رندر و انیمیشن Trim Paths:** فعال‌سازی `Renderable Mode` (خروج از حالت Guide Layer)، افزودن انیمیشن **Trim Paths** با یک کلیک (کلیدهای Easy-Ease هم‌زمان یا متوالی)، نمایش برچسب‌های متنی روی گرید (`Overlay Labels`) و دکمه بازگشت سریع به تنظیمات سبک پیش‌فرض.

---

## نحوه نصب

### در ویندوز (Windows)
1. مخزن را دانلود یا Clone کنید.
2. **هر دو** مورد `SwissLayoutStudioPro.jsx` و پوشه `(SwissGrid_Modules)` را با هم در مسیر زیر کپی کنید:
   <div dir="ltr">

   ```text
   C:\Program Files\Adobe\Adobe After Effects <version>\Support Files\Scripts\ScriptUI Panels\
   ```

   </div>
3. *(اختیاری — برای خروجی/ورودی پریست‌های JSON)* در افتر افکت وارد مسیر **Edit → Preferences → Scripting & Expressions** شوید و گزینه **Allow Scripts to Write Files and Access Network** را فعال کنید.
4. افتر افکت را ببندید و دوباره باز کنید؛ سپس از منوی **Window → SwissLayoutStudioPro.jsx** پنل را اجرا کنید.

### در مک (macOS)
1. مخزن را دانلود یا Clone کنید.
2. **هر دو** مورد `SwissLayoutStudioPro.jsx` و پوشه `(SwissGrid_Modules)` را در مسیر زیر کپی کنید:
   <div dir="ltr">

   ```text
   /Applications/Adobe After Effects <version>/Scripts/ScriptUI Panels/
   ```

   </div>
3. *(اختیاری — برای پریست‌های JSON)* در **After Effects → Settings → Scripting & Expressions** گزینه **Allow Scripts to Write Files and Access Network** را فعال کنید.
4. افتر افکت را مجدداً باز کرده و از منوی **Window → SwissLayoutStudioPro.jsx** اجرا نمایید.

> **چرا نام پوشه `(SwissGrid_Modules)` داخل پرانتز است؟** افتر افکت پوشه‌هایی را که نام‌شان داخل پرانتز `(...)` باشد و فایل‌های `.jsxinc` را هنگام اسکن منوی `Window` نادیده می‌گیرد تا در منوی Window فقط خود فایل `SwissLayoutStudioPro.jsx` نمایش داده شود.

### عیب‌یابی: نمایش ندادن پلاگین در منوی `Window` یا خطای امضای دیجیتال (Registry Fix)

1. **بررسی تو در تو نبودن پوشه‌ها (شایع‌ترین علت):** مطمئن شوید فایل `SwissLayoutStudioPro.jsx` و پوشه `(SwissGrid_Modules)` **مستقیماً** در سطح اول پوشه `ScriptUI Panels` باشند (نه داخل یک پوشه اضافی مثل `swiss-layout-studio-pro-main`).
2. **مسیر جایگزین در ویندوز (بدون نیاز به دسترسی ادمین):** اگر `Program Files` اجازه کپی یا نوشتن نداد، فایل‌ها را در مسیر کاربری زیر قرار دهید:
   <div dir="ltr">

   ```text
   C:\Users\<YourUsername>\Documents\Adobe\After Effects <version>\Scripts\ScriptUI Panels\
   ```

   </div>
3. **ری‌استارت افتر افکت:** افتر افکت لیست اسکریپت‌ها را فقط هنگام باز شدن برنامه می‌خواند.
4. **تنظیمات رجیستری ویندوز / ترمینال مک (`PlayerDebugMode`) برای افزونه‌های بدون امضای ادوبی:**
   اسکریپت‌های `.jsx` معمولاً بدون رجیستری هم اجرا می‌شوند، اما اگر سیستم یا نسخه افتر افکت شما به دلیل نداشتن امضای رسمی ادوبی جلوی نمایش/اجرای پنل‌های بدون لایسنس را گرفت، حالت Debug Mode ادوبی را با روش زیر فعال کرده و افتر افکت را ری‌استارت کنید:
   - **روش رجیستری در ویندوز (`regedit`):**
     1. کلیدهای `Win + R` را بزنید، عبارت `regedit` را تایپ کنید و **Enter** بزنید.
     2. به مسیر `HKEY_CURRENT_USER\Software\Adobe\CSXS.11` و `HKEY_CURRENT_USER\Software\Adobe\CSXS.12` بروید *(اگر پوشه `CSXS.11` یا `CSXS.12` وجود نداشت، روی `Adobe` کلیک راست کرده و با `New → Key` آن را بسازید؛ برای AE 2024/2025 به بالا `CSXS.12` استفاده می‌شود)*.
     3. داخل هر دو کلید، یک **New → String Value (`REG_SZ`)** به نام **`PlayerDebugMode`** بسازید و مقدار آن را برابر **`1`** قرار دهید.
     4. یا همین دو دستور را یک‌جا در **Command Prompt (CMD)** اجرا کنید:
        <div dir="ltr">

        ```cmd
        reg add HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.11 /t REG_SZ /v PlayerDebugMode /d 1 /f
        reg add HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.12 /t REG_SZ /v PlayerDebugMode /d 1 /f
        ```

        </div>
   - **روش سریع در مک (Terminal):**
     <div dir="ltr">

     ```bash
     defaults write com.adobe.CSXS.11 PlayerDebugMode 1
     defaults write com.adobe.CSXS.12 PlayerDebugMode 1
     killall -u $(whoami) cfprefsd
     ```

     </div>

---

## معماری پروژه و خروجی `.jsxbin`

<div dir="ltr">

```text
SwissLayoutStudioPro.jsx                 # Entry point (IIFE + //@include loader + KBar hook)
(SwissGrid_Modules)/
├── 01_polyfills_utils.jsxinc            # ES3 JSONHelper, Array/String/Math/Color helpers & File Logger
├── 02_config_storage.jsxinc             # Metadata, palettes, categories, defaults & app.settings storage
├── 03_geometry_core.jsxinc              # GridRegistry, descriptor contract, Flip/Rotate/PAR pipeline
├── 04_grids_classic.jsxinc              # 33 classic composition, modular, column/row & geometric grids
├── 05_grids_media_cinema.jsxinc         # 12 social media (IG/TikTok/YT) & cinema/broadcast safe frames
├── 06_grids_advanced.jsxinc             # 8 null-driven perspective (1/2/3-pt) & typography/logo grids
├── 06b_grids_stylized.jsxinc            # 19 stylized UI/Web, Editorial, HUD/Blueprint & Generative grids
├── 07_expressions_ae.jsxinc             # AEAdapter, Undo wrapper, Shape/Guide/Matte/VP Null builders
├── 07b_render_styling.jsxinc            # Major/Minor hierarchy, Tint, Blend Modes, Skew, Trim Paths, Labels
├── 08_snap_presets.jsxinc               # SnapEngine (Snap/Fit) & PresetManager (Custom Grid + JSON I/O)
└── 09_ui_controller.jsxinc              # ThemeCache, 4-tab ScriptUI, responsive wrapping & About dialog
```

</div>

برای ساخت فایل باینری واحد `.jsxbin`:
پوشه پروژه را در **VS Code** با افزونه **ExtendScript Debugger** باز کنید، فایل `SwissLayoutStudioPro.jsx` را انتخاب کرده و از Command Palette (`Ctrl+Shift+P`) دستور **`ExtendScript: Export as Binary`** را اجرا کنید.

---

## سازنده و لایسنس

- **سازنده:** [MR-TRADER-co](https://github.com/MR-TRADER-co)
- **مخزن گیت‌هاب:** [https://github.com/MR-TRADER-co/swiss-layout-studio-pro](https://github.com/MR-TRADER-co/swiss-layout-studio-pro)
- **لایسنس:** منتشرشده تحت [لایسنس MIT](./LICENSE).

</div>
