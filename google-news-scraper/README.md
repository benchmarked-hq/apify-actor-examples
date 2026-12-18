# Google News Scraper & News Monitor (Real Article URLs)

<p><a href="https://apify.com/benchmarked/google-news-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-news-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-news-scraper-light.png" alt="Google News Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google News articles by keyword, topic or publisher, in any language and country, each with the publisher's real article URL, for PR teams, analysts and news monitors: $1.50 per 1,000 articles, against $4.00 for the most used alternative, with no start fee.

[![Google News Scraper & News Monitor (Real Article URLs): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-news.png?signature=1kdZE9THZXv5PUDJUvKZT&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-news-scraper](https://apify.com/benchmarked/google-news-scraper)**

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
  "title": "Artificial Intelligence Reaches 25% of Energy Work Tasks",
  "publisher": "Environment+Energy Leader",
  "publisherUrl": "https://www.environmentenergyleader.com",
  "publishedAt": "2026-12-18T15:00:59Z",
  "url": "https://www.environmentenergyleader.com/articles/45698-iea-energy-jobs-ai-task-exposure-skilled-trades",
  "urlResolved": true,
  "googleNewsUrl": "https://news.google.com/rss/articles/CBMipAFBVV95cUxNVGd5NjhPRDZRdW9DdHhYanUycmNYOXczaFBKSUdhbHRwREtadVVTZTNwWG5BLUxFczA3NUVwek5YdXhDQzRaanJjZVhLWVF0eEIxNE1GMHluWmUxcm40ZU82bUxON2VJWGQ4U0xMS01xbGs5bzlNTGd2aWo1WUNvZENBY0dfVnRrZkpZTzVKMEYxS2l…",
  "relatedArticles": [],
  "articleId": "CBMipAFBVV95cUxNVGd5NjhPRDZRdW9DdHhYanUycmNYOXczaFBKSUdhbHRwREtadVVTZTNwWG5BLUxFczA3NUVwek5YdXhDQzRaanJjZVhLWVF0eEIxNE1GMHluWmUxcm40ZU82bUxON2VJWGQ4U0xMS01xbGs5bzlNTGd2aWo1WUNvZENBY0dfVnRrZkpZTzVKMEYxS2lzRHpPd2otTmtjR3d2SXkzeQ",
  "language": "en-US",
  "country": "US",
  "scrapedAt": "2026-12-18T16:06:30Z",
  "publisherDomain": "environmentenergyleader.com",
  "ageHours": 1.1,
  "query": "artificial intelligence when:7d"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.50 | none | new (tests: 20 of 20 runs) |
| Most used alternative | $4.00 | none | 99.7% |
| 2nd most used alternative | $2.00 | $0.005 | 99.8% |
| 3rd most used alternative | $2.30 | $0.005 | 99.5% |

18 fields per article with the add-on, against 8 to 12 for the three alternatives. Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Article | $1.50 | Each article with its real URL decoded |
| Article details (add-on) | $1.00 | Only with the add-on on, and only when a snippet or text was found |

Bronze, Silver and Gold plans pay less: on Gold an article is $0.90 per 1,000 and details $0.70.

Free: the start, error rows when the run also returns data, articles without a decoded URL, details from blocked pages, articles skipped by only-new mode, and going past 100 per input. A run that finds nothing at all because of the input (empty input, unknown topics, no article for any input, nothing new) returns one summary row with the reason, charged as one article ($0.0015). A run blocked on our side costs $0.

Example: 1,000 articles = $1.50. 1,000 articles with details found on all = $2.50.

## What it can't do

- One Google News search holds at most about 100 articles per day of the time range (we measured 84 to 100 per day for "bitcoin"), so the ceiling is about 100 × the number of days per query. Use several narrower queries for more.
- Topics show about 30 to 70 current headlines and have no history.
- Images, snippets and full text require the article details add-on.
- The add-on reads the publisher's page. Sites with bot checks, paywalls or consent walls give no details or only the free part: 15 of 50 English articles (30%: forbes.com, reuters.com, bloomberg.com, wsj.com, marketwatch.com) and 17 of 60 German ones (28%: zeit.de, finanzen.net, sueddeutsche.de). Those are not charged for details.
- Only-new mode checks all results because articles can appear out of date order.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-news-scraper](https://apify.com/benchmarked/google-news-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
