# Trustpilot Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/trustpilot-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-light.png" alt="Trustpilot Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Trustpilot reviews and company profiles (TrustScore, rating distribution, contacts) by domain or URL, for $0.40 per 1,000 reviews: $0.175 under the most used Trustpilot scraper ($0.575), with a $0.003 start fee instead of $0.005. In our test, 1,820 reviews from 91 companies took 28 seconds.

**Run it on Apify: [benchmarked/trustpilot-reviews-scraper](https://apify.com/benchmarked/trustpilot-reviews-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "companies": [
    "www.apify.com"
  ],
  "maxReviewsPerCompany": 100,
  "sort": "recency"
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~trustpilot-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "company",
  "companyDomain": "www.etsy.com",
  "companyName": "Etsy",
  "trustpilotUrl": "https://www.trustpilot.com/review/www.etsy.com",
  "businessUnitId": "46ebafe80000640005017568",
  "websiteUrl": "https://www.etsy.com",
  "trustScore": 1.4,
  "stars": 1.5,
  "totalReviews": 21959,
  "reviewsLast12Months": 3205,
  "ratingDistribution": {
    "total": 21959,
    "one": 17587,
    "two": 732,
    "three": 421,
    "four": 498,
    "five": 2721
  },
  "categories": [
    "Cell Phone Accessory Store",
    "Electronics Store"
  ],
  "primaryCategory": "Cell Phone Accessory Store",
  "topLevelCategory": "Electronics & Technology",
  "replyPercentage": 0,
  "averageDaysToReply": 0,
  "negativeReviewsCount": 2939,
  "negativeReviewsWithReplyCount": 0,
  "reviewLanguages": {
    "bs": 1,
    "ca": 1,
    "da": 260,
    "de": 3064,
    "en": 11625,
    "es": 777,
    "fi": 13,
    "fr": 2627,
    "fy": 1,
    "hi": 1,
    "it": 1258,
    "nl": 1161,
    "no": 42,
    "pl": 81,
    "pt": 36,
    "ro": 2,
    "ru": 31,
    "sv": 67,
    "tr": 2,
    "uk": 1
  },
  "isCollectingReviews": false,
  "isUsingPaidFeatures": false,
  "claimedDate": "2020-10-28T18:19:49.000Z",
  "isClaimed": true,
  "isClosed": false,
  "verification": {
    "verifiedUserIdentity": false,
    "verifiedByGoogle": false,
    "verifiedPaymentMethod": false,
    "verifiedByPersona": false,
    "verificationDetails": null
  },
  "email": null,
  "phone": null,
  "address": null,
  "city": null,
  "zipCode": null,
  "country": "GB",
  "profileImageUrl": "<hidden in this sample>",
  "scrapedAt": "2026-12-09T08:11:50.726Z"
}
```

## Measured

Tested 3 Dec 2026 on Apify, 512 MB, no proxy; every number is from a real run.

| Test (sample) | Result | Run time | Time per 100 rows | Cost to you |
|---|---|---|---|---|
| 101 input lines (81 real companies, 10 edge cases, 10 wrong), 20 reviews each | 91 of 91 valid companies, 1,820 reviews + 91 company rows; 9 of 10 wrong lines got a free error row | 28 s | 1.5 s | $0.913 |
| 2 large companies, 600 asked each | amazon.com 600 of 600, apify.com 357 (all Trustpilot shows) | 113 s (one 75 s bot-check stall) | 11.8 s | $0.390 |
| Default input (apify.com, 100 reviews) | 100 reviews + 1 company row | 7.2 s | 7.2 s | $0.045 |
| 4 Dec: booking.com (131,961 reviews), 300 asked | 300 unique reviews, 0 duplicates, 16 pages | 21 s | 7.0 s | $0.125 |
| 4 Dec: "newer than" 30 days ago, 500 asked, 2 companies | 80 reviews, 0 older than the date; 9 requests in all | 27 s | - | $0.039 |

Bot check on the direct connection, 4 Dec, current version: passed in 9 of 9 runs, in 1.4 to 3.7 s.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.40 | $0.003 | new (test: 100%) |
| Most used alternative | $0.575 | $0.005 | 98.3% |
| 2nd most used alternative | $0.65 | $0.005 | 92.9% |
| 3rd most used alternative | $0.25 | $0.005 | 99.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. One alternative is cheaper; we are under the most used one.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Run started | $0.003 | once per run |
| Review | $0.0004 ($0.40 per 1,000) | each review returned |
| Company row | $0.002 | each company profile returned |

Bronze pays $0.0004 per review, Silver $0.00035, Gold $0.0003 ($0.30 per 1,000). Free: error rows, every filter, proxy traffic in normal use.

Worked example: 1,000 reviews of one company = $0.003 + $0.40 + $0.002 = $0.405 on the Free plan. In only-new mode, a scheduled check that finds nothing new costs only the start event, $0.003.

## What it can't do

- **Full history of very large companies.** Trustpilot shows 200 reviews per filter; we split by language x star rating, so the ceiling is 200 per language and star (1,000 per language). Measured: apify.com 357 of 891 (mostly 5-star English). booking.com: language counts put it near 13,100 of 126,712 (about 10%); tested to 600 of 600.
- **Always pass the bot check.** Failed in 2 of 19 runs before the 4 Dec fix, 0 of 9 after. Datacenter proxy never passed; residential is not tested. A blocked run ends with a free error row and the status "bot check did not pass, please run again"; you pay only the start.
- **A list of languages** (one code or all), **keyword search** inside reviews.
- **Stable field names forever.** If Trustpilot changes its page data, some fields can be empty until we update.

Author names are personal data: you are responsible for how you use them.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/trustpilot-reviews-scraper](https://apify.com/benchmarked/trustpilot-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
