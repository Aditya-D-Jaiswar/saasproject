# SaaSify Landing Page Application

## Overview

This is a modern SaaS landing page application built with React, TypeScript, and Node.js. It features a complete marketing website with hero section, features showcase, pricing plans, testimonials, and FAQ. The application is designed as a full-stack solution with a clean separation between frontend and backend components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom design system
- **Component Library**: Radix UI primitives with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: PostgreSQL-based sessions with connect-pg-simple

### Design System
- **UI Framework**: shadcn/ui with "new-york" style
- **Color Scheme**: Neutral base with custom CSS variables
- **Typography**: Inter font family
- **Icons**: Lucide React icons
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## Key Components

### Frontend Structure
- **Landing Page Sections**: Navigation, Hero, Features, Pricing, Testimonials, FAQ, Footer
- **Component Library**: 30+ reusable UI components (buttons, cards, dialogs, etc.)
- **Hooks**: Custom hooks for mobile detection and toast notifications
- **Utilities**: Tailwind class merging and form validation helpers

### Backend Structure
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **User Management**: Basic user schema with username/password authentication
- **Route Registration**: Centralized route management system
- **Development Server**: Integrated Vite development server with HMR

### Database Schema
- **Users Table**: ID (UUID), username (unique), password (text)
- **Schema Validation**: Zod schemas for type-safe data validation
- **ORM**: Drizzle ORM with PostgreSQL dialect

## Data Flow

### Frontend to Backend
1. React components use TanStack Query for data fetching
2. API requests go through centralized request helper with error handling
3. Authentication handled via HTTP-only cookies
4. Form data validated on both client and server

### Database Operations
1. Drizzle ORM provides type-safe database operations
2. Schema migrations managed through drizzle-kit
3. Connection pooling through Neon's serverless driver
4. Environment-based configuration for database URL

### Development Workflow
1. Vite handles frontend bundling and HMR
2. Express server serves API routes and static files
3. TypeScript compilation with shared types between frontend/backend
4. Database schema changes pushed via `db:push` command

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TanStack Query
- **Node.js Backend**: Express.js, TypeScript runtime (tsx)
- **Database**: Drizzle ORM, Neon Database driver, PostgreSQL session store

### UI and Styling
- **Component Library**: 25+ Radix UI primitive components
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Icons**: Lucide React icon library
- **Utilities**: clsx, tailwind-merge for class management

### Development Tools
- **Build Tools**: Vite, esbuild for production builds
- **TypeScript**: Strict type checking with path mapping
- **Database Tools**: Drizzle Kit for migrations and schema management

### Replit-Specific Integrations
- **Development**: Vite runtime error overlay for Replit
- **Cartographer**: Development environment integration
- **Banner**: Replit development banner for external access

## Deployment Strategy

### Production Build Process
1. **Frontend**: Vite builds optimized React bundle to `dist/public`
2. **Backend**: esbuild bundles Express server to `dist/index.js`
3. **Static Assets**: Frontend build output served by Express in production
4. **Environment**: NODE_ENV controls development vs production behavior

### Database Deployment
1. **Environment Variables**: DATABASE_URL must be configured
2. **Schema Management**: Drizzle migrations applied via `db:push`
3. **Connection**: Neon serverless driver handles connection pooling
4. **Sessions**: PostgreSQL-backed session storage for production scalability

### Development vs Production
- **Development**: Vite dev server with HMR, in-memory storage fallback
- **Production**: Static file serving, database-backed storage, optimized bundles
- **Error Handling**: Comprehensive error boundaries and API error responses
- **Logging**: Request/response logging with performance metrics

The application is designed to be easily deployable on platforms like Replit, Vercel, or traditional hosting providers with minimal configuration changes.