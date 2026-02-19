@echo off
REM Smart Campus Twin - Setup Script

echo.
echo ================================================
echo  Smart Campus Twin - Application Setup
echo ================================================
echo.

REM Check if Node.js is installed
echo Checking for Node.js installation...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Node.js is not installed!
    echo.
    echo Please download and install Node.js from: https://nodejs.org/
    echo Download the LTS (Long Term Support) version
    echo.
    echo After installation, restart your terminal and run this script again.
    pause
    exit /b 1
)

echo Node.js found: 
node --version
echo.

REM Check if npm is available
echo Checking for npm...
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm is not available!
    pause
    exit /b 1
)

echo npm found:
npm --version
echo.

REM Install dependencies
echo Installing project dependencies...
echo This may take a few minutes...
echo.

call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ================================================
echo  Installation Complete!
echo ================================================
echo.
echo Your Smart Campus Twin app is ready!
echo.
echo To start the application:
echo   1. Run: npm run dev
echo.
echo The app will start on:
echo   - Frontend: http://localhost:3000
echo   - Backend:  http://localhost:5000
echo.
echo For more information, see README.md
echo.
pause
