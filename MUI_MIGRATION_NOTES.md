# Ziad iPhone Store — MUI Migration

This copy keeps all API modules and endpoints unchanged.

## Converted to Material UI
- Global MUI theme with light/dark modes and RTL/LTR direction
- AppProviders with ThemeProvider and CssBaseline
- Responsive MUI AppBar/Drawer navigation
- ProductCard
- Footer
- ErrorBoundary
- Home
- About
- Admin dashboard landing page
- Not Found
- Order Success

## Install
```bash
npm install
npm run dev
```

## Important
Bootstrap is still installed temporarily for legacy screens that have not yet been rewritten. The shared application shell and primary storefront components now use MUI. Remove Bootstrap only after converting the remaining legacy page markup.
