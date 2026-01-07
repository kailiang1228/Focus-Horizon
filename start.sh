#!/bin/bash

# 確保腳本在當前目錄執行
cd "$(dirname "$0")"

echo "==========================================="
echo "       Focus Horizon Launcher (React)"
echo "==========================================="
echo ""

# ----------------------------------------------------------------
# 1. 檢查 Node.js 是否安裝
# ----------------------------------------------------------------
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed."
    echo ""
    echo "Please download and install Node.js from:"
    echo "https://nodejs.org/"
    echo ""
    exit 1
fi

echo "[INFO] Node.js found."

# ----------------------------------------------------------------
# 2. 檢查依賴並啟動
# ----------------------------------------------------------------
if [ ! -d "node_modules" ]; then
    echo ""
    echo "[INFO] First time setup detected."
    echo "[INFO] Installing dependencies (this may take a minute)..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERROR] npm install failed! Please check your internet connection."
        exit 1
    fi
    echo "[SUCCESS] Dependencies installed."
fi

echo ""
echo "[INFO] Starting web server..."
echo "[INFO] Browser should open automatically..."
echo "[INFO] (Press Ctrl+C to stop the server)"
echo ""

npm run dev
