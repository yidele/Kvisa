@echo off
:: ===========================================================================
::  Kvisa tablet setup  -  run ONCE on the drop-off tablet.
::  Right-click this file and choose "Run as administrator",
::  while signed in to the Windows account the tablet will use every day.
::
::  What it does:
::   1. Starts the browser full screen on the Kvisa tablet page whenever this
::      account signs in, in silent-printing mode: labels go straight to the
::      default printer, with no print window.
::   2. Turns off swipes from the screen edges and the browser's back/forward
::      swipes, and the browser's pop-ups (save password, translate, developer
::      tools, page headers when printing).
::   3. Lets the browser open only the Kvisa tablet app (no Google, YouTube...).
::  To undo everything, run kvisa-tablet-undo.bat the same way.
:: ===========================================================================
net session >nul 2>&1
if errorlevel 1 (
  echo.
  echo  Please right-click this file and choose "Run as administrator".
  echo.
  pause
  exit /b 1
)

set "URL=https://yidele.github.io/Kvisa/tablet/"
set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%BROWSER%" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not exist "%BROWSER%" (
  echo  Could not find Google Chrome or Microsoft Edge. Install Chrome and run this again.
  pause
  exit /b 1
)
echo  Browser: %BROWSER%

set "STARTUP=%AppData%\Microsoft\Windows\Start Menu\Programs\Startup"

:: The tablet login goes into the shortcut (after '#', never sent anywhere) so the app signs itself in
:: at every start; Edge's kiosk mode forgets logins when it closes. Leave blank to sign in by hand.
echo.
echo  The tablet signs itself in to the Kvisa app every time it starts.
set "KEMAIL="
set "KPW="
set /p "KEMAIL=  Tablet login email, then press Enter: "
set /p "KPW=  Tablet login password, then press Enter: "
if defined KEMAIL if defined KPW set "URL=%URL%#login=%KEMAIL%&pw=%KPW%"
set "ARGS=--kiosk --kiosk-printing --no-first-run --disable-pinch --overscroll-history-navigation=0 --hide-crash-restore-bubble --edge-kiosk-type=fullscreen %URL%"

:: Shortcut that starts the tablet app at sign-in, and one on the desktop
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w = New-Object -ComObject WScript.Shell; $desk = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Kvisa Tablet.lnk'; foreach ($p in @('%STARTUP%\Kvisa Tablet.lnk', $desk)) { $s = $w.CreateShortcut($p); $s.TargetPath = '%BROWSER%'; $s.Arguments = '%ARGS%'; $s.Save() }"
if errorlevel 1 (
  echo  Could not create the shortcuts.
  pause
  exit /b 1
)

:: Browser settings for both Chrome and Edge
for %%K in ("HKLM\SOFTWARE\Policies\Google\Chrome" "HKLM\SOFTWARE\Policies\Microsoft\Edge") do (
  reg add %%K /v PrintPreviewUseSystemDefaultPrinter /t REG_DWORD /d 1 /f >nul
  reg add %%K /v PrintHeaderFooter /t REG_DWORD /d 0 /f >nul
  reg add %%K /v PasswordManagerEnabled /t REG_DWORD /d 0 /f >nul
  reg add %%K /v TranslateEnabled /t REG_DWORD /d 0 /f >nul
  reg add %%K /v DeveloperToolsAvailability /t REG_DWORD /d 2 /f >nul
  reg add %%K /v BackgroundModeEnabled /t REG_DWORD /d 0 /f >nul
)
:: Edge: no startup boost (a browser already running in the background would ignore silent printing)
:: and no first-run welcome pages
reg add "HKLM\SOFTWARE\Policies\Microsoft\Edge" /v StartupBoostEnabled /t REG_DWORD /d 0 /f >nul
reg add "HKLM\SOFTWARE\Policies\Microsoft\Edge" /v HideFirstRunExperience /t REG_DWORD /d 1 /f >nul

:: No swipes from the screen edges (Start menu, task view, notifications)
reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\EdgeUI" /v AllowEdgeSwipe /t REG_DWORD /d 0 /f >nul
:: Edge kiosk mode: no swiping back / forward / refresh
reg add "HKLM\SOFTWARE\Policies\Microsoft\Edge" /v KioskSwipeGesturesEnabled /t REG_DWORD /d 0 /f >nul

:: The browser opens only the Kvisa tablet app and what it needs; every other website is blocked
for %%K in ("HKLM\SOFTWARE\Policies\Google\Chrome" "HKLM\SOFTWARE\Policies\Microsoft\Edge") do (
  reg delete "%%~K\URLBlocklist" /f >nul 2>&1
  reg delete "%%~K\URLAllowlist" /f >nul 2>&1
  reg add "%%~K\URLBlocklist" /v 1 /t REG_SZ /d "*" /f >nul
  reg add "%%~K\URLAllowlist" /v 1 /t REG_SZ /d "yidele.github.io/Kvisa" /f >nul
  reg add "%%~K\URLAllowlist" /v 2 /t REG_SZ /d "bianlispgajtcvgwhbqn.supabase.co" /f >nul
  reg add "%%~K\URLAllowlist" /v 3 /t REG_SZ /d "cdn.jsdelivr.net" /f >nul
)

:: Keep the printer you choose as the default (Windows won't switch it)
reg add "HKCU\Software\Microsoft\Windows NT\CurrentVersion\Windows" /v LegacyDefaultPrinterMode /t REG_DWORD /d 1 /f >nul

echo.
echo  Done.
echo  1. Make the label printer the DEFAULT printer:
echo     Settings ^> Bluetooth ^& devices ^> Printers ^& scanners ^> your printer ^> Set as default.
echo  2. Restart the tablet (closing the browser is not enough).
echo     The Kvisa tablet app opens full screen, signed in, and labels print with no window.
echo.
echo  You can close this window now (tap the X in the corner).
pause >nul
