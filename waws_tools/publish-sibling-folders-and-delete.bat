@echo off
setlocal

cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0publish-sibling-folders-and-delete.ps1"

if errorlevel 1 (
    echo.
    echo Failed. Markdown or image folders may have been partially processed.
    pause
    exit /b 1
)

echo.
echo Done. Markdown published with template header and image folders moved.
pause
