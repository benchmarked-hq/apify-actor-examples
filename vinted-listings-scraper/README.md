# Vinted Scraper: New Listings & Price Drops (23 Countries)

<p><a href="https://apify.com/benchmarked/vinted-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-vinted-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-vinted-listings-scraper-light.png" alt="Vinted Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Vinted listings from 23 country sites with price, total with buyer protection, brand, size, condition, photo and favourites, for resellers, price trackers and market researchers: $0.80 per 1,000 listings, against $1.50 plus a start fee for the most used alternative, with no start fee.

[![Vinted Scraper: New Listings & Price Drops (23 Countries): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-vinted.png?signature=2BarWbN3ENcv2t9Fj2ca&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/vinted-listings-scraper](https://apify.com/benchmarked/vinted-listings-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{}
```

Get your API token from Apify Console > Settings > API & Integrations, then:

```bash
export APIFY_TOKEN=<YOUR_API_TOKEN>
./run.sh                                   # curl
pip install apify-client && python run.py  # Python
npm install apify-client && node run.mjs   # JavaScript
```

Files: [`run.sh`](run.sh) · [`run.py`](run.py) · [`run.mjs`](run.mjs) · [`n8n-workflow.json`](n8n-workflow.json)

### In n8n, Make or Zapier

- **n8n:** Workflows > Import from file > [`n8n-workflow.json`](n8n-workflow.json). Open the "Run on Apify" node, create a "Header Auth" credential with name `Authorization` and value `Bearer <YOUR_API_TOKEN>`, then run it. Each result row comes out as one n8n item; change the input in the node's JSON body.
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~vinted-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": 11257619703,
  "title": "Nike x  Nocta Jogging Hose.Größe L.Neu Zustand.",
  "price": 26,
  "currency": "EUR",
  "buyerProtectionFee": 2,
  "totalPrice": 28,
  "brand": "Nike x Nocta",
  "brandId": "5839230",
  "size": "L",
  "condition": "New without tags",
  "favourites": 0,
  "photo": "https://images1.vinted.net/t/06_015a0_Qu71uZyuhVTZjbjrPSF8a1Qe/f800/de23f8b5.webp?s=798f64edddec0e4ced39361d565c7b689436d6f8",
  "photos": [
    "https://images1.vinted.net/t/06_015a0_Qu71uZyuhVTZjbjrPSF8a1Qe/f800/de23f8b5.webp?s=798f64edddec0e4ced39361d565c7b689436d6f8"
  ],
  "sellerId": 3167073852,
  "sellerIsBusiness": false,
  "sellerProfileUrl": "<hidden in this sample>",
  "isPromoted": false,
  "isSold": false,
  "url": "https://www.vinted.fr/items/11257619703-nike-x-nocta-jogging-hosegrosse-lneu-zustand",
  "country": "fr",
  "site": "www.vinted.fr",
  "search": "nike | fr",
  "scrapedAt": "2026-12-18T16:16:27Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.80 ($2.00 with details) | $0 | new (test: 40 of 40 searches) |
| Most used alternative | $1.50 | $0.05 | 99.7% |
| 2nd most used alternative | $1.00 | $0 | 95.8% |
| 3rd most used alternative | $1.89 | $0.005 | 93.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze | Silver | Gold |
|---|---|---|---|---|
| Listing | $0.80 per 1,000 | $0.70 | $0.60 | $0.50 |
| Item details (add-on, only when on and the page loaded) | $1.20 per 1,000 | $1.00 | $0.90 | $0.80 |

Free: the run start, error rows and wrong URLs and searches with no listings (when the run also returns data), failed or sold item pages, duplicates, all filters. A run that finds nothing at all because of the input returns one summary row with the reason, charged as one listing ($0.0008). A run blocked on our side costs $0. Set a **max total charge** and the run stops cleanly when it is reached; the details add-on is charged only for listings that fit under it.

Worked example: 1,000 listings = $0.80 on the Free plan; 1,000 listings with details = $2.00.

## What it can't do

- Above 960 per search the listings are not in one global order. A very large group of identical listings (e.g. 1 € Nike items) can still stop at 960.
- Posting time is approximate ("3 hours ago" turned into a time) and only with item details. Vinted's public pages show no view count, shipping price, discount or seller city.
- Seller login, rating and reviews need the item details add-on (one page per listing). `brandId` on a plain search is filled for about 96% of listings; the rest (rare brands) need details.
- Sizes take Vinted size IDs or a pasted URL; sizes by name are not supported (the same "M" has different IDs per category).
- Sold or deleted items cannot be read; they come back marked (`isSold` or `detailsError`) and their details are not charged.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/vinted-listings-scraper](https://apify.com/benchmarked/vinted-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
