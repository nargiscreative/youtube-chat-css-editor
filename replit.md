# OBS YouTube Chat CSS Editor

## Overview

This is a web-based CSS editor specifically designed for customizing YouTube chat overlays in OBS Studio. The application provides a split-screen interface with a Monaco code editor on one side and a real-time chat preview on the other, allowing streamers to design and test their chat overlays before applying them to their streams. The tool includes pre-built templates, CSS validation, import/export functionality, and comprehensive OBS integration guides.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development practices
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable interface elements
- **Styling**: Tailwind CSS with custom CSS variables for theming, following a dark-first design approach optimized for streaming environments
- **State Management**: React hooks for local state, TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Code Editor**: Monaco Editor (VS Code editor) with CSS syntax highlighting and validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Development Server**: Vite for fast development with hot module replacement
- **Static Serving**: Express serves the built React application in production

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Session Storage**: Connect-pg-simple for PostgreSQL-backed session storage
- **Schema**: User management with username/password authentication

### Component Design System
- **Split Layout**: Resizable panels using react-split for editor/preview interface
- **Monaco Integration**: @monaco-editor/react for professional code editing experience
- **Chat Simulation**: Custom components that replicate YouTube chat message structure and styling
- **Template System**: Pre-built CSS templates categorized by style (modern, classic, minimal, gaming, colorful)

### CSS Processing and Validation
- **Real-time Validation**: Custom CSS parser that validates syntax, checks for common errors, and provides suggestions
- **Live Preview**: Instant application of CSS changes to simulated chat messages
- **Template Engine**: Structured template system with metadata for easy categorization and application

### File Management
- **Import/Export**: File system integration using file-saver for downloading CSS files
- **Local Storage**: Browser storage for auto-saving work and user preferences
- **Asset Handling**: Vite-based asset processing with path aliases for clean imports

## External Dependencies

### Core Libraries
- **React Ecosystem**: React 18+ with TypeScript, React Router (Wouter), TanStack Query for data fetching
- **UI Framework**: Radix UI primitives with Shadcn/ui component library, Tailwind CSS for styling
- **Code Editor**: Monaco Editor for professional CSS editing experience
- **Database**: PostgreSQL with Drizzle ORM, Neon Database for serverless hosting

### Development Tools
- **Build System**: Vite for development and production builds with TypeScript support
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer
- **Code Quality**: TypeScript compiler with strict configuration
- **Replit Integration**: Custom Vite plugins for Replit development environment

### External Services
- **Font Loading**: Google Fonts integration for typography (Inter, JetBrains Mono, custom fonts)
- **File Operations**: Browser File API for import/export functionality
- **Session Management**: Express sessions with PostgreSQL storage backend

### Styling and Design
- **Color System**: CSS custom properties with HSL values for consistent theming
- **Typography**: Font loading from Google Fonts with fallbacks
- **Icons**: Lucide React for consistent iconography
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints