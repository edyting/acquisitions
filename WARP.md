# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Running the Application

- `npm run dev` - Start development server with Node.js watch mode (port 3000)
- `npm run dev:docker` - Start development environment with Neon Local database
- `npm run prod:docker` - Start production environment with Docker

### Database Operations

- `npm run db:generate` - Generate Drizzle database migrations
- `npm run db:migrate` - Apply database migrations
- `npm run db:studio` - Open Drizzle Studio for database management

### Code Quality

- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting without changes

### Docker Development

- Development: Uses Neon Local proxy on port 5432 with hot reload
- Production: Connects to Neon Cloud database directly
- Health checks available at `/health` endpoint

## Architecture Overview

This is a Node.js Express API using modern ES modules with path mapping imports. The application follows a clean architecture pattern with clear separation of concerns.

### Core Stack

- **Runtime**: Node.js 22 with ES modules
- **Framework**: Express.js 5
- **Database**: PostgreSQL via Neon (serverless) with Drizzle ORM
- **Security**: Arcjet for rate limiting, bot detection, and attack protection
- **Authentication**: JWT tokens with bcrypt password hashing
- **Validation**: Zod schemas
- **Logging**: Winston with structured JSON logging

### Path Mapping System

Uses Node.js import maps for clean imports:

- `#config/*` → `./src/config/*`
- `#controllers/*` → `./src/controllers/*`
- `#middleware/*` → `./src/middleware/*`
- `#models/*` → `./src/models/*`
- `#routes/*` → `./src/routes/*`
- `#services/*` → `./src/utils/*` (Note: maps to utils, not services)
- `#validations/*` → `./src/validations/*`
- `#utils/*` → `./src/utils/*`

### Directory Structure

- `src/controllers/` - Request handlers and business logic
- `src/routes/` - Express route definitions
- `src/services/` - Business logic and data access
- `src/utils/` - Utility functions (cookies, JWT, formatting)
- `src/models/` - Drizzle ORM schema definitions
- `src/middleware/` - Express middleware (security, etc.)
- `src/config/` - Configuration modules (database, logger, Arcjet)
- `src/validations/` - Zod schema validations

### Database Architecture

- Uses Drizzle ORM with PostgreSQL
- Models defined with pgTable schema
- Neon Local for development (ephemeral branches)
- Neon Cloud for production
- Automatic migration support

### Security Layer

- Arcjet middleware provides rate limiting, bot detection, and shield protection
- Role-based rate limiting (admin/user/guest)
- JWT authentication with secure cookie storage
- Helmet for security headers

### API Structure

- Base API endpoint: `/api`
- Authentication routes: `/api/auth` (sign-up, sign-in, sign-out)
- User management: `/api/users`
- Health check: `/health`
- Centralized error handling with friendly database error messages

### Development Environment

- Hot reload in development mode
- Structured logging with Winston (console in dev, files in prod)
- Docker Compose for local development with Neon Local
- Environment-specific configurations (.env.development, .env.production)
