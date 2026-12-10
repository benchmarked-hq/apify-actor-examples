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
  "storeDomain": "athleticbrewing.com",
  "storeName": "Athletic Brewing Company",
  "productId": 16514866741329,
  "title": "Athletic Club 60-Day Free Trial",
  "handle": "athletic-club-60-day-free-trial",
  "url": "https://athleticbrewing.com/products/athletic-club-60-day-free-trial",
  "vendor": "Athletic Brewing Company",
  "productType": "Membership",
  "tags": [
    "club-trial",
    "DISCOUNTEXCLUDE",
    "exclude-from-merchant-feed"
  ],
  "price": 29,
  "priceMin": 29,
  "priceMax": 29,
  "compareAtPrice": null,
  "onSale": false,
  "discountPercent": null,
  "currency": "USD",
  "storeCurrency": "USD",
  "available": true,
  "variantsCount": 1,
  "variantsAvailable": 1,
  "inventoryTotal": null,
  "options": [
    {
      "name": "Title",
      "values": [
        "Default Title"
      ]
    }
  ],
  "variants": [
    {
      "variantId": 63768234983505,
      "title": "Default Title",
      "sku": "AB-US-AC-MEM-TRIAL60",
      "barcode": null,
      "price": 29,
      "compareAtPrice": null,
      "available": true,
      "inventoryQuantity": null,
      "option1": "Default Title",
      "option2": null,
      "option3": null,
      "grams": 0,
      "requiresShipping": false,
      "taxable": false,
      "position": 1,
      "imageUrl": null,
      "variantUrl": "https://athleticbrewing.com/products/athletic-club-60-day-free-trial?variant=63768234983505",
      "updatedAt": "2026-12-10T14:03:40-05:00"
    }
  ],
  "imageUrl": "https://cdn.shopify.com/s/files/1/0079/3175/6625/files/club-badge_fc953762-363c-4ad8-bbdd-97e90c081904.png?v=1762440109",
  "images": [
    "https://cdn.shopify.com/s/files/1/0079/3175/6625/files/club-badge_fc953762-363c-4ad8-bbdd-97e90c081904.png?v=1762440109"
  ],
  "imagesCount": 1,
  "imagesDetailed": [
    {
      "src": "https://cdn.shopify.com/s/files/1/0079/3175/6625/files/club-badge_fc953762-363c-4ad8-bbdd-97e90c081904.png?v=1762440109",
      "width": 978,
      "height": 1000,
      "position": 1,
      "variantIds": []
    }
  ],
  "description": "Free 60-day Athletic Club membership with a qualifying order of 4 or more 6-packs or 4-packs. After 60 days, the membership renews at $29/year unless cancelled. Cancel anytime from your account.",
  "createdAt": "2026-11-28T13:00:04-05:00",
  "publishedAt": "2026-12-09T11:03:23-05:00",
  "updatedAt": "2026-12-10T14:03:40-05:00",
  "collection": null,
  "storeUrl": "https://athleticbrewing.com",
  "source": "products.json",
  "inputUrl": "https://athleticbrewing.com",
  "scrapedAt": "2026-12-10T19:03:42.599Z"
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

Bronze, Silver and Gold plans pay less: Gold is $0.22 per 1,000. Free: run start, store rows, error rows (not Shopify, blocked, password page, not found), duplicates, products removed by your filters.

Example: 1,000 products = $0.30 on the Free plan, $0.22 on Gold.

Price tracking adds no events: you pay only for products returned. Unchanged products that are not returned, error rows and `removed` rows are free.

## What it can't do

- **Stores that closed the public feed.** About a third of the big-brand stores we tried (Gymshark, Patagonia, Yeti, Mejuri and others) run a custom front end or turn the feed off. We then try `/collections/all` and the product sitemap; on 4 Dec this opened 0 of 12 such stores (their product pages are not served by Shopify). You get a free error row that says what each step answered.
- **Shopify's bot check.** 3 of 49 open stores answered with a bot check on the test day; those inputs are free error rows.
- **Inventory quantities** are exposed by only some stores; where hidden, `inventoryQuantity` stays `null` and you are not charged. At your maximum cost per run, quantities are charged only for products that were really saved.
- **Changed since** uses Shopify's update time, which moves on any edit, not only price changes.
- No reviews, metafields or sales numbers: Shopify does not publish them in the public feed.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/shopify-products-scraper](https://apify.com/benchmarked/shopify-products-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
