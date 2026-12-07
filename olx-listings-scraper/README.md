# OLX Scraper & New Listings Monitor (7 Countries)

<p><a href="https://apify.com/benchmarked/olx-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-olx-listings-scraper-light.png" alt="OLX Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

OLX listings from olx.pl, olx.ro, olx.pt, olx.bg, olx.ua, olx.kz and olx.uz with price, seller, photos, every param (brand, model, year, mileage, area, rooms…) and the full description, for $0.50 per 1,000 listings ($0.35 on Gold). That is half the $1.00 per 1,000 of the most used alternative covering the same sites, with the description included and no start fee.

**Run it on Apify: [benchmarked/olx-listings-scraper](https://apify.com/benchmarked/olx-listings-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keyword": "iphone",
  "country": "pl",
  "maxItems": 50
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~olx-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": 1105721267,
  "url": "https://www.olx.pl/d/oferta/iphone-xr-red-128-gb-CID99-ID1cPuBZ.html",
  "title": "Iphone Xr RED 128 GB",
  "price": 770,
  "currency": "PLN",
  "negotiable": false,
  "priceType": "price",
  "previousPrice": null,
  "priceLabel": "770 zł",
  "country": "pl",
  "categoryId": 2298,
  "category": "iPhone",
  "categoryPath": "elektronika/telefony/smartfony-telefony-komorkowe/iphone",
  "categoryType": "electronics",
  "city": "Murowana Goślina",
  "district": null,
  "region": "Wielkopolskie",
  "latitude": 52.57379,
  "longitude": 17.01054,
  "createdAt": "2026-10-18T17:12:16+02:00",
  "refreshedAt": "2026-11-22T18:48:08+01:00",
  "validTo": "2026-12-22T18:47:07+01:00",
  "promoted": true,
  "topAd": true,
  "highlighted": true,
  "urgent": false,
  "status": "active",
  "condition": "Używane",
  "sellerName": "wiesław",
  "sellerType": "private",
  "sellerCompany": null,
  "sellerId": 5640579,
  "sellerMemberSince": "2012-01-16T19:27:39+01:00",
  "sellerLastSeen": "2026-12-06T20:31:06+01:00",
  "sellerOnline": false,
  "sellerAbout": null,
  "sellerLogo": null,
  "hasPhone": true,
  "hasChat": true,
  "courierDelivery": false,
  "photos": [
    "https://ireland.apollo.olxcdn.com:443/v1/files/6eablnsky9xc1-PL/image;s=1000x750",
    "https://ireland.apollo.olxcdn.com:443/v1/files/9vtcqf26n1kn3-PL/image;s=1000x750",
    "https://ireland.apollo.olxcdn.com:443/v1/files/0u9nnf81r3pw-PL/image;s=1000x750"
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
      "value": "iPhone XR",
      "valueKey": "iphone-xr"
    },
    {
      "key": "builtinmemory_phones",
      "name": "Wbudowana pamięć",
      "value": "128GB",
      "valueKey": "128gb"
    }
  ],
  "description": "Używany iPhone XR w kolorze czerwonym z wbudowaną pamięcią 128GB. Telefon w bardzo dobrym stanie, stan idealny cały zabezpieczony szkłem ochronnym oraz etui bateria na poziomie 86% \nTelefon bez jakichkolwiek rys stan perfekcyjny\nPolecam i z…",
  "search": "iphone | pl",
  "attributes": {
    "state": "Używane",
    "phonemodel": "<hidden in this sample>",
    "builtinmemory_phones": "<hidden in this sample>",
    "phonecharger": "<hidden in this sample>"
  },
  "brand": null,
  "model": "iPhone XR",
  "year": null,
  "mileageKm": null,
  "engineSizeCm3": null,
  "fuel": null,
  "transmission": null,
  "areaM2": null,
  "rooms": null,
  "color": null,
  "photoCount": 8,
  "exchange": false,
  "free": false,
  "previousPriceLabel": null,
  "pushedUpAt": null,
  "offerType": "offer",
  "cityId": 32797,
  "districtId": null,
  "regionId": 1,
  "isBusiness": false,
  "sellerUuid": "3dfa80b6-a00d-4a4f-965d-1cdbdb9c175e",
  "sellerOtherAds": true,
  "deliveryAvailable": true,
  "externalUrl": null,
  "descriptionHtml": "Używany iPhone XR w kolorze czerwonym z wbudowaną pamięcią 128GB. Telefon w bardzo dobrym stanie, stan idealny cały zabezpieczony szkłem ochronnym oraz etui bateria na poziomie 86% <br />\nTelefon bez jakichkolwiek rys stan perfekcyjny<br />…",
  "scrapedAt": "2026-12-07T08:12:07+00:00"
}
```

## Measured

Runs on Apify, 256 MB memory, Apify datacenter proxy.

| Tested | Input | Searches answered | Listings | Run time | Time per 100 listings | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 4 Dec 2026 | `{}` (default input), 10 runs in a row | 10 / 10 | 50 each | 6–32 s | 12–64 s (start-up) | $0.50 |
| 4 Dec 2026 | "iphone", olx.pl, max 3,000 (past the 1,000 cap) | 1 / 1 | 3,000 unique | 266 s | 8.9 s | $0.50 |
| 4 Dec 2026 | 8 searches, 7 countries, 20 each | 7 / 8 (olx.ro fixed, re-test 3 / 3) | 200 | 10–20 s | — | $0.50 |
| 4 Dec 2026 | 12 car and flat category URLs in 7 countries, 50 each | 12 / 12 | 600 | 49 s | 8.2 s | $0.50 |
| 4 Dec 2026 | 2 keywords, Warsaw, phones, 1,000–2,000 PLN, private, newest | 2 / 2 | 200 | 23 s | 12 s | $0.50 |
| 3 Dec 2026 | 25 inputs: keywords with filters, 20 search URLs in 6 countries | 20 / 21 | 1,200 | 88 s | 7.4 s | $0.50 |

Sample: 4,000 listings in 7 countries. City and seller 100%, price and description 99.9%, params 99.6%, photos 99.2%.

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
