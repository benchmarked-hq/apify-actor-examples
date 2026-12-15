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
  "id": "e2bd820f-49d7-473f-ac08-8abc8b66567d",
  "url": "https://www.autoscout24.de/angebote/volkswagen-golf-vii-gtd-bmt-bixenon-schiebedach-diesel-cat_ma74gr100101ge7va175mt440tr480888-e2bd820f-49d7-473f-ac08-8abc8b66567d",
  "title": "Volkswagen Golf VII GTD BMT BiXenon SchiebeDach",
  "make": "Volkswagen",
  "model": "Golf",
  "modelGroup": "Golf",
  "version": "VII GTD BMT BiXenon SchiebeDach",
  "variant": "Golf GTD",
  "motorType": "2.0 TDI",
  "price": 9190,
  "currency": "EUR",
  "priceFormatted": "€ 9.190",
  "priceLabel": "toolow-price ",
  "priceBeforeReduction": null,
  "mileageKm": 140737,
  "firstRegistration": "2014-07",
  "firstRegistrationYear": 2014,
  "firstRegistrationMonth": 7,
  "fuel": "Diesel",
  "gearbox": "Automatik",
  "powerKw": 135,
  "powerHp": 184,
  "engineCcm": 1968,
  "consumptionL100km": 0,
  "co2GPerKm": 0,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "Schneider Gruppe GmbH",
  "sellerId": "18512374",
  "sellerContactName": "Team Verkauf",
  "sellerUrl": "https://www.autoscout24.de/haendler/schneider-gruppe-gmbh-hof?atype=C",
  "sellerPhones": [
    "<hidden in this sample>"
  ],
  "sellerRating": 5,
  "sellerReviewCount": 26,
  "street": "An der Hohensaas 15",
  "city": "Hof",
  "zip": "95030",
  "countryCode": "DE",
  "highlights": "Sportfahrwerk, Bluetooth, Einparkhilfe Rückfahrkamera, Sportsitze, Sitzheizung, Abstandstempomat, Panoramadach, Apple CarPlay",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/e2bd820f-49d7-473f-ac08-8abc8b66567d_0282139b-7720-4d42-96ec-99eeb3110e48.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/e2bd820f-49d7-473f-ac08-8abc8b66567d_8c301b6e-2df0-4bcf-aaab-ad0dd1a421e4.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/e2bd820f-49d7-473f-ac08-8abc8b66567d_bba0d73e-b7c6-4c7a-9b7f-7fd153b4857d.jpg/1280x960.webp"
  ],
  "photoCount": 17,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-15T19:19:37+00:00",
  "bodyType": "Limousine",
  "bodyTypeCode": "Sedan",
  "colour": null,
  "colourOriginal": "Pure white",
  "colourCode": null,
  "paintType": "Andere",
  "upholstery": "Stoff",
  "upholsteryColour": "Sonstige",
  "generation": "7",
  "hsnTsn": "0603/BKO",
  "originalMarket": null,
  "doors": 5,
  "seats": 5,
  "previousOwners": 2,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": false,
  "nonSmoking": false,
  "nextInspection": null,
  "newInspection": false,
  "warranty": null,
  "hasWarranty": false,
  "gears": null,
  "cylinders": null,
  "driveTrain": "Frontantrieb",
  "weightKg": null,
  "primaryFuel": "Diesel",
  "emissionClass": "Euro 6",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 12600,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 0,
  "equipment": [
    "2-Zonen-Klimaautomatik",
    "Abstandstempomat",
    "Alufelgen"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "2-Zonen-Klimaautomatik",
      "Armlehne",
      "Berganfahrassistent"
    ],
    "Unterhaltung/Media": [
      "Android Auto",
      "Apple CarPlay",
      "Bluetooth"
    ],
    "Extras": [
      "Alufelgen",
      "Innenspiegel automatisch abblendend",
      "Pannenkit"
    ],
    "Sicherheit": [
      "Abstandstempomat",
      "Antiblockiersystem",
      "Beifahrerairbag"
    ]
  },
  "description": "Zubehör Highlights\n\n3-Punkt-Sicherheitsgurt hinten mitte\nAblagefach am Dachhimmel\nAblagetasche an Vordersitzlehnen\nAirbag Beifahrerseite abschaltbar\nAirbag Fahrer-/Beifahrerseite\nAmbiente-Beleuchtung\nAmbiente-Beleuchtung Türverkleidung\nAnti…",
  "latitude": 50.31299,
  "longitude": 11.87992,
  "postedAt": "2026-12-15T17:05:10.902Z",
  "status": "Active",
  "dealerStockNumber": "C12033",
  "views": 0,
  "favorites": 0,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2015,
  "sellerRatingAverage": 4.8,
  "sellerRecommendPercent": 96,
  "sellerWhatsapp": "+49 (0)176 - 41139099",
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
