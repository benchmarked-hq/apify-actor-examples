# Amazon Best Sellers Scraper & Rank Tracker

<p><a href="https://apify.com/benchmarked/amazon-bestsellers-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-light.png" alt="Amazon Best Sellers Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Amazon Best Sellers and New Releases top-100 lists, with every subcategory if you want them (rank, ASIN, title, price, rating, ratings count, image, category path) and an optional rank tracker, for product researchers and sellers: $0.80 per 1,000 products, against $5.90 for the most used alternative, with no start fee.

[![Amazon Best Sellers Scraper & Rank Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-amazon-bestsellers.png?signature=1tWDRIFYC7u6e8YnL27nz&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "asin": "B08JHCVHTY",
  "title": "blink plus plan with monthly auto-renewal",
  "price": 11.99,
  "priceText": "$11.99",
  "currency": "USD",
  "offersCount": null,
  "rating": 4.4,
  "ratingsCount": 282717,
  "image": "https://images-na.ssl-images-amazon.com/images/I/31YHGbJsldL.png",
  "url": "https://www.amazon.com/dp/B08JHCVHTY",
  "listType": "bestsellers",
  "listTypeName": "Best Sellers",
  "categoryName": "Electronics",
  "categoryPath": "Electronics",
  "categoryBreadcrumbs": [
    "Electronics"
  ],
  "categoryId": "electronics",
  "categoryUrl": "https://www.amazon.com/gp/bestsellers/electronics",
  "marketplace": "amazon.com",
  "input": "Electronics",
  "scrapedAt": "2026-12-16T16:09:33+00:00"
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

Free: run start, error rows when the run also returns data, runs blocked on our side, all filters (list type, depth, limits). A run that finds nothing at all because of the input (wrong inputs, categories not found, lists Amazon shows empty) returns one `type: "empty"` summary row, charged as one product ($0.0008).

Worked example: one full top-100 list = 100 products = $0.08 on the Free plan, $0.04 on Gold.

## What it can't do

- Movers & Shakers, Most Wished For and Gift Ideas: on 3-4 Dec 2026 Amazon showed these lists empty to logged-out visitors (.com, .ca, .in, .com.au). You get an error row saying so.
- Amazon shows at most 100 products per list. For more, use subcategories (depth).
- Other marketplaces: Lists returned, 3 per site, before → after the 4 Dec fix: .co.uk 2/2 → 3/3, .de 2/3 → 3/3, .fr 2/3 → 3/3, .ca 3/3 → 3/3, .in 3/3 → 3/3; blocked requests 17 of 30 → 3 of 18. A list that could not be fetched is an error row (free).
- The "Any Department" page has no single top-100 list. Use a department, or depth 1 from "all".

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/amazon-bestsellers-scraper](https://apify.com/benchmarked/amazon-bestsellers-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
