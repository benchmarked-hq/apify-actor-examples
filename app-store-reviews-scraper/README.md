# App Store Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/app-store-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-app-store-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-app-store-reviews-scraper-light.png" alt="App Store Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Apple App Store reviews for any app and country, with stars, date, app version, helpful votes and the developer's reply, for app teams, researchers and agencies: $0.08 per 1,000 reviews, against $0.10 for the most used alternative, with no start fee. It reads the same review list as the App Store website, so it is not stuck at the 500 reviews of Apple's RSS feed.

[![App Store Reviews Scraper & New Review Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-app-store.png?signature=1er42Rq6PyeplKtNEhlrz&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/app-store-reviews-scraper](https://apify.com/benchmarked/app-store-reviews-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~app-store-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "review",
  "country": "us",
  "appId": 363590051,
  "appName": "Netflix",
  "reviewId": "14890236587",
  "rating": 2,
  "title": "Too many ads, too many questions, less value",
  "text": "Netflix was simple and enjoyable. Now you have to fill out personalized questionnaires to watch a movie?!\n\n4 ads to watch anything? For a paid subscription! There are better premium alternative combo deals (HBO+, Disney+, Hulu premium).\n\nBo…",
  "userName": "<hidden in this sample>",
  "date": "2026-12-09T07:16:14Z",
  "isEdited": false,
  "appVersion": "26.9.0",
  "voteSum": 0,
  "voteCount": 0,
  "developerResponse": null,
  "developerResponseDate": null,
  "sort": "mostRecent",
  "input": "363590051",
  "userUrl": "https://itunes.apple.com/us/reviews/id1355326993",
  "reviewUrl": "https://apps.apple.com/us/app/id363590051?see-all=reviews"
}
```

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
