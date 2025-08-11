# Overview

This is a Czech automotive service website (Autoservis Vaško) built as a modern full-stack web application. The application serves as a professional website for an auto repair shop, featuring service listings, customer reviews, contact forms, and business information. It's designed to help the auto service establish an online presence and facilitate customer inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using **React 18** with **TypeScript** in a modern single-page application architecture:

- **Component Framework**: React with functional components and hooks
- **Routing**: Wouter for client-side routing (lightweight React Router alternative)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

The application follows a component-based architecture with clear separation between pages, reusable components, and UI primitives. The design system uses a consistent color palette and typography defined through CSS custom properties.

## Backend Architecture

The backend is built with **Express.js** and follows a minimal REST API structure:

- **Server Framework**: Express.js with TypeScript
- **Architecture Pattern**: Simple MVC-like structure with routes and storage abstraction
- **Development Setup**: Custom Vite integration for SSR-like development experience
- **Storage Interface**: Abstract storage interface with in-memory implementation (easily replaceable with database)

The server is designed to serve both the API endpoints and static frontend assets, with middleware for request logging and error handling.

## Data Storage

The application is configured to use **PostgreSQL** with **Drizzle ORM**:

- **Database**: PostgreSQL (configured but not yet fully implemented)
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Migrations**: Drizzle Kit for database migrations
- **Current State**: Memory storage implementation as placeholder, easily switchable to database
- **Schema**: Contact form submissions with fields for customer information and service requests

The database schema is defined in TypeScript with Zod validation, ensuring type safety from database to frontend.

## External Dependencies

- **Database Hosting**: Neon PostgreSQL (serverless PostgreSQL platform)
- **UI Components**: Radix UI for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Form Handling**: React Hook Form with Zod resolvers for type-safe form validation
- **Development Tools**: 
  - Replit-specific development plugins
  - ESBuild for server bundling
  - PostCSS with Autoprefixer for CSS processing

The application is structured to be easily deployable on various platforms, with environment-based configuration for database connections and development/production modes.