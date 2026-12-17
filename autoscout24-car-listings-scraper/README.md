# AutoScout24 Scraper: New Listings & Price Changes

<p><a href="https://apify.com/benchmarked/autoscout24-car-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-autoscout24-car-listings-scraper-light.png" alt="AutoScout24 Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

AutoScout24 car listings from 9 country sites (.de, .at, .it, .fr, .nl, .be, .es, .lu, .com): up to 101 fields per car (price, net price, price rating, mileage, registration, power, equipment, inspection, owners, seller and photos), for car dealers, price trackers and finance teams: $0.39 per 1,000 cars, against $0.49 for the most used alternative, car-page details included, with no start fee.

[![AutoScout24 Scraper: New Listings & Price Changes: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-autoscout24.png?signature=1tJOuXflNV20kCFufWGue&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "id": "66042f6d-dfd0-48ab-9b29-41e29048f3c8",
  "url": "https://www.autoscout24.de/angebote/audi-a3-2-0-tdi-140-ps-klima-17-alu-6-gang-servo-abs-diesel-grau-cat_ma9gr1624ge152va4044mt243tr135-66042f6d-dfd0-48ab-9b29-41e29048f3c8",
  "title": "Audi A3 2.0 TDI 140 Ps*Klima*17\"Alu*6-Gang*Servo*ABS*",
  "make": "Audi",
  "model": "A3",
  "modelGroup": "A3",
  "version": "2.0 TDI 140 Ps*Klima*17\"Alu*6-Gang*Servo*ABS*",
  "variant": "3-Türer",
  "motorType": "2.0 TDI",
  "price": 790,
  "currency": "EUR",
  "priceFormatted": "€ 790",
  "priceLabel": "toolow-price ",
  "priceBeforeReduction": null,
  "mileageKm": 228000,
  "firstRegistration": "2004-05",
  "firstRegistrationYear": 2004,
  "firstRegistrationMonth": 5,
  "fuel": "Diesel",
  "gearbox": "Schaltgetriebe",
  "powerKw": 103,
  "powerHp": 140,
  "engineCcm": 1968,
  "consumptionL100km": null,
  "co2GPerKm": null,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "LINA-Automobile e.K.",
  "sellerId": "3143621",
  "sellerContactName": "LINA Team",
  "sellerUrl": "https://www.autoscout24.de/haendler/lina-automobile-e-k?atype=C",
  "sellerPhones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "sellerRating": 5,
  "sellerReviewCount": 113,
  "street": "Werner-Otto-Str. 36 /",
  "city": "Hamburg",
  "zip": "22179",
  "countryCode": "DE",
  "highlights": "Alufelgen, 2-Zonen-Klimaautomatik",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/66042f6d-dfd0-48ab-9b29-41e29048f3c8_60a3af13-4ad2-4b60-a47c-eea3356cb326.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/66042f6d-dfd0-48ab-9b29-41e29048f3c8_b21e6362-c96e-4dc3-950f-3350912e55d0.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/66042f6d-dfd0-48ab-9b29-41e29048f3c8_8623c75b-3508-4602-a873-eb6921aed7e9.jpg/1280x960.webp"
  ],
  "photoCount": 17,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-17T16:14:17+00:00",
  "bodyType": "Limousine",
  "bodyTypeCode": "Sedan",
  "colour": "Grau",
  "colourOriginal": "Dunkel-Grau",
  "colourCode": "Grey",
  "paintType": "Andere",
  "upholstery": "Stoff",
  "upholsteryColour": "Schwarz",
  "generation": "8P",
  "hsnTsn": "0588/835",
  "originalMarket": "Deutsche Ausführung",
  "doors": 3,
  "seats": 5,
  "previousOwners": null,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": false,
  "nonSmoking": false,
  "nextInspection": null,
  "newInspection": false,
  "warranty": null,
  "hasWarranty": false,
  "gears": 6,
  "cylinders": 4,
  "driveTrain": "Frontantrieb",
  "weightKg": null,
  "primaryFuel": "Diesel",
  "emissionClass": "Euro 4",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 2000,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 0,
  "equipment": [
    "2-Zonen-Klimaautomatik",
    "Airbag hinten",
    "Allwetterreifen"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "2-Zonen-Klimaautomatik",
      "Armlehne",
      "Elektrische Fensterheber"
    ],
    "Unterhaltung/Media": [
      "CD",
      "Radio"
    ],
    "Extras": [
      "Allwetterreifen",
      "Alufelgen"
    ],
    "Sicherheit": [
      "Airbag hinten",
      "Antiblockiersystem",
      "Beifahrerairbag"
    ]
  },
  "description": "HERZLICH WILKOMMEN BEI UNSEREM FAMILIENUNTERNEHMEN\n\n                         .....:::::: LINA-AUTOMOBILE E.K. ::::::.....\n\nBesuchen Sie uns auch unter: www.lina-automobile.de\n   Aufgrund des Alters, des Verschleiß und der hohen Laufleistung…",
  "latitude": 53.59786,
  "longitude": 10.0711,
  "postedAt": "2026-12-16T18:49:10.565Z",
  "status": "Active",
  "dealerStockNumber": "7062 / Nr.: 26",
  "views": 0,
  "favorites": 0,
  "has360": false,
  "sellerWebsite": "http://www.lina-automobile.de",
  "sellerCustomerSince": 2009,
  "sellerRatingAverage": 4.6,
  "sellerRecommendPercent": 93,
  "sellerWhatsapp": "+49 (0)179 - 5465416",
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

Bronze, Silver and Gold plans pay less: $0.27 per 1,000 on Gold. Free when the run also returns data: error rows, searches with no cars, wrong or dead URLs. Always free: cars found twice (two pages or two searches), repeated promoted cars, all filters, and the details. A car whose page fails to open is still returned with its search-card fields and `detailsError` set; it is one Car event like any other. In "Only new" mode a price change is one Car event; unchanged cars are free. A run that finds nothing at all because of the input (no cars match, nothing new, only wrong URLs) returns one summary row with the reason, charged as one car ($0.00039). A run blocked on our side costs $0. No start fee.

Worked example: 1,000 cars with full details = $0.39.

## What it can't do

- mobile.de is not included.
- AutoScout24 shows at most 4,000 cars per search. Above 3,000 asked, cars without a price are left out and the order is not the sort you chose.
- Fuel, gearbox, body and colour names come in the language of the site (.de German, .it Italian...); `.com` gives English. `bodyTypeCode` and `colourCode` are English everywhere.
- Model names must be the site's own address words ("3er" on .de); when unsure paste the search URL.
- Not in AutoScout24's page data: battery capacity, last-updated date, full price history (only the old price of a reduced car), videos (0 of 220 cars).
- "Only new" sees price changes only on the pages it reads (newest first), not on every older car.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/autoscout24-car-listings-scraper](https://apify.com/benchmarked/autoscout24-car-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
