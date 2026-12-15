# Shopify Store Products Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/shopify-products-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-shopify-products-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-shopify-products-scraper-light.png" alt="Shopify Store Products Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Products, prices, compare-at prices, variants with SKU and stock status, images and store currency from any Shopify store or collection, for price trackers, competitor research and catalog imports: $0.30 per 1,000 products, against $1.00 for the most used alternative, with no start fee. Sites that are not Shopify get a free error row instead of a failed run.

[![Shopify Store Products Scraper & Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-shopify.png?signature=H0day5YzkJblbeUaXgoS&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/shopify-products-scraper](https://apify.com/benchmarked/shopify-products-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~shopify-products-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "product",
  "storeDomain": "www.allbirds.com",
  "storeName": "Allbirds",
  "productId": 7205191974992,
  "title": "Men's Dasher NZ - Anthracite (Dark Anthracite Sole)",
  "handle": "mens-dasher-nz-anthracite",
  "url": "https://www.allbirds.com/products/mens-dasher-nz-anthracite",
  "vendor": "Allbirds",
  "productType": "Shoes",
  "tags": [
    "01/27 RESTOCK",
    "allbirds::carbon-score => undefined",
    "allbirds::cfId => color-ec0dcc8441508c674c885b8c8a990cfa"
  ],
  "price": 140,
  "priceMin": 140,
  "priceMax": 140,
  "compareAtPrice": null,
  "onSale": false,
  "discountPercent": null,
  "currency": "USD",
  "storeCurrency": "USD",
  "available": true,
  "variantsCount": 13,
  "variantsAvailable": 1,
  "inventoryTotal": null,
  "options": [
    {
      "name": "Size",
      "values": [
        "8",
        "8.5",
        "9"
      ]
    }
  ],
  "variants": [
    {
      "variantId": 41271176757328,
      "title": "8",
      "sku": "A12417M080",
      "barcode": null,
      "price": 140,
      "compareAtPrice": null,
      "available": false,
      "inventoryQuantity": null,
      "option1": "8",
      "option2": null,
      "option3": null,
      "grams": 914,
      "requiresShipping": true,
      "taxable": true,
      "position": 1,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-dasher-nz-anthracite?variant=41271176757328",
      "updatedAt": "2026-12-15T11:14:26-08:00"
    },
    {
      "variantId": 41271176790096,
      "title": "8.5",
      "sku": "A12417M085",
      "barcode": null,
      "price": 140,
      "compareAtPrice": null,
      "available": false,
      "inventoryQuantity": null,
      "option1": "8.5",
      "option2": null,
      "option3": null,
      "grams": 927,
      "requiresShipping": true,
      "taxable": true,
      "position": 2,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-dasher-nz-anthracite?variant=41271176790096",
      "updatedAt": "2026-12-15T11:14:26-08:00"
    },
    {
      "variantId": 41271176822864,
      "title": "9",
      "sku": "A12417M090",
      "barcode": null,
      "price": 140,
      "compareAtPrice": null,
      "available": false,
      "inventoryQuantity": null,
      "option1": "9",
      "option2": null,
      "option3": null,
      "grams": 936,
      "requiresShipping": true,
      "taxable": true,
      "position": 3,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-dasher-nz-anthracite?variant=41271176822864",
      "updatedAt": "2026-12-15T11:14:26-08:00"
    }
  ],
  "imageUrl": "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_LEFT.png?v=1768948005",
  "images": [
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_LEFT.png?v=1768948005",
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_BACK.png?v=1768948005",
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_TD.png?v=1768948006"
  ],
  "imagesCount": 5,
  "imagesDetailed": [
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_LEFT.png?v=1768948005",
      "width": 4000,
      "height": 4000,
      "position": 1,
      "variantIds": []
    },
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_BACK.png?v=1768948005",
      "width": 4000,
      "height": 4000,
      "position": 2,
      "variantIds": []
    },
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A12416_26Q1_Dasher-NZ-Anthracite-Dark-Anthr_PDP_TD.png?v=1768948006",
      "width": 4000,
      "height": 4000,
      "position": 3,
      "variantIds": []
    }
  ],
  "description": "A new take on our fan-favorite Dasher, made for busy days and spontaneous plans. Lightweight, breathable comfort keeps you cool as you move, with added heel protection where it counts. Fast when you want. Comfortable always.",
  "createdAt": "2025-08-06T18:54:33-07:00",
  "publishedAt": "2026-12-15T09:04:20-08:00",
  "updatedAt": "2026-12-15T11:14:26-08:00",
  "collection": null,
  "storeUrl": "https://www.allbirds.com",
  "source": "products.json",
  "inputUrl": "https://www.allbirds.com",
  "scrapedAt": "2026-12-15T19:14:25.878Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.30 | $0 | new (tests: 94% of open stores) |
| Most used alternative | $1.00 | $0.00005 | 88.4% |
| 2nd most used alternative | $0.90 | $0.001 | 99.2% |
| 3rd most used alternative | $1.20 | $0.00005 | 96.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Product | $0.30 per 1,000 | Each product saved to the dataset |
| Inventory quantity | $0.30 per 1,000 | Only with the add-on on, only when the store exposed a quantity |

Bronze, Silver and Gold plans pay less: Gold is $0.22 per 1,000. Free: run start, store rows, error rows when the run also returns data (not Shopify, blocked, password page, not found), duplicates, products removed by your filters. A run that finds nothing at all because of the input returns one summary row charged as one product ($0.0003 on the Free plan); a run blocked on our side costs $0.

Example: 1,000 products = $0.30 on the Free plan, $0.22 on Gold.

Price tracking adds no events: you pay only for products returned. Unchanged products that are not returned, error rows (when the run also returns data) and `removed` rows are free. A run with no changes at all returns one summary row charged as one product ($0.0003).

## What it can't do

- **Stores that closed the public feed.** About a third of the big-brand stores we tried (Gymshark, Patagonia, Yeti, Mejuri and others) run a custom front end or turn the feed off. On 4 Dec we could not open any of 12 such stores (their product pages are not served by Shopify). You get a free error row that says what each step answered.
- **Shopify's bot check.** 3 of 49 open stores answered with a bot check on the test day; those inputs are free error rows.
- **Inventory quantities** are exposed by only some stores; where hidden, `inventoryQuantity` stays `null` and you are not charged. At your maximum cost per run, quantities are charged only for products that were really saved.
- **Changed since** uses Shopify's update time, which moves on any edit, not only price changes.
- No reviews, metafields or sales numbers: Shopify does not publish them in the public feed.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/shopify-products-scraper](https://apify.com/benchmarked/shopify-products-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
