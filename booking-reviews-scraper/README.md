# Booking.com Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/booking-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-booking-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-booking-reviews-scraper-light.png" alt="Booking.com Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Booking.com hotel reviews with score, liked and disliked text, guest country, traveler type, room, stay dates and the hotel's reply, for hotel managers, revenue teams and researchers: $1.00 per 1,000 reviews, against $2.00 for the most used alternative, with no start fee.

[![Booking.com Reviews Scraper & New Review Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-booking-reviews.png?signature=z9kCIRbSLiqTG7Vt4DlN&v=3)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/booking-reviews-scraper](https://apify.com/benchmarked/booking-reviews-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~booking-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "reviewId": "762e89614d6cabd4",
  "hotelId": 280149,
  "hotelName": "The Savoy",
  "hotelUrl": "https://www.booking.com/hotel/gb/the-savoy.html",
  "score": 9,
  "title": "Lovely stay",
  "positiveText": "Beautiful interior, lovely staff too",
  "negativeText": "The location is in a busy place",
  "language": "en",
  "reviewerName": "<hidden in this sample>",
  "reviewerCountry": "<hidden in this sample>",
  "reviewerCountryCode": "<hidden in this sample>",
  "travelerType": "Couple",
  "roomType": "Superior Queen Room",
  "nights": 2,
  "checkinDate": "2026-12-12",
  "checkoutDate": "2026-12-14",
  "reviewDate": "2026-12-14T13:43:34Z",
  "hotelResponse": null,
  "helpfulVotes": 0,
  "photoUrls": [],
  "resolvedFrom": null,
  "travelerTypeCode": "COUPLES",
  "stayMonth": "2026-12",
  "stayStatus": "stayed",
  "photoCount": 0,
  "hotelScore": 9.39,
  "hotelReviewCount": 1378,
  "hotelScoreStaff": 9.68,
  "hotelScoreFacilities": 9.55,
  "hotelScoreCleanliness": 9.74,
  "hotelScoreComfort": 9.79,
  "hotelScoreValue": 8.48,
  "hotelScoreLocation": 9.72,
  "hotelScoreWifi": 9.08,
  "ai": {
    "sentiment": "positive",
    "topics": [
      {
        "topic": "room",
        "polarity": "positive"
      },
      {
        "topic": "staff",
        "polarity": "positive"
      },
      {
        "topic": "location",
        "polarity": "negative"
      }
    ],
    "complaintsEn": [
      "Location is in a busy place"
    ],
    "praiseEn": [
      "Beautiful interior",
      "Lovely staff"
    ],
    "summaryEn": "The guest enjoyed the beautiful interior and lovely staff, but found the location busy.",
    "languageDetected": "en"
  }
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 | $0 | new (tests: 100%) |
| Most used alternative | $2.00 | $0.00005 | 99.8% |
| 2nd most used alternative | $1.20 | $0.00005 | 90.0% |
| 3rd most used alternative | $1.55 | $0.001 | 99.2% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Review | $0.001 ($1.00 per 1,000) | one review returned with data |
| AI enrichment (optional) | $0.0005 ($0.50 per 1,000) | one review that got a valid AI result |

Bronze $0.90 per 1,000, Silver $0.75, Gold $0.60. Free: invalid URLs, hotels not found, hotels with no reviews matching your filters, failed pages, reviews skipped as already seen in only-new mode. All filters are included. The run stops at your "max charge" limit.

Worked example: 1,000 reviews = $1.00 on the Free plan, $0.60 on Gold.

## What it can't do

- Old hotel addresses are switched to the live listing only when exactly one hotel in the same country has the same name. A renamed hotel gets a free error row asking for the current URL.
- Hotel pages only (`booking.com/hotel/...`); search and city pages are not expanded.
- Review language codes are Booking's own; a few are odd (`xu`).
- No hotel address or room prices. No link to a single review: Booking gives each review only a key (`reviewId`).
- About half of Booking reviews are a score without text; they come back with empty text fields unless "With text only" is on.
- Keep the default proxy setting on; it is included in every plan.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/booking-reviews-scraper](https://apify.com/benchmarked/booking-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
