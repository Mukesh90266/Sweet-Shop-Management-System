@echo off
echo 🍭 Starting Sweet Shop Management System...
echo.

echo 🔍 Checking if dependencies are installed...
if not exist "node_modules" (
    echo ❌ Root dependencies not found. Running setup...
    call setup.bat
)

if not exist "backend\node_modules" (
    echo ❌ Backend dependencies not found. Installing...
    cd backend
    npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo ❌ Frontend dependencies not found. Installing...
    cd frontend
    npm install
    cd ..
)

echo 🚀 Starting both backend and frontend...
npm run dev