# Development Guide

## Project Architecture

### Backend Architecture
```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── middleware/      # Express middleware
│   ├── types/          # TypeScript type definitions
│   ├── prisma/         # Database schema and seed
│   ├── __tests__/      # Test files
│   └── app.ts          # Express app configuration
├── prisma/
│   └── schema.prisma   # Database schema
└── package.json
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── contexts/      # React contexts
│   ├── services/      # API services
│   ├── types/         # TypeScript types
│   ├── __tests__/     # Test files
│   └── App.tsx        # Main app component
├── public/            # Static assets
└── package.json
```

## Development Workflow

### TDD Approach
This project follows Test-Driven Development principles:

1. **Red**: Write a failing test
2. **Green**: Write minimal code to make the test pass
3. **Refactor**: Improve code while keeping tests green

### Git Workflow
- Feature branches for new functionality
- Descriptive commit messages
- AI co-authorship documented in commits

### Example Commit with AI Co-authorship
```bash
git commit -m "feat: Implement user authentication endpoint

Added JWT-based authentication with bcrypt password hashing.
Used AI assistant to generate initial boilerplate and test cases.

Co-authored-by: GitHub Copilot <copilot@github.com>"
```

## Testing Strategy

### Backend Testing
- **Unit Tests**: Service layer business logic
- **Integration Tests**: API endpoints with database
- **Test Coverage**: Aim for >80% coverage

```bash
cd backend
npm test                 # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

### Frontend Testing
- **Component Tests**: React component behavior
- **Integration Tests**: User interactions
- **API Mocking**: Mock backend responses

```bash
cd frontend
npm test                # Run all tests
npm run test:coverage  # Coverage report
```

## Database Management

### Prisma Commands
```bash
# Generate client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# Open database studio
npx prisma studio

# Seed database
npm run db:seed
```

### Schema Changes
1. Update `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <migration-name>`
3. Update TypeScript types if needed
4. Update seed file if necessary

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Sweet Management Endpoints
- `GET /api/sweets` - List all sweets
- `GET /api/sweets/search` - Search sweets
- `POST /api/sweets` - Create sweet (Admin)
- `PUT /api/sweets/:id` - Update sweet (Admin)
- `DELETE /api/sweets/:id` - Delete sweet (Admin)
- `POST /api/sweets/:id/purchase` - Purchase sweet
- `POST /api/sweets/:id/restock` - Restock sweet (Admin)

### Request/Response Examples

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Create Sweet (Admin)
```bash
POST /api/sweets
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "name": "Chocolate Bar",
  "category": "chocolate",
  "price": 2.99,
  "quantity": 50,
  "description": "Delicious milk chocolate"
}
```

## Environment Configuration

### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/sweetshop"
JWT_SECRET="your-super-secret-jwt-key"
PORT=3000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
```

## Deployment

### Backend Deployment (Railway/Render)
1. Connect GitHub repository
2. Set environment variables
3. Configure build command: `npm run build`
4. Configure start command: `npm start`

### Frontend Deployment (Vercel/Netlify)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Configure environment variables

### Database (PostgreSQL)
- Use managed PostgreSQL service
- Update `DATABASE_URL` in production environment
- Run migrations in production

## Performance Considerations

### Backend Optimizations
- Database indexing on frequently queried fields
- JWT token expiration and refresh
- Request rate limiting
- Response caching for static data

### Frontend Optimizations
- React Query for API state management
- Component lazy loading
- Image optimization
- Bundle size optimization

## Security Best Practices

### Backend Security
- Password hashing with bcrypt
- JWT token validation
- Input validation with Zod
- CORS configuration
- Helmet for security headers

### Frontend Security
- XSS prevention
- CSRF protection
- Secure token storage
- Input sanitization

## Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check PostgreSQL status
sudo service postgresql status

# Restart PostgreSQL
sudo service postgresql restart

# Check database exists
psql -U username -l
```

#### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

#### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Follow TDD principles
4. Write comprehensive tests
5. Document AI usage in commits
6. Submit a pull request

## Code Style

### TypeScript Guidelines
- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use proper error handling
- Follow naming conventions

### React Guidelines
- Use functional components with hooks
- Implement proper error boundaries
- Use TypeScript for prop types
- Follow component composition patterns

### CSS Guidelines
- Use Tailwind CSS utility classes
- Create reusable component classes
- Maintain responsive design
- Follow accessibility guidelines