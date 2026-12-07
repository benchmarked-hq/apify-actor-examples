# AutoScout24 Scraper: New Listings & Price Changes

<p><a href="https://apify.com/benchmarked/autoscout24-car-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-light.png" alt="AutoScout24 Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

AutoScout24 car listings from 9 country sites (.de, .at, .it, .fr, .nl, .be, .es, .lu, .com): up to 101 fields per car (price, net price, price rating, mileage, registration, power, consumption, equipment, inspection, owners, seller and photos) for $0.39 per 1,000 cars ($0.27 on Gold). That is $0.39 vs $0.49 per 1,000 for the most used alternative on the Store, car-page details included, no start fee, and an "only new cars" mode with price changes.

**Run it on Apify: [benchmarked/autoscout24-car-listings-scraper](https://apify.com/benchmarked/autoscout24-car-listings-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "site": "de",
  "maxItems": 20,
  "includeDetails": true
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~autoscout24-car-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "f867ccd0-c534-4560-9ac3-6e1c40bc0540",
  "url": "https://www.autoscout24.de/angebote/lada-niva-lada-travel-niva-4x4-benzin-grau-cat_ma40gr200774ge1897va3523tr480386-f867ccd0-c534-4560-9ac3-6e1c40bc0540",
  "title": "Lada Niva Lada Travel Niva 4x4",
  "make": "Lada",
  "model": "Niva",
  "modelGroup": "Niva",
  "version": "Lada Travel Niva 4x4",
  "variant": "Niva",
  "motorType": null,
  "price": 13490,
  "currency": "EUR",
  "priceFormatted": "€ 13.490",
  "priceLabel": "top-price",
  "priceBeforeReduction": null,
  "mileageKm": 22500,
  "firstRegistration": "2023-08",
  "firstRegistrationYear": 2023,
  "firstRegistrationMonth": 8,
  "fuel": "Benzin",
  "gearbox": "Schaltgetriebe",
  "powerKw": 59,
  "powerHp": 80,
  "engineCcm": 1690,
  "consumptionL100km": null,
  "co2GPerKm": null,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "Caro - Autohaus Schweiger GmbH",
  "sellerId": "64687029",
  "sellerContactName": "Ihr Verkaufsteam",
  "sellerUrl": "https://www.autoscout24.de/haendler/caro-autohaus-schweiger-gmbh?atype=C",
  "sellerPhones": [
    "<hidden in this sample>"
  ],
  "sellerRating": 4.5,
  "sellerReviewCount": 50,
  "street": "Füssener Str. 50",
  "city": "Nesselwang",
  "zip": "87484",
  "countryCode": "DE",
  "highlights": "Caro powered by Schweiger - Auto kaufen. Neu gedacht.",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/f867ccd0-c534-4560-9ac3-6e1c40bc0540_50a491d6-d3e1-47f0-a0f9-c9eb12540fc1.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/f867ccd0-c534-4560-9ac3-6e1c40bc0540_4a9c7491-54c3-4217-8df3-fece0ee3101a.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/f867ccd0-c534-4560-9ac3-6e1c40bc0540_2ea0894d-1c0e-4383-8eed-059a5522085f.jpg/1280x960.webp"
  ],
  "photoCount": 26,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-07T08:07:52+00:00",
  "bodyType": "SUV/Geländewagen/Pickup",
  "bodyTypeCode": "Offroad",
  "colour": "Grau",
  "colourOriginal": "Grau",
  "colourCode": "Grey",
  "paintType": "Andere",
  "upholstery": "Stoff",
  "upholsteryColour": "Schwarz",
  "generation": "1. Generation",
  "hsnTsn": "1113/000",
  "originalMarket": "EU-Ausführung",
  "doors": 5,
  "seats": 5,
  "previousOwners": 4,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": false,
  "nonSmoking": true,
  "nextInspection": "2028-08",
  "newInspection": false,
  "warranty": null,
  "hasWarranty": true,
  "gears": 5,
  "cylinders": 4,
  "driveTrain": "4x4",
  "weightKg": null,
  "primaryFuel": "Super 95",
  "emissionClass": "Euro 6",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 15200,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 1,
  "equipment": [
    "Allwetterreifen",
    "Android Auto",
    "Anhängerkupplung"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "Armlehne",
      "Beheizbare Frontscheibe",
      "Einparkhilfe"
    ],
    "Unterhaltung/Media": [
      "Android Auto",
      "Apple CarPlay",
      "Bluetooth"
    ],
    "Extras": [
      "Allwetterreifen",
      "Anhängerkupplung",
      "Dachreling"
    ],
    "Sicherheit": [
      "Beifahrerairbag"
    ]
  },
  "description": "Caro by Schweiger - Auto kaufen. Neu gedacht.\n\n Entdecke unseren Lada Travel Niva 4x4 auf caro-auto.de. Auf der Fahrzeugseite findest du alle wichtigen Informationen - von der Servicehistorie über die Ausstattung bis hin zum dokumentierten…",
  "latitude": 47.61916,
  "longitude": 10.50801,
  "postedAt": "2026-12-02T08:04:41.791Z",
  "status": "Active",
  "dealerStockNumber": "725805",
  "views": 3023,
  "favorites": 27,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2026,
  "sellerRatingAverage": 4.3,
  "sellerRecommendPercent": 90,
  "sellerWhatsapp": "+49 (0)8361 - 92240",
  "detailsError": null
}
```

## Measured

Runs on Apify, 256 MB memory, Apify datacenter proxy.

| Tested | Input | Inputs answered | Cars | Run time | Time per 100 cars | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 4 Dec 2026 | Volkswagen, 6,000 cars asked, details off | 1 / 1 | 6,000 (all different) | 381 s | 6.4 s | $0.39 |
| 4 Dec 2026 | BMW 3 Series, 100 cars, details on | 1 / 1 | 100 | 34 s | 34 s | $0.39 |
| 4 Dec 2026 | `{}` five times in a row | 5 / 5 | 20 each | 5-8 s | | $0.39 |
| 3 Dec 2026 | 12 inputs: 9 country search URLs, 1 empty search, 1 dead car page, 1 mobile.de URL; details on | 11 / 12 (.be bug, fixed and re-tested) | 200 | 87 s | 43 s | $0.39 |

Also on 4 Dec: 9 filters (price, year, mileage, power, fuel, gearbox, seller type and country, make + model), 100 cars each: 0 outside the filter. All 9 sites: 20/20 cars from the right domain, prices in EUR.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.39 | none | new (test: all 9 sites answered) |
| Most used alternative | $0.49 | $0.005 | 99.8% |
| 2nd most used alternative | $0.99 | none | 100.0% |
| 3rd most used alternative | $4.00 | none | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Car | $0.00039 ($0.39 per 1,000) | One car returned, car-page details included |

Bronze, Silver and Gold plans pay less: $0.27 per 1,000 on Gold. Free: error rows, searches with no cars, wrong or dead URLs, cars found twice (two pages, two price bands or two searches), repeated promoted cars, all filters, and the details. A car whose page fails to open is still returned with its search-card fields and `detailsError` set; it is one Car event like any other. In "Only new" mode a price change is one Car event; unchanged cars are free. No start fee. Example: 1,000 cars with full details = $0.39.

## What it can't do

- mobile.de is not included: it refused every plain request in our test (403 "Access denied", from home and from Apify datacenter IPs).
- AutoScout24 shows at most 4,000 cars per search. Above 3,000 asked, the actor splits the search into price bands: cars without a price are then left out, and the order is band by band (cheapest first), not the sort you chose.
- Fuel, gearbox, body and colour names come in the language of the site (.de German, .it Italian...); `.com` gives English. `bodyTypeCode` and `colourCode` are English everywhere.
- Model names must be the site's own address words ("3er" on .de); when unsure paste the search URL.
- Not in AutoScout24's page data: battery capacity, last-updated date, full price history (only the old price of a reduced car), videos (0 of 220 cars).
- "Only new" sees price changes only on the pages it reads (newest first), not on every older car.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/autoscout24-car-listings-scraper](https://apify.com/benchmarked/autoscout24-car-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
