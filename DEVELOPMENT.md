# Development Guide

## 🛠️ Setup & Installation

### System Requirements
- Node.js 18+ (LTS recommended)
- PostgreSQL 15+
- Redis 7+
- Git
- Docker & Docker Compose (optional but recommended)

### Environment Variables

Create `.env` files in both `backend/` and `frontend/` directories:

#### Backend `.env`
```bash
# Database
DATABASE_URL=postgresql://constellation:constellation@localhost:5432/constellation_dev
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# AI Services
OPENAI_API_KEY=your-openai-api-key

# Government APIs
NASA_API_KEY=your-nasa-api-key
NSF_API_KEY=your-nsf-api-key

# Server
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

#### Frontend `.env`
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
NEXT_PUBLIC_APP_ENV=development
```

## 🏃‍♂️ Running the Application

### Option 1: Docker (Recommended)
```bash
# Start all services
npm run docker:up

# Stop all services
npm run docker:down

# View logs
docker-compose logs -f
```

### Option 2: Manual Setup
```bash
# Install dependencies
npm run setup

# Start PostgreSQL and Redis manually
# Then run the development servers

# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend  
cd frontend
npm run dev

# Terminal 3: Database migrations (first time)
cd backend
npm run db:migrate
npm run db:seed
```

## 📁 Project Structure

```
constellation-platform/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── database/       # Database config & migrations
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── index.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Next.js React application
│   ├── src/
│   │   ├── app/           # Next.js 14 app directory
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Client-side utilities
│   │   ├── store/         # State management
│   │   └── styles/        # Global styles
│   ├── package.json
│   └── next.config.js
├── shared/                # Shared types and utilities
│   ├── src/
│   │   ├── types/         # TypeScript type definitions
│   │   ├── schemas/       # Zod validation schemas
│   │   └── utils/         # Cross-platform utilities
│   └── package.json
├── docker-compose.yml     # Multi-service orchestration
├── package.json           # Root workspace configuration
└── README.md
```

## 🗄️ Database Management

### Migrations
```bash
# Create new migration
cd backend
npx knex migrate:make migration_name

# Run migrations
npm run db:migrate

# Rollback last migration
npm run db:rollback

# Reset database (dev only)
npm run db:reset
```

### Seeds
```bash
# Run seed data
npm run db:seed
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                    # Run once
npm run test:watch         # Watch mode
```

### Frontend Tests
```bash
cd frontend  
npm test                   # Run once
npm run test:watch        # Watch mode
```

### Full Test Suite
```bash
npm test                   # From root - runs all tests
```

## 🎨 Frontend Development

### Component Architecture
- **Atomic Design:** Atoms → Molecules → Organisms → Templates → Pages
- **Feature-based:** Group related components by domain (grants, projects, etc.)
- **Shared Components:** Reusable UI components in `/components/ui/`

### State Management
- **React Query:** Server state management
- **Zustand:** Client state management  
- **React Hook Form:** Form state management

### Styling
- **Tailwind CSS:** Utility-first styling
- **Custom Components:** Pre-built component classes
- **Theme System:** Constellation brand colors and space theme

### Key Conventions
```typescript
// Component naming
export default function GrantDiscovery() { }

// Hook naming  
export function useGrantSearch() { }

// Type naming
export interface Grant { }
export type CreateGrant = Omit<Grant, 'id'>
```

## 🔧 Backend Development

### API Structure
```
/api
├── /auth           # Authentication & authorization
├── /users          # User management
├── /organizations  # Organization management
├── /grants         # Grant discovery & management
├── /projects       # Project management
├── /documents      # Document management & collaboration
├── /ai             # AI-powered features
└── /admin          # Administrative functions
```

### Service Layer Pattern
```typescript
// routes/grants.ts - Route handlers
// services/grantService.ts - Business logic
// repositories/grantRepository.ts - Data access
```

### Error Handling
```typescript
// Use custom error types
throw createError('Grant not found', 404, 'GRANT_NOT_FOUND');

// Async route handlers
router.get('/grants', asyncHandler(async (req, res) => {
  // Implementation
}));
```

## 🤖 AI Integration

### OpenAI Services
- **Grant Matching:** Semantic similarity between user profiles and grants
- **Document Analysis:** Extract key information from research documents
- **Writing Assistance:** Domain-specific writing suggestions
- **Trend Analysis:** Identify emerging research opportunities

### Vector Storage
- **PostgreSQL pgvector:** Store embeddings for semantic search
- **Redis:** Cache frequently accessed embeddings

## 🔐 Security & Authentication

### Authentication Flow
1. JWT-based authentication
2. Google OAuth integration
3. Organization-based access control
4. Role-based permissions

### Security Middleware
- **Helmet:** Security headers
- **CORS:** Cross-origin resource sharing
- **Rate Limiting:** API rate limiting
- **Input Validation:** Zod schema validation

## 📊 Monitoring & Logging

### Logging
- **Winston:** Structured logging
- **Request Logging:** Morgan middleware
- **Error Tracking:** Centralized error handling

### Performance
- **Redis Caching:** Frequently accessed data
- **Database Indexing:** Optimized queries
- **Connection Pooling:** Database connection management

## 🚀 Deployment

### Environment Preparation
```bash
# Build all packages
npm run build

# Run production server
npm start
```

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

## 📋 Code Quality

### Linting & Formatting
```bash
# Lint all code
npm run lint

# Type checking
npm run type-check

# Format code
npm run format
```

### Pre-commit Hooks
- ESLint validation
- TypeScript type checking
- Automated formatting
- Test execution

## 🐛 Debugging

### Backend Debugging
```bash
# Debug mode
npm run dev:debug

# Database queries
DEBUG=knex:query npm run dev
```

### Frontend Debugging
- React Developer Tools
- Next.js built-in debugging
- Network tab for API calls
- Redux DevTools for state

## 📚 Key Libraries & Tools

### Frontend
- **Next.js 14:** React framework with App Router
- **TypeScript:** Type safety
- **Tailwind CSS:** Utility-first styling
- **Framer Motion:** Animations
- **React Query:** Server state management
- **React Hook Form:** Form management
- **Zod:** Schema validation

### Backend
- **Express:** Web framework
- **Knex.js:** SQL query builder
- **Passport:** Authentication
- **Socket.IO:** Real-time communication
- **Bull:** Job queue management
- **Winston:** Logging

### Development
- **Docker:** Containerization
- **Jest:** Testing framework
- **ESLint:** Code linting
- **Prettier:** Code formatting
- **Husky:** Git hooks

## 🤝 Contributing Guidelines

### Branch Naming
- `feature/grant-discovery`
- `bugfix/login-error`
- `hotfix/security-patch`

### Commit Messages
```
feat: add grant discovery algorithm
fix: resolve authentication timeout
docs: update API documentation
style: improve mobile responsiveness
```

### Pull Request Process
1. Create feature branch
2. Implement changes with tests
3. Update documentation
4. Submit PR with description
5. Code review & approval
6. Merge to main

---

Happy coding! 🚀 For questions, reach out to the development team.
