# Foot Rush

## Current State
The app is a full e-commerce site with homepage, products, cart, wishlist, and checkout. Authentication (Internet Identity) exists but is optional — users can browse and access all pages without logging in. The AuthModal is only opened manually via the header login button.

## Requested Changes (Diff)

### Add
- A `LoginPage` component: a full-screen branded login page shown to unauthenticated users.
- A `ProtectedRoute` wrapper that checks if the user is authenticated. If not, renders the LoginPage instead of the requested route.
- `InternetIdentityProvider` wrapping the whole app so auth state is globally available.

### Modify
- `App.tsx`: Wrap with `InternetIdentityProvider`. Apply `ProtectedRoute` to all routes (/, /products, /products/$productId, /checkout, /wishlist, /stories). Authenticated users see the site normally; unauthenticated users see the login page.

### Remove
- Nothing removed, but the AuthModal triggered via header button can remain for already-authenticated flows (logout/switch).

## Implementation Plan
1. Create `src/frontend/src/pages/LoginPage.tsx` — branded full-screen login UI using the Foot Rush logo, a headline, and a "Sign In with Internet Identity" button.
2. Create `src/frontend/src/components/ProtectedRoute.tsx` — checks `identity` from `useInternetIdentity`. If null/undefined (and not initializing), renders `<LoginPage />`. Otherwise renders `<Outlet />`.
3. Update `App.tsx`: import and wrap app with `InternetIdentityProvider`, change `rootRoute` component to use `ProtectedRoute` wrapping the existing `RootLayout`.
