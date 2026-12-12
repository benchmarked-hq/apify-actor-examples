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
  "id": "bff51a2c-d09c-44b9-b822-dbd39d9f9811",
  "url": "https://www.autoscout24.de/angebote/volkswagen-polo-benzin-grau-cat_ma74gr100099ge174va160mt275tr480900-bff51a2c-d09c-44b9-b822-dbd39d9f9811",
  "title": "Volkswagen Polo Sedan",
  "make": "Volkswagen",
  "model": "Polo Sedan",
  "modelGroup": "Polo",
  "version": "Classic",
  "variant": "Classic",
  "motorType": "1.4",
  "price": 599,
  "currency": "EUR",
  "priceFormatted": "€ 599",
  "priceLabel": "unknown",
  "priceBeforeReduction": null,
  "mileageKm": 220000,
  "firstRegistration": "2004-04",
  "firstRegistrationYear": 2004,
  "firstRegistrationMonth": 4,
  "fuel": "Benzin",
  "gearbox": "Schaltgetriebe",
  "powerKw": 55,
  "powerHp": 75,
  "engineCcm": 1390,
  "consumptionL100km": null,
  "co2GPerKm": null,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "Autohaus 1A",
  "sellerId": "60686129",
  "sellerContactName": "Kocal",
  "sellerUrl": "https://www.autoscout24.de/haendler/autohaus-1a?atype=C",
  "sellerPhones": [
    "<hidden in this sample>"
  ],
  "sellerRating": 5,
  "sellerReviewCount": 1,
  "street": "Herrenwiesenweg 1a",
  "city": "Sandhausen",
  "zip": "69207",
  "countryCode": "DE",
  "highlights": null,
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/bff51a2c-d09c-44b9-b822-dbd39d9f9811_1f05c154-2c36-42c4-95a6-8759a9133750.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/bff51a2c-d09c-44b9-b822-dbd39d9f9811_c8a78c0f-e26c-480a-99d6-7bfbe50653b3.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/bff51a2c-d09c-44b9-b822-dbd39d9f9811_35c47165-936b-44f9-a26d-d00420af3c1a.jpg/1280x960.webp"
  ],
  "photoCount": 8,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-12T05:41:35+00:00",
  "bodyType": "Limousine",
  "bodyTypeCode": "Sedan",
  "colour": "Grau",
  "colourOriginal": "Reflexsilber metallic",
  "colourCode": "Grey",
  "paintType": "Metallisch",
  "upholstery": "Stoff",
  "upholsteryColour": null,
  "generation": "4",
  "hsnTsn": null,
  "originalMarket": null,
  "doors": 4,
  "seats": 5,
  "previousOwners": 4,
  "hadAccident": null,
  "accidentFree": null,
  "fullServiceHistory": false,
  "nonSmoking": false,
  "nextInspection": null,
  "newInspection": false,
  "warranty": null,
  "hasWarranty": false,
  "gears": null,
  "cylinders": 4,
  "driveTrain": null,
  "weightKg": null,
  "primaryFuel": null,
  "emissionClass": "Euro 4",
  "emissionSticker": null,
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": null,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 0,
  "equipment": [
    "Airbag hinten",
    "Alufelgen",
    "Antiblockiersystem"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "Elektrische Fensterheber",
      "Elektrische Seitenspiegel",
      "Getönte Scheiben"
    ],
    "Extras": [
      "Alufelgen"
    ],
    "Sicherheit": [
      "Airbag hinten",
      "Antiblockiersystem",
      "Beifahrerairbag"
    ]
  },
  "description": "Der Volkswagen Polo Sedan ist eine 4-türige Limousine mit 5 Sitzplätzen, angetrieben von einem 1.390 cm³ Benzinmotor mit 55 kW / 75 PS und Schaltgetriebe. Das Fahrzeug stammt aus dem April 2004 und hat eine Laufleistung von 220.000 km. Es i…",
  "latitude": 49.35074,
  "longitude": 8.65757,
  "postedAt": "2026-12-09T18:22:10.609Z",
  "status": "Active",
  "dealerStockNumber": null,
  "views": 28,
  "favorites": 1,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2026,
  "sellerRatingAverage": 5,
  "sellerRecommendPercent": 100,
  "sellerWhatsapp": null,
  "detailsError": null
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
