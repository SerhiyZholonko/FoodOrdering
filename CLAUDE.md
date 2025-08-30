# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

### Expo React Native Development

This is a React Native Expo project using file-based routing with TypeScript. Always use Expo CLI commands:

```bash
# Install dependencies
npm install

# Start development server (choose platform after)
npm start

# Run on specific platforms
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # Web browser

# Run tests with watch mode
npm test

# Clean and reset Metro bundler cache (if needed)
npx expo start --clear
```

### iOS Native Development

When working with native iOS features, use the generated Xcode workspace:

```bash
# Install iOS dependencies (after npm install)
cd ios && pod install && cd ..

# Build iOS app
xcodebuild -workspace ios/FoodOrdering.xcworkspace -scheme FoodOrdering -destination 'platform=iOS Simulator,name=iPhone 15' build

# Clean iOS build
xcodebuild clean -workspace ios/FoodOrdering.xcworkspace -scheme FoodOrdering
```

## High-Level Architecture

### Project Structure
This is a Food Ordering app built with Expo Router (React Native) featuring:

1. **File-based Routing**: Uses Expo Router with `src/app/` directory structure
   - `src/app/(tabs)/` - Tab navigation screens
   - `src/app/_layout.tsx` - Root layout with theme provider
   - `src/app/(tabs)/_layout.tsx` - Tab bar configuration

2. **Component Architecture**:
   - **Themed Components**: `src/components/Themed.tsx` provides theming support
   - **Product Components**: `ProductListItem.tsx` for displaying menu items
   - **Utility Components**: Color scheme hooks and client-only value handling

3. **Type System**: Centralized TypeScript interfaces in `src/types.ts`:
   - `Product` - Menu item structure
   - `OrderItem` - Individual order items with product relations
   - `Order` - Complete order with items and metadata

4. **Data Layer**: Static product data in `assets/data/products.ts` with sample pizza menu

### Key Technologies
- **Expo Router**: File-based navigation with TypeScript support
- **React Native 0.79.5** with React 19.0.0
- **TypeScript**: Strict mode enabled with path aliases (`@/*`)
- **Expo Vector Icons**: FontAwesome icons for UI
- **React Navigation**: Theme support with dark/light modes
- **Jest**: Testing framework with Expo preset

### Theme System
- Automatic dark/light mode detection
- Color constants in `src/constants/Colors.ts`
- Theme-aware components using React Navigation's ThemeProvider
- Custom `useColorScheme` hook for consistent theming

### Development Configuration
- **Path Aliases**: `@/*` mapped to root directory
- **Expo Config**: Supports iOS, Android, and web with adaptive icons
- **TypeScript**: Extends Expo's base config with strict type checking
- **New Architecture**: Enabled for React Native's new architecture
- **Typed Routes**: Experimental typed routes enabled for better navigation

### Current App State
The app displays a basic menu screen with pizza products using `ProductListItem` components. Products are fetched from a static data file and displayed in a simple list format with images, names, and prices.