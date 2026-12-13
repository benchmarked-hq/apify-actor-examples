# Airbnb Scraper & Price Tracker (Any Currency)

<p><a href="https://apify.com/benchmarked/airbnb-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-light.png" alt="Airbnb Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Airbnb listings for any place or search URL, with the price for your dates, rating, beds and coordinates, for property managers, analysts and price trackers: $1.00 per 1,000 listings, against $4.00 for the most used alternative, with no start fee.

[![Airbnb Scraper & Price Tracker (Any Currency): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-airbnb.png?signature=aMML1vxKZu9V33FDnUdR&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/airbnb-scraper](https://apify.com/benchmarked/airbnb-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~airbnb-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "10104462",
  "name": "Chiado Loft 11 Brand New Loft",
  "title": "Apartment in São Paulo",
  "roomType": "Apartment",
  "area": "São Paulo",
  "rating": 4.95,
  "reviewsCount": 664,
  "isNew": false,
  "priceShown": "$240",
  "priceQualifier": "for 2 nights",
  "pricePerNight": 120,
  "totalPrice": 240,
  "nightlyRate": 119.75,
  "originalPrice": 394,
  "discount": 154,
  "discountPct": 39.1,
  "priceBreakdown": [
    {
      "label": "2 nights x $119.75",
      "amount": 239.5
    }
  ],
  "priceNote": "Pedro recently lowered the price for these dates (from the average rate for the past 60 nights).",
  "currency": "USD",
  "checkIn": "2027-01-03",
  "checkOut": "2027-01-05",
  "nights": 2,
  "adults": 2,
  "bedrooms": 1,
  "beds": 1,
  "bathrooms": 1,
  "roomsText": "1 bedroom · 1 queen bed · 1 bath",
  "latitude": 38.71247,
  "longitude": -9.14548,
  "isSuperhost": false,
  "isGuestFavorite": true,
  "freeCancellation": false,
  "payNothingUpfront": false,
  "badges": [
    "Guest favorite"
  ],
  "badgeTypes": [
    "TOP_X_GUEST_FAVORITE"
  ],
  "nameLanguage": "en",
  "thumbnail": "https://a0.muscache.com/im/pictures/4dda16e5-0fb0-4e10-bbde-544d5024fdd1.jpg",
  "photos": [
    "https://a0.muscache.com/im/pictures/4dda16e5-0fb0-4e10-bbde-544d5024fdd1.jpg",
    "https://a0.muscache.com/im/pictures/1304e814-d873-4798-84bd-87db63f23774.jpg",
    "https://a0.muscache.com/im/pictures/0691727b-da8d-443f-9525-99a2fb0cce62.jpg"
  ],
  "url": "https://www.airbnb.com/rooms/10104462?check_in=2027-01-03&check_out=2027-01-05&adults=2",
  "searchQuery": "Lisbon",
  "searchUrl": "https://www.airbnb.com/s/Lisbon/homes?checkin=2027-01-03&checkout=2027-01-05&adults=2&currency=USD&locale=en&query=Lisbon",
  "matchedLocation": "Lisbon, Portugal",
  "position": 1,
  "scrapedAt": "2026-12-13T16:08:27+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 | $0 | new (tests: 100%) |
| Most used alternative | $4.00 | $0.0001 | 95.9% |
| 2nd most used alternative | $5.00 | $0.0001 | 99.9% |
| 3rd most used alternative | $1.00 | $0.005 | 99.9% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze | Silver | Gold |
|---|---|---|---|---|
| Listing read with data | $1.00 per 1,000 | $0.80 | $0.65 | $0.50 |

Free: the run start, wrong URLs, removed listings, searches with no listings, every filter, currencies, map splitting. A listing URL is one listing. Price tracking adds no events, but every listing checked is charged, also when it is hidden as unchanged. Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: 400 listings in Paris = $0.40 on the Free plan.

## What it can't do

- Description, amenities, house rules, host and max guests come only from listing URLs (53 s per 100). Listing pages carry no price, and multi-unit hotels show no bedrooms or description there (bedrooms 25 of 100, description 62 of 100). No review texts.
- On the US pages Apify servers get, cleaning and service fees are inside the total, not separate lines; host type (individual or business) is not shown, so not returned.
- `isSuperhost` is true only when Airbnb shows the Superhost badge.
- Airbnb's search always guesses a place; unmatched text goes through Airbnb's search-box suggestions (Köln becomes Cologne). Half-invented text with a real word can still match ("xqzzptl nowhere qwv 123" matched a road in Athens, GA, charged): check `matchedLocation`.
- One search stops at about 270 listings; with map splitting we tested up to 400 in Paris.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/airbnb-scraper](https://apify.com/benchmarked/airbnb-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
