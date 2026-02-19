#!/bin/bash

# Smart Campus Twin - Setup Script

echo ""
echo "================================================"
echo " Smart Campus Twin - Application Setup"
echo "================================================"
echo ""

# Check if Node.js is installed
echo "Checking for Node.js installation..."
if ! command -v node &> /dev/null; then
    echo ""
    echo "ERROR: Node.js is not installed!"
    echo ""
    echo "Please download and install Node.js from: https://nodejs.org/"
    echo "Download the LTS (Long Term Support) version"
    echo ""
    echo "After installation, restart your terminal and run this script again."
    exit 1
fi

echo "Node.js found:"
node --version
echo ""

# Check if npm is available
echo "Checking for npm..."
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not available!"
    exit 1
fi

echo "npm found:"
npm --version
echo ""

# Install dependencies
echo "Installing project dependencies..."
echo "This may take a few minutes..."
echo ""

npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Failed to install dependencies!"
    exit 1
fi

echo ""
echo "================================================"
echo " Installation Complete!"
echo "================================================"
echo ""
echo "Your Smart Campus Twin app is ready!"
echo ""
echo "To start the application:"
echo "  1. Run: npm run dev"
echo ""
echo "The app will start on:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend:  http://localhost:5000"
echo ""
echo "For more information, see README.md"
echo ""
