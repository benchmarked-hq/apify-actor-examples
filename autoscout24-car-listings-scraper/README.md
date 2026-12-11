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
  "id": "786befda-57cb-4229-abd6-9afb6ac8ff0d",
  "url": "https://www.autoscout24.de/angebote/opel-crossland-1-2-turbo-innovation-head-up-kamera-benzin-silber-cat_ma54gr75650ge1026va2595mt3932tr4593-786befda-57cb-4229-abd6-9afb6ac8ff0d",
  "title": "Opel Crossland X 1.2 TURBO/INNOVATION/HEAD UP/KAMERA",
  "make": "Opel",
  "model": "Crossland X",
  "modelGroup": "Crossland",
  "version": "1.2 TURBO/INNOVATION/HEAD UP/KAMERA",
  "variant": "Crossland X",
  "motorType": "1.2",
  "price": 7700,
  "currency": "EUR",
  "priceFormatted": "€ 7.700",
  "priceLabel": "top-price",
  "priceBeforeReduction": null,
  "mileageKm": 98004,
  "firstRegistration": "2017-07",
  "firstRegistrationYear": 2017,
  "firstRegistrationMonth": 7,
  "fuel": "Benzin",
  "gearbox": "Automatik",
  "powerKw": 81,
  "powerHp": 110,
  "engineCcm": 1199,
  "consumptionL100km": null,
  "co2GPerKm": null,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "Auto Center Bostan e.K.",
  "sellerId": "6162",
  "sellerContactName": "Ayhan Bostan",
  "sellerUrl": "https://www.autoscout24.de/haendler/auto-center-bostan-e-k?atype=C",
  "sellerPhones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "sellerRating": 5,
  "sellerReviewCount": 401,
  "street": "Villinger Straße 142",
  "city": "Villingen Schwenningen",
  "zip": "78054",
  "countryCode": "DE",
  "highlights": "HU/AU neu, Garantie, Head-up display, Sitzheizung, Beheizbares Lenkrad, Einparkhilfe Rückfahrkamera, Spurhalteassistent, Totwinkel-Assistent",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/786befda-57cb-4229-abd6-9afb6ac8ff0d_fc48c5be-0b10-4846-a682-4c4734fed9c9.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/786befda-57cb-4229-abd6-9afb6ac8ff0d_fcff0a70-74ef-4dcf-92a9-29beb37ca641.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/786befda-57cb-4229-abd6-9afb6ac8ff0d_ffe10911-06c5-4ab3-9442-f90e47b0d13e.jpg/1280x960.webp"
  ],
  "photoCount": 31,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-11T05:41:37+00:00",
  "bodyType": "SUV/Geländewagen/Pickup",
  "bodyTypeCode": "Offroad",
  "colour": "Silber",
  "colourOriginal": "Silber",
  "colourCode": "Silver",
  "paintType": "Metallisch",
  "upholstery": "Teilleder",
  "upholsteryColour": "Schwarz",
  "generation": "1. Generation",
  "hsnTsn": "0035/BJA",
  "originalMarket": "Deutsche Ausführung",
  "doors": 4,
  "seats": 5,
  "previousOwners": null,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": false,
  "nonSmoking": true,
  "nextInspection": null,
  "newInspection": true,
  "warranty": null,
  "hasWarranty": true,
  "gears": null,
  "cylinders": 3,
  "driveTrain": null,
  "weightKg": 1350,
  "primaryFuel": "Super 95",
  "emissionClass": "Euro 6",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 9900,
  "netPrice": null,
  "vatRate": 19,
  "priceNegotiable": false,
  "priceRatingCategory": 1,
  "equipment": [
    "2-Zonen-Klimaautomatik",
    "Alufelgen (16\")",
    "Android Auto"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "2-Zonen-Klimaautomatik",
      "Armlehne",
      "Beheizbares Lenkrad"
    ],
    "Unterhaltung/Media": [
      "Android Auto",
      "Apple CarPlay",
      "Bluetooth"
    ],
    "Extras": [
      "Alufelgen (16\")",
      "Sprachsteuerung",
      "Touchscreen"
    ],
    "Sicherheit": [
      "Antiblockiersystem",
      "Beifahrerairbag",
      "Fahrerairbag"
    ]
  },
  "description": "FAHRZEUG:\nUnfallfrei\nDeutsches Fahrzeug\nNichtraucherfahrzeug\nDas Fahrzeug befindet sich in einem sehr guten Zustand\n\nWartungshistorie:\n1. Wartung war am 06.11.2017 bei 2.676 Km wurde bei Opel durchgeführt\n2. Wartung war am 27.06.2018 bei 9.…",
  "latitude": 48.06305,
  "longitude": 8.51491,
  "postedAt": "2026-12-09T14:29:44.207Z",
  "status": "Active",
  "dealerStockNumber": "NI-155",
  "views": 56,
  "favorites": 3,
  "has360": false,
  "sellerWebsite": "http://www.bostan.de",
  "sellerCustomerSince": 2000,
  "sellerRatingAverage": 4.6,
  "sellerRecommendPercent": 94,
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
