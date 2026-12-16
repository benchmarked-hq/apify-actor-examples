# Google Shopping Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/google-shopping-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-light.png" alt="Google Shopping Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Shopping products for any search and country, with price, old price, seller, rating, reviews, delivery, brand and image, for repricing teams, shops and market researchers: $1.50 per 1,000 products plus $0.006 per results page (about $1.62 per 1,000 at 100 products per query), against $3.50 for the most used alternative, with no start fee.

[![Google Shopping Scraper & Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-shopping.png?signature=vnHGKbcdLQqDPAqzkb8h&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-shopping-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "query": "wireless earbuds",
  "position": 1,
  "title": "Google Pixel Buds Pro 2 Wireless Earbuds",
  "price": 179,
  "currency": "USD",
  "priceText": "$179.00",
  "oldPrice": 229,
  "discountPercent": 22,
  "merchant": "Google Store",
  "moreSellers": true,
  "rating": 3.8,
  "reviews": 1700,
  "delivery": "Free delivery",
  "freeDelivery": true,
  "freeDeliveryMinimum": null,
  "returns": "Free 15-day returns",
  "badges": [],
  "condition": null,
  "brand": "Google",
  "thumbnail": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSsZJwRuXXXViTjEwUXIrsDwJcAJ6O0Q4kdBx_Q0dJjRyJGoeDKfTp9Q87fXtGFmof8vwJMIzleoAWdKoFvtncBiteQETELx3xHd11gwobPiLYrJBgmAxj6",
  "productId": "17822389797611963944",
  "catalogId": "6461254824474991531",
  "offerId": "12097071575651234666",
  "groupId": "441617373495509551",
  "googlePosition": 1,
  "productUrl": "https://www.google.com/search?ibp=oshop&q=Google+Pixel+Buds+Pro+2+Wireless+Earbuds&prds=catalogid:6461254824474991531,gpcid:441617373495509551,headlineOfferDocid:12097071575651234666,productDocid:17822389797611963944,pvt:hg,pvo:3,rds:PC_441…",
  "country": "us",
  "language": "en",
  "scrapedAt": "2026-12-16T16:11:17Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.50 (+ $0.006 per page) | none | new (test: 100% of 20 queries) |
| Most used alternative | $3.50 | none | 99.3% |
| 2nd most used alternative | $3.40 | $0.01 | 93.7% |
| 3rd most used alternative | $4.40 | $0.00005 | 89.1% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Product | $1.50 per 1,000 | Each product row returned |
| Search results page | $0.006 | Each Google results page with products (40-55 products per page) |
| All sellers (add-on) | $10.00 per 1,000 | Only when the add-on is on and sellers were returned |

Bronze, Silver and Gold plans pay less on products: Gold is $1.20 per 1,000. Free: error rows when the run also returns data, runs blocked on our side, pages Google did not serve, products whose sellers could not be matched, all filters. A run where no query has any product returns one `type: "empty"` summary row, charged as one product ($0.0015).

Example: one query with 100 products = $0.15 + 2 pages x $0.006 = about $0.162.

A run of 60 products from one query charges 60 `product` + 2 `search-page` events ($0.102, about $1.70 per 1,000 products); with the all-sellers add-on it adds one `product-offers` event per product with sellers (up to 60 more, $0.70 in total, about $11.70 per 1,000). Price tracking adds no events: every product checked is charged as a normal product, returned or hidden as unchanged.

## What it can't do

- About 80-110 products per query: that is all Google lists for one search (asked 100: US 83 and 86, UK 100 and 100). Use more specific queries for more.
- About 1-2 rows per 100 share title and seller with another row under a different Google id (variants Google lists twice); exact duplicates: 0 of 817.
- A nonsense query still returns products: Google shows related items.
- Sort and price range work on the products Google returns for the query (up to ~100), not on all of Google Shopping.
- All sellers: about 3-5 sellers per product; the "More stores" list is not loaded. In Germany only 2 of 5 products had sellers matched (Google often opens a similar product there, which we drop rather than return wrong sellers); outside the US expect fewer. Unmatched products are not charged for the add-on.
- Price tracking follows a search, and Google reshuffles it between runs, so some rows are `new` every run (see Use cases).
- Reviews are Google's rounded numbers (11K = 11000).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
