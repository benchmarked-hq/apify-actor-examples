# App Store Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/app-store-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-app-store-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-app-store-reviews-scraper-light.png" alt="App Store Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Apple App Store reviews for any app and country, with stars, date, app version, helpful votes and the developer's reply, for $0.08 per 1,000 reviews: 20% under the most used App Store reviews scraper ($0.10), no start fee. It reads the same review list as the App Store website, so it is not stuck at the 500 reviews of Apple's RSS feed.

**Run it on Apify: [benchmarked/app-store-reviews-scraper](https://apify.com/benchmarked/app-store-reviews-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "apps": [
    "https://apps.apple.com/us/app/facebook/id284882215"
  ],
  "countries": [
    "us"
  ],
  "maxReviewsPerApp": 100,
  "sort": "mostRecent"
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~app-store-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "app",
  "input": "https://apps.apple.com/us/app/facebook/id284882215",
  "country": "us",
  "appId": 284882215,
  "appName": "Facebook",
  "bundleId": "com.facebook.Facebook",
  "seller": "Meta Platforms, Inc.",
  "developer": "Meta Platforms, Inc.",
  "developerId": 284882218,
  "rating": 4.53,
  "ratingsCount": 29626216,
  "ratingCurrentVersion": 4.53,
  "ratingsCountCurrentVersion": 29626216,
  "price": 0,
  "currency": "USD",
  "formattedPrice": "Free",
  "genre": "Social Networking",
  "genres": [
    "Social Networking"
  ],
  "version": "590.0.0",
  "currentVersionReleaseDate": "2026-12-08T10:58:08Z",
  "releaseNotes": "Our teams have solved many crashes, fixed issues you’ve reported and made the app faster.",
  "releaseDate": "2019-02-05T08:00:00Z",
  "sizeBytes": 578618368,
  "sizeMb": 551.8,
  "minimumOsVersion": "15.1",
  "contentRating": "12+",
  "languages": [
    "AR",
    "HR",
    "CS"
  ],
  "sellerUrl": "http://www.facebook.com/mobile",
  "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/07/92/43/0792432c-3d10-31d5-74cb-ca08d49b001f/Icon-Production-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
  "url": "https://apps.apple.com/us/app/facebook/id284882215",
  "description": "Where real people propel your curiosity. Whether you’re thrifting gear, showing reels to that group who gets it, or sharing laughs over fun images reimagined by AI, Facebook helps you make things happen like no other social network.\n\nExplor…",
  "developerUrl": "https://apps.apple.com/us/developer/meta-platforms-inc/id284882218",
  "contentAdvisories": [
    "Infrequent/Mild Mature/Suggestive Themes",
    "Infrequent/Mild Alcohol, Tobacco, or Drug Use or References",
    "Infrequent/Mild Profanity or Crude Humor"
  ],
  "screenshots": [
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ec/d3/9c/ecd39c66-4b07-f453-c811-6513d6e05e8d/1-iOS-Marketplace.png/320x480bb.jpg",
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/7f/2e/2c7f2e51-ddac-7171-3a48-7c5f13ecdf1c/2-iOS-Groups.png/320x480bb.jpg",
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/42/e6/c4/42e6c43e-3dc2-f660-74d0-b165daba3c78/3-iOS-Events.png/320x480bb.jpg"
  ],
  "ipadScreenshots": [
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c5/65/da/c565da12-1bbe-8139-9f75-80701690d21d/iPad2-Marketplace.png/576x768bb.png",
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/19/75/071975e8-2526-6aa8-522d-8aa2f4129ddf/iPad2-Feed.png/576x768bb.png",
    "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/61/66/08/616608af-bed2-e5d5-23ce-e74d6f26a48f/iPad2-Reels.png/576x768bb.png"
  ],
  "supportedDevicesCount": 132,
  "ratingHistogram": {
    "1": 2017876,
    "2": 449148,
    "3": 1062160,
    "4": 2420819,
    "5": 23676213
  },
  "hasInAppPurchases": true,
  "subtitle": "Connection starts here",
  "copyright": "© 2023 Meta",
  "chartPosition": 4,
  "chartName": "top-free",
  "chartGenre": "Social Networking"
}
```

## Measured

Runs on Apify, 3 and 4 Dec 2026, 128 MB memory, default datacenter proxy (except the first row).

| Input | Result | Run time | Time per 100 reviews | Cost to you per 1,000 reviews |
|---|---|---|---|---|
| 8 apps x 2 countries (us, gb), 100 newest reviews each, no proxy | 1,600 of 1,600 reviews (100%), 16 of 16 app rows | 53 s | 3.3 s | $0.08 |
| Facebook, Instagram, TikTok, us, 1,000 newest each | 3,000 of 3,000 (100%), 0 duplicates | 129 s | 4.3 s | $0.08 |
| 10 apps, each as link, ID and bundle ID | 141 of 141 rows have the asked app | 14 s | not comparable | $0.08 |
| 2 apps x us, de, jp, only 1 and 2 stars | 180 of 180 rows have 1 or 2 stars | 24 s | not comparable | $0.08 |

0 failed pages in all runs above. Without proxy, Apple's HTTP 429 limit lost 23 of 92 pairs in an earlier run, so the proxy is on by default.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.08 | $0 | new (test: 100% per processed input) |
| Most used alternative | $0.10 | $0 | 95.5% |
| 2nd most used alternative | $1.15 | $0.005 | 99.3% |
| 3rd most used alternative | $0.10 | $0 | 99.5% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Review | $0.00008 ($0.08 per 1,000) | each review returned |
| App details row | $0.0005 ($0.50 per 1,000) | each app and country if "Add an app details row" is on; each chart app |

Bronze $0.07 per 1,000 reviews, Silver $0.06, Gold $0.05. Free: no start fee, wrong inputs, apps not found in a country, pages that failed after retries, reviews removed by your star or date filters, the proxy.

Worked example: 1,000 reviews with one app details row = $0.08 + $0.0005 = $0.0805.

## What it can't do

- App version, helpful votes and `userUrl` exist only for the newest (or most helpful) 500 reviews per country.
- Reviews are per country. Apple has no worldwide list: add every country you need.
- Depth: between 75,000 and 100,000 reviews per app and country (Facebook us: offset 75,000 answered, 100,000 did not).
- No review language: Apple does not tag it.
- Only reviews with text; totals and ratings per star are in the app details row.
- Top charts stop at 100 apps per chart (Apple's limit). No search by keyword: give the apps you want.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/app-store-reviews-scraper](https://apify.com/benchmarked/app-store-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
