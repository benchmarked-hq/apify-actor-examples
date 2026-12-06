# Apple Maps Scraper: Business Leads by City

<p><a href="https://apify.com/benchmarked/apple-maps-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apple-maps-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apple-maps-scraper-light.png" alt="Apple Maps Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Business leads from Apple Maps in any city: phone, website, address, Yelp/Tripadvisor stars, opening hours, photos, menu and booking links, for $0.99 per 1,000 places ($0.69 on Gold), vs $3.99 + a start fee for the most used alternative.

**Run it on Apify: [benchmarked/apple-maps-scraper](https://apify.com/benchmarked/apple-maps-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "searchQueries": [
    "pizza"
  ],
  "location": "New York, NY",
  "maxItemsPerSearch": 25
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~apple-maps-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "name": "Joe's Pizza",
  "category": "Pizza Restaurant",
  "categories": [
    "Dining",
    "Pizza Restaurant",
    "Restaurant"
  ],
  "address": "124 Fulton St, New York, NY 10038",
  "street": "124 Fulton St",
  "city": "New York",
  "district": "Manhattan",
  "state": "New York",
  "stateCode": "NY",
  "postalCode": "10038",
  "country": "United States",
  "countryCode": "US",
  "latitude": 40.7100401,
  "longitude": -74.0076908,
  "phone": "<hidden in this sample>",
  "phoneFormatted": "<hidden in this sample>",
  "altPhones": [
    "<hidden in this sample>"
  ],
  "website": "https://www.joespizzanyc.com",
  "rating": null,
  "ratingCount": null,
  "ratingSource": null,
  "ratingSourceUrl": null,
  "appleRatingPercent": 87,
  "appleRatingCount": 418,
  "priceLevel": null,
  "openingHours": {
    "Sunday": "10:00-03:00",
    "Monday": "10:00-03:00",
    "Tuesday": "10:00-03:00",
    "Wednesday": "10:00-03:00",
    "Thursday": "10:00-04:00",
    "Friday": "10:00-05:00",
    "Saturday": "10:00-05:00"
  },
  "openNow": false,
  "photosCount": 38,
  "photoUrl": "https://ir.4sqi.net/img/general/450x600/56045987_0cQOhMPyJUs7W242bGgF1mcmZkOUxlhyVmd7Osragh0.jpg",
  "photoUrls": [
    "https://ir.4sqi.net/img/general/450x600/56045987_0cQOhMPyJUs7W242bGgF1mcmZkOUxlhyVmd7Osragh0.jpg",
    "https://ir.4sqi.net/img/general/600x450/3877069_yxXsv8rPYMNU7YAFlkSrZHMClGc5i5jIxBVx9bkicvU.jpg",
    "https://ir.4sqi.net/img/general/450x600/14284262_U-EZGf1Ura1Ku7LIkc1WSxlQWPxDcQc-j6UEAVeRopA.jpg"
  ],
  "amenities": [
    "accepts apple pay",
    "accepts credit cards",
    "wheelchair accessible"
  ],
  "goodToKnow": [
    "Accepts Apple Pay",
    "Accepts Contactless Payments",
    "Takeout"
  ],
  "description": null,
  "editorialSummary": "Joe’s is going to be the best slice shop wherever it’s located, and their location in FiDi is no exception. This outpost a block from the Fulton Street subway stop serves the same great New York-style pizza as the original, and it’s a good…",
  "editorialSource": "The Infatuation",
  "reviews": [],
  "menuUrl": "https://www.yelp.com/menu/joes-pizza-new-york-152?utm_campaign=action_link_view_menu&utm_medium=feed_v2&utm_source=apple",
  "orderUrl": "https://doordash.com/store/1558256?src=ac",
  "reservationUrl": null,
  "actionLinks": {
    "order_food": [
      "https://doordash.com/store/1558256?src=ac",
      "https://appclip.delivery.com/0e13c74281",
      "https://www.ubereats.com/wrapper/apple-maps/joes-pizza-fulton-street-fidi/wFKzyP4ZRvqFbxQ9S7n23g"
    ],
    "view_menu": [
      "https://www.yelp.com/menu/joes-pizza-new-york-152?utm_campaign=action_link_view_menu&utm_medium=feed_v2&utm_source=apple"
    ],
    "pickup": [
      "https://direct.chownow.com/order/11015/locations/19487?cn_channel=cn_apple&utm_source=cn_apple"
    ],
    "order_delivery": [
      "https://direct.chownow.com/order/11015/locations/19487?cn_channel=cn_apple&utm_source=cn_apple&deliversToMe=1"
    ]
  },
  "brandId": null,
  "categoryIds": [
    "dining",
    "pizza_restaurant",
    "restaurant"
  ],
  "fullAddress": "124 Fulton St, New York, NY 10038, United States",
  "claimable": true,
  "timezone": "America/New_York",
  "placeId": "ICB3E183B1325B5D",
  "muid": "915323105016175453",
  "appleMapsUrl": "https://maps.apple.com/place?auid=915323105016175453&q=Joe%27s%20Pizza&ll=40.7100401,-74.0076908",
  "distanceFromCenterKm": 0.33,
  "outsideAskedArea": false,
  "matchedCategory": "Pizza Restaurant",
  "search": "pizza @ New York, NY"
}
```

## Measured

Runs on Apify, 3 Dec 2026, 256 MB memory, Apify datacenter proxy.

| Tested | Input | Answered | Places | Run time | Time per 100 places | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | 12 business types x 7 cities (Paris, Berlin, Tokyo, Sydney, London, Toronto, Bucharest) + 3 URLs | 85 / 85 (100%) | 193 | 225 s | 117 s (many tiny searches) | $0.99 |
| 3 Dec 2026 | restaurant + coffee in Austin, 150 each | 2 / 2 (100%) | 300 | 220 s | 73 s | $0.99 |
| 4 Dec 2026 | pizza, dentist, coworking, EV charging, bookstore in Seattle, 40 each | 5 / 5 (100%) | 200 | 35 s | 17 s | $0.99 |
| 4 Dec 2026 | restaurant in Chicago, max 500 | 1 / 1 (100%) | 342 | 283 s | 83 s | $0.99 |
| 4 Dec 2026 | 20 place URLs (3 link shapes) + 1 dead link | 20 / 20 (100%) | 20 | 18 s | 90 s | $0.99 |

Wrong URLs and made-up locations come back as free rows.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.99 | none | new (test: 92 of 92 searches) |
| Most used alternative | $3.99 + $0.02 start | $0.02 | 99.9% |
| 2nd most used alternative | $1.00 + $0.005 start | $0.005 | 100.0% |
| 3rd most used alternative | $3.50 + $0.005 start | $0.005 | 100.0% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Place | $0.00099 ($0.99 per 1,000) | One place returned with its details |

Bronze, Silver and Gold plans pay less: $0.89 / $0.79 / $0.69 per 1,000. Free: error rows, unknown locations, wrong URLs, empty searches, filtered or duplicate places, places skipped in Only new mode; no start fee. Example: 1,000 places = $0.99 on the Free plan.

## What it can't do

- Above about 25 places the area is split into map views (tiles), up to 256 per search. "restaurant" in Chicago, IL, max 500: 342 places inside Chicago from 77 map views in 283 s; the log then says "342 of 500: the area has no more".
- A city search keeps places in that city (same city name, or within 10 km of its center); Apple's box for a US city is the metro area, so suburbs are dropped (311 in the Chicago test, not charged). Want them? Set `includeNearby`, add locations or use a radius.
- Only what Apple shows publicly on the place card: no emails, no social profiles, no full review texts (up to 3 snippets), no chain names (only `brandId`).
- Short `maps.apple/p/...` share links are followed to the full link; we had no real one to test.
- Star ratings come from Apple's partner (Yelp, Tripadvisor...) and exist on 59% of places. `photosCount` counts the photos on the place card, not every upload.
- A made-up location is matched by Apple to its nearest guess (shown in `search`). About 2 seconds per map view.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/apple-maps-scraper](https://apify.com/benchmarked/apple-maps-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
