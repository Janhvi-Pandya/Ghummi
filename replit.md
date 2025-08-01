# Ghummi - Cultural Travel Itinerary Generator

## Overview

Ghummi is a taste-based travel itinerary generator powered by **Qloo's Cultural AI** that creates personalized, culturally intelligent travel recommendations. The application analyzes users' cultural preferences (films, music, food, design) and uses Qloo's 3.7+ billion entity cultural knowledge graph to generate custom itineraries that match their aesthetic DNA rather than just popular tourist destinations.

**Core Innovation:** Using Qloo's cultural taste graph to find venues that share aesthetic and cultural alignment with users' movie, music, and lifestyle preferences - creating truly personalized travel experiences beyond traditional tourist recommendations.

## Recent Changes

**August 1, 2025**
- ✅ Enhanced venue cards with high-quality images from Unsplash
- ✅ Added category-specific image collections (cafes, bookstores, galleries, etc.)
- ✅ Implemented intelligent image fallbacks and error handling
- ✅ Integrated real Qloo API calls with curated venue fallbacks
- ✅ Fixed all TypeScript errors and import issues
- ✅ Both OpenAI and Qloo API keys properly configured
- ✅ Added clickable venue images and external link buttons
- ✅ Implemented customizable itinerary days (1-7 days)
- ✅ Enhanced venue cards with hover effects and Google Maps integration
- ✅ Added customizable venues per day (1-7 places)
- ✅ Created full itinerary editing interface with add/remove venues
- ✅ Enhanced location-based recommendations for accuracy
- ✅ Added Google Places API for real venue photos with rating indicators
- ✅ Implemented comprehensive global location support (200+ cities/countries)
- ✅ Added location normalization for spelling variations and common mistakes
- ✅ Created photo source indicators showing "Real Photo" vs "Stock Photo"
- ✅ Built Famous Places feature showing iconic attractions for any destination
- ✅ Added Famous Places page with real photos, ratings, and Google Maps integration
- ✅ Created comprehensive "How it Works" modal explaining the three-API system
- ✅ Added detailed technology breakdown (OpenAI + Qloo + Google Places)
- ✅ Removed redundant information and streamlined landing page content
- ✅ Rebranded from "TailorTrip" to "Ghummi" with calligraphic styling
- ✅ Added cute travel mascot logo throughout the app (header, footer, modal)
- ✅ Created comprehensive Examples section with real use cases
- ✅ Added "Wes Anderson Enthusiast" and "Indie Culture Explorer" example personas
- ✅ Streamlined navigation with modal-based "How it Works" popup
- ✅ Updated venue cards to show "Image Not Available" instead of stock photos
- ✅ Removed slow modify itinerary feature (100+ second response times)
- ✅ Replaced Famous Places with "Coming Soon" message due to API complexity
- ✅ Fixed all syntax errors and restored full app functionality
- ✅ Fixed trip length and places per day controls to properly support 1-7 range
- ✅ Updated server-side validation for proper 1-7 day and 1-7 places per day enforcement
- ✅ Updated AI assistant branding throughout from TailorTrip to Ghummi
- ✅ Removed text export option and simplified PDF export for functional use
- ✅ Created simple, clean PDF export focused on saving info and working Google Maps links
- ✅ Added comprehensive About, Contact, Privacy Policy, and Terms of Service pages
- ✅ Updated navigation by removing About/Help from header, organized footer with proper working links
- ✅ Created professional README.md for GitHub repository with comprehensive project documentation
- ✅ Added proper contact email (pandyajanhvi00@gmail.com) throughout help sections
- ✅ Added share functionality with Web Share API and clipboard fallback
- ✅ Fixed venue count accuracy to match exact user requirements (4 places = exactly 4 places)
- ✅ Improved AI prompting for precise venue distribution across time periods
- ✅ Added meaningful code comments following software development best practices
- ✅ Rebranded from "Ghhumi" to "Ghummi" throughout entire codebase
- ✅ Fixed all external links and share URLs to use consistent "ghummi" branding
- ✅ Updated all legal documents, navigation, and footer references to "Ghummi"
- ✅ Replaced specific taste examples with four descriptive app words: Cultural, Personalized, Intelligent, Discovery
- ✅ Fixed all remaining branding in Examples section, How it Works modal, and PDF generation
- ✅ Ensured 100% consistent "Ghummi" branding across all user-facing content

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for itinerary generation and chat
- **Development**: Hot reload with custom Vite integration
- **Error Handling**: Centralized error middleware with structured responses

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Connection**: Neon Database serverless connection
- **Schema**: Type-safe database operations with Drizzle
- **Migrations**: Automated schema management via drizzle-kit
- **Development Storage**: In-memory storage implementation for rapid prototyping

