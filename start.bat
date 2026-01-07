@echo off
cd /d %~dp0

echo ===========================================
echo       Focus Horizon Launcher
echo ===========================================

REM ----------------------------------------------------------------
REM 1. 嘗試啟用 Conda 環境
REM ----------------------------------------------------------------
echo [INFO] Searching for Conda environment...

REM 檢查常見安裝路徑
set "CONDA_ACTIVATE="

if exist "C:\ProgramData\anaconda3\Scripts\activate.bat" (
    set "CONDA_ACTIVATE=C:\ProgramData\anaconda3\Scripts\activate.bat"
)

if exist "%USERPROFILE%\anaconda3\Scripts\activate.bat" (
    set "CONDA_ACTIVATE=%USERPROFILE%\anaconda3\Scripts\activate.bat"
)

if exist "%USERPROFILE%\miniconda3\Scripts\activate.bat" (
    set "CONDA_ACTIVATE=%USERPROFILE%\miniconda3\Scripts\activate.bat"
)

if defined CONDA_ACTIVATE (
    echo [INFO] Found Conda at: %CONDA_ACTIVATE%
    echo [INFO] Activating 'PY311_General'...
    call "%CONDA_ACTIVATE%" PY311_General
    if errorlevel 1 (
        echo [WARNING] Failed to activate environment.
    ) else (
        echo [SUCCESS] Environment activated.
    )
) else (
    echo [WARNING] Conda 'activate.bat' not found in common locations.
    echo [INFO] Trying system 'conda' command...
    call conda activate PY311_General 2>nul
    if errorlevel 1 (
        echo [WARNING] System 'conda' command failed or not found. Continuing with default environment.
    )
)

REM ----------------------------------------------------------------
REM 2. 檢查依賴並啟動
REM ----------------------------------------------------------------
echo.
echo [INFO] Checking dependencies...

if not exist node_modules (
    echo [INFO] First time setup: Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed!
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting web server...
echo [INFO] Opening browser...
echo.

call npm run dev

if errorlevel 1 (
    echo.
    echo [ERROR] Server stopped with error code %errorlevel%.
)

echo.
echo ===========================================
echo       Server has stopped.
echo ===========================================
pause
