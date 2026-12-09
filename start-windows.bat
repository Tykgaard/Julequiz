@echo off
rem Start af Julefrokostquizzen (Windows)
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js er ikke installeret.
  echo  Download og installér det her: https://nodejs.org  (vaelg LTS)
  echo  Prøv igen bagefter.
  echo.
  pause
  exit /b 1
)
node mobil\server.js
pause
