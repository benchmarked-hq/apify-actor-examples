# Google News Scraper & News Monitor (Real Article URLs)

<p><a href="https://apify.com/benchmarked/google-news-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-news-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-news-scraper-light.png" alt="Google News Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google News articles by keyword, topic or publisher, in any language and country, for $1.50 per 1,000 articles, against $4.00 for the most used comparable scraper, with no start fee. Every article comes with the publisher's real URL, decoded from Google's `news.google.com/rss/articles/CBMi...` links, included in the price.

**Run it on Apify: [benchmarked/google-news-scraper](https://apify.com/benchmarked/google-news-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "queries": [
    "artificial intelligence"
  ],
  "timeRange": "7d",
  "maxArticles": 50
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-news-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "input": "artificial intelligence",
  "inputType": "query",
  "position": 1,
  "title": "CIA is sharing secret economic intelligence with top AI companies, officials say",
  "publisher": "The Washington Post",
  "publisherUrl": "https://www.washingtonpost.com",
  "publishedAt": "2026-12-09T07:32:09Z",
  "url": "https://www.washingtonpost.com/national-security/2026/12/08/cia-is-sharing-secret-economic-intelligence-with-top-ai-companies-officials-say/",
  "urlResolved": true,
  "googleNewsUrl": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxNMXlTZ2xDcVFWNTJNS3Mwcnl3emV3dENNdDAxZS10cGZNc21tZDFxNkVkZjNPYXVDTFBCeVVBRjFlVkY3VUV2c2NWRjlRTHdnbnF3b0NXeGtQYU1XOTEyX3JPbWhNTmk2VVdJZlRnT05HMVFTdVlROUpGcDlhOWZoUjlFQXJWSDRsQlFIdWltQTZfRUp…",
  "relatedArticles": [],
  "articleId": "CBMi1wFBVV95cUxNMXlTZ2xDcVFWNTJNS3Mwcnl3emV3dENNdDAxZS10cGZNc21tZDFxNkVkZjNPYXVDTFBCeVVBRjFlVkY3VUV2c2NWRjlRTHdnbnF3b0NXeGtQYU1XOTEyX3JPbWhNTmk2VVdJZlRnT05HMVFTdVlROUpGcDlhOWZoUjlFQXJWSDRsQlFIdWltQTZfRUpaOXZsVXdnbFBab3VCbkRRU0xYSWxYV0x6bnBn…",
  "language": "en-US",
  "country": "US",
  "scrapedAt": "2026-12-09T08:12:10Z",
  "publisherDomain": "washingtonpost.com",
  "ageHours": 0.7,
  "query": "artificial intelligence when:7d"
}
```

## Measured

Runs on Apify, Apify datacenter proxy. Since version 0.2 the default memory is 1,024 MB: the same 500 articles took 292 s at 256 MB and 73 s at 1,024 MB, for the same price.

| Tested | Input | Articles | Real URL decoded | Run time | Time per 100 | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | German edition, 1 query + 1 topic, 30 each, details add-on, 256 MB | 60 | 60 / 60 (100%); details 43 / 60 (72%) | 36 s | 60 s | $1.50 + $1.00 for the 43 with details |
| 4 Dec 2026 | "bitcoin", past 30 days, 500 articles (split by day), 1,024 MB | 500 unique, 0 older than 30 days | 500 / 500 (100%) | 73 s | 15 s | $1.50 |
| 4 Dec 2026 | 3 queries, past 7 days, 20 each, 256 MB | 60 (20 + 20 + 20) | 60 / 60 (100%) | 9 s | 15 s | $1.50 |
| 4 Dec 2026 | "interest rates", past 7 days, 50, details add-on, 256 MB | 50 | 50 / 50 (100%); full text 35 / 50 (70%) | 42 s | 84 s | $1.50 + $1.00 for the 35 with details |

Sample: 2,285 articles in 20 runs (3 and 4 Dec), all with the real URL decoded. Google answered 20 of 2,589 requests with "too many requests"; all worked on retry. No run was blocked.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.50 | none | new (tests: 20 of 20 runs) |
| Most used alternative | $4.00 | none | 99.7% |
| 2nd most used alternative | $2.00 | $0.005 | 99.8% |
| 3rd most used alternative | $2.30 | $0.005 | 99.5% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Article | $1.50 | Each article with its real URL decoded |
| Article details (add-on) | $1.00 | Only with the add-on on, and only when a snippet or text was found |

Bronze, Silver and Gold plans pay less: on Gold an article is $0.90 per 1,000 and details $0.70.

Free: the start, empty inputs, error rows, articles without a decoded URL, details from blocked pages, articles skipped by only-new mode, and going past 100 per input.

Example: 1,000 articles = $1.50. 1,000 articles with details found on all = $2.50.

## What it can't do

- One Google News feed holds at most 100 articles. Above that the search is split day by day; a single day still caps at about 100 (we measured 84 to 100 per day for "bitcoin"), so the ceiling is about 100 × the number of days per query. Use several narrower queries for more.
- Topic feeds hold about 30 to 70 current headlines and have no history.
- No image, snippet or text without the add-on: Google's feeds do not carry them.
- The add-on reads the publisher's page. Sites with bot checks, paywalls or consent walls give no details or only the free part: 15 of 50 English articles (30%: forbes.com, reuters.com, bloomberg.com, wsj.com, marketwatch.com) and 17 of 60 German ones (28%: zeit.de, finanzen.net, sueddeutsche.de). Those are not charged for details.
- Only-new mode does not stop paging early: Google's feeds are not strictly newest first, so each run reads the whole feed (the cost is the feed, not the known articles).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-news-scraper](https://apify.com/benchmarked/google-news-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
