# Shopify Store Products Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/shopify-products-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-shopify-products-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-shopify-products-scraper-light.png" alt="Shopify Store Products Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Products, prices, compare-at prices, variants with SKU and stock status, images and store currency from any Shopify store or collection, for price trackers, competitor research and catalog imports: $0.30 per 1,000 products, against $1.00 for the most used alternative, with no start fee. Sites that are not Shopify get a free error row instead of a failed run.

[![Shopify Store Products Scraper & Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-shopify.png?signature=H0day5YzkJblbeUaXgoS&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "productId": 7216610836560,
  "title": "Men's Wool Cruiser Waterproof - Dark Grey (Light Grey Sole)",
  "handle": "mens-wool-cruiser-waterproof-dark-grey",
  "url": "https://www.allbirds.com/products/mens-wool-cruiser-waterproof-dark-grey",
  "vendor": "Allbirds",
  "productType": "Shoes",
  "tags": [
    "01/27 RESTOCK",
    "allbirds::carbon-score => undefined",
    "allbirds::cfId => color-91b2f405e8089ce921b032f3bf6ab27c"
  ],
  "price": 112,
  "priceMin": 112,
  "priceMax": 112,
  "compareAtPrice": 140,
  "onSale": true,
  "discountPercent": 20,
  "currency": "USD",
  "storeCurrency": "USD",
  "available": false,
  "variantsCount": 13,
  "variantsAvailable": 0,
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
      "variantId": 41325624033360,
      "title": "8",
      "sku": "A11660M080",
      "barcode": null,
      "price": 112,
      "compareAtPrice": 140,
      "available": false,
      "inventoryQuantity": null,
      "option1": "8",
      "option2": null,
      "option3": null,
      "grams": 996,
      "requiresShipping": true,
      "taxable": true,
      "position": 1,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-wool-cruiser-waterproof-dark-grey?variant=41325624033360",
      "updatedAt": "2026-12-17T08:08:33-08:00"
    },
    {
      "variantId": 41325624066128,
      "title": "8.5",
      "sku": "A11660M085",
      "barcode": null,
      "price": 112,
      "compareAtPrice": 140,
      "available": false,
      "inventoryQuantity": null,
      "option1": "8.5",
      "option2": null,
      "option3": null,
      "grams": 956,
      "requiresShipping": true,
      "taxable": true,
      "position": 2,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-wool-cruiser-waterproof-dark-grey?variant=41325624066128",
      "updatedAt": "2026-12-17T08:08:33-08:00"
    },
    {
      "variantId": 41325624098896,
      "title": "9",
      "sku": "A11660M090",
      "barcode": null,
      "price": 112,
      "compareAtPrice": 140,
      "available": false,
      "inventoryQuantity": null,
      "option1": "9",
      "option2": null,
      "option3": null,
      "grams": 996,
      "requiresShipping": true,
      "taxable": true,
      "position": 3,
      "imageUrl": null,
      "variantUrl": "https://www.allbirds.com/products/mens-wool-cruiser-waterproof-dark-grey?variant=41325624098896",
      "updatedAt": "2026-12-17T08:08:33-08:00"
    }
  ],
  "imageUrl": "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_LEFT.png?v=1757024728",
  "images": [
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_LEFT.png?v=1757024728",
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_BACK.png?v=1757024728",
    "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_TD.png?v=1757024728"
  ],
  "imagesCount": 5,
  "imagesDetailed": [
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_LEFT.png?v=1757024728",
      "width": 4000,
      "height": 4000,
      "position": 1,
      "variantIds": []
    },
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_BACK.png?v=1757024728",
      "width": 4000,
      "height": 4000,
      "position": 2,
      "variantIds": []
    },
    {
      "src": "https://cdn.shopify.com/s/files/1/1104/4168/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_TD.png?v=1757024728",
      "width": 4000,
      "height": 4000,
      "position": 3,
      "variantIds": []
    }
  ],
  "description": "Cruise into stormy season in style. Our sleek new low-profile sneaker features a waterproof Merino wool blend upper, plus a wrap-around natural rubber blend outsole and one-piece tongue design to help keep water where it belongs (outside of…",
  "createdAt": "2025-09-04T09:03:28-07:00",
  "publishedAt": "2026-12-16T09:47:31-08:00",
  "updatedAt": "2026-12-17T08:08:33-08:00",
  "collection": null,
  "storeUrl": "https://www.allbirds.com",
  "source": "Shopify",
  "inputUrl": "https://www.allbirds.com",
  "scrapedAt": "2026-12-17T16:08:33.867Z"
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

- **Restricted catalogs.** About a third of the big brands we tried limit access to product data. On 4 Dec, none of 12 such stores returned products. You get a free error row with the reason.
- **Shopify's bot check.** 3 of 49 open stores answered with a bot check on the test day; those inputs are free error rows.
- **Inventory quantities** are exposed by only some stores; where hidden, `inventoryQuantity` stays `null` and you are not charged. At your maximum cost per run, quantities are charged only for products that were really saved.
- **Changed since** uses Shopify's update time, which moves on any edit, not only price changes.
- No reviews, metafields or sales numbers: Shopify does not publish them in the catalog.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/shopify-products-scraper](https://apify.com/benchmarked/shopify-products-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
