# Apple Maps Scraper: Business Leads by City

<p><a href="https://apify.com/benchmarked/apple-maps-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apple-maps-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apple-maps-scraper-light.png" alt="Apple Maps Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Business leads from Apple Maps in any city (phone, website, address, Yelp/Tripadvisor stars, opening hours, photos, menu and booking links) for sales teams, agencies and market researchers: $0.99 per 1,000 places, against $3.99 plus a $0.02 start fee for the most used alternative, with no start fee.

[![Apple Maps Scraper: Business Leads by City: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-apple-maps.png?signature=26G7if2wtaFIGPdzWCRj&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/apple-maps-scraper](https://apify.com/benchmarked/apple-maps-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~apple-maps-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "name": "787 Coffee Co.",
  "category": "Coffee Shop",
  "categories": [
    "Dining",
    "Coffee Shop",
    "Cafe"
  ],
  "address": "251 W 30th St, New York, NY 10001",
  "street": "251 W 30th St",
  "city": "New York",
  "district": "Manhattan",
  "state": "New York",
  "stateCode": "NY",
  "postalCode": "10001",
  "country": "United States",
  "countryCode": "US",
  "latitude": 40.7493561,
  "longitude": -73.9942573,
  "phone": "<hidden in this sample>",
  "phoneFormatted": "<hidden in this sample>",
  "altPhones": [],
  "website": "https://www.787coffee.com",
  "rating": null,
  "ratingCount": null,
  "ratingSource": null,
  "ratingSourceUrl": null,
  "appleRatingPercent": 83,
  "appleRatingCount": 63,
  "priceLevel": null,
  "openingHours": {
    "Sunday": "08:00-19:00",
    "Monday": "07:00-19:00",
    "Tuesday": "07:00-19:00",
    "Wednesday": "07:00-19:00",
    "Thursday": "07:00-19:00",
    "Friday": "07:00-19:00",
    "Saturday": "07:00-19:00"
  },
  "openNow": true,
  "photosCount": 23,
  "photoUrl": "https://is1-ssl.mzstatic.com/image/thumb/dZdOV0HZLD_NOZ6kZJSrdw/750x1000bb.jpg",
  "photoUrls": [
    "https://is1-ssl.mzstatic.com/image/thumb/mFybkQAFVJoeLBmv-aJJkg/2064x1080bb.jpg",
    "https://is1-ssl.mzstatic.com/image/thumb/FEnjZu1w7zF4MkIbbM6tVQ/1136x2080bb.jpg",
    "https://is1-ssl.mzstatic.com/image/thumb/AMO1Zr0Z48LHOQFrsa7MMg/2007x2675bb.jpg"
  ],
  "amenities": [
    "accepts apple pay",
    "allows pets"
  ],
  "goodToKnow": [
    "Accepts Apple Pay",
    "Accepts Contactless Payments",
    "Parking Validated"
  ],
  "description": null,
  "editorialSummary": null,
  "editorialSource": null,
  "reviews": [],
  "menuUrl": "https://www.yelp.com/biz/787-coffee-new-york-19?utm_campaign=action_link_view_menu_photos&utm_medium=feed_v2&utm_source=apple#menu_photos",
  "orderUrl": null,
  "reservationUrl": null,
  "actionLinks": {
    "view_menu": [
      "https://www.yelp.com/biz/787-coffee-new-york-19?utm_campaign=action_link_view_menu_photos&utm_medium=feed_v2&utm_source=apple#menu_photos"
    ]
  },
  "brandId": "17879942671501505186",
  "categoryIds": [
    "dining",
    "coffee_shop",
    "cafe"
  ],
  "fullAddress": "251 W 30th St, New York, NY 10001, United States",
  "claimable": null,
  "timezone": "America/New_York",
  "placeId": "I7F0377BAAC46AE58",
  "muid": "9152290511384915544",
  "appleMapsUrl": "https://maps.apple.com/place?auid=9152290511384915544&q=787%20Coffee%20Co.&ll=40.7493561,-73.9942573",
  "distanceFromCenterKm": 4.19,
  "outsideAskedArea": false,
  "matchedCategory": "Coffee Shop",
  "search": "coffee shop @ New York, NY"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.99 | none | new (test: 92 of 92 searches) |
| Most used alternative | $3.99 + $0.02 start | $0.02 | 99.9% |
| 2nd most used alternative | $1.00 + $0.005 start | $0.005 | 100.0% |
| 3rd most used alternative | $3.50 + $0.005 start | $0.005 | 100.0% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze | Silver | Gold |
|---|---|---|---|---|
| Place returned with its details | $0.99 per 1,000 | $0.89 | $0.79 | $0.69 |

Free: the run start, error rows, unknown locations, wrong URLs, empty searches, filtered or duplicate places, places skipped in Only new mode. Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: 1,000 places = $0.99 on the Free plan.

## What it can't do

- Above about 25 places the area is split into map views (tiles), up to 256 per search. "restaurant" in Chicago, IL, max 500: 342 places inside Chicago from 77 map views in 283 s; the log then says "342 of 500: the area has no more".
- A city search keeps places in that city (same city name, or within 10 km of its center); Apple's box for a US city is the metro area, so suburbs are dropped (311 in the Chicago test, not charged). Want them? Set `includeNearby`, add locations or use a radius.
- Only what Apple shows publicly on the place card: no emails, no social profiles, no full review texts (up to 3 snippets), no chain names (only `brandId`).
- Short `maps.apple/p/...` share links are followed to the full link; we had no real one to test.
- Star ratings come from Apple's partner (Yelp, Tripadvisor...) and exist on 59% of places. `photosCount` counts the photos on the place card, not every upload.
- A made-up location is matched by Apple to its nearest guess (shown in `search`). About 2 seconds per map view.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/apple-maps-scraper](https://apify.com/benchmarked/apple-maps-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
