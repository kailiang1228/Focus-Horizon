@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"
title Focus Horizon Launcher

echo ===========================================
echo       Focus Horizon Launcher (React)
echo ===========================================
echo.

REM ----------------------------------------------------------------
REM 1. 檢查 Node.js
REM ----------------------------------------------------------------
node --version >nul 2>&1
if %errorlevel% neq 0 goto NoNode

echo [INFO] Node.js is installed.

REM ----------------------------------------------------------------
REM 2. 檢查依賴
REM ----------------------------------------------------------------
if exist node_modules goto StartServer

echo.
echo [INFO] First time setup detected.
echo [INFO] Installing dependencies...
call npm install
if %errorlevel% neq 0 goto InstallFail

echo [SUCCESS] Dependencies installed.

REM ----------------------------------------------------------------
REM 3. 啟動伺服器
REM ----------------------------------------------------------------
:StartServer
echo.
echo [INFO] Starting web server...
echo [INFO] Browser should open automatically...
echo [INFO] (Press Ctrl+C to stop the server)
echo.

call npm run dev
if %errorlevel% neq 0 goto ServerFail

goto End

REM ----------------------------------------------------------------
REM 錯誤處理區
REM ----------------------------------------------------------------

:NoNode
echo.
echo [ERROR] Node.js is not found!
echo Please download and install it from: https://nodejs.org/
echo.
pause
exit /b 1

:InstallFail
echo.
echo [ERROR] 'npm install' failed.
echo Please check your internet connection.
echo.
pause
exit /b 1

:ServerFail
echo.
echo [ERROR] Server process stopped unexpectedly.
echo.
pause
exit /b 1

:End
echo.
echo [INFO] Session ended.
pause
