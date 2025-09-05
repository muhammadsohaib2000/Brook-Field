# BrookField - Real Estate Property Showcase

## Project Overview
BrookField is a modern web application designed to showcase real estate properties, specifically focusing on new home constructions and floor plans. The platform provides an intuitive interface for potential homebuyers to explore available properties, view floor plans, filter options based on preferences, and request information about specific homes.

## Tech Stack

### Frontend Framework
- **Next.js 15.1.7** - React framework with server-side rendering capabilities
- **React 19.0.0** - JavaScript library for building user interfaces
- **TypeScript** - Strongly typed programming language that builds on JavaScript

### Styling
- **Tailwind CSS 3.4.1** - Utility-first CSS framework for rapid UI development
- **Custom Sofia-Pro Fonts** - Custom web fonts for consistent typography
- **Responsive Design** - Custom breakpoints for various screen sizes (xs, sm, md, lg, xl, 2xl, 3xl)

### UI Components
- **React Icons 5.5.0** - Icon library for React applications
- **Next.js Image Component** - For optimized image loading and rendering

### Development Tools
- **ESLint 9** - JavaScript/TypeScript linter
- **PostCSS 8** - Tool for transforming CSS with JavaScript
- **TurboRepo** - Optimization for Next.js development with `--turbopack` flag

## Core Features

### Property Showcase
- Property listings with detailed information (size, bedrooms, bathrooms, price)
- Visual gallery of property images
- Quick Move-In and Floor Plans tabs for different property categories

### Property Filtering
- Filter properties by collection, price range, beds & baths, home type, square footage
- Advanced filtering options via popup modal
- Sort functionality for property listings

### Interactive UI
- Responsive navigation with hamburger menu for mobile devices
- Interactive tabs for switching between Quick Move-In and Floor Plans
- Detailed property popups with image galleries
- Community information with expandable sections

### User Experience
- Intuitive search functionality with location-based search
- Contact options for requesting information
- Responsive design that works across all device sizes

## Project Structure
- `/app` - Next.js app router configuration and main page components
- `/components` - Reusable React components (Header, PlanArea, DetailPlanPopup, etc.)
- `/public` - Static assets including images, SVGs, and web fonts
- `/public/images` - Property images, logos, and UI elements
- `/public/webfonts` - Custom Sofia-Pro font files

## Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Build and Deployment

To build the application for production:

```bash
npm run build
# or
yarn build
```

To start the production server:

```bash
npm run start
# or
yarn start
```

The application is optimized for deployment on Vercel, but can be deployed to any hosting platform that supports Next.js applications.
