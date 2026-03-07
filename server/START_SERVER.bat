@echo off
REM Portfolio Backend Startup Script for Windows

echo.
echo ╔══════════════════════════════════════════════════════════╗
echo ║     Portfolio Backend Server - Windows Startup          ║
echo ╚══════════════════════════════════════════════════════════╝
echo.

REM Check if npm is installed
npm -v >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: Node.js/npm is not installed!
    echo.
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo.

REM Check if in server directory
if not exist "package.json" (
    echo ❌ ERROR: package.json not found!
    echo.
    echo Make sure you're in the 'server' directory:
    echo   cd server
    echo.
    pause
    exit /b 1
)

echo ✓ Server files found
echo.

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  WARNING: .env file not found!
    echo.
    echo Creating .env from example...
    if exist ".env.example" (
        copy .env.example .env
        echo ✓ .env file created from example
    ) else (
        echo ❌ ERROR: .env.example not found!
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ✓ Environment file found
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo ❌ ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
)

echo ✓ Dependencies ready
echo.

REM Start the server
echo 🚀 Starting server in development mode...
echo.
echo ℹ️  Server will run on: http://localhost:5000
echo ℹ️  To stop the server, press CTRL+C
echo.
echo ═══════════════════════════════════════════════════════════
echo.

npm run dev

if errorlevel 1 (
    echo.
    echo ❌ Server failed to start!
    echo.
    pause
    exit /b 1
)

pause
