# Amazon Best Sellers Scraper & Rank Tracker

<p><a href="https://apify.com/benchmarked/amazon-bestsellers-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-light.png" alt="Amazon Best Sellers Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Amazon Best Sellers and New Releases top-100 lists, with every subcategory if you want them (rank, ASIN, title, price, rating, ratings count, image, category path) and an optional rank tracker, for product researchers and sellers: $0.80 per 1,000 products, against $5.90 for the most used alternative, with no start fee.

[![Amazon Best Sellers Scraper & Rank Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-amazon-bestsellers.png?signature=1tWDRIFYC7u6e8YnL27nz&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/amazon-bestsellers-scraper](https://apify.com/benchmarked/amazon-bestsellers-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~amazon-bestsellers-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "rank": 1,
  "asin": "B0GX4T18J1",
  "title": "FAOGO 990,000 RPM Cordless Leaf Blower with 2 Batteries & Charger - Electric Handheld Blower, Lightweight, Double Run Time for Lawn, Yard, Patio, Garden Cleaning Green 1",
  "price": 75.99,
  "priceText": "$75.99",
  "currency": "USD",
  "offersCount": null,
  "rating": 4.7,
  "ratingsCount": 1065,
  "image": "https://images-na.ssl-images-amazon.com/images/I/71ced3J5uHL.jpg",
  "url": "https://www.amazon.com/dp/B0GX4T18J1",
  "listType": "new-releases",
  "listTypeName": "New Releases",
  "categoryName": "Home & Kitchen",
  "categoryPath": "Home & Kitchen",
  "categoryBreadcrumbs": [
    "Home & Kitchen"
  ],
  "categoryId": "home-garden",
  "categoryUrl": "https://www.amazon.com/gp/new-releases/home-garden",
  "marketplace": "amazon.com",
  "input": "https://www.amazon.com/gp/new-releases/home-garden",
  "scrapedAt": "2026-12-10T16:43:18+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.80 | none | new (test: 97% of amazon.com lists) |
| Most used alternative | $5.90 | none | 99.1% |
| 2nd most used alternative | $1.00 | $0.001 | 99.8% |
| 3rd most used alternative | $2.00 | $0.0005 | 99.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| product | $0.80 | one ranked product returned with data |

Bronze, Silver and Gold plans pay less: Gold is $0.40 per 1,000 products.

Free: run start, wrong inputs, categories not found, lists Amazon shows empty, blocked pages, all filters (list type, depth, limits).

Worked example: one full top-100 list = 100 products = $0.08 on the Free plan, $0.04 on Gold.

## What it can't do

- Movers & Shakers, Most Wished For and Gift Ideas: on 3-4 Dec 2026 Amazon showed these lists empty to logged-out visitors (.com, .ca, .in, .com.au). You get a free row saying so.
- Amazon shows at most 100 products per list. For more, use subcategories (depth).
- Other marketplaces: Amazon blocks some datacenter requests. Lists returned, 3 per site, before → after the 4 Dec fix (site cookies, new IP and browser fingerprint per retry): .co.uk 2/2 → 3/3, .de 2/3 → 3/3, .fr 2/3 → 3/3, .ca 3/3 → 3/3, .in 3/3 → 3/3; blocked requests 17 of 30 → 3 of 18. A list blocked on every retry is a free error row.
- The "Any Department" page has no single top-100 list. Use a department, or depth 1 from "all".

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/amazon-bestsellers-scraper](https://apify.com/benchmarked/amazon-bestsellers-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
