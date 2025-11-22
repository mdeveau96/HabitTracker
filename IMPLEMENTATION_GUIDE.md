# Habit Tracker Implementation Guide

This guide provides step-by-step instructions to build the habit tracker application from the provided pseudo-code. Follow the phases in order for the best learning experience.

## Prerequisites

Before starting, ensure you have:

- **Go 1.19+** installed
- **Node.js 16+** and **npm** installed
- **PostgreSQL 12+** installed and running
- **Git** for version control
- **VS Code** or your preferred editor

## Phase 1: Backend Foundation (Week 1)

### 1.1 Project Setup

```bash
# Navigate to backend directory
cd backend

# Initialize Go module
go mod init habit-tracker

# Install dependencies
go get github.com/go-chi/chi/v5
go get github.com/go-chi/cors
go get github.com/lib/pq
go get github.com/golang-jwt/jwt/v4
go get golang.org/x/crypto/bcrypt
go get github.com/google/uuid
go get github.com/joho/godotenv
```

### 1.2 Environment Configuration

Create `.env` file in backend root:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=habit_tracker
DB_SSLMODE=disable

# JWT Configuration
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRATION=24h

# Server Configuration
PORT=8080
ENVIRONMENT=development
```

### 1.3 Database Setup

```bash
# Create database
createdb habit_tracker

# Or using PostgreSQL command line:
psql -U postgres -c "CREATE DATABASE habit_tracker;"
```

### 1.4 Implementation Tasks - Backend

**Learning Goals**: Go modules, HTTP servers, database connections, SQL migrations

1. **Complete database.go** (2-3 hours)

   - Implement `Connect()` function
   - Add connection pooling
   - Create migration runner
   - Test database connection

2. **Complete models.go** (3-4 hours)

   - Implement concrete repository structs
   - Add CRUD operations using `database/sql`
   - Implement `CalculateStreak()` logic
   - Add proper error handling

3. **Complete auth.go** (2-3 hours)

   - Implement JWT generation and validation
   - Add password hashing functions
   - Create JWT middleware
   - Test authentication flow

4. **Complete handlers.go** (4-5 hours)

   - Implement all HTTP handlers
   - Add input validation
   - Add structured error responses
   - Test with curl or Postman

5. **Complete main.go** (1-2 hours)
   - Wire up all components
   - Add middleware stack
   - Test server startup

**Validation Steps**:

- [ ] Server starts without errors
- [ ] Database migrations run successfully
- [ ] User registration and login work
- [ ] JWT tokens are generated and validated
- [ ] CRUD operations work for habits

### 1.5 Testing Backend

```bash
# Test server startup
go run cmd/server/main.go

# Test user registration
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass","display_name":"Test User"}'

# Test habit creation (with JWT token from registration)
curl -X POST http://localhost:8080/api/v1/habits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"Morning Run","goal_type":"daily","goal_value":1,"timezone":"UTC","is_public":false}'
```

## Phase 2: Frontend Foundation (Week 2)

### 2.1 Project Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

### 2.2 Implementation Tasks - Frontend

**Learning Goals**: React hooks, routing, form handling, API integration

1. **Complete useAuth.js** (2-3 hours)

   - Implement authentication context
   - Add login/register/logout functions
   - Add token management
   - Test authentication flow

2. **Complete api.js** (2-3 hours)

   - Set up axios interceptors
   - Implement all API functions
   - Add error handling
   - Test API calls

3. **Complete Login.js and Register.js** (3-4 hours)

   - Implement form validation with react-hook-form
   - Add loading states
   - Connect to authentication API
   - Style the forms

4. **Complete ProtectedRoute.js** (1 hour)

   - Implement route protection logic
   - Add loading spinner
   - Test navigation

5. **Complete Dashboard.js** (4-5 hours)

   - Implement habit display logic
   - Add habit completion toggles
   - Create statistics calculations
   - Add responsive design

6. **Complete useHabits.js** (2-3 hours)
   - Implement habit management functions
   - Add optimistic updates
   - Connect to backend API
   - Test habit operations

**Validation Steps**:

- [ ] Authentication flow works (login/register/logout)
- [ ] Dashboard displays user's habits
- [ ] Habit completion can be toggled
- [ ] Navigation between pages works
- [ ] API calls succeed with proper error handling

### 2.3 Testing Frontend

```bash
# Start development server
npm start

# Test in browser:
# 1. Go to http://localhost:3000
# 2. Register a new account
# 3. Create a habit
# 4. Mark habit as complete
# 5. Navigate between pages
```

## Phase 3: Advanced Features (Week 3)

### 3.1 Habit Analytics & Visualization

**Learning Goals**: Data visualization, date handling, complex state management

1. **Implement HabitDetail page** (3-4 hours)

   - Create calendar heatmap component
   - Show habit statistics and trends
   - Implement habit editing
   - Add habit deletion

2. **Add Charts to Dashboard** (2-3 hours)

   - Install and configure recharts
   - Create streak charts
   - Add weekly progress visualization
   - Implement responsive charts

3. **Implement Background Jobs** (2-3 hours)
   - Create streak calculation service
   - Add daily rollover job
   - Implement cron scheduler in Go
   - Test streak calculations

**Implementation Example - Calendar Heatmap**:

```javascript
// components/HabitCalendar.js
import { useState, useEffect } from "react";
import { format, startOfYear, endOfYear, eachDayOfInterval } from "date-fns";

