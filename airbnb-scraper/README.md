# Airbnb Scraper & Price Tracker (Any Currency)

<p><a href="https://apify.com/benchmarked/airbnb-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-airbnb-scraper-light.png" alt="Airbnb Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Airbnb listings for any place or search URL, with the price for your dates, rating, beds and coordinates, for property managers, analysts and price trackers: $1.00 per 1,000 listings, against $4.00 for the most used alternative, with no start fee.

> **New in 0.6: optional add-ons**: availability calendar, guest review texts, AI review summary, every photo, host details and listings, price breakdown with local taxes, several date windows in one run, price alerts to Slack or Discord. **The listing price is unchanged** and every add-on is off by default: you pay for one only if you turn it on. All add-ons are **free until 30 December 2026**; the AI review summary starts that day.

[![Airbnb Scraper & Price Tracker (Any Currency): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-airbnb.png?signature=aMML1vxKZu9V33FDnUdR&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "id": "1726260032744677789",
  "name": "Lisbon Heart Pulse Stays",
  "title": "Apartment in Lisbon",
  "roomType": "Apartment",
  "area": "Lisbon",
  "rating": 4.95,
  "reviewsCount": 41,
  "isNew": false,
  "priceShown": "$156",
  "priceQualifier": "for 2 nights",
  "pricePerNight": 78,
  "totalPrice": 156,
  "nightlyRate": 77.8,
  "originalPrice": 226,
  "discount": 70,
  "discountPct": 31,
  "priceBreakdown": [
    {
      "label": "2 nights x $77.80",
      "amount": 155.6
    }
  ],
  "priceNote": "António recently lowered the price for these dates (from the average rate for the past 60 nights).",
  "currency": "USD",
  "checkIn": "2027-01-08",
  "checkOut": "2027-01-10",
  "nights": 2,
  "adults": 2,
  "bedrooms": null,
  "beds": 1,
  "bathrooms": 1,
  "roomsText": "1 double bed · 1 bath",
  "latitude": 38.7138,
  "longitude": -9.1439,
  "isSuperhost": false,
  "isGuestFavorite": true,
  "freeCancellation": true,
  "payNothingUpfront": true,
  "badges": [
    "Guest favorite"
  ],
  "badgeTypes": [
    "TOP_X_GUEST_FAVORITE"
  ],
  "nameLanguage": "en",
  "thumbnail": "https://a0.muscache.com/im/pictures/airflow/Hosting-1726260032744677789/original/0f24bdb6-bb40-459d-ab4f-6439578b76db.jpg",
  "photos": [
    "https://a0.muscache.com/im/pictures/airflow/Hosting-1726260032744677789/original/0f24bdb6-bb40-459d-ab4f-6439578b76db.jpg",
    "https://a0.muscache.com/im/pictures/airflow/Hosting-1726260032744677789/original/541ade30-349b-4b87-be5c-56bf2b590c6e.jpg",
    "https://a0.muscache.com/im/pictures/airflow/Hosting-1726260032744677789/original/984b03c4-4278-41f2-961e-5925db9ee6a3.jpg"
  ],
  "url": "https://www.airbnb.com/rooms/1726260032744677789?check_in=2027-01-08&check_out=2027-01-10&adults=2",
  "searchQuery": "Lisbon",
  "searchUrl": "https://www.airbnb.com/s/Lisbon/homes?checkin=2027-01-08&checkout=2027-01-10&adults=2&currency=USD&locale=en&query=Lisbon",
  "matchedLocation": "Lisbon, Portugal",
  "position": 1,
  "scrapedAt": "2026-12-18T16:10:44+00:00"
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

Optional add-ons (free until 30 December 2026, when the AI review summary also starts; same price on every plan; nothing is charged for an add-on you leave off, or when it returns nothing):

| Add-on | Price |
|---|---|
| Availability calendar (`calendarMonths`), per listing | $1.00 per 1,000 listings |
| Guest review texts (`maxReviews`), per review returned | $0.20 per 1,000 reviews |
| AI review summary (`aiReviewSummary`), per listing summarised | $2.00 per 1,000 listings |
| Every photo (`includePhotos`), per listing | $0.50 per 1,000 listings |
| Host details (`includeHost`), per listing | $0.50 per 1,000 listings |
| Price breakdown and local taxes, filters, language, date windows, alerts, host listings | included (host listings are charged as listings) |

Free: error rows for wrong URLs, removed listings and searches with no listings (when the run also returns data), every filter, currencies, map splitting. A run that finds nothing at all because of the input returns one summary row with the reason, charged as one listing ($0.001); a run blocked on our side costs $0; there is no start fee. A listing URL is one listing. Price tracking adds no events, but every listing checked is charged, also when it is hidden as unchanged. Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: 400 listings in Paris = $0.40 on the Free plan.

## What it can't do

- By default, description, amenities, house rules, host and max guests come only from listing URLs (53 s per 100). The initial room page has no quote. Multi-unit hotels can lack bedrooms and descriptions (bedrooms 25 of 100, description 62 of 100).
- Host type (individual or business) is unavailable. Fee itemization depends on the quote.
- `isSuperhost` is true only when Airbnb shows the Superhost badge.
- Airbnb's search always guesses a place; unmatched text goes through Airbnb's search-box suggestions (Köln becomes Cologne). Half-invented text with a real word can still match ("xqzzptl nowhere qwv 123" matched a road in Athens, GA, charged): check `matchedLocation`.
- One search stops at about 270 listings; with map splitting we tested up to 400 in Paris.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/airbnb-scraper](https://apify.com/benchmarked/airbnb-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
