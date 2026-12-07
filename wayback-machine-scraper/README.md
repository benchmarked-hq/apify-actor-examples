# Wayback Machine Scraper & New Snapshot Monitor

<p><a href="https://apify.com/benchmarked/wayback-machine-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-wayback-machine-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-wayback-machine-scraper-light.png" alt="Wayback Machine Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Every archived snapshot of a URL, a path or a whole domain from the Internet Archive Wayback Machine: capture date, original URL, archive link, HTTP status, MIME type, size and content digest, plus the page title and text if you want it. 0.50 $ per 1,000 snapshots, 86% under the most used alternative on the Store (3.50 $), no start fee.

**Run it on Apify: [benchmarked/wayback-machine-scraper](https://apify.com/benchmarked/wayback-machine-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "urls": [
    "apify.com"
  ],
  "matchType": "exact",
  "collapse": "digest",
  "order": "oldest",
  "statusFilter": "any",
  "maxItemsPerUrl": 100,
  "fetchContent": false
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~wayback-machine-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "url": "http://www.apify.com:80/",
  "originalUrl": "http://www.apify.com:80/",
  "domain": "www.apify.com",
  "timestamp": "20070531101538",
  "capturedAt": "2007-05-31T10:15:38Z",
  "date": "2007-05-31",
  "year": 2007,
  "month": 5,
  "archiveUrl": "https://web.archive.org/web/20070531101538/http://www.apify.com:80/",
  "rawUrl": "https://web.archive.org/web/20070531101538id_/http://www.apify.com:80/",
  "viewUrl": "https://web.archive.org/web/20070531101538if_/http://www.apify.com:80/",
  "statusCode": 200,
  "mimeType": "text/html",
  "length": 1013,
  "digest": "EE6FCHP3MKBC3EV5D5Q4WQJNZNVUTNU6",
  "urlKey": "com,apify)/",
  "input": "apify.com",
  "matchType": "exact",
  "isFirstCapture": true,
  "changedFromPrevious": null,
  "daysSincePrevious": null,
  "isLastCapture": false
}
```

## Measured

| Date | Inputs | Success | Results | Run time | Time per 100 |
|---|---|---|---|---|---|
| 3 Dec 2026 | 50 (40 sites, 5 edge cases, 5 wrong) | 47 of 47 valid inputs answered (44 with snapshots, 3 with none); 3 wrong inputs refused, free | 2,584 snapshots | 209 s | 8.1 s |
| 4 Dec 2026, text add-on (4 at a time) | 4 sites, one capture per year since 2015 | 32 of 32 pages downloaded | 32 snapshots with text | 86 s (was 339 s) | 269 s |
| 4 Dec 2026, whole domain | 1 (bbc.co.uk, domain, max 5,000) | 1 of 1 | 5,000 of 5,000 asked | 140 s | 2.8 s |
| 4 Dec 2026, empty input `{}` | 1 (default: apify.com), 5 runs | 5 of 5 | 100 snapshots each | 2 to 14 s | 2 to 14 s |

Sample: news, shop, tech and government sites, a path prefix, robots.txt and pages never archived. All runs on Apify, 256 MB, no proxy.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | 0.50 $ | none | new (test: 47 of 47 valid inputs) |
| Most used alternative | 3.50 $ | 0.00005 $ | 99.8% |
| 2nd most used alternative | 1.00 $ | 0.02 $ | 99.8% |
| 3rd most used alternative | 5.00 $ | 0.00005 $ | 96.3% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price on the Free plan | When |
|---|---|---|
| Snapshot | 0.0005 $ (0.50 $ per 1,000) | Each snapshot row returned |
| Snapshot text (add-on) | 0.002 $ (2.00 $ per 1,000) | Only with Download text on, per page whose text was downloaded |

Bronze, Silver and Gold plans pay less (Gold: 0.35 $ per 1,000 snapshots, 1.40 $ per 1,000 texts). Free: error rows, URLs with no snapshots, inputs that are not URLs, failed text downloads, all filters and Collapse. No start fee.

Example: the full history of one page, 1,000 snapshots = 0.50 $; one capture per month for 10 years with text = 120 snapshots + 120 texts = 0.30 $.

## What it can't do

- It only knows what the Internet Archive captured: sites that block the Archive (robots, owner requests) have few or no snapshots (`apify.com/blog/*` has 4).
- The Archive is slow and sometimes offline; the actor retries with backoff. A text that still fails after 75 s is marked `contentError`, not charged. If the Archive is down for the whole run, the run fails with a plain message, nothing charged.
- For a few huge sites (nytimes.com, 4 Dec 2026) the Archive refuses prefix, host and domain queries without a login: you get a free error row; exact URLs still work.
- Big domain queries take time (5,000 rows of bbc.co.uk: 140 s); dates, filters and Collapse cut them down.
- Only new mode: if more new captures than Max snapshots per URL appear between two runs, you get the newest ones.
- Pages built only with JavaScript (like apify.com in 2015) give little or no text.
- Newest first returns at most 10,000 snapshots per URL.
- No screenshots, no images, no "Save Page Now".

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/wayback-machine-scraper](https://apify.com/benchmarked/wayback-machine-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
