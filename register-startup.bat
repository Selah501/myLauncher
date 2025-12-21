@echo off
REM myLauncher 시작 프로그램 등록 스크립트

echo ================================================
echo myLauncher - 시작 프로그램 등록
echo ================================================
echo.

set STARTUP_FOLDER=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup
set CURRENT_DIR=%~dp0
set BATCH_FILE=%CURRENT_DIR%launch.bat

echo 현재 경로: %CURRENT_DIR%
echo 시작프로그램 폴더: %STARTUP_FOLDER%
echo.

REM launch.bat 생성
echo @echo off > "%BATCH_FILE%"
echo cd /d "%CURRENT_DIR%" >> "%BATCH_FILE%"
echo npm start >> "%BATCH_FILE%"

echo launch.bat 파일 생성 완료
echo.

REM 바로가기 생성 (PowerShell 사용)
powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%STARTUP_FOLDER%\myLauncher.lnk'); $Shortcut.TargetPath = '%BATCH_FILE%'; $Shortcut.WorkingDirectory = '%CURRENT_DIR%'; $Shortcut.WindowStyle = 7; $Shortcut.Save()"

if exist "%STARTUP_FOLDER%\myLauncher.lnk" (
    echo ✓ 시작 프로그램 등록 완료!
    echo.
    echo Windows 시작 시 myLauncher가 자동으로 실행됩니다.
    echo.
    echo 등록 해제하려면: unregister-startup.bat 실행
) else (
    echo × 등록 실패
    echo 관리자 권한으로 실행해보세요.
)

echo.
echo ================================================
pause

