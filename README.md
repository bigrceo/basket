# BASKET

**Buy the Mag 7 in one click.** NVDA, AAPL, MSFT, GOOGL, AMZN, META and TSLA in one equal-weight basket, priced live from the Hyperliquid stock perps (HIP-3 dex `xyz`) on HyperCore.

$BASKET is a memecoin on Elysium (chain 99901), launched on Montra. It does not hold the stocks or the perps.

## How the numbers are made

Everything runs in the browser against the public Hyperliquid info API (`https://api.hyperliquid.xyz/info`). No backend, no keys, nothing simulated.

- Live prices: `{"type":"metaAndAssetCtxs","dex":"xyz"}` → `markPx` and `prevDayPx` for `xyz:NVDA`, `xyz:AAPL`, …, every 5 s.
- Basket 24h: average of the seven `markPx / prevDayPx − 1` (equal weight, 1/7 each).
- Index chart: `{"type":"candleSnapshot","req":{"coin":"xyz:NVDA","interval":"1h",...}}` for each stock, closes rebased to 100 at the start of the range, then averaged.

Code: [`public/basket.js`](public/basket.js).

## Run it

```
python3 -m http.server 4317 -d public
```

Deploy: `npx wrangler deploy` (Cloudflare Workers static assets, see `wrangler.json`).
Set the contract address after launch: `scripts/set-ca.sh 0x…`.
