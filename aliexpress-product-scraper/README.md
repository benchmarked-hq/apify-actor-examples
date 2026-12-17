# AliExpress Product Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/aliexpress-product-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-aliexpress-product-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-aliexpress-product-scraper-light.png" alt="AliExpress Product Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

AliExpress products from keyword searches, category pages or product URLs, with price, discount, rating, exact sold count, badges and delivery estimate, for dropshippers, sellers and price trackers: $0.50 per 1,000 products, against $2.49 plus a $0.05 start fee for the most used alternative, with no start fee here.

[![AliExpress Product Scraper & Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-aliexpress.png?signature=1gF2lG5pLk29o64JXJ8v6&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/aliexpress-product-scraper](https://apify.com/benchmarked/aliexpress-product-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~aliexpress-product-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "skuId": "12000055943755652",
  "regularPrice": 16.74,
  "sellerPrice": 33.48,
  "soldExact": 626,
  "categoryId": "63705",
  "categoryIds": [
    "44",
    "100000306",
    "63705"
  ],
  "isChoice": false,
  "isTopSelling": false,
  "freeShipping": true,
  "shippingFee": 0,
  "deliveryDaysMin": 4,
  "deliveryDaysMax": 12,
  "deliveryDateMin": "2026-12-21",
  "deliveryDateMax": "2026-12-29",
  "isNewShopperPrice": true,
  "taxRate": null,
  "badges": [
    "Local+",
    "Welcome deal"
  ],
  "id": "1005009986162168",
  "url": "https://www.aliexpress.com/item/1005009986162168.html",
  "title": "SK26 Bluetooth 5.4 Wireless Earphones Small Earbuds Sleeping Sport Invisible Headphones Bass Sound Quality Headset Sliding Cover",
  "price": 8.1,
  "originalPrice": null,
  "discountPercent": 75,
  "currency": "USD",
  "priceText": "US $8.10",
  "rating": 4.9,
  "reviewsCount": null,
  "sold": 626,
  "soldText": "626 sold",
  "storeName": null,
  "storeId": null,
  "storeRating": null,
  "image": "https://ae-pic-a1.aliexpress-media.com/kf/Sc7e00ad6ceea40ae95b32b724322bea98.jpg",
  "images": [
    "https://ae-pic-a1.aliexpress-media.com/kf/Sc7e00ad6ceea40ae95b32b724322bea98.jpg",
    "https://ae-pic-a1.aliexpress-media.com/kf/S1e6e139f75c040db94d28ffb18a137a5l.jpg",
    "https://ae-pic-a1.aliexpress-media.com/kf/S9731b70894da401ab3f17b83e12e065dC.png"
  ],
  "isAd": false,
  "shipFrom": "US",
  "listedAt": "2025-09-18",
  "position": 1,
  "shipTo": "US",
  "source": "wireless earbuds",
  "detailsIncluded": false,
  "scrapedAt": "2026-12-17T16:19:00+00:00",
  "isFreeGift": false
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 (+ $1.00 with details) | none | new (test: 13 of 13 searches) |
| Most used alternative | $2.49 (+ $3.99 with details) | $0.05 | 98.9% |
| 2nd most used alternative | $8.00 (product URLs only) | $0.00005 | 91.8% |
| 3rd most used alternative | n/a (charges per search card: $0.57; $1.00 with details) | $0.00005 | 96.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze / Silver / Gold |
|---|---|---|
| Product returned | $0.50 per 1,000 ($0.0005 each) | $0.45 / $0.40 / $0.35 per 1,000 |
| Add-on: full details (only when returned) | $1.00 per 1,000 | $1.00 per 1,000 |

Not charged: the run start, free-gift items without a price (`isFreeGift: true`), error rows when the run also returns data, products found twice, and the details add-on when the details call fails. A run that finds nothing at all because of the input (only wrong URLs, removed products, searches with no products, nothing changed in tracking) returns one summary row with the reason, charged as one product ($0.0005). A run blocked on our side costs $0. All filters are included.

Worked example: 1,000 products = $0.50 on the Free plan; with details $1.50.

Price tracking adds no events; unchanged products are hidden and free unless you ask for them.

## What it can't do

- AliExpress shows at most 60 pages of 60 products per search; split big searches by keyword or category.
- Store pages (`/store/...`) are not supported. You get an error row (free when the run also returns data).
- Some search cards lack rating (79% filled) or original price (17%); store name, review count and shipping cost come only with details.
- Store rating on 7 of 50 detailed products; no rating histogram (not in the product data).
- Details are slower (about 5 s per product). A product whose details stay blocked keeps its search fields, gets `detailsError` and is charged as a product only.
- `price` is what a new visitor pays (often a welcome price, `isNewShopperPrice`).
- In tracking on a search, `new` also means "entered the results" (6 of 60 in our run 2).
- No review texts, logged-in prices or coupons.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/aliexpress-product-scraper](https://apify.com/benchmarked/aliexpress-product-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
