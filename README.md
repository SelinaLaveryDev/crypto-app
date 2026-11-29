# Crypto Tracker (Next.js)

A cryptocurrency tracker built with the Next.js App Router, TypeScript and Tailwind CSS, using live data from the CoinGecko API.

**Status:** in progress. I'm building this through a Next.js course and extending it as I go.

**Tech:** Next.js (App Router) · React · TypeScript · Tailwind CSS · CoinGecko API

## Built so far

- App Router setup with routes for the home page, portfolio page and a dynamic coin page (`/coin/[coinId]`)
- Dynamic route reads the coin ID from `params`, which is a Promise in newer Next.js, so the page is `async` and awaits it

## What's next

- **Navbar:** coin search with a dropdown, global market data bar, currency selector (USD, GBP, EUR, BTC, ETH) and light/dark theme, saved in local storage
- **Home page:** price and volume charts for Bitcoin (Chart.js), plus a coin table with sorting, filters in the URL and infinite scroll
- **Coin page:** coin details, links with copy-to-clipboard, a currency converter and a chart with selectable time ranges
- **Portfolio:** add coins with purchase amount and date (with form validation), and show gains or losses since purchase
- State management with Redux Toolkit
- Deploy to Vercel
- Mobile layout

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
