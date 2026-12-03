# Cats Store

A small e-commerce front end built with **React**. Users sign in, browse cat breeds loaded from a public API, add them to a cart and manage quantities. The cart survives page reloads.

**Live demo:** https://yhyymhmdsyd2-pixel.github.io/store/

<!-- Add 2-3 screenshots here, for example:
![Login](docs/login.png)
![Products](docs/products.png)
![Cart](docs/cart.png)
-->

> This is a learning project. Authentication is simulated in the browser and there is no backend or real payment.

## Features

- Sign-in screen with form validation and keyboard navigation (Enter moves between fields)
- Protected routes: the store pages are only available to a signed-in user
- Product list fetched from [The Cat API](https://thecatapi.com/), with loading and error states and a session cache to avoid repeat requests
- Product details page with quantity selector and live total
- Shopping cart: add, remove, change quantity, clear all, running total and item counter in the navbar
- Cart and session persisted in `localStorage`
- Responsive layout

## Tech stack

| Area    | Tools                                                                  |
| ------- | ---------------------------------------------------------------------- |
| UI      | React 19, Bootstrap, custom CSS, react-icons                           |
| Routing | React Router (`HashRouter`, nested and protected routes)               |
| State   | Context API (`AuthContext`, `CartContext`) and a custom `useCart` hook |
| Data    | `fetch` with `AbortController`, The Cat API                            |
| Tooling | Vite, ESLint, gh-pages                                                 |

## Project structure

```
src/
├── log/
│   ├── Auth.jsx            # AuthContext and provider
│   └── log.jsx             # Login form
├── store/
│   ├── CartContext.jsx     # Cart state, actions and useCart hook
│   ├── ProtectedRoute.jsx  # Redirects signed-out users to the login page
│   ├── store.jsx           # Layout with navbar and cart counter
│   ├── Home.jsx
│   ├── Products.jsx        # Product grid
│   ├── useProducts.jsx     # Data fetching hook with caching
│   ├── pay.jsx             # Product page with quantity selector
│   └── cart.jsx            # Cart page
├── App.jsx                 # Routes
└── main.jsx
```

## Getting started

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/yhyymhmdsyd2-pixel/store.git
cd store
npm install
```

Create a `.env` file in the project root with your own free key from [thecatapi.com](https://thecatapi.com/):

```
VITE_CAT_API_KEY=your_key_here
```

Then run:

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run lint      # run ESLint
npm run deploy    # publish dist/ to GitHub Pages
```

> `VITE_` variables are bundled into the client code, so the key is visible in the browser. Use a key that is safe to expose.

## Deployment notes

The app is deployed to GitHub Pages under `/store/`. `vite.config.js` sets `base: "/store/"` and the app uses `HashRouter`, so deep links and page refreshes work without server-side rewrites.

## Known limitations and next steps

- [ ] Replace the simulated login with a real backend or an auth service, and never store passwords in the browser
- [ ] Add a real checkout step and order summary
- [ ] Add tests (React Testing Library)
- [ ] Improve accessibility (focus styles, labels, alt texts)
- [ ] Migrate to TypeScript

## License

MIT
