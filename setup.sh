#!/bin/bash

# Sweet Shop Management System Setup Script
echo "🍭 Setting up Sweet Shop Management System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL 14+ and try again."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup Backend
echo "🔧 Setting up backend..."
cd backend

# Install dependencies
echo "📦 Installing backend dependencies..."
npm install

# Setup environment file
if [ ! -f .env ]; then
    echo "📝 Creating backend .env file..."
    cp .env.example .env
    echo "⚠️  Please update the .env file with your database credentials"
fi

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npx prisma generate

# Run database migrations (if database is available)
echo "🔄 Running database migrations..."
if npx prisma migrate dev --name init 2>/dev/null; then
    echo "✅ Database migrations completed"
    
    # Seed database
    echo "🌱 Seeding database..."
    npm run db:seed
else
    echo "⚠️  Database migrations failed. Please ensure PostgreSQL is running and update your .env file"
fi

cd ..

# Setup Frontend
echo "🎨 Setting up frontend..."
cd frontend

# Install dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Setup environment file
if [ ! -f .env ]; then
    echo "📝 Creating frontend .env file..."
    cp .env.example .env
fi

cd ..

echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update backend/.env with your PostgreSQL database credentials"
echo "2. Run 'cd backend && npm run db:migrate' to setup the database"
echo "3. Run 'cd backend && npm run db:seed' to seed initial data"
echo "4. Start the backend: 'cd backend && npm run dev'"
echo "5. Start the frontend: 'cd frontend && npm run dev'"
echo ""
echo "🌐 Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:3000"
echo ""
echo "👤 Demo credentials:"
echo "   Admin: admin@sweetshop.com / admin123"
echo "   User: user@sweetshop.com / user123"