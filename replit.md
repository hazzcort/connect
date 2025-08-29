# Overview

This is a full-stack web application designed as a "Blockchain Rectification" service with integrated Replit Auth. The application guides users through a 5-step process: opening the website, selecting issue type, selecting wallet type, importing necessary information, and proceeding with the rectification. The application features user authentication, a cryptocurrency price widget, and uses modern web technologies for a responsive user interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Full-Stack Architecture
- **Frontend**: Single-page application (SPA) built with Vue.js and served as static files on port 5000
- **Backend**: Express.js authentication server running on port 3001
- **Authentication**: Replit Auth integration with user session management
- **Database**: In-memory user storage (users and sessions)

## Frontend Architecture
- **Static Site Architecture**: Vue.js SPA with bundled JavaScript file (`index.1b14ae06.js`)
- **Module System**: Uses ES6 modules with build process
- **CSS Architecture**: Modular CSS approach with separate files for different concerns:
  - `index.css` for main styling
  - `inter.css` for Inter font family integration
  - `stmicons.css` for custom icon fonts
- **Font Strategy**: Preloads Inter variable fonts for performance optimization with fallback font stack
- **Authentication UI**: Fixed positioning auth bar with login/logout functionality

## Backend Architecture
- **Authentication Server**: Express.js server (`auth-server.js`) handling user authentication
- **API Endpoints**: 
  - `GET /api/auth/user` - Get current user information
  - `POST /api/auth/login` - User login
  - `POST /api/auth/logout` - User logout
- **Session Management**: UUID-based token system with in-memory storage
- **CORS Configuration**: Configured for cross-origin requests from frontend

## Asset Management
- **Font Loading**: Strategic font preloading using `rel="preload"` for critical web fonts
- **Icon System**: Custom icon font (`stm`) for UI elements with CSS classes for easy implementation
- **Build Process**: Evidence of bundling/minification process based on hashed filenames

## UI/UX Design Patterns
- **Sticky Navigation**: Top-level sticky positioning for persistent UI elements
- **Responsive Design**: Viewport meta tag and CSS structure suggest mobile-first responsive approach
- **Dark Theme**: Dark color scheme implementation for modern UI aesthetics

## Performance Optimization
- **Font Display Strategy**: Uses `font-display: swap` for better loading performance
- **Resource Hints**: Preload directives for critical resources
- **Cross-Origin Optimization**: Proper crossorigin attributes for font loading

# External Dependencies

## Third-Party Widgets
- **CoinLib Widget**: Integrated cryptocurrency price ticker (widget.coinlib.io)
  - Horizontal v2 theme with dark styling
  - Real-time price data display
  - Configurable for specific coin preferences

## Font Services
- **Inter Font Family**: Self-hosted variable fonts for typography
  - Roman and Italic variants
  - Weight range 100-900 for design flexibility

## Browser APIs
- **Standard Web APIs**: Relies on modern browser features for module loading and font display
- **iframe Integration**: Uses iframe for secure third-party widget embedding

## Development Dependencies
- **Build Tooling**: Evidence of bundling/minification process (likely Vite, Webpack, or similar)
- **CSS Processing**: Processed stylesheets with optimization