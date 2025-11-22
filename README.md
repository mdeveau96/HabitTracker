# Habit Tracker - Learning Project

A full-stack habit tracking application with social challenges.

## Tech Stack

- **Backend**: Go with Chi router, PostgreSQL, JWT auth
- **Frontend**: React with hooks, React Router, Chart.js
- **Real-time**: WebSockets for notifications

## Project Structure

```
habit-tracker/
├── backend/
│   ├── cmd/server/          # Main application entry
│   ├── internal/
│   │   ├── auth/           # JWT and authentication logic
│   │   ├── handlers/       # HTTP route handlers
│   │   ├── models/         # Data models and database operations
│   │   └── database/       # Database connection and utilities
│   ├── migrations/         # Database schema migrations
│   └── go.mod
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page-level components
│   │   ├── hooks/          # Custom React hooks
│   │   └── services/       # API client and utilities
│   └── package.json
└── docker-compose.yml      # Local development setup
```

## Learning Objectives

### Backend (Go)

- [ ] HTTP server setup with Chi router
- [ ] PostgreSQL integration with database/sql
- [ ] JWT authentication and middleware
- [ ] RESTful API design
- [ ] Database migrations
- [ ] Background jobs (streak calculation)
- [ ] WebSocket implementation
- [ ] Unit and integration testing
- [ ] Error handling and logging
- [ ] Database transactions

### Frontend (React)

- [ ] React hooks (useState, useEffect, useContext)
- [ ] Custom hooks for API integration
- [ ] Form handling and validation
- [ ] Client-side routing with React Router
- [ ] State management with Context API
- [ ] Real-time updates with WebSockets
- [ ] Data visualization with charts
- [ ] Component testing
- [ ] Responsive design
- [ ] Authentication flow

## Getting Started

See `IMPLEMENTATION_GUIDE.md` for step-by-step instructions to build this project.
