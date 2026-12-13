# Google Shopping Scraper & Price Tracker

<p><a href="https://apify.com/benchmarked/google-shopping-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-shopping-scraper-light.png" alt="Google Shopping Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Shopping products for any search and country, with price, old price, seller, rating, reviews, delivery, brand and image, for repricing teams, shops and market researchers: $1.50 per 1,000 products plus $0.006 per results page (about $1.62 per 1,000 at 100 products per query), against $3.50 for the most used alternative, with no start fee.

[![Google Shopping Scraper & Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-shopping.png?signature=vnHGKbcdLQqDPAqzkb8h&v=3)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-shopping-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "query": "wireless earbuds",
  "position": 1,
  "title": "Bose Sport Open Earbuds - Ice Blue",
  "price": 159,
  "currency": "USD",
  "priceText": "$159.00",
  "oldPrice": 199,
  "discountPercent": 20,
  "merchant": "Bose",
  "moreSellers": true,
  "rating": 4.5,
  "reviews": 267,
  "delivery": "Free delivery",
  "freeDelivery": true,
  "freeDeliveryMinimum": null,
  "returns": "30-day returns",
  "badges": [
    "20% OFF"
  ],
  "condition": null,
  "brand": "Bose",
  "thumbnail": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTG0r7rXfHUR1OmvTwn6_LwoyYtvD4tUdLYkWjs4MCEQpoJt648I7Xej1rJ3SjTIyrY289yuLm3Q4BLAeEMwrdm3_PtvlIGz9FuVSzGIzxNE4AE8FxehidqEQ",
  "productId": "5345302349824782364",
  "catalogId": "1688839028792230468",
  "offerId": "496322304599700751",
  "groupId": "336264941607107407",
  "googlePosition": 1,
  "productUrl": "https://www.google.com/search?ibp=oshop&q=Bose+Sport+Open+Earbuds+-+Ice+Blue&prds=catalogid:1688839028792230468,gpcid:336264941607107407,headlineOfferDocid:496322304599700751,productDocid:5345302349824782364,pvt:hg,pvo:3,rds:PC_336264941607…",
  "country": "us",
  "language": "en",
  "scrapedAt": "2026-12-13T16:09:44Z"
}
```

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
- Price tracking follows a search, and Google reshuffles it between runs, so some rows are `new` every run (see Use cases).
- Reviews are Google's rounded numbers (11K = 11000).
- It depends on Apify's Google SERP proxy rendering the page.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-shopping-scraper](https://apify.com/benchmarked/google-shopping-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
