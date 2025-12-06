@echo off
echo ╔════════════════════════════════════════════════════════════════╗
echo ║           VIGNESH PORTFOLIO - DEV SERVER                       ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting development server...
echo 🌐 Opening at: http://localhost:3000
echo.
echo 💡 The page will auto-reload when you make changes
echo 🛑 Press Ctrl+C to stop the server
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ⚠️  WARNING: node_modules folder not found!
    echo.
    echo 📦 Running setup first...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo ❌ Setup failed! Please run: setup.bat
        echo.
        pause
        exit /b 1
    )
)

REM Start dev server
call npm run dev
