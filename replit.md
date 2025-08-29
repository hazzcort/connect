# Overview

This is a static web application designed as a "Blockchain Rectification" service. The application appears to be a frontend-only solution that guides users through a 5-step process: opening the website, selecting issue type, selecting wallet type, importing necessary information, and proceeding with the rectification. The application integrates a cryptocurrency price widget and uses modern web technologies for a responsive user interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Static Site Architecture**: Single-page application (SPA) built with vanilla JavaScript and served as static files
- **Module System**: Uses ES6 modules with a bundled JavaScript file (`index.1b14ae06.js`) indicating a build process
- **CSS Architecture**: Modular CSS approach with separate files for different concerns:
  - `index.css` for main styling
  - `inter.css` for Inter font family integration
  - `stmicons.css` for custom icon fonts
- **Font Strategy**: Preloads Inter variable fonts for performance optimization with fallback font stack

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