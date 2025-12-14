# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- Git installed

## 5-Minute Setup

### Step 1: Database Setup
1. Open pgAdmin or psql
2. Create database: `CREATE DATABASE sweetshop;`
3. Note your PostgreSQL password

### Step 2: Project Setup
```bash
# Clone repository
git clone <your-repo-url>
cd sweet-shop-management-system

# Backend setup
cd backend
npm install

# Update .env file with your PostgreSQL password
# Edit: DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/sweetshop"

# Setup database
npm run db:setup
npm run db:seed

# Start backend
npm run dev
```

### Step 3: Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

### Step 4: Access Application
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### Demo Login
- **Admin**: admin@sweetshop.com / admin123
- **User**: user@sweetshop.com / user123

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
node test-db-connection.js

# Check PostgreSQL service
# Windows: services.msc -> postgresql-x64-15
# Mac: brew services start postgresql
# Linux: sudo service postgresql start
```

### Port Issues
```bash
# Check if ports are free
netstat -an | findstr 3000
netstat -an | findstr 5173
```

### Common Fixes
1. **Database doesn't exist**: Create `sweetshop` database in PostgreSQL
2. **Wrong password**: Update `DATABASE_URL` in backend/.env
3. **Port in use**: Kill process or change port in .env files
4. **Node modules**: Delete node_modules and run `npm install` again

## Features to Test
- ✅ User registration and login
- ✅ Browse sweets catalog
- ✅ Search and filter sweets
- ✅ Purchase sweets (stock decreases)
- ✅ Admin: Add/Edit/Delete sweets
- ✅ Admin: Restock inventory
- ✅ Responsive design on mobile

## Next Steps
1. Run tests: `npm test` in both backend and frontend
2. Add your own sweets via admin panel
3. Customize the UI colors and branding
4. Deploy to production (Vercel + Railway/Render)