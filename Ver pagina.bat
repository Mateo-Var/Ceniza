@echo off
title CENIZA - vista local
cd /d "%~dp0"
where node >nul 2>nul || (echo Necesitas Node.js instalado: https://nodejs.org & pause & exit /b)
node "_dev\servidor.js"
pause
