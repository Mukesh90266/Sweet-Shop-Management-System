@echo off
echo 🍭 Sweet Shop Management System - Setup Script
echo.

echo 📦 Installing root dependencies...
npm install

echo 📦 Installing backend dependencies...
cd backend
npm install
cd ..

echo 📦 Installing frontend dependencies...
cd frontend
npm install
cd ..

echo 🗄️ Setting up database...
cd backend
npm run db:setup
npm run db:seed
cd ..

echo ✅ Setup completed successfully!
echo.
echo 🚀 To start the application:
echo    npm run dev
echo.
echo 🌐 Access points:
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:3000
echo    Health:   http://localhost:3000/health
echo.
pause