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
  "id": "d9f1f5a7-7cd8-4322-95cc-a148b101a135",
  "url": "https://www.autoscout24.de/angebote/opel-corsa-f-edition-1-hand-benzin-grau-cat_ma54gr1918ge266va3184mt625tr2757-d9f1f5a7-7cd8-4322-95cc-a148b101a135",
  "title": "Opel Corsa F Edition*1.Hand**",
  "make": "Opel",
  "model": "Corsa",
  "modelGroup": "Corsa",
  "version": "F Edition*1.Hand**",
  "variant": "Corsa",
  "motorType": "1.2",
  "price": 5900,
  "currency": "EUR",
  "priceFormatted": "€ 5.900",
  "priceLabel": "toolow-price ",
  "priceBeforeReduction": null,
  "mileageKm": 70000,
  "firstRegistration": "2020-08",
  "firstRegistrationYear": 2020,
  "firstRegistrationMonth": 8,
  "fuel": "Benzin",
  "gearbox": "Schaltgetriebe",
  "powerKw": 55,
  "powerHp": 75,
  "engineCcm": 1199,
  "consumptionL100km": 4.1,
  "co2GPerKm": 93,
  "offerType": "used",
  "sellerType": "dealer",
  "sellerName": "MK Automobile",
  "sellerId": "51118166",
  "sellerContactName": "Mert Kaya",
  "sellerUrl": "https://www.autoscout24.de/haendler/mk-automobile-hilden?atype=C",
  "sellerPhones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "sellerRating": 4.5,
  "sellerReviewCount": 3,
  "street": "Düsseldorfer Straße 40",
  "city": "Hilden",
  "zip": "40721",
  "countryCode": "DE",
  "highlights": "E10-geeignet, Pannenkit, Spurhalteassistent, Verkehrszeichenerkennung, Kurvenlicht, Lordosenstütze, Scheckheftgepflegt, Regensensor",
  "sponsored": false,
  "onlinePurchase": false,
  "photos": [
    "https://prod.pictures.autoscout24.net/listing-images/d9f1f5a7-7cd8-4322-95cc-a148b101a135_15158922-f2d8-490b-a28c-ae00bdf3f8cf.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/d9f1f5a7-7cd8-4322-95cc-a148b101a135_7d084116-954c-488b-9edc-2b30de585db3.jpg/1280x960.webp",
    "https://prod.pictures.autoscout24.net/listing-images/d9f1f5a7-7cd8-4322-95cc-a148b101a135_81197eed-4b25-4ac3-a5ea-a5ef368d24c0.jpg/1280x960.webp"
  ],
  "photoCount": 27,
  "search": "https://www.autoscout24.de/lst?atype=C&damaged_listing=exclude&sort=standard&desc=0",
  "scrapedAt": "2026-12-14T16:11:26+00:00",
  "bodyType": "Limousine",
  "bodyTypeCode": "Sedan",
  "colour": "Grau",
  "colourOriginal": "Mondstein Grau/E:Vulkan Grau",
  "colourCode": "Grey",
  "paintType": "Metallisch",
  "upholstery": "Stoff",
  "upholsteryColour": "Schwarz",
  "generation": "F",
  "hsnTsn": "1889/ABT",
  "originalMarket": "Deutsche Ausführung",
  "doors": 4,
  "seats": 5,
  "previousOwners": 1,
  "hadAccident": false,
  "accidentFree": true,
  "fullServiceHistory": true,
  "nonSmoking": true,
  "nextInspection": "2027-10",
  "newInspection": false,
  "warranty": null,
  "hasWarranty": false,
  "gears": null,
  "cylinders": 3,
  "driveTrain": "Frontantrieb",
  "weightKg": 1055,
  "primaryFuel": "Normal/Benzin E10 91",
  "emissionClass": "Euro 6",
  "emissionSticker": "4 (Grün)",
  "particleFilter": false,
  "electricRangeKm": null,
  "electricRangeCityKm": null,
  "batteryOwnership": null,
  "vatDeductible": false,
  "marketMedianPrice": 8600,
  "netPrice": null,
  "vatRate": null,
  "priceNegotiable": false,
  "priceRatingCategory": 0,
  "equipment": [
    "Allwetterreifen",
    "Antiblockiersystem",
    "Beheizbare Frontscheibe"
  ],
  "equipmentByGroup": {
    "Komfort": [
      "Beheizbare Frontscheibe",
      "Berganfahrassistent",
      "Einparkhilfe"
    ],
    "Unterhaltung/Media": [
      "Bluetooth",
      "Bordcomputer",
      "DAB-Radio"
    ],
    "Extras": [
      "Allwetterreifen",
      "E10-geeignet",
      "Gepäckraumabtrennung"
    ],
    "Sicherheit": [
      "Antiblockiersystem",
      "Beifahrerairbag",
      "ESP"
    ]
  },
  "description": "Dieser Opel Corsa aus dem Jahr 2020 überzeugt mit einem gepflegten Zustand, einer vorhandenen Servicehistorie und nur einem Vorbesitzer. Der 1,2-Liter-Dreizylinder-Benziner mit 75 PS und manuellem Getriebe ist E10-kompatibel und erfüllt die…",
  "latitude": 51.16569,
  "longitude": 6.92021,
  "postedAt": "2026-12-14T01:30:39.896Z",
  "status": "Active",
  "dealerStockNumber": null,
  "views": 0,
  "favorites": 0,
  "has360": false,
  "sellerWebsite": null,
  "sellerCustomerSince": 2025,
  "sellerRatingAverage": 4.2,
  "sellerRecommendPercent": 66,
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

Bronze, Silver and Gold plans pay less: $0.27 per 1,000 on Gold. Free: error rows, searches with no cars, wrong or dead URLs, cars found twice (two pages or two searches), repeated promoted cars, all filters, and the details. A car whose page fails to open is still returned with its search-card fields and `detailsError` set; it is one Car event like any other. In "Only new" mode a price change is one Car event; unchanged cars are free. No start fee.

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
