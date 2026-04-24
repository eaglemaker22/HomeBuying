# CT Home Loans Buyer Toolkit — Deployment Guide

Phase 1 of the three-tool calculator suite. This package contains:

- **`/index.html`** — landing hub at `tools.cthomeloans.net`
- **`/affordability/`** — Home Affordability Calculator (was the Zillow bot)
- **`/cash-to-close/`** — Cash to Close Calculator
- **`/buydown/`** — Buydown Calculator
- **`/shared/`** — tokens, components, chrome, handoff modules
- **`/netlify/functions/`** — your existing Zillow API proxies (unchanged)
- **`/rates.json`** — your existing rate file (unchanged format)

## Deployment steps

### 1. Create a new Netlify site or update the existing one

**Option A — update existing site** (recommended: preserves analytics history, Zillow API keys, DNS setup)

1. Go to Netlify dashboard → your existing `calc-cthomeloans.netlify.app` site
2. Site settings → General → Site details → Change site name → `tools-cthomeloans` (or similar)
3. Deploys → Trigger deploy → Clear cache and deploy site
4. Upload the entire contents of this folder via "Browse to upload" or drag-and-drop

**Option B — create new site**

1. Netlify dashboard → Add new site → Deploy manually
2. Drag the entire toolkit folder onto the drop zone
3. Settings → Site configuration → Environment variables → Add `RAPIDAPI_KEY` = your existing key
4. Redeploy

### 2. Point `tools.cthomeloans.net` to the Netlify site

Squarespace controls DNS for cthomeloans.net. You need to add ONE CNAME record:

1. Log in to Squarespace → Settings → Domains → cthomeloans.net → DNS Settings → Advanced DNS
2. Add a custom record:
   - **Type:** CNAME
   - **Host:** tools
   - **Data:** `[your-netlify-site].netlify.app` (from the Netlify dashboard, under Site overview)
   - **TTL:** 4 hours (default)
3. Back in Netlify → Domain management → Add custom domain → `tools.cthomeloans.net`
4. Netlify auto-provisions a free Let's Encrypt SSL cert (takes 5-15 minutes)
5. Test: visit `https://tools.cthomeloans.net` — you should see the landing hub

### 3. Verify everything works

Hit each URL and confirm:

- `tools.cthomeloans.net/` — landing hub loads
- `tools.cthomeloans.net/affordability/` — Home Affordability loads, rates populate
- `tools.cthomeloans.net/cash-to-close/` — Cash to Close loads
- `tools.cthomeloans.net/buydown/` — Buydown loads
- Paste a Zillow URL into Affordability — it pulls listing data via your existing API proxy

### 4. Update links elsewhere

Anywhere you currently link to `calc-cthomeloans.netlify.app`, update to `tools.cthomeloans.net/affordability/`.

The old URL will keep working (Netlify doesn't delete it), but the new branded URL is what you want realtors to see.

## Updating rates

Same as before. Netlify dashboard → Browse Files → edit `rates.json` → Save. All three tools pick up the new rates automatically (the Affordability calculator shows them as preset buttons; the others don't use live rates).

## URL handoff parameters

Tools pass state to each other via URL params. Any tool accepts these:

- `?price=500000` — purchase price
- `?down=50000` — down payment amount
- `?loan=450000` — loan amount (alternative to `down`)
- `?rate=6.25` — interest rate
- `?term=30` — loan term in years
- `?buydown=9215` — buydown cost (Cash to Close reads this)
- `?loantype=conventional|fha|va` — loan program
- `?partner=XYZ` — partner ID (Phase 2: routes leads to specific realtor)

Example realtor embed link:
```
https://tools.cthomeloans.net/affordability/?partner=jsmith
```

## Phase 2 preview

Already wired, waiting for backend:

- **Partner system.** Every tool preserves `?partner=X` through sibling navigation. Phase 2 adds a Netlify function that reads the partner ID from email submissions and routes leads.
- **Sheets logging.** All email modals can be wired to post to a Netlify function that writes to your `CT Realtor Outreach` Sheet.
- **Realtor dashboard.** A separate admin area where realtors log in to see their leads.

## File sizes

- Initial page load (first tool): ~130KB including fonts
- Subsequent tool visits: ~30-50KB (shared CSS/JS cached)
- Fonts: Google Fonts CDN, ~80KB cached for 1 year

## Troubleshooting

**"Rates not loading" on Affordability**
→ Check that `rates.json` exists at site root. Check that Netlify functions are deployed (dashboard → Functions).

**"Listing API error"**
→ Check that `RAPIDAPI_KEY` env var is set in Netlify.

**CSS/JS 404s**
→ The `/shared/*` paths are absolute. If deploying to a subdirectory, change `/shared/` to `./shared/` in all four HTML files.

## Questions?

Chris Theall · NMLS #392202 · chris@cthomeloans.net · 602-492-3304
