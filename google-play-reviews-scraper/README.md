# Google Play Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/google-play-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-play-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-play-reviews-scraper-light.png" alt="Google Play Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Play reviews for any app (stars, text, date, thumbs up, app version, developer reply) plus an optional app details row, for $0.09 per 1,000 reviews: $0.01 under the most used Google Play reviews scraper ($0.10), no start fee. Plain HTTP on Google's own page API, no browser and no proxy; failed inputs are never charged.

**Run it on Apify: [benchmarked/google-play-reviews-scraper](https://apify.com/benchmarked/google-play-reviews-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "appIds": [
    "com.whatsapp"
  ],
  "maxReviewsPerApp": 100,
  "sort": "newest",
  "language": "en",
  "country": "us",
  "includeAppDetails": true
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-play-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "app",
  "appId": "com.whatsapp",
  "title": "WhatsApp",
  "developer": "WhatsApp LLC",
  "developerId": "WhatsApp LLC",
  "developerEmail": "<hidden in this sample>",
  "developerWebsite": "http://www.whatsapp.com/",
  "developerLegalName": "Meta Platforms, Inc.",
  "developerAddress": "1 Meta Way\nMenlo Park, CA 94025-1444\nUnited States",
  "developerPhone": "<hidden in this sample>",
  "privacyPolicy": "https://www.whatsapp.com/legal/privacy-policy",
  "installs": "10,000,000,000+",
  "minInstalls": 10000000000,
  "realInstalls": 12591578920,
  "rating": 4.635728,
  "ratingsCount": 249372668,
  "reviewsCount": 1930583,
  "histogram": {
    "1": 10067195,
    "2": 3372548,
    "3": 9034711,
    "4": 22383600,
    "5": 204514560
  },
  "price": 0,
  "currency": "USD",
  "free": true,
  "genre": "Communication",
  "genreId": "COMMUNICATION",
  "contentRating": "Everyone",
  "contentRatingDescription": null,
  "containsAds": false,
  "offersIAP": true,
  "inAppProductPrice": "$0.40 - $199.99 per item",
  "released": "Oct 18, 2010",
  "updated": "2026-12-08T14:40:10Z",
  "version": null,
  "androidVersion": null,
  "recentChanges": "• You can now choose to share recent group history with new members when you add them to a group\n• Group calls now include the ability to transfer calls between mobile and desktop, add a waiting room for call links, and pin a participant to…",
  "icon": "https://play-lh.googleusercontent.com/Gqxk4T0uZsDwFp07DE-508hkyvcNmgFuRwPiwTEfF7D7OzGv1FdHDzEyMxNsSBZLOJlGpe3ULvVM2RgrRAlBqA",
  "headerImage": "https://play-lh.googleusercontent.com/eLX_xvno2Kq_zvpkkP8yPBRfo2TEQSrv7m7WrQ6xloPsDRJ85XQ28kGYuoR-_EBWh2Uoq2GMlDvlBEIxHRyhuSg",
  "screenshots": [
    "https://play-lh.googleusercontent.com/GQF4h3VL-kklOrVS_f1QRAJJZa2zQyVNcFbKdOIkvI_Pcu1op0Sy3uiryiTxpdcCDs7vEDA9eq0eWbxo0fx_wc8",
    "https://play-lh.googleusercontent.com/Q042rTbs53V_jW_c5fMqnNLCf-FBKiO2KiFKJJACa65oMCkaxqDSFKPQ7TH8nYetS-js-fMV7ptXSsF-aCkvcw",
    "https://play-lh.googleusercontent.com/EefxorXU8H0etXPHJsq4Nao8Npj7FqVT_h5rumnUS9KvIN7i-3WRotwduyEGi1Zg33BFHcuYRjQ0i01I3zJS"
  ],
  "video": null,
  "summary": "Simple. Reliable. Private.",
  "description": "WhatsApp from Meta is a FREE messaging and video calling app. It’s used by over 2B people in more than 180 countries. It’s simple, reliable, and private, so you can easily keep in touch with your friends and family. WhatsApp works across mo…",
  "url": "https://play.google.com/store/apps/details?id=com.whatsapp&hl=en&gl=us",
  "language": "en",
  "country": "us"
}
```

## Measured

| Tested | Inputs | Success | Time per 100 rows | Cost to you per 1,000 reviews |
|---|---|---|---|---|
| 3 Dec 2026 | 90 mixed inputs: 74 real apps, URLs, duplicates, 13 wrong or not-in-US IDs (7,487 rows) | 74 of 74 real apps (100%), 7,400 of 7,400 reviews asked | 1.8 s | $0.09 |
| 3 Dec 2026 | 4 inputs, German store, 1-star filter, most relevant, 2,500 per app (7,504 rows) | 3 of 3 real apps, 7,500 of 7,500 reviews, all 1-star, 0 duplicates | 0.1 s | $0.09 |
| 4 Dec 2026 | Telegram, 1,000 reviews (1,001 rows) | 1,000 of 1,000 reviews of Telegram, 1,000 unique IDs | 0.3 s | $0.09 |
| 4 Dec 2026 | Instagram, 3,000 reviews (3,001 rows) | 3,000 of 3,000, all unique | 1.4 s | $0.09 |
| 4 Dec 2026 | Facebook, 1-star filter, 500 reviews | 500 of 500, all 1-star | 0.6 s | $0.09 |
| 4 Dec 2026 | App details only: 34 inputs (31 real apps, 3 wrong) | 31 of 31 app rows, 3 free error rows | 16 s per run | $0.50 per 1,000 apps |

Apify runs at 128 MB, no proxy, language `en`, country `us` unless noted. Wrong IDs and apps not sold in the chosen country came back as free error rows.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.09 | $0 | new (test: 100%) |
| Most used alternative | $0.10 | $0 | 94.3% |
| 2nd most used alternative | $0.15 | $0 | 90.1% |
| 3rd most used alternative | $0.10 | $0 | 99.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| `review` | $0.00009 ($0.09 per 1,000) | each review returned |
| `app` | $0.0005 ($0.50 per 1,000) | each app details row, only if you ask for it |

Bronze $0.08 per 1,000 reviews, Silver $0.07, Gold $0.06. Free: no start fee, error rows, invalid IDs, apps not found, empty results, every filter.

Worked example: 1,000 reviews of one app with its details row = $0.09 + $0.0005 = $0.0905.

## What it can't do

- One language and one country per run. Run it again for other markets.
- No mainland China: Google Play does not operate there. `country: "cn"` stops the run at once with a clear message, free. Use `hk`, `tw` or `sg` with language `zh-HK` or `zh-TW`.
- No top charts or category lists: you give the app IDs (an app list from charts is a different product).
- Reviews come in the language you choose; other languages are not mixed in.
- `version` on the app row is empty when Google shows "Varies with device" (35 of 74 test apps).
- No search by keyword: you give the app IDs or URLs.
- Max 100,000 reviews per app per run.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-play-reviews-scraper](https://apify.com/benchmarked/google-play-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
