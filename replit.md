# Birthday Invitation Application

## Overview

This is a full-stack web application for birthday invitations with RSVP functionality. The application features a beautiful, themed birthday invitation page where guests can submit their RSVP responses. It's built with a modern tech stack including React, Express, TypeScript, and uses PostgreSQL with Drizzle ORM for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

- **Frontend**: React SPA with TypeScript, styled with Tailwind CSS and shadcn/ui components
- **Backend**: Express.js REST API with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Shared Code**: Common schemas and types shared between frontend and backend

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom birthday theme colors (burgundy, cream, rose gold, warm gold)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript (ESM modules)
- **Database**: PostgreSQL with Drizzle ORM (configured for Neon serverless)
- **Validation**: Zod schemas for request/response validation
- **Storage**: DatabaseStorage implementation using PostgreSQL for data persistence
- **API**: RESTful endpoints for RSVP operations

### Database Schema
Two main tables:
- **users**: Basic user authentication (id, username, password)
- **rsvps**: Event RSVP data (id, name, email, phone, guests, message, createdAt)

## Data Flow

1. **RSVP Submission**: Users fill out the invitation form on the frontend
2. **Validation**: Form data is validated using Zod schemas on both client and server
3. **API Request**: Validated data is sent to `/api/rsvps` endpoint
4. **Storage**: Server stores RSVP in database via Drizzle ORM
5. **Response**: Success/error feedback is displayed to the user via toast notifications

### Key API Endpoints
- `POST /api/rsvps` - Create new RSVP (with duplicate email validation)
- `GET /api/rsvps` - Get all RSVPs (admin functionality)
- `GET /api/rsvps/check/:email` - Check if email already has RSVP

## External Dependencies

### Key Libraries
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm**: Type-safe SQL toolkit and ORM
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight routing library
- **@radix-ui/***: Headless UI component primitives
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **Tailwind CSS**: Utility-first CSS framework
- **ESBuild**: Fast JavaScript bundler for production builds

## Deployment Strategy

The application is configured for deployment with:

1. **Build Process**: 
   - Frontend built with Vite to `dist/public`
   - Backend bundled with ESBuild to `dist/index.js`

2. **Production Setup**:
   - Single Node.js server serving both API and static files
   - PostgreSQL database (configured for Neon serverless)
   - Environment variables for database connection

3. **Development**:
   - Vite dev server with HMR for frontend development
   - Express server with TypeScript compilation via tsx
   - In-memory storage fallback for local development

The architecture supports both development and production environments, with the storage layer abstracting between in-memory (development) and PostgreSQL (production) implementations.

## Recent Changes

### July 31, 2025
- **Gift Registry Feature**: Added comprehensive gift registry system with database persistence
  - Created gift registry page (/gifts) with purchase tracking functionality
  - Added admin interface for managing gift items (add/delete operations)
  - Implemented PostgreSQL schema for gift_items table with categories and priority levels
  - Added gift registry link to main invitation page
  - Created sample gift items across multiple categories (Books, Fashion, Health, etc.)
- **Address Update**: Changed venue to "17, Church Street, Ofada Town, Mowe, Ogun State, Nigeria"