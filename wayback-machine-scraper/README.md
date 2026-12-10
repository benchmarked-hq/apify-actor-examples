# Wayback Machine Scraper & New Snapshot Monitor

<p><a href="https://apify.com/benchmarked/wayback-machine-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-wayback-machine-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-wayback-machine-scraper-light.png" alt="Wayback Machine Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Every archived snapshot of a URL, a path or a whole domain from the Internet Archive Wayback Machine (capture date, archive link, HTTP status, MIME type, size, content digest, and the page text if you want it), for SEO people, researchers and journalists: $0.50 per 1,000 snapshots, against $3.50 for the most used alternative, with no start fee.

[![Wayback Machine Scraper & New Snapshot Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-wayback.png?signature=1ShNlp9u3TKRmBAfpJHzz&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/wayback-machine-scraper](https://apify.com/benchmarked/wayback-machine-scraper)**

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

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | $0 | new (test: 47 of 47 valid inputs) |
| Most used alternative | $3.50 | $0.00005 | 99.8% |
| 2nd most used alternative | $1.00 | $0.02 | 99.8% |
| 3rd most used alternative | $5.00 | $0.00005 | 96.3% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze | Silver | Gold |
|---|---|---|---|---|
| Snapshot row returned | $0.50 per 1,000 | $0.45 | $0.40 | $0.35 |
| Snapshot text (add-on, only with Download text on and the text downloaded) | $2.00 per 1,000 | $1.80 | $1.60 | $1.40 |

Free: the run start, error rows, URLs with no snapshots, inputs that are not URLs, failed text downloads, all filters and Collapse (repeats it removes are never returned). Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: the full history of one page, 1,000 snapshots = $0.50; one capture per month for 10 years with text = 120 snapshots + 120 texts = $0.30.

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
