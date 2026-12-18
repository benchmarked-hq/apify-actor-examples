# Zillow Scraper: For Sale, Rent, Sold + New Listings

<p><a href="https://apify.com/benchmarked/zillow-listings-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-zillow-listings-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-zillow-listings-scraper-light.png" alt="Zillow Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Zillow listings for sale, by owner, for rent and sold, by city, ZIP, map URL or property URL: price, sold date, Zestimate, beds, baths, days on Zillow, price cuts, broker, and with details agent phone and description, for investors, agents and analysts: $1.00 per 1,000 listings ($0.70 on Gold), against $3.60 for the most used alternative, with no start fee.

[![Zillow Scraper: For Sale, Rent, Sold + New Listings: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-zillow.png?signature=cEck5N9XZj45RE2Slt6H&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/zillow-listings-scraper](https://apify.com/benchmarked/zillow-listings-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~zillow-listings-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "zpid": "29434579",
  "url": "https://www.zillow.com/homedetails/1101-Silverton-Ct-Austin-TX-78753/29434579_zpid/",
  "isBuilding": false,
  "address": "1101 Silverton Ct, Austin, TX 78753",
  "street": "1101 Silverton Ct",
  "city": "Austin",
  "state": "TX",
  "zipcode": "78753",
  "latitude": 30.384905,
  "longitude": -97.66158,
  "price": 312000,
  "priceText": "$312,000",
  "currency": "USD",
  "zestimate": 307800,
  "rentZestimate": 2121,
  "beds": 3,
  "baths": 3,
  "livingArea": 1328,
  "lotAreaValue": 7840.8,
  "lotAreaUnit": "sqft",
  "homeType": "SINGLE_FAMILY",
  "status": "FOR_SALE",
  "statusText": "Active",
  "daysOnZillow": 97,
  "broker": "Sprout Realty",
  "taxAssessedValue": 315112,
  "priceReduction": "$7,900 (Nov 12)",
  "datePriceChanged": 1794470400000,
  "dateSold": null,
  "buildingName": null,
  "unitCount": null,
  "builderName": null,
  "units": null,
  "imgSrc": "https://photos.zillowstatic.com/fp/8c39775c61383a44fe29c4878a34efbf-p_e.jpg",
  "has3DModel": true,
  "search": "Austin, TX",
  "scrapedAt": "2026-12-18T16:18:00+00:00",
  "listingType": "forSale",
  "statusType": "FOR_SALE",
  "listingSubType": "For Sale by Agent",
  "soldPrice": null,
  "pricePerSquareFoot": 235,
  "listedDate": "2026-09-11",
  "priceChange": -7900,
  "priceChangeDate": "2026-11-12",
  "openHouse": null,
  "openHouseShowings": null,
  "highlight": "Showcase",
  "isForSaleByOwner": false,
  "isNewConstruction": false,
  "isForeclosure": false,
  "isComingSoon": false,
  "isAuction": false,
  "isOpenHouse": false,
  "isShowcase": true,
  "unit": null,
  "newConstructionType": null,
  "mlsId": "7104193",
  "fetchedVia": "automatic"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 ($2.00 with details) | none | new (test: 41 of 41 searches) |
| Most used alternative | $3.60 | none | 98.7% |
| 2nd most used alternative | $2.30 | none | 98.6% |
| 3rd most used alternative | $2.40 | none | 99.9% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. A less used alternative charges $0.90 per 1,000 plus a start fee.

## Pricing

| Event | Free plan | Bronze / Silver / Gold |
|---|---|---|
| Listing | $1.00 per 1,000 ($0.001 each) | $0.90 / $0.80 / $0.70 per 1,000 |
| Listing with details (instead of Listing, when "Property details" is on) | $2.00 per 1,000 | $1.80 / $1.60 / $1.40 per 1,000 |

Not charged: error rows when the run also returns data, listings found twice or already seen (only-new mode), and any run blocked on our side. A run that finds nothing at all because of the input is charged as one listing ($0.001) for its summary row. Filters are included. A details page that can't be read (for example an apartment building) is charged as a plain listing, with `detailsError`. Property URLs and zpids count as listings with details.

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
