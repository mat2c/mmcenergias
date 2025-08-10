# MMC Energías - Renewable Energy & IT Solutions

## Overview

MMC Energías is a Spanish renewable energy and IT solutions company website built as a full-stack application. The system showcases the company's services in solar energy, wind energy, smart grid solutions, and IT infrastructure. It features a modern, responsive frontend with sections for services, projects portfolio, and contact functionality. The backend provides REST APIs for project management and contact form submissions, with data persistence for scalability.

## User Preferences

Preferred communication style: Simple, everyday language.
Contact email: info@mmcenergias.com (needs configuration)
Contact phone: +34 644 43 36 00
Business location: Alcoy, Alicante (03803)
Operating areas: Alicante and province
Professional profile emphasis: Electrical installations certification, avoid pressure-related mentions
Deployment preference: Self-hosted on Proxmox server instead of paid Replit deployments
Files prepared for Proxmox deployment: Dockerfile, nginx.conf, deploy scripts, documentation

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/UI components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for brand colors (energy-green, tech-blue)
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful APIs for projects and contact management
- **Middleware**: Custom logging, JSON parsing, error handling
- **Development**: Hot reload with Vite integration in development mode

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured for Neon database)
- **Schema**: Two main entities - projects and contact messages
- **Validation**: Zod schemas for runtime type checking and validation
- **Migrations**: Drizzle Kit for database schema management

### Storage Strategy
- **Development**: In-memory storage with sample data for rapid prototyping
- **Production**: PostgreSQL database with connection pooling
- **Data Models**: 
  - Projects: renewable energy and IT infrastructure projects with categorization
  - Contact Messages: customer inquiry forms with service selection

### Component Architecture
- **Design System**: Consistent component library with shadcn/ui
- **Layout**: Section-based single-page application (SPA)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Radix UI ensures ARIA compliance and keyboard navigation

### Build & Deployment
- **Client Build**: Vite with React plugin for optimized production builds
- **Server Build**: esbuild for Node.js bundle compilation
- **Asset Management**: Static file serving with path resolution aliases
- **Environment**: Development/production configuration with environment variables

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing for React applications
- **react-hook-form**: Form state management with validation

### UI Component Libraries
- **@radix-ui/***: Headless UI primitives for accessibility and functionality
- **shadcn/ui**: Pre-built component system with consistent styling
- **lucide-react**: Icon library for modern iconography

### Database & ORM
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-zod**: Integration between Drizzle schema and Zod validation

### Styling & Design
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit integration for development environment

### Form Validation
- **zod**: Runtime type validation and schema definition
- **@hookform/resolvers**: React Hook Form integration with Zod

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation for database records