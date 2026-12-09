# Amazon Product Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/amazon-product-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-product-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-product-scraper-light.png" alt="Amazon Product Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Amazon product details by ASIN, product URL or search keyword: price, discount, rating and star breakdown, seller, badges, variants with colors and sizes, Best Sellers Rank, Amazon's review summary and more (47 fields). It costs $1.50 per 1,000 products, against $5.00 for the most used Amazon product scraper on the Store, with no start fee and nothing charged for failed or blocked pages.

**Run it on Apify: [benchmarked/amazon-product-scraper](https://apify.com/benchmarked/amazon-product-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "searchKeywords": [
    "wireless earbuds"
  ],
  "marketplace": "com",
  "maxItems": 10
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~amazon-product-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "asin": "B0BQPNMXQV",
  "title": "JBL Vibe Beam - True Wireless Earbuds - Black",
  "price": 29.95,
  "listPrice": 49.95,
  "currency": "USD",
  "rating": 4.2,
  "ratingsCount": 42199,
  "isSponsored": false,
  "boughtPastMonth": "10K+ bought in past month",
  "mainImage": "https://m.media-amazon.com/images/I/41+1Csr1pSL._AC_UY218_.jpg",
  "url": "https://www.amazon.com/dp/B0BQPNMXQV",
  "marketplace": "com",
  "searchKeyword": "wireless earbuds",
  "searchPage": 1,
  "searchPosition": 1
}
```

## Measured

Measured on our own Apify runs, 3-4 Dec 2026 (Apify datacenter proxy, default settings).

| What | amazon.com | .co.uk / .de / .fr / .ca (4 Dec) |
|---|---|---|
| Inputs tested | 3 Dec: 413 products, 7 wrong inputs; 4 Dec: 100 by keyword, 33 listed ASINs | 10 product URLs per site |
| Pages returned (valid inputs) | 100% | 9/9, 10/10, 10/10, 9/9 |
| Price filled | 96 of 100 | 6/9 (in USD), 0/10, 5/10, 9/9 |
| 10 ASINs through `run-sync` (like Zapier) | 14.9 s | - |
| Time per 100 products | 261 s at 512 MB | - |

Fields filled on 100 amazon.com products (4 Dec): title, rating, images, star breakdown 100%; seller, breadcrumbs, delivery 99%; variants 98%; price 96%; review summary 95%; Best Sellers Rank, model, manufacturer 90%; dimensions, bought past month 86%; brand 77%; discount 76%; bullets 75%; Amazon's Choice 66%; list price 63%; weight 60%; date first available 42%; description 41%; coupon 15%; Best Seller badge 7%.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.50 | none | new (test: 100% on amazon.com) |
| Most used alternative | $5.00 | none | 99.5% |
| 2nd most used alternative | $12.00 | none | 97.5% |
| 3rd most used alternative | $2.50 | $0.00005 | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| product | $1.50 | one product page returned with data |
| search-result | $0.50 | one search row, when "Open each product page" is off |

Bronze, Silver and Gold plans pay less: Gold is $0.90 per 1,000 products and $0.35 per 1,000 search rows.

Free: wrong inputs, products not found, pages Amazon blocked, searches with no results, actor start. Each comes back as a row with an `error` field. Product rows without a price are free unless Amazon marks the product unavailable: they carry `priceMissing: true` and `priceMissingReason`.

Example: 1,000 products = $1.50 on the Free plan, $0.90 on Gold. 1,000 search rows = $0.50.

Price tracking adds no events and no extra cost: every product checked is charged as a normal product, returned or hidden as unchanged. Error rows stay free.

## What it can't do

- European prices are patchy. Pages load (38 of 38 valid products on .co.uk, .de, .fr, .ca on 4 Dec; 0 of 30 European before), but Amazon hides the buy box from a foreign address. Price filled: .co.uk 6 of 9 (in USD), .de 0 of 10, .fr 5 of 10, .ca 9 of 9. We set a local postcode; amazon.de does not take it yet. Title, rating, stars, variants, images, ranks and reviews still come back; such a row is free (`priceMissing: true`) unless Amazon marks the product unavailable. .it, .es and the other sites were not re-measured.
- Reviews: only the 8-13 printed on the product page, never the full list. amazon.com shows "Sign in to see customer reviews" to logged-out visitors, so `topReviews` is empty there (0 of 100); you get Amazon's summary and review topics instead (95 of 100). On .ca and European pages: 37 of 38 products, about 11 reviews each.
- No all-sellers offer list, no prices for a delivery postcode you choose.
- No Prime flag: Amazon hides it from logged-out visitors, so we leave it out rather than return a wrong `false`.
- Max 20 search pages per keyword (about 400 products). Use more specific keywords for more.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/amazon-product-scraper](https://apify.com/benchmarked/amazon-product-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
