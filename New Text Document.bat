@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "index.html" (
    echo [LOI] Khong tim thay file index.html trong thu muc:
    echo %~dp0
    pause
    exit /b 1
)

set "PORT=8000"
set "URL=http://localhost:%PORT%/index.html"

where python >nul 2>nul
if %errorlevel% equ 0 (
    echo Dang khoi dong Python server tai %URL% ...
    start "" "%URL%"
    python -m http.server %PORT%
    goto :end
)

where npx >nul 2>nul
if %errorlevel% equ 0 (
    echo Dang khoi dong Node serve tai %URL% ...
    start "" "%URL%"
    npx --yes serve -l %PORT%
    goto :end
)

echo [THONG BAO] May chua cai Python hoac Node.js. Dang mo truc tiep index.html...
start "" "%~dp0index.html"

:end
pause