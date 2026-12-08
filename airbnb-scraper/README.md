# Airbnb Scraper & Price Tracker (Any Currency)

<p><a href="https://apify.com/benchmarked/airbnb-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-light.png" alt="Airbnb Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Airbnb listings for any place, Airbnb search URL or listing URL, with the price per night and the total for your dates, discount, rating, reviews, beds and coordinates, for $1.00 per 1,000 listings: a quarter of the $4.00 of the most used Airbnb scraper, no start fee. Price tracking mode returns only what changed since the last run.

**Run it on Apify: [benchmarked/airbnb-scraper](https://apify.com/benchmarked/airbnb-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "locations": [
    "Lisbon"
  ],
  "maxListings": 50,
  "adults": 2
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~airbnb-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "1684759906745091523",
  "name": "Panteão Urban Retreat • By the River & Train/Metro",
  "title": "Apartment in Lisbon",
  "roomType": "Apartment",
  "area": "Lisbon",
  "rating": 4.91,
  "reviewsCount": 34,
  "isNew": false,
  "priceShown": "$164",
  "priceQualifier": "for 2 nights",
  "pricePerNight": 82,
  "totalPrice": 164,
  "nightlyRate": 81.53,
  "originalPrice": 304,
  "discount": 140,
  "discountPct": 46.1,
  "priceBreakdown": [
    {
      "label": "2 nights x $81.53",
      "amount": 163.06
    }
  ],
  "priceNote": "Your Local Stay recently lowered the price for these dates (from the average rate for the past 60 nights).",
  "currency": "USD",
  "checkIn": "2026-12-29",
  "checkOut": "2026-12-31",
  "nights": 2,
  "adults": 2,
  "bedrooms": 1,
  "beds": 2,
  "bathrooms": 1,
  "roomsText": "1 bedroom · 2 beds · 1 bath",
  "latitude": 38.7141,
  "longitude": -9.1253,
  "isSuperhost": false,
  "isGuestFavorite": true,
  "freeCancellation": false,
  "payNothingUpfront": false,
  "badges": [
    "Guest favorite"
  ],
  "badgeTypes": [
    "GUEST_FAVORITE"
  ],
  "nameLanguage": "en",
  "thumbnail": "https://a0.muscache.com/im/pictures/hosting/Hosting-1684759906745091523/original/284f3c04-668c-4621-9b83-0744c1d76236.jpeg",
  "photos": [
    "https://a0.muscache.com/im/pictures/hosting/Hosting-1684759906745091523/original/284f3c04-668c-4621-9b83-0744c1d76236.jpeg",
    "https://a0.muscache.com/im/pictures/hosting/Hosting-1684759906745091523/original/34aa2a72-112e-4d96-8d4c-56bd026936d8.jpeg",
    "https://a0.muscache.com/im/pictures/hosting/Hosting-1684759906745091523/original/9fe73d8a-eb08-455f-a91c-64fde3511c4f.jpeg"
  ],
  "url": "https://www.airbnb.com/rooms/1684759906745091523?check_in=2026-12-29&check_out=2026-12-31&adults=2",
  "searchQuery": "Lisbon",
  "searchUrl": "https://www.airbnb.com/s/Lisbon/homes?checkin=2026-12-29&checkout=2026-12-31&adults=2&currency=USD&locale=en&query=Lisbon",
  "matchedLocation": "Lisbon, Portugal",
  "position": 1,
  "scrapedAt": "2026-12-08T05:34:23+00:00"
}
```

## Measured

Runs on Apify, 3–4 Dec 2026, 256 MB memory, no proxy.

| Input | Listings returned | With a price | Run time | Time per 100 | Cost to you per 1,000 |
|---|---|---|---|---|---|
| Paris, 400 listings (past the ~270 cap, map splitting) | 400 of 400, all unique | 100% | 37 s | 9 s | $1.00 |
| 31 searches: 20 cities in 20 countries + 8 URLs + 3 wrong inputs | 580 (28 of 28 real searches) | 90% per night, 96% total (fixed: 100%) | 135 s | 23 s | $1.00 |
| 4 pasted search URLs (price filter, dates + 4 guests, 2 map areas) + Paris, 100 each | 500 of 500 | 100% | 59 s | 12 s | $1.00 |
| 6 places in EUR, JPY, USD, with and without dates, 50 each | 300 of 300, right currency 300 | 100% | 10–11 s per run | 7 s | $1.00 |
| 100 listing URLs (`/rooms/<id>`) + 1 removed id | 100 of 100, same id | none (listing page) | 53 s | 53 s | $1.00 |

2,960 listings in 21 runs, 0 requests blocked. Wrong inputs (Booking.com URL, invented places, removed listing ids) came back as free error rows.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 | $0 | new (test: 100%) |
| Most used alternative | $4.00 | $0.0001 | 95.9% |
| 2nd most used alternative | $5.00 | $0.0001 | 99.9% |
| 3rd most used alternative | $1.00 | $0.005 | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) |
|---|---|
| Listing returned with data | $0.001 ($1.00 per 1,000) |

Bronze $0.80 per 1,000, Silver $0.65, Gold $0.50. Free: the run start, wrong URLs, removed listings, searches with no listings, every filter, map splitting.

Worked example: 400 listings in Paris = $0.40 on the Free plan. A listing URL is one listing. Price tracking adds no events: every listing checked is charged, returned or hidden as unchanged.

## What it can't do

- Description, amenities, house rules, host and max guests come only from listing URLs (53 s per 100). Listing pages carry no price, and multi-unit hotels show no bedrooms or description there (bedrooms 25 of 100, description 62 of 100). No review texts.
- On the US pages Apify servers get, cleaning and service fees are inside the total, not separate lines; host type (individual or business) is not shown, so not returned.
- `isSuperhost` is true only when Airbnb shows the Superhost badge.
- Airbnb's search always guesses a place; unmatched text goes through Airbnb's search-box suggestions (Köln becomes Cologne). Half-invented text with a real word can still match ("xqzzptl nowhere qwv 123" matched a road in Athens, GA, charged): check `matchedLocation`.
- One search stops at about 270 listings; with map splitting we tested up to 400 in Paris.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/airbnb-scraper](https://apify.com/benchmarked/airbnb-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
