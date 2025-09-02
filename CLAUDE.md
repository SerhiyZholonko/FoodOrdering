# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

### Expo React Native Development

This is a React Native Expo project using file-based routing with TypeScript:

```bash
# Install dependencies
npm install

# Start development server (choose platform after)
npm start

# Run on specific platforms
npm run ios        # iOS simulator
npm run android    # Android emulator  
npm run web        # Web browser (expo start --web)

# Run tests with watch mode
npm test

# Clean and reset Metro bundler cache
npx expo start --clear

# Development server options
npx expo start --tunnel      # Use tunnel for device testing
npx expo start --localhost   # Local network only
npx expo start --offline     # Offline mode

# Fix dependency versions
npx expo install --fix
```

## High-Level Architecture

### Project Structure
Food Ordering app built with Expo Router featuring file-based navigation:

**Navigation Architecture:**
- `src/app/_layout.tsx` - Root layout with theme provider, font loading, and splash screen management
- `src/app/(tabs)/_layout.tsx` - Tab navigation with FontAwesome icons and theme integration
- `src/app/(tabs)/index.tsx` - Main menu screen displaying product grid
- `src/app/(tabs)/two.tsx` - Second tab screen
- `src/app/modal.tsx` - Modal presentation screen
- `src/app/+not-found.tsx` - 404 error handling

**Type System (`src/types.ts`):**
- Complete food ordering domain models: Product, PizzaSize, CartItem, Order, OrderItem, OrderStatus, Profile
- Order status workflow: 'New' → 'Cooking' → 'Delivering' → 'Delivered'
- Cart management with product relations, sizes, and quantities

**Component Architecture:**
- `src/components/Themed.tsx` - Automatic dark/light theme components  
- `src/components/ProductListItem.tsx` - Pizza product display with images, names, prices
- Cross-platform utility hooks: `useColorScheme`, `useClientOnlyValue`
- Path aliases configured: `@/*`, `@components/*`, `@assets/*`

**Data Layer:**
- `assets/data/products.ts` - Static pizza menu (10 items with AWS S3 images)
- Products use external images from notjustdev-dummy.s3.us-east-2.amazonaws.com

### Key Technologies & Configuration
- **React Native 0.79.5** with **React 19.0.0** 
- **Expo Router ~5.1.5** with experimental typed routes (`typedRoutes: true`)
- **Expo SDK 53** with new architecture enabled (`newArchEnabled: true`)
- **TypeScript 5.8.3** in strict mode with tsconfigPaths experiment
- **React Navigation 7.1.6** theme provider integration
- **Jest** with expo preset for testing
- **dayjs 1.11.18** for date manipulation

### Platform Configuration
- **iOS**: Supports tablets, bundle ID `com.anonymous.FoodOrdering`
- **Android**: Edge-to-edge enabled with adaptive icon
- **Web**: Metro bundler with static output
- **Theme**: Automatic UI style with separate light/dark color schemes

### Current State
App displays pizza menu in grid layout using FlatList and ProductListItem components. Two-tab structure with "Tab One" (code icon) showing products and "Tab Two" placeholder. Products render with external images, names, and formatted prices.