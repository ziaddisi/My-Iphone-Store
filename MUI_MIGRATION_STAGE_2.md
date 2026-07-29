# MUI Migration — Stage 2

## Completed
- Removed Bootstrap imports from `src/main.jsx`.
- Removed the `bootstrap` dependency from `package.json`.
- Replaced all remaining Bootstrap UI markup/classes in `src` with Material UI components.
- Converted authentication forms, catalog filters, category pages, product details/reviews, cart, checkout, orders, profile, and admin screens.
- Preserved all API, hook, context, React Query, Zustand, routing, and mapper logic.
- Preserved the API base URL and all GET/POST endpoints.

## Install and run
```bash
npm install
npm run dev
```

## Verification note
The automated build could not run in the conversion environment because its private npm registry returns 404 for `@emotion/react`. This is an environment registry limitation, not an application API error. Run `npm install` on a normal internet connection, then `npm run build`.
