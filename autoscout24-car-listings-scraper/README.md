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
  "id": "70f14b23-9e98-4d13-a3c7-4173bb872050",
  "url": "https://www.autoscout24.de/angebote/opel-astra-k-sports-tourer-business-dpf-defekt-diesel-silber-cat_ma54gr1916ge225va223mt19991tr1530-70f14b23-9e98-4d13-a3c7-4173bb872050",
  "title": "Opel Astra K Sports Tourer Business DPF DEFEKT",
  "make": "Opel",
  "model": "Astra",
  "modelGroup": "Astra",
  "version": "K Sports Tourer Business DPF DEFEKT",
  "variant": "Astra Sports Tourer",
  "motorType": "1.6 D",
  "price": 6500,
  "currency": "EUR",
  "priceFormatted": "€ 6.500",
  "priceLabel": "top-price",
  "priceBeforeReduction": null,
  "mileageKm": 106000,
  "firstRegistration": "2019-08",
  "firstRegistrationYear": 2019,
  "firstRegistrationMonth": 8,
  "fuel": "Diesel",
  "gearbox": "Schaltgetriebe",
  "powerKw": 81,
  "powerHp": 110,
  "engineCcm": 1598,
  "consumptionL100km": 4.5,
  "co2GPerKm": 119,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "CarCenter Baran",
  "sellerId": "51412524",
  "sellerContactName": "Muhammed Kilic",
  "sellerUrl": "https://www.autoscout24.de/haendler/carcenter-baran?atype=C",
  "sellerPhones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "sellerRating": null,
  "sellerReviewCount": null,
  "street": "Im Kirschsiepen 12",
  "city": "Wuppertal",
  "zip": "42329",
  "countryCode": "DE",
  "highlights": "Sportfahrwerk, Sitzheizung, Apple CarPlay, Navigationssystem, Lordosenstütze, Scheckheftgepflegt, Ambientebeleuchtung, Nebelscheinwerfer",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/70f14b23-9e98-4d13-a3c7-4173bb872050_b2a5cc6b-43b0-4d97-99e5-28126b8c383e.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/70f14b23-9e98-4d13-a3c7-4173bb872050_5fd4508f-b8e9-4d3d-bec9-3e4eaae0061c.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/70f14b23-9e98-4d13-a3c7-4173bb872050_31d416a4-257a-42dc-93d2-1cbc46e99501.jpg/1280x960.webp"
  ],
  "photoCount": 32,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-18T16:15:35+00:00",
  "bodyType": "Kombi",
  "bodyTypeCode": "StationWagon",
  "colour": "Silber",
  "colourOriginal": "ARGONSILBER/SOVEREIGN/SWITCHBL",
  "colourCode": "Silver",
  "paintType": "Metallisch",
  "upholstery": null,
  "upholsteryColour": null,
  "generation": "K",
  "hsnTsn": "0035/BHP",
  "originalMarket": "Deutsche Ausführung",
  "doors": 4,
  "seats": 5,
  "previousOwners": 2,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": true,
  "nonSmoking": true,
  "nextInspection": null,
  "newInspection": false,
  "warranty": null,
  "hasWarranty": false,
  "gears": null,
  "cylinders": 4,
  "driveTrain": "Frontantrieb",
  "weightKg": 1410,
  "primaryFuel": "Diesel",
  "emissionClass": "Euro 6",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 7500,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 1,
  "equipment": [
    "2-Zonen-Klimaautomatik",
    "Abstandswarner",
    "Alarmanlage"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "2-Zonen-Klimaautomatik",
      "Armlehne",
      "Berganfahrassistent"
    ],
    "Unterhaltung/Media": [
      "Apple CarPlay",
      "Bluetooth",
      "Bordcomputer"
    ],
    "Extras": [
      "Ambientebeleuchtung",
      "Dachreling",
      "Gepäckraumabtrennung"
    ],
    "Sicherheit": [
      "Abstandswarner",
      "Alarmanlage",
      "Antiblockiersystem"
    ]
  },
  "description": "Ausstattung:Abgedunkelte Scheiben\nAmbiente-Beleuchtung\nArmlehne\nElektr. Fensterheber\nElektr. Seitenspiegel\nElektr. Seitenspiegel anklappbar\nInnenspiegel autom. abblendend\nLederlenkrad\nLordosenstütze\nSitzheizung\nZentralverriegelung\nBerganfah…",
  "latitude": 51.22909,
  "longitude": 7.06584,
  "postedAt": "2026-12-18T01:40:13.572Z",
  "status": "Active",
  "dealerStockNumber": null,
  "views": 0,
  "favorites": 0,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2025,
  "sellerRatingAverage": null,
  "sellerRecommendPercent": null,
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
