# Zillow Scraper: For Sale, Rent, Sold + New Listings

<p><a href="https://apify.com/benchmarked/zillow-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-zillow-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-zillow-listings-scraper-light.png" alt="Zillow Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Zillow listings for sale, by owner, for rent and sold, by city, ZIP, map URL or property URL: price, sold date, Zestimate, beds, baths, days on Zillow, price cuts, broker, and with details agent phone and description, for $1.00 per 1,000 listings ($0.70 on Gold). That is 72% under the most used alternative on the Store ($3.60), with no start fee.

**Run it on Apify: [benchmarked/zillow-listings-scraper](https://apify.com/benchmarked/zillow-listings-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "locations": [
    "Austin, TX"
  ],
  "listingType": "forSale",
  "maxItems": 100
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~zillow-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "zpid": "29461521",
  "url": "https://www.zillow.com/homedetails/1900-Woodland-Ave-Austin-TX-78741/29461521_zpid/",
  "isBuilding": false,
  "address": "1900 Woodland Ave, Austin, TX 78741",
  "street": "1900 Woodland Ave",
  "city": "Austin",
  "state": "TX",
  "zipcode": "78741",
  "latitude": 30.23775,
  "longitude": -97.730865,
  "price": 750000,
  "priceText": "$750,000",
  "currency": "USD",
  "zestimate": null,
  "rentZestimate": null,
  "beds": 4,
  "baths": 3,
  "livingArea": 2073,
  "lotAreaValue": 0.30060000000000003,
  "lotAreaUnit": "acres",
  "homeType": "SINGLE_FAMILY",
  "status": "FOR_SALE",
  "statusText": "Active",
  "daysOnZillow": 6,
  "broker": "eXp Realty, LLC",
  "taxAssessedValue": 681289,
  "priceReduction": null,
  "datePriceChanged": null,
  "dateSold": null,
  "buildingName": null,
  "unitCount": null,
  "builderName": null,
  "units": null,
  "imgSrc": "https://photos.zillowstatic.com/fp/4d725a95e9caddf8d55180f13ca38f3a-p_e.jpg",
  "has3DModel": true,
  "search": "Austin, TX",
  "scrapedAt": "2026-12-05T05:34:02+00:00",
  "listingType": "forSale",
  "statusType": "FOR_SALE",
  "listingSubType": "For Sale by Agent",
  "soldPrice": null,
  "pricePerSquareFoot": 362,
  "listedDate": "2026-11-29",
  "priceChange": null,
  "priceChangeDate": null,
  "openHouse": "Sat. 11am-1pm",
  "openHouseShowings": [
    {
      "start": "2026-12-05T19:00+00:00",
      "end": "2026-12-05T21:00+00:00"
    },
    {
      "start": "2026-12-13T20:00+00:00",
      "end": "2026-12-13T22:00+00:00"
    }
  ],
  "highlight": "Open: Sat 11am-1pm (12/5)",
  "isForSaleByOwner": false,
  "isNewConstruction": false,
  "isForeclosure": false,
  "isComingSoon": false,
  "isAuction": false,
  "isOpenHouse": true,
  "isShowcase": true,
  "unit": null,
  "newConstructionType": null,
  "mlsId": "5361606"
}
```

## Measured

Runs on Apify, 256 MB memory, datacenter proxy.

| Tested | Input | Searches answered | Listings | Run time | Time per 100 | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 4 Dec 2026 | Austin for sale, 1,000 (map split into tiles) | 1 / 1 | 1,000 unique | 5 s | 0.5 s | $1.00 |
| 4 Dec 2026 | Phoenix + Columbus for sale, 100 each | 2 / 2 | 200 | 6 s | 3.1 s | $1.00 |
| 4 Dec 2026 | ZIP 03820 + Denver: for rent, sold, by owner in one run | 6 / 6 | 308 | 8 s | 2.7 s | $1.00 |
| 4 Dec 2026 | Property details on: Miami for sale | 1 / 1 | 100 | 44 s | 44 s | $2.00 |
| 3 Dec 2026 | 25 US cities, ZIPs, a county and a state, with filters, 50 each | 25 / 25 | 1,101 | 39 s | 3.5 s | $1.00 |

Sample: 7 runs on 3 Dec (41 searches, 3,861 listings) and 15 runs on 4 Dec, 0 blocked calls. Unknown places and non-Zillow URLs came back as free error rows.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 ($2.00 with details) | none | new (test: 41 of 41 searches) |
| Most used alternative | $3.60 | none | 98.7% |
| 2nd most used alternative | $2.30 | none | 98.6% |
| 3rd most used alternative | $2.40 | none | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. A less used alternative charges $0.90 per 1,000 plus a start fee.

## Pricing

| Event | Free plan | Bronze / Silver / Gold |
|---|---|---|
| Listing | $1.00 per 1,000 ($0.001 each) | $0.90 / $0.80 / $0.70 per 1,000 |
| Listing with details (instead of Listing, when "Property details" is on) | $2.00 per 1,000 | $1.80 / $1.60 / $1.40 per 1,000 |

Not charged: empty searches, error rows, listings found twice or already seen (only-new mode). Filters and map splitting are included. A details page that can't be read (for example an apartment building) is charged as a plain listing, with `detailsError`. Property URLs and zpids count as listings with details.

Example: 1,000 listings = $1.00; with details, $2.00.

## What it can't do

- US Zillow only (zillow.com).
- No tax history and no school list: Zillow loads them after the page, behind a check we don't pass. `heating`, `cooling`, `taxAnnualAmount` and `taxHistory` stay empty (kept for old integrations). Price history only where Zillow puts it in the page (16-17% of our test homes).
- Zestimate came on 8-15% of listings in search mode; details mode filled it for 47-79%.
- Apartment buildings and new-construction communities have no zpid: you get the building row with the starting price, not each unit, no ZIP code and no details (15 of 100 Miami rows).
- Sold prices are empty in non-disclosure states (for example Texas), as on Zillow. Sale dates are there.
- "For sale by owner" returns only what Zillow tags as FSBO: 1 home in ZIP 03820, 27 in Denver.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/zillow-listings-scraper](https://apify.com/benchmarked/zillow-listings-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