function HabitCalendar({ habitId, logs }) {
  // TODO: Implement calendar grid with completion data
  // Use CSS Grid to create GitHub-style contribution calendar
  // Color code based on completion status
}
```

### 3.2 Real-time Features

**Learning Goals**: WebSockets, real-time updates, concurrent programming

1. **Implement WebSocket Backend** (3-4 hours)

   - Create WebSocket hub in Go
   - Handle client connections
   - Broadcast notifications
   - Add connection management

2. **Implement WebSocket Frontend** (2-3 hours)
   - Create notification service
   - Handle real-time updates
   - Add connection status indicator
   - Test real-time features

## Phase 4: Social Features (Week 4)

### 4.1 Challenges System

**Learning Goals**: Complex data relationships, social features, leaderboards

1. **Complete Challenge Backend** (4-5 hours)

   - Implement challenge CRUD operations
   - Add challenge membership logic
   - Create leaderboard calculations
   - Add progress tracking

2. **Complete Challenge Frontend** (4-5 hours)

   - Create challenge listing page
   - Implement challenge creation form
   - Add leaderboard display
   - Create challenge detail page

3. **Add Notifications** (2-3 hours)
   - Implement notification system
   - Add challenge invitations
   - Create achievement notifications
   - Add notification UI

### 4.2 Testing & Polish

**Learning Goals**: Testing, deployment, performance optimization

1. **Add Unit Tests** (3-4 hours)

   - Write Go unit tests for models and handlers
   - Add React component tests
   - Test API integration
   - Add test coverage reporting

2. **Add Integration Tests** (2-3 hours)

   - Test complete user workflows
   - Add end-to-end testing
   - Test error scenarios
   - Validate security measures

3. **Performance & Security** (2-3 hours)
   - Add rate limiting
   - Implement input sanitization
   - Add HTTPS configuration
   - Optimize database queries

## Docker Development Setup

Create `docker-compose.yml` in project root:

```yaml
version: "3.8"
services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: habit_tracker
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8080:8080"
    environment:
      DB_HOST: postgres
      DB_PASSWORD: password
    depends_on:
      - postgres
    volumes:
      - ./backend:/app

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules

volumes:
  postgres_data:
```

## Deployment Checklist

Before deploying to production:

- [ ] Add proper logging and monitoring
- [ ] Set up environment-specific configurations
- [ ] Add database backup strategies
- [ ] Implement health checks
- [ ] Add SSL/TLS certificates
- [ ] Set up CI/CD pipeline
- [ ] Add error tracking (e.g., Sentry)
- [ ] Implement database connection pooling
- [ ] Add API rate limiting
- [ ] Set up monitoring dashboards

## Learning Resources

### Go Resources

- [Go by Example](https://gobyexample.com/)
- [Effective Go](https://golang.org/doc/effective_go.html)
- [Go Database/SQL Tutorial](https://go.dev/doc/tutorial/database-access)

### React Resources

- [React Documentation](https://reactjs.org/docs/)
- [React Hook Form](https://react-hook-form.com/)
- [Recharts Documentation](https://recharts.org/)

### PostgreSQL Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [SQL Tutorial](https://www.w3schools.com/sql/)

## Common Issues & Solutions

### Backend Issues

1. **CORS errors**: Ensure CORS middleware is properly configured
2. **Database connection failed**: Check PostgreSQL is running and credentials are correct
3. **JWT validation errors**: Verify JWT secret and token format
4. **Migration errors**: Ensure proper SQL syntax and table dependencies

### Frontend Issues

1. **API calls failing**: Check proxy configuration in package.json
2. **Authentication not persisting**: Verify token storage and retrieval
3. **State not updating**: Check useEffect dependencies and state management
4. **Routing issues**: Ensure React Router is properly configured

### General Development Tips

1. Use browser dev tools for debugging frontend issues
2. Use Go's built-in debugger or print statements for backend debugging
3. Check logs for both frontend (browser console) and backend (terminal)
4. Test API endpoints with Postman or curl before implementing frontend
5. Use database GUI tools (pgAdmin, DBeaver) to inspect data

## Next Steps After Completion

Once you've completed the basic implementation:

1. **Add More Features**:

   - Habit categories and tags
   - Habit reminders and notifications
   - Data export functionality
   - Habit templates and sharing

2. **Improve Performance**:

   - Add caching layer (Redis)
   - Implement database indexing strategies
   - Add image optimization
   - Implement code splitting

3. **Scale the Application**:
   - Add load balancing
   - Implement microservices architecture
   - Add monitoring and alerting
   - Consider cloud deployment (AWS, GCP, Azure)

This project will give you solid experience with modern web development practices using Go and React. Take your time with each phase and don't hesitate to research and learn more about specific topics as you implement them!
