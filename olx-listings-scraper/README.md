# OLX Scraper & New Listings Monitor (7 Countries)

<p><a href="https://apify.com/benchmarked/olx-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-light.png" alt="OLX Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

OLX listings from olx.pl, olx.ro, olx.pt, olx.bg, olx.ua, olx.kz and olx.uz with price, seller, photos, every param (brand, model, year, mileage, area, rooms…) and the full description, for resellers, property analysts and buyers watching a search: $0.50 per 1,000 listings, against $1.00 for the most used alternative covering the same sites, with no start fee.

[![OLX Scraper & New Listings Monitor (7 Countries): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-olx.png?signature=jbrE5d8E9wHDfYTr8qdy&v=3)](https://github.com/benchmarked-hq/scrapeoff)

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
  "id": 1103286780,
  "url": "https://www.olx.pl/d/oferta/iphone-18-pro-256gb-czarny-wieksza-bateria-esim-CID99-ID1cFhi4.html",
  "title": "iPhone 18 Pro 256GB Czarny (Większa bateria/eSIM)",
  "price": 5500,
  "currency": "PLN",
  "negotiable": false,
  "priceType": "price",
  "previousPrice": null,
  "priceLabel": "5 500 zł",
  "country": "pl",
  "categoryId": 2298,
  "category": "iPhone",
  "categoryPath": "elektronika/telefony/smartfony-telefony-komorkowe/iphone",
  "categoryType": "electronics",
  "city": "Częstochowa",
  "district": "Północ",
  "region": "Śląskie",
  "latitude": 50.84602,
  "longitude": 19.13554,
  "createdAt": "2026-10-07T17:25:09+02:00",
  "refreshedAt": "2026-12-14T19:09:52+01:00",
  "validTo": "2027-01-05T16:25:09+01:00",
  "promoted": true,
  "topAd": true,
  "highlighted": true,
  "urgent": false,
  "status": "active",
  "condition": "Nowe",
  "sellerName": "Marek",
  "sellerType": "private",
  "sellerCompany": null,
  "sellerId": 32988433,
  "sellerMemberSince": "2015-07-23T11:21:05+02:00",
  "sellerLastSeen": "2026-11-18T18:49:36+01:00",
  "sellerOnline": false,
  "sellerAbout": null,
  "sellerLogo": null,
  "hasPhone": true,
  "hasChat": true,
  "courierDelivery": false,
  "photos": [
    "https://ireland.apollo.olxcdn.com:443/v1/files/mv3ps3rmzmdi1-PL/image;s=1000x750",
    "https://ireland.apollo.olxcdn.com:443/v1/files/ep3zeeq24t2h2-PL/image;s=1000x750",
    "https://ireland.apollo.olxcdn.com:443/v1/files/neyppmsr0bdc-PL/image;s=1000x750"
  ],
  "params": [
    {
      "key": "state",
      "name": "Stan",
      "value": "Nowe",
      "valueKey": "new"
    },
    {
      "key": "phonemodel",
      "name": "Model telefonu",
      "value": "iPhone 18 Pro",
      "valueKey": "iphone-18-pro"
    },
    {
      "key": "builtinmemory_phones",
      "name": "Wbudowana pamięć",
      "value": "256GB",
      "valueKey": "256gb"
    }
  ],
  "description": "iPhone 18 Pro 256 GB \n\nMam do zaoferowania fabrycznie nowego iPhone'a 18 Pro 256 GB w kompletnym zestawie. \n\nNa ekranie fabrycznie znajduje się ochronna naklejka.\n\nDostępne kolory:\n\n* Black (Czarny)\n\nKluczowe cechy oferty:\n\n* Model: iPhone…",
  "search": "iphone | pl",
  "attributes": {
    "state": "Nowe",
    "phonemodel": "<hidden in this sample>",
    "builtinmemory_phones": "<hidden in this sample>",
    "rammemory_phones": "<hidden in this sample>",
    "coloriphone": "<hidden in this sample>",
    "guarantee": "Oferty z gwarancją",
    "phonecharger": "<hidden in this sample>",
    "sim_options": "eSIM"
  },
  "brand": null,
  "model": "iPhone 18 Pro",
  "year": null,
  "mileageKm": null,
  "engineSizeCm3": null,
  "fuel": null,
  "transmission": null,
  "areaM2": null,
  "rooms": null,
  "color": "Czarny",
  "photoCount": 5,
  "exchange": false,
  "free": false,
  "previousPriceLabel": null,
  "pushedUpAt": "2026-12-14T19:09:52+01:00",
  "offerType": "offer",
  "cityId": 4765,
  "districtId": 87,
  "regionId": 6,
  "isBusiness": false,
  "sellerUuid": "4b6bda7f-c1b1-4d73-96e4-1d91209cdf34",
  "sellerOtherAds": true,
  "deliveryAvailable": true,
  "externalUrl": null,
  "descriptionHtml": "iPhone 18 Pro 256 GB <br />\n<br />\nMam do zaoferowania fabrycznie nowego iPhone'a 18 Pro 256 GB w kompletnym zestawie. <br />\n<br />\nNa ekranie fabrycznie znajduje się ochronna naklejka.<br />\n<br />\nDostępne kolory:<br />\n<br />\n* Black (C…",
  "scrapedAt": "2026-12-15T19:22:24+00:00"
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

Not charged: error rows when the run also returns data (including removed single listings), listings found twice, rows outside your filters, and any run blocked on our side. A run that finds nothing at all because of the input (empty search, wrong URLs, nothing new) is charged as one listing ($0.0005) for its summary row. Filters and description included. No start fee.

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
