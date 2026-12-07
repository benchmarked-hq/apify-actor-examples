# Vinted Scraper: New Listings & Price Drops (23 Countries)

<p><a href="https://apify.com/benchmarked/vinted-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-vinted-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-vinted-listings-scraper-light.png" alt="Vinted Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Vinted listings from 23 country sites with price, total with buyer protection, brand, size, condition, photo and favourites, for 0.80 $ per 1,000 listings. That is 0.70 $ under the most used alternative on the Store (1.50 $ + start fee) and 20% under the 2nd most used (1.00 $), with no start fee. Filter by brand name, get more than Vinted's 960 per search, or only the listings that are new since your last run.

**Run it on Apify: [benchmarked/vinted-listings-scraper](https://apify.com/benchmarked/vinted-listings-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "search": "nike",
  "country": "fr",
  "maxItems": 100,
  "sortBy": "newest_first",
  "includeDetails": false
}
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
  "id": 11120816270,
  "title": "Nike chaqueta fútbol SV Grödig azul entrenamiento M",
  "price": 10,
  "currency": "EUR",
  "buyerProtectionFee": 1.2,
  "totalPrice": 11.2,
  "brand": "Nike",
  "brandId": null,
  "size": "M",
  "condition": "Very good",
  "favourites": 0,
  "photo": "https://images1.vinted.net/t/01_00f6b_tFHM3mdF9T3YxTLSjuHXEeZb/f800/a399bf39.webp?s=55d610c4b0dbe0d3f54f5ff172460cee4e31367c",
  "photos": [
    "https://images1.vinted.net/t/01_00f6b_tFHM3mdF9T3YxTLSjuHXEeZb/f800/a399bf39.webp?s=55d610c4b0dbe0d3f54f5ff172460cee4e31367c"
  ],
  "sellerId": 26203888,
  "sellerIsBusiness": false,
  "sellerProfileUrl": "<hidden in this sample>",
  "isPromoted": false,
  "isSold": false,
  "url": "https://www.vinted.fr/items/11120816270-nike-chaqueta-futbol-sv-grodig-azul-entrenamiento-m",
  "country": "fr",
  "site": "www.vinted.fr",
  "search": "nike | fr",
  "scrapedAt": "2026-12-07T08:08:49Z"
}
```

## Measured

| Date | Inputs | Success | Results | Run time | Time per 100 |
|---|---|---|---|---|---|
| 3 Dec 2026 | 10 searches on 10 sites + 2 wrong URLs | 10/10 searches, 2 free error rows | 400 listings | 55 s | 14 s |
| 3 Dec 2026 | 2 searches with price, brand and condition filters, item details on | 149/150 item pages (1 sold) | 150 listings | 167 s | 111 s |
| 4 Dec 2026 | "nike", 3,000 wanted (over Vinted's 960 cap) | 1/1 | 3,000 unique listings | 213 s | 7.1 s |
| 4 Dec 2026 | "nike" on all 23 sites, 20 each | 23/23, right site and currency on 460/460 | 460 listings | 157 s | 34 s |
| 4 Dec 2026 | empty input `{}`, 5 runs in a row | 5/5 | 500 listings | 9–17 s each | 9–17 s |

Sample: real searches in 10 languages, 9 currencies; every price and condition filter checked on the returned rows (0 outside).

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | 0.80 $ (2.00 $ with details) | none | new (test: 40 of 40 searches) |
| Most used alternative | 1.50 $ | 0.05 $ | 99.7% |
| 2nd most used alternative | 1.00 $ | none | 95.8% |
| 3rd most used alternative | 1.89 $ | 0.005 $ | 93.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price on the Free plan | Per 1,000 |
|---|---|---|
| Listing | 0.0008 $ | 0.80 $ |
| Item details (add-on, only when on and the page loaded) | 0.0012 $ | 1.20 $ |

Bronze, Silver and Gold plans pay less: on Gold a listing costs 0.0005 $ and details 0.0008 $. Free: searches with no listings, error rows, wrong URLs, failed item pages, duplicates, all filters, no start fee.

Example: 1,000 listings = 0.80 $; 1,000 listings with details = 2.00 $.

## What it can't do

- Above 960 per search the listings come band by band (by price), not in one global order. A single price and condition with more than 960 listings (e.g. 1 € Nike items) still stops at 960.
- Posting time is approximate ("3 hours ago" turned into a time) and only with item details. Vinted's public pages show no view count, shipping price, discount or seller city.
- Seller login, rating and reviews need the item details add-on (one page per listing). `brandId` on a plain search (no brand filter) needs details too.
- Sizes take Vinted size IDs or a pasted URL; sizes by name are not supported (the same "M" has different IDs per category).
- Sold or deleted items cannot be read; they come back marked (`isSold` or `detailsError`) and their details are not charged.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/vinted-listings-scraper](https://apify.com/benchmarked/vinted-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
