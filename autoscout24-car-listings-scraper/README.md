# AutoScout24 Scraper: New Listings & Price Changes

<p><a href="https://apify.com/benchmarked/autoscout24-car-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-light.png" alt="AutoScout24 Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

AutoScout24 car listings from 9 country sites (.de, .at, .it, .fr, .nl, .be, .es, .lu, .com): up to 101 fields per car (price, net price, price rating, mileage, registration, power, equipment, inspection, owners, seller and photos), for car dealers, price trackers and finance teams: $0.39 per 1,000 cars, against $0.49 for the most used alternative, car-page details included, with no start fee.

[![AutoScout24 Scraper: New Listings & Price Changes: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-autoscout24.png?signature=1tJOuXflNV20kCFufWGue&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/autoscout24-car-listings-scraper](https://apify.com/benchmarked/autoscout24-car-listings-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~autoscout24-car-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "ea22b143-9c64-4301-874c-e7468b570faa",
  "url": "https://www.autoscout24.de/angebote/bmw-3er-320d-edition-sport-diesel-schwarz-cat_ma13gr100038ge24va105mt118tr189-ea22b143-9c64-4301-874c-e7468b570faa",
  "title": "BMW 320 320d Edition Sport",
  "make": "BMW",
  "model": "320",
  "modelGroup": "3er",
  "version": "320d Edition Sport",
  "variant": "Limousine",
  "motorType": "320d",
  "price": 2999,
  "currency": "EUR",
  "priceFormatted": "€ 2.999",
  "priceLabel": "top-price",
  "priceBeforeReduction": null,
  "mileageKm": 181170,
  "firstRegistration": "2004-07",
  "firstRegistrationYear": 2004,
  "firstRegistrationMonth": 7,
  "fuel": "Diesel",
  "gearbox": "Schaltgetriebe",
  "powerKw": 110,
  "powerHp": 150,
  "engineCcm": 1995,
  "consumptionL100km": 5.7,
  "co2GPerKm": null,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "M.K. Automobile",
  "sellerId": "46173641",
  "sellerContactName": "Mohammed Khanafer",
  "sellerUrl": "https://www.autoscout24.de/haendler/m-k-automobile-baindt-schachen?atype=C",
  "sellerPhones": [
    "<hidden in this sample>"
  ],
  "sellerRating": 3.5,
  "sellerReviewCount": 2,
  "street": "Mehlisstraße 15",
  "city": "Baindt-Schachen",
  "zip": "88255",
  "countryCode": "DE",
  "highlights": "Scheckheftgepflegt, Sportfahrwerk, Sportsitze, Navigationssystem, Kurvenlicht, Sitzheizung, Alufelgen, Spoiler",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/ea22b143-9c64-4301-874c-e7468b570faa_ac36a0c2-9d15-44ae-8ff8-ab47774dbaac.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/ea22b143-9c64-4301-874c-e7468b570faa_f9595ee3-2e31-4d5f-a7e1-6dc952bd0b9c.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/ea22b143-9c64-4301-874c-e7468b570faa_7c8cf47b-61da-4521-911e-96489aa86a21.jpg/1280x960.webp"
  ],
  "photoCount": 14,
  "search": "https://www.autoscout24.de/lst/bmw?cy=D",
  "scrapedAt": "2026-12-10T19:04:18+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.39 | none | new (test: all 9 sites answered) |
| Most used alternative | $0.49 | $0.005 | 99.8% |
| 2nd most used alternative | $0.99 | none | 100.0% |
| 3rd most used alternative | $4.00 | none | 99.9% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Car | $0.00039 ($0.39 per 1,000) | One car returned, car-page details included |

Bronze, Silver and Gold plans pay less: $0.27 per 1,000 on Gold. Free: error rows, searches with no cars, wrong or dead URLs, cars found twice (two pages, two price bands or two searches), repeated promoted cars, all filters, and the details. A car whose page fails to open is still returned with its search-card fields and `detailsError` set; it is one Car event like any other. In "Only new" mode a price change is one Car event; unchanged cars are free. No start fee.

Worked example: 1,000 cars with full details = $0.39.

## What it can't do

- mobile.de is not included: it refused every plain request in our test (403 "Access denied", from home and from Apify datacenter IPs).
- AutoScout24 shows at most 4,000 cars per search. Above 3,000 asked, the actor splits the search into price bands: cars without a price are then left out, and the order is band by band (cheapest first), not the sort you chose.
- Fuel, gearbox, body and colour names come in the language of the site (.de German, .it Italian...); `.com` gives English. `bodyTypeCode` and `colourCode` are English everywhere.
- Model names must be the site's own address words ("3er" on .de); when unsure paste the search URL.
- Not in AutoScout24's page data: battery capacity, last-updated date, full price history (only the old price of a reduced car), videos (0 of 220 cars).
- "Only new" sees price changes only on the pages it reads (newest first), not on every older car.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/autoscout24-car-listings-scraper](https://apify.com/benchmarked/autoscout24-car-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
