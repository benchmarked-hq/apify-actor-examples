# Coles, Woolworths & ALDI Scraper with Price Tracking

<p><a href="https://apify.com/benchmarked/coles-woolworths-aldi-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-coles-woolworths-aldi-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-coles-woolworths-aldi-scraper-light.png" alt="Coles, Woolworths & ALDI Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Australian supermarket prices from Coles, Woolworths and ALDI in one run: price, unit price per kg or litre, was-price, multi-buy offers, category, stock, nutrition and ingredients (Woolworths), plus price-change tracking, for 0.50 $ per 1,000 products (0.35 $ on Gold). That is 66% under the most used alternative on the Store (1.49 $ per 1,000, one store only), with no start fee.

**Run it on Apify: [benchmarked/coles-woolworths-aldi-scraper](https://apify.com/benchmarked/coles-woolworths-aldi-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "store": "all",
  "searchTerms": [
    "milk"
  ],
  "maxItemsPerSearch": 50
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~coles-woolworths-aldi-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "store": "coles",
  "productId": "8150288",
  "name": "Full Cream Milk",
  "brand": "Coles",
  "size": "3L",
  "price": 4.95,
  "wasPrice": null,
  "onSpecial": false,
  "savings": null,
  "specialType": "Everyday low price",
  "unitPrice": "$1.65/ 1L",
  "unitPriceValue": 1.65,
  "unitPriceUnit": "1L",
  "inStock": true,
  "barcode": null,
  "category": "DY MILK > WHOLE WHITE",
  "imageUrl": "https://productimages.coles.com.au/productimages/8/8150288.jpg",
  "url": "https://www.coles.com.au/product/coles-full-cream-milk-3l-8150288",
  "promotionText": null,
  "promotionType": "low-price",
  "isLowPrice": true,
  "multiBuyQuantity": null,
  "multiBuyPrice": null,
  "department": "Dairy, Eggs & Fridge",
  "aisle": "Full Cream Milk",
  "categoryPath": [
    "Dairy, Eggs & Fridge",
    "Milk",
    "Full Cream Milk"
  ],
  "maxQuantity": 20,
  "availableQuantity": 3730,
  "imageUrls": [
    "https://productimages.coles.com.au/productimages/8/8150288.jpg"
  ],
  "description": null,
  "ingredients": null,
  "allergens": null,
  "mayContain": null,
  "dietaryTags": null,
  "healthStarRating": null,
  "nutrition": null,
  "isSponsored": false,
  "specialStartDate": null,
  "sizeValue": 3,
  "sizeUnit": "L",
  "savingsPercent": null,
  "standardUnitPrice": 1.65,
  "standardUnit": "L",
  "sameProductKey": "cream-full-milk|3000ml",
  "position": 1,
  "search": "milk",
  "currency": "AUD",
  "scrapedAt": "2026-12-07T08:07:15Z"
}
```

## Measured

Runs on Apify, 256 MB memory. Woolworths and ALDI on the Apify datacenter proxy, Coles on Australian residential IPs.

| Tested | Inputs | Inputs answered | Products | Run time | Time per 100 products | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | 102: 30 search terms on all 3 stores, 12 URLs (search, category and product pages of each store, 3 wrong) | 102 / 102 (100%), 0 blocked | 1,780 (Coles 625, Woolworths 616, ALDI 539) | 116 s | 6.5 s | 0.50 $ |
| 4 Dec 2026 | 10 search terms on all 3 stores + 3 Coles URLs, 12 each | 33 / 33 | 374 (12 per term per store; ALDI has 1 "tim tam") | 41 s | 10.9 s | 0.50 $ |
| 4 Dec 2026 | Woolworths and ALDI "chocolate", ALDI Pantry, 500 each | 3 / 3 | 1,258 (ALDI has 258 chocolate) | 86 s | 6.8 s | 0.50 $ |

Sample: everyday groceries, a nonsense word and wrong URLs (free error rows). 98% of products had a unit price.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor (3 stores) | 0.50 $ | none | new (test: 102 of 102 inputs) |
| Most used alternative (1 store) | 1.49 $ | 0.005 $ | 99.7% |
| 2nd most used alternative (1 store) | 0.60 $ | 0.008 $ | 99.9% |
| 3rd most used alternative (1 store) | 3.00 $ | 0.005 $ | 100.0% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Product returned, free Apify plan | 0.50 $ per 1,000 (0.0005 $ each) |
| Product returned, Bronze / Silver / Gold | 0.45 $ / 0.40 $ / 0.35 $ per 1,000 |

Free: inputs with no products, error rows (wrong URL, store did not answer), products your filters skip, products found twice across your searches, unchanged products in price tracking, and the residential IPs used for Coles. No start fee. Example: 1,000 products from all three stores = 0.50 $.

## What it can't do

- **ALDI has no online shop in Australia**: `inStock` is empty for ALDI, and ALDI shows no was-prices (0 of 758), so ALDI rows never show `onSpecial: true`.
- Prices are each store's online prices for its default location. No postcode or store choice: each store ties location to a session or store lookup we have not built.
- Barcode, ingredients, allergens and nutrition only from Woolworths; Coles and ALDI result lists do not carry them. No ratings or reviews from any store.
- Coles multi-buy offers ("Pick any 2 for $14") count as specials but have no was-price: with "Only specials", 30 of 30 Coles rows were on special, 19 with a was-price and 11 multi-buy.
- `sameProductKey` is a name match, not a barcode: in a 150-product "milk" run, 9 keys were shared by 2 stores or more, 2 by all three, mostly house brands.
- Coles depends on residential IPs; if Coles tightens its bot wall, Coles rows can fail (free) while Woolworths and ALDI keep working.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/coles-woolworths-aldi-scraper](https://apify.com/benchmarked/coles-woolworths-aldi-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
