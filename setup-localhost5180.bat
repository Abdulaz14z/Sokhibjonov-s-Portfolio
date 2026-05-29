@echo off
:: Chrome da http://localhost5180 yozganda ishlashi uchun (port 80).
:: O'ng tugma -> Administrator sifatida ishga tushiring.

net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Bu faylni "Run as administrator" bilan oching.
  pause
  exit /b 1
)

set HOSTS=%SystemRoot%\System32\drivers\etc\hosts
findstr /C:"localhost5180" "%HOSTS%" >nul
if %errorlevel% equ 0 (
  echo localhost5180 allaqachon hosts faylida bor.
) else (
  echo 127.0.0.1 localhost5180>>"%HOSTS%"
  echo hosts ga qo'shildi: localhost5180
)

echo.
echo Endi saytni port 80 da ishga tushiring: npm run dev:80
echo Chrome: http://localhost5180
echo.
pause
