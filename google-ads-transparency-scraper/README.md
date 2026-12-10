# Google Ads Transparency Center Scraper & New Ads Monitor

<p><a href="https://apify.com/benchmarked/google-ads-transparency-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-ads-transparency-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-ads-transparency-scraper-light.png" alt="Google Ads Transparency Center Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Every public Google ad of an advertiser or website from the Google Ads Transparency Center (format, images, first/last shown, regions), for marketers, agencies and brand protection teams: $0.80 per 1,000 ads, against $2.00 for the most used alternative, with no start fee.

[![Google Ads Transparency Center Scraper & New Ads Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-ads-transparency.png?signature=capsLsUT29JTwpU0KjWs&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-ads-transparency-scraper](https://apify.com/benchmarked/google-ads-transparency-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-ads-transparency-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "advertiserId": "AR14017378248766259201",
  "advertiserName": "Adidas America, Inc",
  "advertiserLegalName": "Adidas America, Inc",
  "advertiserCountry": "US",
  "creativeId": "CR00968810447199272961",
  "format": "TEXT",
  "imageUrl": null,
  "previewUrl": "https://displayads-formats.googleusercontent.com/ads/preview/content.js?client=ads-integrity-transparency&obfuscatedCustomerId=3126712041&creativeId=702227586872&uiFeatures=12,54&adGroupId=163786187455&versionId=14&overlay=%3DH4sIAAAAAAAAAO…",
  "html": null,
  "width": null,
  "height": null,
  "firstShown": "2024-07-04T13:05:47.000Z",
  "lastShown": "2026-12-10T16:35:31.000Z",
  "daysShown": 860,
  "landingDomain": "adidas.com",
  "adUrl": "https://adstransparency.google.com/advertiser/AR14017378248766259201/creative/CR00968810447199272961",
  "advertiserUrl": "https://adstransparency.google.com/advertiser/AR14017378248766259201",
  "query": "adidas.com",
  "queryType": "domain",
  "region": "anywhere"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.80 | none | new (test: 3 of 3 runs) |
| Most used alternative | $2.00 | none | 99.8% |
| 2nd most used alternative | $1.50 | $0.001 | 99.8% |
| 3rd most used alternative | $0.95 | $0.002 | 95.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Ad | $0.80 | Each ad saved |
| Ad with full details | $1.50 | Each ad when `includeDetails` is on (replaces the $0.80, not added) |
| Ad text | +$1.00 | Only for ads where a headline or description was found |

Bronze, Silver and Gold plans pay less: on Gold an ad is $0.60 per 1,000, an ad with details $1.10, ad text $0.70.

Free: the run start, failed or invalid queries, advertisers with no ads, ads without text, filters, ads already seen in only-new mode. Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: 1,000 ads = $0.80. 1,000 ads with details = $1.50.

## What it can't do

- **Text of image-only ads.** Google stores many text ads only as an image snapshot (`previewType: "Image snapshot"`, no OCR): 111 of 150 in our mixed test, text found for 33 of 150. Not charged.
- **Exact name matching.** A name picks the matching advertiser with the most ads; use an ID or URL to be exact.
- **Old dates.** The date filter covers about the last 12 months.
- **Verified badge.** Not output (meaning of Google's flag unconfirmed). Placement only as `previewType`, with ad text on.
- **Impressions everywhere.** Google publishes them only for the EU, UK and a few more countries: 99 of 180 ads (55%) in our sample.
- **Landing domain on every ad.** On advertiser-ID searches without ad text: 6% of 3,880 ads.
- **Format changes.** If Google renumbers its data fields, some can come back empty until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-ads-transparency-scraper](https://apify.com/benchmarked/google-ads-transparency-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
