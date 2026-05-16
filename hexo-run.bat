@echo off
setlocal

cd /d "%~dp0"

call npx hexo clean
if errorlevel 1 goto failed

call npx hexo generate
if errorlevel 1 goto failed

call npx hexo server
if errorlevel 1 goto failed

exit /b 0

:failed
echo.
echo Hexo command failed. Please check the error above.
pause
exit /b 1
