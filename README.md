# Nova Cart Frontend

Modern e-commerce frontend built with React + Vite, Tailwind CSS, React Router, Framer Motion, Context API, and localStorage persistence.

## Features

- Product listing with responsive grid (1/2/4 columns)
- Category, price, and rating filters
- Search + sorting (price, rating, newest)
- Pagination
- Cart drawer + full cart page
- Wishlist page
- localStorage persistence for cart, wishlist, and theme
- Product details page + quick view modal
- Loading skeletons + toast feedback
- Dark mode toggle
- Smooth motion transitions with Framer Motion

## Tech Stack

- React (Vite)
- Tailwind CSS
- React Router (HashRouter for GitHub Pages compatibility)
- Framer Motion
- Context API
- localStorage

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push your repo to GitHub.
2. Run:

```bash
npm run deploy
```

3. In GitHub repo settings, enable GitHub Pages from the `gh-pages` branch if needed.

## Notes

- Data is fetched from `https://fakestoreapi.com/products`.
- If API fetch fails, the app falls back to local product data.
