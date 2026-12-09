# Amazon Best Sellers Scraper & Rank Tracker

<p><a href="https://apify.com/benchmarked/amazon-bestsellers-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-amazon-bestsellers-scraper-light.png" alt="Amazon Best Sellers Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Amazon Best Sellers and New Releases top-100 lists, with every subcategory if you want them: rank, ASIN, title, price, offer count, rating, ratings count, image and category path, plus an optional rank tracking mode that tells you what moved since the last run. It costs $0.80 per 1,000 products, against $5.90 for the most used Amazon Best Sellers scraper, with no start fee and nothing charged for failed or empty lists.

**Run it on Apify: [benchmarked/amazon-bestsellers-scraper](https://apify.com/benchmarked/amazon-bestsellers-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "categories": [
    "Electronics"
  ],
  "listTypes": [
    "bestsellers"
  ],
  "maxItems": 100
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
  "ratingsCount": 282566,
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
  "scrapedAt": "2026-12-09T08:11:58+00:00"
}
```

## Measured

Measured on our own Apify runs, 3-4 Dec 2026 (Apify datacenter proxy, 256 MB, default settings).

| What | Result |
|---|---|
| Inputs tested | 99 inputs in 3 runs on 3 Dec, 9 test runs on 4 Dec |
| amazon.com Best Sellers and New Releases lists | 38 of 39 lists returned products (97%); the other one Amazon itself showed empty. 0 blocked |
| Full top 100 per list | 5 departments x 100 on 4 Dec: 500 of 500, ranks 1-100 on every list |
| Other marketplaces (4 Dec) | .co.uk, .de, .fr, .ca, .in: 15 of 15 lists returned products (3 per site) |
| Movers & Shakers, Most Wished For, Gift Ideas | 0 of 6 lists had products on 4 Dec: Amazon shows these empty to logged-out visitors (free rows) |
| Subcategories (depth 1 from Electronics) | the department + 18 sub-lists = 19 lists in 13.8 s |
| Wrong inputs handled as free error rows | 8 of 8 (product URL, Google URL, amazon.xyz, plain text, 2 unknown names, fake node ID, Any Department page) |
| Time per 100 products | about 5-6 s inside the run (500 products in 26 s); default input (100 products) 9-29 s in total |

Fields filled (950 products, 4 Dec, 6 marketplaces): rank, ASIN, title, image, URL, rating, ratings count, category path, breadcrumbs and ID, list type 100%; price and currency 98.8% (was 91.7%: "N offers from" prices are now read); offersCount 18.8% (only cards that say "N offers from").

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

Example: one full top-100 list = 100 products = $0.08 on the Free plan, $0.04 on Gold.

## What it can't do

- Movers & Shakers, Most Wished For and Gift Ideas: on 3-4 Dec 2026 Amazon showed these lists empty to logged-out visitors (.com, .ca, .in, .com.au). You get a free row saying so.
- Amazon shows at most 100 products per list. For more, use subcategories (depth).
- Other marketplaces: Amazon blocks some datacenter requests. Lists returned, 3 per site, before → after the 4 Dec fix (site cookies, new IP and browser fingerprint per retry): .co.uk 2/2 → 3/3, .de 2/3 → 3/3, .fr 2/3 → 3/3, .ca 3/3 → 3/3, .in 3/3 → 3/3; blocked requests 17 of 30 → 3 of 18. A list blocked on every retry is a free error row.
- The "Any Department" page has no single top-100 list. Use a department, or depth 1 from "all".

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/amazon-bestsellers-scraper](https://apify.com/benchmarked/amazon-bestsellers-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
