@echo off
REM myLauncher 시작 프로그램 등록 해제 스크립트

echo ================================================
echo myLauncher - 시작 프로그램 등록 해제
echo ================================================
echo.

set STARTUP_FOLDER=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup
set SHORTCUT_FILE=%STARTUP_FOLDER%\myLauncher.lnk

if exist "%SHORTCUT_FILE%" (
    del "%SHORTCUT_FILE%"
    echo ✓ 시작 프로그램 등록 해제 완료!
) else (
    echo 등록된 시작 프로그램이 없습니다.
)

echo.
echo ================================================
pause

