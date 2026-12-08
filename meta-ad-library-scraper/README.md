# Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach

<p><a href="https://apify.com/benchmarked/meta-ad-library-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-light.png" alt="Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach on Apify: price against the most used alternative" width="920"></picture></a></p>

Get the Facebook and Instagram ads of any advertiser or keyword from the public Meta Ad Library: ad text, headline, button, link, images, videos, start and end dates, platforms, and on request the EU / UK reach by country, age and gender. No Facebook login, no cookies, no browser. In our test 1,122 ads from 7 searches in 3 countries came back with 0 failed requests.

**Run it on Apify: [benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "advertisers": [
    "nike"
  ],
  "keywords": [],
  "country": "ALL",
  "activeStatus": "active",
  "mediaType": "all",
  "sortBy": "newest",
  "maxAds": 100,
  "includeEuDetails": false,
  "proxyConfiguration": {
    "useApifyProxy": true,
    "apifyProxyGroups": [
      "RESIDENTIAL"
    ]
  }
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~meta-ad-library-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Measured

| Test (local, 8 Dec 2026) | Result | Time per 100 ads |
|---|---|---|
| Page ID, US, active (library count 185) | 185 / 185 | 17 s |
| Facebook page URL, US, active (library count 37) | 37 / 37 | 30 s (lookup included) |
| Page name, GB, with EU reach (library count 329, max 200) | 200 / 200, EU reach on 200 | 27 s |
| Ad Library URL, DE, active + inactive, with EU reach (max 200) | 200 / 200 | 24 s |
| Keyword "running shoes", US (max 300) | 300 / 300 | 20 s |
| Keyword "protein powder", GB, with EU reach (max 200) | 200 / 200 | 26 s |
| Page name with 0 active ads in the US | 0 ads, not charged | |
| Sort newest first | 6 / 6 searches in start-date order | |

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Ad | $0.50 | Each ad saved |
| EU / UK reach | +$0.50 | Only for ads where the library shows EU / UK reach (`includeEuDetails` on) |

Free: the run start, failed searches, pages not found, searches with 0 ads, ads outside your start-date range, ads without EU data.

Example: 1,000 ads = $0.50. 1,000 ads shown in the EU, with reach = $1.00.

## What it can't do

- **Spend and impressions of normal ads.** Meta publishes them only for political and social-issue ads.
- **EU reach outside the EU and UK.** Ads shown only in other countries have no reach data (not charged).
- **Exact page names every time.** A name or page URL is matched to the page whose ads appear under that name in the library; a brand with several country pages may match one of them. Use the page ID or an Ad Library URL to be exact.
- **Newest first across everything.** Newest first sorts the ads collected for each search. When an advertiser has more ads than your max, the library decides which ones come first; raise the max to cover them all.
- **Very large runs from one IP.** In our test Meta started answering every search with 0 ads after about 1,400 quick requests from one IP, for at least 35 minutes. The actor stops with a clear error when that happens (never a silent 0); a proxy lets it switch IP.
- **Format changes.** Meta can rename its internal queries; searches would then fail with an error until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
