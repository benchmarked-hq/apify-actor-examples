# Trustpilot Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/trustpilot-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-light.png" alt="Trustpilot Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Trustpilot reviews and company profiles (TrustScore, rating distribution, contacts) by domain or URL, for brand teams, agencies and analysts: $0.40 per 1,000 reviews, against $0.575 for the most used alternative, with a $0.003 start fee instead of $0.005.

[![Trustpilot Reviews Scraper & New Review Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-trustpilot.png?signature=1yZhGKu61ij5uBJ65m6zP&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/trustpilot-reviews-scraper](https://apify.com/benchmarked/trustpilot-reviews-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~trustpilot-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "review",
  "companyDomain": "www.booking.com",
  "companyName": "Booking.com",
  "reviewId": "6b1ac4c1acc2eb35fb1c95b9",
  "reviewUrl": "https://www.trustpilot.com/reviews/6b1ac4c1acc2eb35fb1c95b9",
  "rating": 1,
  "title": "Booking.com & La Quinta inn  Ripped us off ",
  "text": "We booked accommodations for my family's Thanksgiving trip about a month in advance through Booking.com. At the last minute, I was told the property had been double-booked and our reservation could no longer be honored after we had Paid in…",
  "language": "en",
  "publishedDate": "2026-12-10T17:26:57.000Z",
  "experiencedDate": "2026-11-25T00:00:00.000Z",
  "updatedDate": null,
  "isVerified": false,
  "verificationLevel": "not-verified",
  "verificationSource": null,
  "reviewSource": "Organic",
  "likes": 0,
  "authorName": "<hidden in this sample>",
  "authorId": "<hidden in this sample>",
  "authorProfileUrl": "<hidden in this sample>",
  "authorCountry": "<hidden in this sample>",
  "authorReviewCount": 2,
  "authorIsVerified": false,
  "authorReviewsOnThisCompany": 1,
  "authorImageUrl": "<hidden in this sample>",
  "companyReply": null,
  "companyReplyDate": null,
  "scrapedAt": "2026-12-10T17:30:39.467Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.40 | $0.003 | new (test: 100%) |
| Most used alternative | $0.575 | $0.005 | 98.3% |
| 2nd most used alternative | $0.65 | $0.005 | 92.9% |
| 3rd most used alternative | $0.25 | $0.005 | 99.7% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. One alternative is cheaper; we are under the most used one.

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
