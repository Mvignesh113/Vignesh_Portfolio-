@echo off
echo ╔════════════════════════════════════════════════════════════════╗
echo ║     VIGNESH PORTFOLIO - AUTOMATED SETUP FOR WINDOWS           ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting automated setup...
echo.

REM Check if Node.js is installed
echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js is not installed!
    echo.
    echo 📥 Please download and install Node.js from:
    echo    https://nodejs.org/
    echo.
    echo    Download the LTS version (recommended)
    echo.
    pause
    exit /b 1
)
echo ✅ Node.js is installed
node --version
echo.

REM Check if we're in the right directory
echo [2/5] Checking project structure...
if not exist "package.json" (
    echo ❌ ERROR: package.json not found!
    echo.
    echo 📁 Make sure you're running this script from the
    echo    vignesh-portfolio folder!
    echo.
    pause
    exit /b 1
)
echo ✅ Project structure verified
echo.

REM Clean old installation
echo [3/5] Cleaning old installation (if any)...
if exist "node_modules" (
    echo Removing old node_modules...
    rmdir /s /q node_modules 2>nul
)
if exist "package-lock.json" (
    echo Removing old package-lock.json...
    del package-lock.json 2>nul
)
echo ✅ Cleanup complete
echo.

REM Install dependencies
echo [4/5] Installing dependencies...
echo ⏱️  This may take 1-2 minutes. Please wait...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ❌ ERROR: npm install failed!
    echo.
    echo Try running: npm install --legacy-peer-deps
    echo.
    pause
    exit /b 1
)
echo.
echo ✅ Dependencies installed successfully!
echo.

REM Success message
echo [5/5] Setup complete!
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    ✅ SETUP SUCCESSFUL! ✅                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 🎉 Your portfolio is ready to run!
echo.
echo 📋 Next steps:
echo    1. Run: npm run dev
echo    2. Open: http://localhost:3000
echo.
echo 💡 Or just run: start-dev.bat
echo.
pause

REM Ask if user wants to start dev server now
echo.
set /p START="Do you want to start the development server now? (Y/N): "
if /i "%START%"=="Y" (
    echo.
    echo 🚀 Starting development server...
    echo 🌐 Your portfolio will open at http://localhost:3000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    call npm run dev
)