## Key Components

### AI Integration Services (Qloo-Powered Cultural Intelligence)
- **Qloo Cultural AI**: Primary engine using 3.7+ billion cultural entities to map taste correlations across entertainment, dining, and lifestyle
- **OpenAI Service**: GPT-4o for natural language processing and taste profile extraction  
- **Google Places API**: Real venue photos and ratings for visual verification
- **Workflow**: User input → OpenAI taste analysis → Qloo cultural mapping → Google photo enhancement → itinerary assembly

**Qloo's Role**: The cultural brain that transforms movie/music preferences into venue recommendations by understanding aesthetic DNA connections (e.g., Wes Anderson films → minimalist cafes with similar visual sensibilities)

### Core Features
- **Taste Profile Analysis**: Natural language processing of user preferences
- **Cultural Venue Matching**: Cross-domain recommendations (restaurants, bookstores, cafes, galleries)
- **Interactive Chat**: Conversational itinerary modifications
- **Customizable Duration**: User-selectable trip length (1-7 days)
- **Clickable Venue Links**: Direct integration with Google Maps for venue information
- **Multi-day Planning**: Organized by neighborhood to reduce travel fatigue
- **Famous Places Discovery**: Dedicated page showing iconic attractions and landmarks
- **Responsive Design**: Mobile-first UI with progressive enhancement

### UI Components
- **Form Interface**: Multi-step taste profile collection
- **Processing States**: Visual feedback during AI generation
- **Itinerary Display**: Day-by-day venue cards with cultural explanations
- **Chat Interface**: Real-time modifications and suggestions
- **Venue Cards**: Rich media with high-quality images and cultural alignment explanations
- **Image Integration**: Category-specific venue images with intelligent fallbacks

## Data Flow

1. **Input Collection**: User describes preferences in natural language
2. **Taste Analysis**: OpenAI extracts cultural themes and aesthetic preferences
3. **Cultural Mapping**: Qloo API finds venues with similar cultural DNA
4. **Itinerary Generation**: AI assembles venues into logical multi-day plans
5. **Interactive Refinement**: Users can chat to modify recommendations
6. **Persistence**: Itineraries and chat history stored for session continuity

## External Dependencies

### AI Services
- **OpenAI GPT-4o**: Natural language understanding and generation
- **Qloo API**: Cultural taste graph and venue recommendations
- **Environment Variables**: API keys managed through secure environment configuration

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL for production
- **Drizzle ORM**: Type-safe database operations and migrations
- **Node.js**: Server runtime with Express framework

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling framework
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite development server with Express API proxy
- **Type Safety**: Shared TypeScript schemas between client and server
- **Error Overlay**: Runtime error reporting in development
- **Path Aliases**: Simplified imports with @ and @shared prefixes

### Production Build
- **Client**: Vite builds optimized React bundle to `dist/public`
- **Server**: esbuild compiles TypeScript server to `dist/index.js`
- **Static Serving**: Express serves built client files in production
- **Environment**: Production mode enables optimizations and disables dev tools

### Database Management
- **Schema Evolution**: Drizzle migrations track database changes
- **Type Generation**: Automatic TypeScript types from database schema
- **Connection Pooling**: Neon serverless handles connection management
- **Development**: In-memory storage allows rapid iteration without database setup