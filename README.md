# Ziad iPhone Store

A React and Vite e-commerce project for browsing iPhone products, managing a cart, checkout, orders, user profiles, product reviews, localization, and theme preferences.

## Main features

- Login, registration, forgot/reset password
- Access token and refresh token session flow
- Products, categories, product details, search, filter, and sorting
- Cart quantity updates, removal, clearing, and totals
- Cash/Visa checkout and order history
- Profile email/password updates
- Product reviews
- TanStack React Query for server state
- Zustand for persisted client state
- Arabic/English interface with RTL/LTR support
- Light/dark theme
- Protected user routes and admin-only routes
- 404 page and application error boundary

## Run locally

1. Copy `.env.example` to `.env`.
2. Set the API base URL in `.env`.
3. Install dependencies:

```bash
npm install
```

4. Start development mode:

```bash
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

## API note

The exact endpoint names and response shapes must match the API documentation used for the course. API functions are grouped under `src/api` so endpoint adjustments can be made in one place.
