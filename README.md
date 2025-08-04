# Dessert Shop - Product List with Cart

A modern, responsive dessert shop application built with Next.js, TypeScript, and Tailwind CSS. This application features a product list with a functional shopping cart that persists data in local storage.

## Features

- **Product List**: Display desserts in a responsive grid layout
- **Shopping Cart**: Add, remove, and update quantities of items
- **Local Storage Persistence**: Cart selections are saved and restored on page reload
- **Order Confirmation**: Complete order flow with confirmation modal
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, beautiful interface with hover effects and smooth transitions

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Red Hat Text Font** - Google Fonts integration

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with font configuration
│   └── page.tsx        # Main page component
├── components/
│   ├── ProductCard.tsx # Individual product card component
│   └── Cart.tsx        # Shopping cart component
├── lib/
│   └── cart.ts         # Cart utility functions with localStorage
└── types/
    └── index.ts        # TypeScript type definitions
```

## Cart Functionality

The cart system includes:

- **Add to Cart**: Click "Add to Cart" button on any product
- **Quantity Controls**: Use +/- buttons to adjust quantities
- **Remove Items**: Click the X button to remove items
- **Order Total**: Automatic calculation of total price
- **Order Confirmation**: Complete order flow with success message
- **Start New Order**: Reset cart and start fresh

## Data Source

Products are loaded from `data.json` which includes:

- Product images (thumbnail, mobile, tablet, desktop)
- Product names and categories
- Pricing information

## Styling

The application uses a custom color palette based on the Frontend Mentor design:

- Rose color variants for primary elements
- Responsive grid layouts
- Hover effects and smooth transitions
- Mobile-first responsive design

## Local Storage

Cart data is automatically saved to localStorage and restored when the page is reloaded, ensuring a seamless user experience.

## Development

- **Hot Reload**: Changes are reflected immediately in development
- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code quality and consistency
- **Tailwind**: Rapid UI development with utility classes
