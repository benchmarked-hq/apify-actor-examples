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
  "id": "05feb27c-cba1-4f89-b1a7-6d94c5498376",
  "url": "https://www.autoscout24.de/angebote/renault-clio-luxe-1-2-automatik-120-ps-benzin-schwarz-cat_ma60gr201266ge1125va4610mt3848tr490557-05feb27c-cba1-4f89-b1a7-6d94c5498376",
  "title": "Renault Clio Luxe 1.2 Automatik 120 PS",
  "make": "Renault",
  "model": "Clio",
  "modelGroup": "Clio",
  "version": "Luxe 1.2 Automatik 120 PS",
  "variant": "5-Türer",
  "motorType": "120 TCe",
  "price": 7900,
  "currency": "EUR",
  "priceFormatted": "€ 7.900",
  "priceLabel": "top-price",
  "priceBeforeReduction": null,
  "mileageKm": 69000,
  "firstRegistration": "2015-05",
  "firstRegistrationYear": 2015,
  "firstRegistrationMonth": 5,
  "fuel": "Benzin",
  "gearbox": "Automatik",
  "powerKw": 88,
  "powerHp": 120,
  "engineCcm": 1197,
  "consumptionL100km": 5.2,
  "co2GPerKm": 123,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "David. Automobile",
  "sellerId": "64248711",
  "sellerContactName": "David Cirpaci",
  "sellerUrl": "https://www.autoscout24.de/haendler/david-automobile-nidderau?atype=C",
  "sellerPhones": [
    "<hidden in this sample>"
  ],
  "sellerRating": 5,
  "sellerReviewCount": 1,
  "street": "Drei Eichen Hof .",
  "city": "Nidderau",
  "zip": "61130",
  "countryCode": "DE",
  "highlights": "HU/AU neu, Ambientebeleuchtung, Sitzheizung, Einparkhilfe Sensoren vorne, Regensensor, Navigationssystem, Alufelgen, Klimaautomatik",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/05feb27c-cba1-4f89-b1a7-6d94c5498376_3b7c6faf-6b54-4fc2-a069-2c5b2f0c0fb6.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/05feb27c-cba1-4f89-b1a7-6d94c5498376_6fcbf85e-ebd9-4193-a4c6-bbe243075b8e.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/05feb27c-cba1-4f89-b1a7-6d94c5498376_c08aaebd-ef77-4d65-ada4-8b1e96a735fb.jpg/1280x960.webp"
  ],
  "photoCount": 15,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-09T05:38:48+00:00",
  "bodyType": "Kleinwagen",
  "bodyTypeCode": "Compact",
  "colour": "Schwarz",
  "colourOriginal": "STERNEN-SCHWARZ",
  "colourCode": "Black",
  "paintType": "Metallisch",
  "upholstery": "Stoff",
  "upholsteryColour": "Schwarz",
  "generation": "4",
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
  "gears": 6,
  "cylinders": 4,
  "driveTrain": null,
  "weightKg": null,
  "primaryFuel": "Super 95",
  "emissionClass": "Euro 5",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 9900,
  "netPrice": 6638,
  "vatRate": 19,
  "priceNegotiable": true,
  "priceRatingCategory": 1,
  "equipment": [
    "Airbag hinten",
    "Alufelgen",
    "Ambientebeleuchtung"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "Armlehne",
      "Beheizbare Frontscheibe",
      "Berganfahrassistent"
    ],
    "Unterhaltung/Media": [
      "Bluetooth",
      "Bordcomputer",
      "Freisprecheinrichtung"
    ],
    "Extras": [
      "Alufelgen",
      "Ambientebeleuchtung",
      "Reserverad"
    ],
    "Sicherheit": [
      "Airbag hinten",
      "Antiblockiersystem",
      "Beifahrerairbag"
    ]
  },
  "description": "Renault Clio Luxe 1.2 Automatik – ein 5-türiger Kleinwagen mit Automatikgetriebe, niedriger Laufleistung Das Auto hat eine Beule auf dem Haube, sonst das Auto ist alles in Ordnung. Das Fahrzeug ist betriebssicher und bietet solide Ausstattu…",
  "latitude": 50.25728,
  "longitude": 8.90772,
  "postedAt": "2026-12-01T19:34:46.095Z",
  "status": "Active",
  "dealerStockNumber": null,
  "views": 2308,
  "favorites": 119,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2026,
  "sellerRatingAverage": 4.6,
  "sellerRecommendPercent": 100,
  "sellerWhatsapp": null,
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
