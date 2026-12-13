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
  "id": "c236a025-bf6a-432c-bea9-542db62c1018",
  "url": "https://www.autoscout24.de/angebote/aston-martin-dbx-707-onyx-black-onyx-black-benzin-schwarz-cat_ma8gr200108-c236a025-bf6a-432c-bea9-542db62c1018",
  "title": "Aston Martin DBX 707 Onyx Black / Onyx Black",
  "make": "Aston Martin",
  "model": "DBX",
  "modelGroup": "DBX",
  "version": "707 Onyx Black / Onyx Black",
  "variant": null,
  "motorType": null,
  "price": 154900,
  "currency": "EUR",
  "priceFormatted": "€ 154.900",
  "priceLabel": "unknown",
  "priceBeforeReduction": null,
  "mileageKm": 32465,
  "firstRegistration": "2024-08",
  "firstRegistrationYear": 2024,
  "firstRegistrationMonth": 8,
  "fuel": "Benzin",
  "gearbox": "Automatik",
  "powerKw": 520,
  "powerHp": 707,
  "engineCcm": 3982,
  "consumptionL100km": 14.2,
  "co2GPerKm": 323,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "Royal Motors Kempen GmbH",
  "sellerId": "23431",
  "sellerContactName": "Carsten Kempen",
  "sellerUrl": "https://www.autoscout24.de/haendler/royal-motors-kempen-gmbh?atype=C",
  "sellerPhones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "sellerRating": 4.5,
  "sellerReviewCount": 57,
  "street": "Raderthalgürtel 2",
  "city": "Köln",
  "zip": "50968",
  "countryCode": "DE",
  "highlights": null,
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/c236a025-bf6a-432c-bea9-542db62c1018_24f7d887-177e-4318-8bdd-6c01246b713f.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/c236a025-bf6a-432c-bea9-542db62c1018_2269cbdd-662b-4092-982e-5aac1ace5d35.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/c236a025-bf6a-432c-bea9-542db62c1018_1a28283f-ed0a-43b3-aada-0b8aa4d9aeea.jpg/1280x960.webp"
  ],
  "photoCount": 37,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-13T16:11:40+00:00",
  "bodyType": "SUV/Geländewagen/Pickup",
  "bodyTypeCode": "Offroad",
  "colour": "Schwarz",
  "colourOriginal": "Onyx black",
  "colourCode": "Black",
  "paintType": "Metallisch",
  "upholstery": "Vollleder",
  "upholsteryColour": "Schwarz",
  "generation": null,
  "hsnTsn": null,
  "originalMarket": "Deutsche Ausführung",
  "doors": 5,
  "seats": 5,
  "previousOwners": 1,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": true,
  "nonSmoking": true,
  "nextInspection": null,
  "newInspection": true,
  "warranty": null,
  "hasWarranty": false,
  "gears": 9,
  "cylinders": 8,
  "driveTrain": "4x4",
  "weightKg": null,
  "primaryFuel": "Super 95",
  "emissionClass": null,
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": true,
  "marketMedianPrice": null,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 0,
  "equipment": [
    "360° Kamera",
    "Abstandstempomat",
    "Abstandswarner"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "360° Kamera",
      "Armlehne",
      "Beheizbares Lenkrad"
    ],
    "Unterhaltung/Media": [
      "Apple CarPlay",
      "Bluetooth",
      "Bordcomputer"
    ],
    "Extras": [
      "Alufelgen",
      "Innenspiegel automatisch abblendend",
      "Katalysator"
    ],
    "Sicherheit": [
      "Abstandstempomat",
      "Abstandswarner",
      "Airbag hinten"
    ]
  },
  "description": "Der Aston Martin DBX707 in Onyx Black überzeugt mit einer kraftvollen und zeitlos eleganten Erscheinung\nDie tiefschwarze Lackierung verleiht dem Fahrzeug eine besonders markante Präsenz und unterstreicht seinen sportlichen Charakter\nDer Inn…",
  "latitude": 50.90413,
  "longitude": 6.95468,
  "postedAt": "2026-12-12T14:00:05.009Z",
  "status": "Active",
  "dealerStockNumber": "V09201",
  "views": 0,
  "favorites": 0,
  "has360": false,
  "sellerWebsite": "http://www.royal-motors.com",
  "sellerCustomerSince": 2019,
  "sellerRatingAverage": 4.1,
  "sellerRecommendPercent": 82,
  "sellerWhatsapp": "+49 (0)1520 - 2188666",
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
