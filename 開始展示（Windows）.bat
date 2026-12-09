@echo off
rem Opens the game full screen in a separate, signed-out, offline browser window.
rem Your own browser profile and accounts are never used, and the window has no network access.
rem Quit with Alt+F4.
setlocal
set "DIR=%~dp0"
set "PROFILE=%TEMP%\mlsb-kiosk-%RANDOM%%RANDOM%"
set "BROWSER="
for %%B in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe") do if not defined BROWSER if exist "%%~B" set "BROWSER=%%~B"
if not defined BROWSER (echo Please install Google Chrome or Microsoft Edge. & pause & exit /b 1)
start "" /wait "%BROWSER%" --user-data-dir="%PROFILE%" --kiosk --incognito --no-first-run --no-default-browser-check --disable-sync --disable-extensions --host-resolver-rules="MAP * ~NOTFOUND" --proxy-server="127.0.0.1:9" --proxy-bypass-list="<-loopback>" --overscroll-history-navigation=0 "%DIR%index.html"
rmdir /s /q "%PROFILE%"
