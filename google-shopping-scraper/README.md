# Google Shopping Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/google-shopping-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-light.png" alt="Google Shopping Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Shopping products for any search and country: price, old price, seller, rating, reviews, delivery, brand and image. It costs $1.50 per 1,000 products plus $0.006 per results page (about $1.62 per 1,000 at 100 products per query), against $3.50 for the most used Google Shopping scraper. An optional add-on returns every seller with shipping and total price.

**Run it on Apify: [benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "queries": [
    "wireless earbuds"
  ],
  "maxProductsPerQuery": 20,
  "country": "us",
  "language": "en"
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-shopping-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "query": "wireless earbuds",
  "position": 1,
  "title": "JBL Vibe Beam 2 Noise Cancelling True Wireless Earbuds",
  "price": 39.99,
  "currency": "USD",
  "priceText": "$39.99",
  "oldPrice": 65,
  "discountPercent": 38,
  "merchant": "Target",
  "moreSellers": true,
  "rating": 4.2,
  "reviews": 1900,
  "delivery": "Free delivery",
  "freeDelivery": true,
  "returns": null,
  "badges": [
    "38% OFF"
  ],
  "condition": null,
  "brand": "JBL",
  "thumbnail": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTxk4D_LlWLl4n-ponPRc2ihvXVxc8LIg5CGbLCdzmKDbN8zVii50zLQ0tUpH6TwjuCdY2RS3wRw93no9--JdlU6yG_udswoQ",
  "productId": "14235786926050003144",
  "catalogId": "1749519698216963169",
  "offerId": "17150769192943218458",
  "groupId": "5295866786049939613",
  "googlePosition": 1,
  "productUrl": "https://www.google.com/search?ibp=oshop&q=JBL+Vibe+Beam+2+Noise+Cancelling+True+Wireless+Earbuds&prds=catalogid:1749519698216963169,gpcid:5295866786049939613,headlineOfferDocid:17150769192943218458,productDocid:14235786926050003144,pvt:hg,p…",
  "country": "us",
  "language": "en",
  "scrapedAt": "2026-12-09T19:19:08Z"
}
```

## Measured

| Tested | Inputs | Success | Time per 100 products | Cost to you per 1,000 products |
|---|---|---|---|---|
| 3 Dec 2026 | 20 queries in 8 runs (US, Germany; 1-100 products each, filters, a nonsense query) | 20 of 20 queries; 65 of 65 pages on the first try | ~13 s (269 in 35 s) | ~$1.62 at ~100 products per query |
| 3 Dec 2026 | All sellers add-on: 13 products (8 US, 5 Germany) | US 8 of 8 with sellers, Germany 2 of 5 | ~5-8 min (8 products in 37 s) | + $10.00 per 1,000 products with sellers |
| 4 Dec 2026 | 12 queries in 6 runs (US, UK, Germany; 60-100 products each; price range and both price sorts) | 6 of 6 runs, 12 of 12 queries; 29 of 29 pages on the first try, 0 blocked | ~20 s (817 products in 163 s of run time) | ~$1.70 at 60 products per query |

Sample: 817 product rows (4 Dec). Fill rate: title, price, currency, seller, product id, position 100%; image 98%; brand 88%; rating and reviews 80%; returns 59%; delivery and free-delivery flag 50% (US and UK 70%, Germany 0%: Google shows no delivery line there); old price and discount 31%; badges 25%; condition 3%.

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

Bronze, Silver and Gold plans pay less on products: Gold is $1.20 per 1,000. Free: queries with no products, pages Google did not serve, products whose sellers could not be matched, all filters.

Example: one query with 100 products = $0.15 + 2 pages x $0.006 = about $0.162.

A run of 60 products from one query charges 60 `product` + 2 `search-page` events ($0.102, about $1.70 per 1,000 products); with the all-sellers add-on it adds one `product-offers` event per product with sellers (up to 60 more, $0.70 in total, about $11.70 per 1,000). Price tracking adds no events: every product checked is charged as a normal product, returned or hidden as unchanged.

## What it can't do

- About 80-110 products per query: that is all Google lists for one search (asked 100: US 83 and 86, UK 100 and 100). Use more specific queries for more.
- About 1-2 rows per 100 share title and seller with another row under a different Google id (variants Google lists twice); exact duplicates: 0 of 817.
- A nonsense query still returns products: Google shows related items.
- Sort and price range work on the products Google returns for the query (up to ~100), not on all of Google Shopping.
- All sellers: about 3-5 sellers per product; the "More stores" list is not loaded. In Germany only 2 of 5 products had sellers matched (Google often opens a similar product there, which we drop rather than return wrong sellers); outside the US expect fewer. Unmatched products are not charged for the add-on.
- Price tracking follows a search, and Google reshuffles it between runs, so some rows are `new` every run (see Price tracking mode).
- Reviews are Google's rounded numbers (11K = 11000).
- It depends on Apify's Google SERP proxy rendering the page.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
