# Educational Rating Platform

## Overview

This is a public educational rating platform for the Almaty region of Kazakhstan, allowing users to rate and review teachers and educational institutions without registration. The platform supports both schools and universities across districts and cities, featuring a clean, Material Design-inspired interface with Russian language support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript
- Vite as build tool and dev server
- Wouter for client-side routing
- TanStack Query (React Query) for server state management
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for styling with custom design system

**Design System:**
- Material Design principles with educational platform influences (RateMyProfessors, Yelp)
- Custom color palette supporting light/dark themes
- Trust blue primary color (220 90% 50%) for educational authority
- Inter font family for typography
- Rating-based color coding (green for excellent, red for poor)

**Key Features:**
- Anonymous review submission (no authentication required)
- Teacher and institution search with filtering
- Star ratings (1-5) with difficulty and grade received metrics
- Rating distribution visualization
- Responsive design with mobile support
- Theme toggle (light/dark mode)

### Backend Architecture

**Technology Stack:**
- Express.js server with TypeScript
- RESTful API architecture
- Hot module replacement in development via Vite middleware

**API Endpoints:**
- `GET /api/institutions` - Fetch all institutions
- `POST /api/institutions` - Create new institution
- `GET /api/teachers` - Fetch all teachers with stats
- `GET /api/teachers/:id` - Fetch specific teacher with stats
- `POST /api/teachers` - Create new teacher
- `GET /api/reviews/:teacherId` - Fetch reviews for a teacher
- `POST /api/reviews` - Create new review

**Data Models:**
- **Institutions**: Educational facilities (schools/universities) with location (district/city) and type
- **Teachers**: Associated with institutions, includes full name and subject
- **Reviews**: Ratings (1-5), difficulty (1-5), grade received (2-5), and text comments

**Validation:**
- Zod schemas for runtime validation
- Drizzle-zod integration for type-safe database operations

### Data Storage

**Database:**
- PostgreSQL via Neon serverless
- Drizzle ORM for type-safe database queries
- WebSocket connection pooling for serverless environment

**Schema Design:**
- UUID primary keys generated via `gen_random_uuid()`
- Foreign key relationships: teachers → institutions, reviews → teachers
- Timestamps for created_at tracking
- Computed statistics (average ratings, review counts) via aggregation queries

**Data Relationships:**
- One-to-many: institutions → teachers
- One-to-many: teachers → reviews
- Drizzle relations for type-safe joins

### External Dependencies

**Core Services:**
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support
- **Drizzle Kit**: Database migration and schema management tool

**UI Libraries:**
- **Radix UI**: Headless component primitives (dialogs, popovers, select, etc.)
- **shadcn/ui**: Pre-built component implementations
- **Lucide React**: Icon library

**Development Tools:**
- **Replit**: Development environment with custom plugins (cartographer, dev banner, runtime error overlay)
- **tsx**: TypeScript execution for development server
- **esbuild**: Production bundling for server code

**Validation & Forms:**
- **Zod**: Schema validation
- **React Hook Form**: Form state management with Zod resolver
- **@hookform/resolvers**: Integration layer

**Utilities:**
- **date-fns**: Date formatting with Russian locale support
- **class-variance-authority**: Type-safe component variants
- **clsx/tailwind-merge**: Conditional className utilities

**Deployment:**
- Static client files served from `dist/public`
- Server bundle in `dist/index.js`
- Environment variable `DATABASE_URL` required for database connection