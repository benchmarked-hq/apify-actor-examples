# Capterra Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/capterra-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-capterra-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-capterra-reviews-scraper-light.png" alt="Capterra Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Capterra software reviews with rating, sub-ratings, pros, cons, full text, date, reviewer job title, country, industry, company size, review source and "switched from", for product marketers, SaaS founders and sales teams: $0.70 per 1,000 reviews, against $1.99 for the most used alternative, with no start fee.

[![Capterra Reviews Scraper & New Review Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-g2-capterra.png?signature=1aDi14pjVFUH3LFpcin4c&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/capterra-reviews-scraper](https://apify.com/benchmarked/capterra-reviews-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~capterra-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "review",
  "site": "capterra",
  "reviewId": "7236713",
  "productId": "186596",
  "product": "Notion",
  "rating": 4,
  "title": "Notion can be brilliant, just don't fight it",
  "text": "- Notion is great if you like organizing things and don’t mind putting in some time upfront. Once it’s set up the way you want, it’s hard to go back to scattered notes and spreadsheets - If you just want something simple to write grocery li…",
  "pros": "- You can build pretty much anything. Pages, tables, boards and calendars all live in the same place, and you can link them together - Databases are the real selling point. The first time you set up a table and flip it into a Kanban board w…",
  "cons": "- The learning curve is rather steep, as you need to discover a lot by yourself - It can get slow. Big pages with lots of databases take a second to load, and the mobile app sometimes lags behind the desktop version - Too much freedom can b…",
  "date": "2026-11-03",
  "reviewerName": "<hidden in this sample>",
  "reviewerRole": "<hidden in this sample>",
  "industry": "Information Services",
  "companySize": "11–50",
  "timeUsed": "1+ year",
  "verifiedLinkedIn": false,
  "incentivized": true,
  "source": "This reviewer was invited by us to submit an honest review and offered a nominal incentive as a thank you.",
  "easeOfUse": 5,
  "customerService": null,
  "features": 5,
  "valueForMoney": 3,
  "likelihoodToRecommend": 7,
  "url": "https://www.capterra.co.uk/software/186596/notion?review=Capterra___7236713#highlighted-review",
  "reviewerJobTitle": "<hidden in this sample>",
  "reviewerCountry": "<hidden in this sample>",
  "reviewSource": "capterra_invited",
  "alternativesConsidered": [],
  "switchedFrom": [],
  "reasonsForChoosing": null,
  "reasonsForSwitching": null
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.70 | none | new (test: 12 of 12 products) |
| Most used alternative | $1.99 | $0.005 | 79.0% |
| 2nd most used alternative | $1.00 | $0.005 | 99.9% |
| 3rd most used alternative | $0.80 | $0.005 | 96.0% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Review returned, Free plan | $0.70 per 1,000 ($0.0007 each) |
| Review returned, Bronze / Silver / Gold | $0.60 / $0.55 / $0.50 per 1,000 |
| Product row (name, rating, review count, category) | $0.001 each, all plans; turn off with "Add one product row" |

Not charged: error rows, wrong or G2 URLs, blocked or empty products (no product row either), skipped or repeated reviews. Filters included, no start fee.

Worked example: 1,000 reviews from 10 products on the Free plan cost $0.70 + $0.01 = $0.71.

## What it can't do

- **No G2.** g2.com blocked every route (3 Dec; again 4 Dec: 0 of 32 review page tries). G2 URLs come back as free error rows.
- Name search: "Zoom" gives a small product named "ZooM", because Capterra's search does not list Zoom Workplace. Check `matchedProductName`; use the URL when it matters.
- No vendor replies or helpful-vote counts: the Capterra pages we can reach do not show them.
- Capterra blocks some requests. Each page is retried up to 20 times on new IPs and other Capterra country sites, and a blocked product once more at the end of the run.
- Capterra's "newest" order follows publishing; the written date can be up to 22 days off. We sort each product's rows by written date.
- Each extra star value, company size or country is one more pass over the pages. Country comes from the reviewer's role; 8% state none.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/capterra-reviews-scraper](https://apify.com/benchmarked/capterra-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
