@echo off
title Portfolio - http://localhost:5180
cd /d "%~dp0"

if not exist "node_modules\" (
  echo Paketlar o'rnatilmoqda...
  call npm install
  if errorlevel 1 (
    echo npm install xato. Node.js o'rnatilganini tekshiring.
    pause
    exit /b 1
  )
)

echo.
echo Sayt: http://localhost:5180
echo To'xtatish uchun bu oynani yoping yoki Ctrl+C bosing.
echo.

start "" "http://localhost:5180/"
call npm run dev

pause
