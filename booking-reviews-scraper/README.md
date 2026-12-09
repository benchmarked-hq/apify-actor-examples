# Booking.com Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/booking-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-booking-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-booking-reviews-scraper-light.png" alt="Booking.com Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Booking.com hotel reviews with score, liked and disliked text, guest country, traveler type, room, nights, stay dates, the hotel's reply and the hotel's overall and category scores, for $1.00 per 1,000 reviews: half the $2.00 of the most used Booking reviews scraper, with no start fee. No browser, no residential proxy; failed hotels cost nothing.

**Run it on Apify: [benchmarked/booking-reviews-scraper](https://apify.com/benchmarked/booking-reviews-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "startUrls": [
    {
      "url": "https://www.booking.com/hotel/gb/the-savoy.html"
    }
  ],
  "maxReviewsPerHotel": 25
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~booking-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "reviewId": "9904649f032b5f92",
  "hotelId": 280149,
  "hotelName": "The Savoy",
  "hotelUrl": "https://www.booking.com/hotel/gb/the-savoy.html",
  "score": 9,
  "title": null,
  "positiveText": null,
  "negativeText": null,
  "language": "en",
  "reviewerName": "<hidden in this sample>",
  "reviewerCountry": "<hidden in this sample>",
  "reviewerCountryCode": "<hidden in this sample>",
  "travelerType": "Solo traveler",
  "roomType": "Deluxe King Room",
  "nights": 1,
  "checkinDate": "2026-12-07",
  "checkoutDate": "2026-12-08",
  "reviewDate": "2026-12-09T07:46:05Z",
  "hotelResponse": null,
  "helpfulVotes": null,
  "photoUrls": [],
  "resolvedFrom": null,
  "travelerTypeCode": "SOLO_TRAVELLERS",
  "stayMonth": "2026-12",
  "stayStatus": "stayed",
  "photoCount": 0,
  "hotelScore": 9.39,
  "hotelReviewCount": 1380,
  "hotelScoreStaff": 9.68,
  "hotelScoreFacilities": 9.55,
  "hotelScoreCleanliness": 9.74,
  "hotelScoreComfort": 9.79,
  "hotelScoreValue": 8.49,
  "hotelScoreLocation": 9.74,
  "hotelScoreWifi": 9.08
}
```

## Measured

Runs on Apify, 3 and 4 Dec 2026, 256 MB memory, Apify datacenter proxy. All 19 test runs of 4 Dec succeeded.

| Input | Result | Run time | Time per 100 reviews | Cost to you per 1,000 |
|---|---|---|---|---|
| 96 URLs: 90 random hotels from Booking's sitemap, The Savoy, 5 wrong URLs; max 20 per hotel | 1,147 reviews; 91 of 91 real hotels handled (81 with reviews, 10 new listings with 0 reviews); 5 of 5 wrong URLs gave free error rows | 67 s | 5.8 s | $1.00 |
| 3 big London hotels (4,600 to 8,700 reviews each), max 1,000 per hotel | 3,000 of 3,000 reviews, 0 duplicates, 0 errors | 137 s | 4.6 s | $1.00 |
| 4 Dec: The Cumberland (16,583 reviews), max 1,000 | 1,000 of 1,000, 0 duplicates, 0 retries | 63 s | 6.3 s | $1.00 |
| 4 Dec: 3 big London hotels, reviewed after 27 Nov 2026, max 500 | 179 reviews, 0 older than the date, 8 review pages read | 10 s | 5.5 s | $1.00 |
| 4 Dec: 6 runs, 6 hotels in 6 countries (AR, AT, FR, DE, IT, ES), max 30 | 6 of 6 runs succeeded, 178 reviews, 0 error rows, 0 retries | 4 to 8 s each | not measured | $1.00 |
| 4 Dec: score "Poor 3-5", "Solo travelers", language `de`, 50 each | 50/50, 50/50, 50/50 rows match the filter | 6 to 7 s each | not measured | $1.00 |

0 bot checks in the 96-URL run and in the 19 runs of 4 Dec. The 10 zero-review hotels show no reviews on Booking's own page either.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.00 | $0 | new (test: 100%) |
| Most used alternative | $2.00 | $0.00005 | 99.8% |
| 2nd most used alternative | $1.20 | $0.00005 | 90.0% |
| 3rd most used alternative | $1.55 | $0.001 | 99.2% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Review | $0.001 ($1.00 per 1,000) | one review returned with data |

Bronze $0.90 per 1,000, Silver $0.75, Gold $0.60. Free: invalid URLs, hotels not found, hotels with no reviews matching your filters, failed pages, reviews skipped as already seen in only-new mode. All filters are included. The run stops at your "max charge" limit.

Worked example: 1,000 reviews = $1.00 on the Free plan, $0.60 on Gold.

## What it can't do

- Old hotel addresses are switched to the live listing only when exactly one hotel in the same country has the same name. A renamed hotel gets a free error row asking for the current URL.
- Hotel pages only (`booking.com/hotel/...`); search and city pages are not expanded.
- Review language codes are Booking's own; a few are odd (`xu`).
- No hotel address or room prices. No link to a single review: Booking gives each review only a key (`reviewId`).
- About half of Booking reviews are a score without text; they come back with empty text fields unless "With text only" is on.
- Without a proxy Booking shows Apify servers a bot check; keep the default datacenter proxy on.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/booking-reviews-scraper](https://apify.com/benchmarked/booking-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
