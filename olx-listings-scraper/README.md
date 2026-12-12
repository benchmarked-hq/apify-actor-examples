# OLX Scraper & New Listings Monitor (7 Countries)

<p><a href="https://apify.com/benchmarked/olx-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-light.png" alt="OLX Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

OLX listings from olx.pl, olx.ro, olx.pt, olx.bg, olx.ua, olx.kz and olx.uz with price, seller, photos, every param (brand, model, year, mileage, area, rooms…) and the full description, for resellers, property analysts and buyers watching a search: $0.50 per 1,000 listings, against $1.00 for the most used alternative covering the same sites, with no start fee.

[![OLX Scraper & New Listings Monitor (7 Countries): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-olx.png?signature=jbrE5d8E9wHDfYTr8qdy&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/olx-listings-scraper](https://apify.com/benchmarked/olx-listings-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~olx-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": 1117092519,
  "url": "https://www.olx.pl/d/oferta/iphone-16-pro-max-CID99-ID1dBcNh.html",
  "title": "iphone 16 pro max",
  "price": 3399,
  "currency": "PLN",
  "negotiable": true,
  "priceType": "arranged",
  "previousPrice": null,
  "priceLabel": "3 399 zł",
  "country": "pl",
  "categoryId": 2298,
  "category": "iPhone",
  "categoryPath": "elektronika/telefony/smartfony-telefony-komorkowe/iphone",
  "categoryType": "electronics",
  "city": "Opole",
  "district": null,
  "region": "Opolskie",
  "latitude": 50.66987,
  "longitude": 17.91934,
  "createdAt": "2026-12-06T10:38:25+01:00",
  "refreshedAt": "2026-12-10T10:39:20+01:00",
  "validTo": "2027-01-05T10:38:25+01:00",
  "promoted": true,
  "topAd": true,
  "highlighted": true,
  "urgent": false,
  "status": "active",
  "condition": "Używane",
  "sellerName": "Zuzanna",
  "sellerType": "private",
  "sellerCompany": null,
  "sellerId": 991383291,
  "sellerMemberSince": "2021-09-04T11:04:13+02:00",
  "sellerLastSeen": "2026-12-06T10:38:25+01:00",
  "sellerOnline": false,
  "sellerAbout": null,
  "sellerLogo": null,
  "hasPhone": true,
  "hasChat": true,
  "courierDelivery": false,
  "photos": [
    "https://ireland.apollo.olxcdn.com:443/v1/files/jqm3ob32jsnc-PL/image;s=462x1000",
    "https://ireland.apollo.olxcdn.com:443/v1/files/78vy1jf2crkg2-PL/image;s=462x1000",
    "https://ireland.apollo.olxcdn.com:443/v1/files/1qnf5vhtrd173-PL/image;s=903x1000"
  ],
  "params": [
    {
      "key": "state",
      "name": "Stan",
      "value": "Używane",
      "valueKey": "used"
    },
    {
      "key": "phonemodel",
      "name": "Model telefonu",
      "value": "iPhone 16 Pro Max",
      "valueKey": "iphone-16-pro-max"
    },
    {
      "key": "builtinmemory_phones",
      "name": "Wbudowana pamięć",
      "value": "256GB",
      "valueKey": "256gb"
    }
  ],
  "description": "Na sprzedaż iPhone 16 Pro Max 256 GB w kolorze czarnym (Black Titanium).\n\n Stan telefonu IDEALNY!\n\n*  Kondycja baterii: 90%\n*  Od nowości użytkowany w etui i ze szkłem ochronnym\n*  Nigdy nie był naprawiany\n*  W pełni sprawny, wszystko dział…",
  "search": "iphone | pl",
  "attributes": {
    "state": "Używane",
    "phonemodel": "<hidden in this sample>",
    "builtinmemory_phones": "<hidden in this sample>",
    "coloriphone": "<hidden in this sample>",
    "phones_features": "<hidden in this sample>"
  },
  "brand": null,
  "model": "iPhone 16 Pro Max",
  "year": null,
  "mileageKm": null,
  "engineSizeCm3": null,
  "fuel": null,
  "transmission": null,
  "areaM2": null,
  "rooms": null,
  "color": "Czarny",
  "photoCount": 4,
  "exchange": false,
  "free": false,
  "previousPriceLabel": null,
  "pushedUpAt": "2026-12-10T10:39:20+01:00",
  "offerType": "offer",
  "cityId": 12885,
  "districtId": null,
  "regionId": 12,
  "isBusiness": false,
  "sellerUuid": "f9be313b-cff0-4eab-a381-e8f8d2553329",
  "sellerOtherAds": true,
  "deliveryAvailable": true,
  "externalUrl": null,
  "descriptionHtml": "Na sprzedaż iPhone 16 Pro Max 256 GB w kolorze czarnym (Black Titanium).<br />\n<br />\n Stan telefonu IDEALNY!<br />\n<br />\n*  Kondycja baterii: 90%<br />\n*  Od nowości użytkowany w etui i ze szkłem ochronnym<br />\n*  Nigdy nie był naprawian…",
  "scrapedAt": "2026-12-12T05:45:45+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor (7 OLX sites) | $0.50 | none | new (tests below) |
| Most used alternative (other OLX site) | $1.20 | $0.00005 | 97.5% |
| 2nd most used alternative (same 6 sites and more) | $1.00 | $0.00005 | 98.9% |
| 3rd most used alternative (other OLX site) | $5.00 | $0.00005 | 100.0% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Listing returned, Free plan | $0.50 per 1,000 ($0.0005 each) |
| Listing returned, Bronze / Silver / Gold | $0.45 / $0.40 / $0.35 per 1,000 |

Not charged: empty searches, error rows (including removed single listings), wrong URLs, listings found twice, rows outside your filters. Filters and description included. No start fee.

Example: 1,000 listings = $0.50.

## What it can't do

- Past 1,000 per search, extra listings come from price bands, cheapest first, not in your sort order; listings without a price only come from the first 1,000.
- Only new mode: at most 1,000 new listings per search per run.
- OLX Brazil and OLX India are other platforms, not covered. No phone numbers (OLX needs a login).
- Paid "top" listings come first in every sort order, as on the site. "Newest" is by last refresh (3 small out-of-order pairs in 48 rows).
- olx.uz shows many prices in "UYE", its dollar unit; `currency` keeps it.
- Category and city must be written as in OLX addresses ("elektronika/telefony", "warszawa"); pasting a URL is easier.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/olx-listings-scraper](https://apify.com/benchmarked/olx-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
