# Luminexa

Marketing website for **Luminexa** — a fictional curated NFT / digital-art marketplace connecting digital artists, collectors and crypto enthusiasts. Founded 2021, fully remote team, registered office in Lisbon, Portugal.

This is a static demo site: no backend, no real blockchain transactions, no external services. Wallet connection and bidding are simulated for design purposes only.

## Stack

Plain HTML5, CSS, and vanilla JavaScript — no framework, no build step, no npm dependencies. Fonts loaded from Google Fonts (Orbitron, Rajdhani, Inter). All artwork thumbnails are CSS gradients, no external images.

## Structure

- `index.html` — page markup
- `style.css` — styling (dark neon theme: magenta `#ff2a6d` / cyan `#22d3ee`)
- `script.js` — countdown timer, mobile nav, wallet-connect toast, creator application form validation
- `vercel.json` — static hosting config

## Features

- Hero with live JS countdown to auction end and floating glass stat badges
- Trending drops grid (6 fictional artists/artworks)
- How-it-works (Create & Mint → List → Get Discovered → Sell & Auction)
- Category browsing (Art, Photography, Music, 3D)
- Roadmap timeline
- Creator application form with real client-side validation and inline success state
- FAQ (accordion via native `<details>`)
- Contact & support section

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static file server.

## Deploy

Static site — deploy as-is to Vercel, Netlify, GitHub Pages, or any static host.
