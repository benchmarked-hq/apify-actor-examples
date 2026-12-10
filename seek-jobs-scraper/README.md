# SEEK Jobs Scraper (AU & NZ): New Jobs + Salary Stats

<p><a href="https://apify.com/benchmarked/seek-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-seek-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-seek-jobs-scraper-light.png" alt="SEEK Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

SEEK Australia and New Zealand job listings with advertiser, location, classification, work type, salary (text and numbers) and optional full description, for recruiters, job boards and salary researchers: $0.40 per 1,000 jobs, against $2.00 plus a $0.01 start fee for the most used alternative, with no start fee.

[![SEEK Jobs Scraper (AU & NZ): New Jobs + Salary Stats: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-seek.png?signature=18Bq55S5rv116aVGXCryO&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/seek-jobs-scraper](https://apify.com/benchmarked/seek-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~seek-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "96373203",
  "title": "Software Engineer – Medical Device Applications",
  "advertiser": "Control Bionics",
  "advertiserId": "61573131",
  "companyName": "Control Bionics",
  "companyId": null,
  "companyProfileUrl": null,
  "location": "Cremorne, Melbourne VIC",
  "suburb": "Cremorne",
  "city": "Melbourne",
  "state": "VIC",
  "postcode": "3121",
  "area": "All Melbourne VIC",
  "countryCode": "AU",
  "classification": "Information & Communication Technology",
  "classificationId": "6281",
  "subClassification": "Engineering - Software",
  "subClassificationId": "6290",
  "roleId": "software-engineer",
  "workTypes": [
    "Full time"
  ],
  "workArrangement": "Hybrid",
  "workArrangements": [
    "Hybrid"
  ],
  "salary": "$105,000 – $125,000 per year",
  "salaryMin": 105000,
  "salaryMax": 125000,
  "salaryPeriod": "year",
  "salaryCurrency": "AUD",
  "listingDate": "2026-12-09T03:19:09Z",
  "listingDateDisplay": "1d ago",
  "listedAtRelative": "1d ago",
  "teaser": "Hiring a software engineer to build cross‑platform, BLE‑integrated medical device apps; strong fundamentals needed.",
  "bulletPoints": [],
  "isFeatured": false,
  "adType": "ORGANIC",
  "tags": [],
  "badges": [],
  "logoUrl": "https://bx-branding-gateway.cloud.seek.com.au/0144f97e-c4d1-4c1a-96cd-d6efcd1ee68e.1/jdpLogo",
  "url": "https://www.seek.com.au/job/96373203",
  "applyUrl": "https://www.seek.com.au/job/96373203/apply",
  "searchKeyword": "software engineer",
  "searchLocation": "All Australia",
  "scrapedAt": "2026-12-10T17:26:15.844Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.40 | $0 | new (tests: 99%) |
| Most used alternative | $2.00 + $0.01 start | $0.01 | 99.3% |
| 2nd most used alternative | $2.50 | none | 99.2% |
| 3rd most used alternative | $0.90 | none | 99.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.40 per 1,000 | Each job saved to the dataset |
| Job details | $0.40 per 1,000 | Only with Full job details on, only when the ad loaded |

Gold pays $0.28 per 1,000 for each. Not charged: run start, empty searches, wrong inputs, duplicates, details that failed to load (the job itself counts as a job), jobs skipped in only-new mode. Filters are included. The run stops at your maximum cost per run.

Example: 1,000 jobs on the Free plan cost $0.40; with full details for all of them, $0.80.

## What it can't do

- Only SEEK Australia and New Zealand. Not JobStreet or JobsDB.
- SEEK shows at most 500 jobs per search. Past that the search is cut by classification, then work type; those extra jobs follow classification order, not relevance. A part still over 500 after both cuts stops at 500, so a very broad search can end before Max jobs.
- About 47% of ads hide the salary or give no amount ("Competitive rates"): `salaryMin` / `salaryMax` stay `null`. Pay stays in its own unit (`salaryPeriod`: hour, day, week, fortnight, month, year).
- SEEK's salary filter also uses pay the advertiser hid, so jobs with no shown salary still appear (235 of 300 at minimum 100,000).
- `phoneNumber` was filled on 0 of 50 test ads; `contactEmails` / `contactPhones` come only from the ad text.
- Company rating, size and website: only employers with a SEEK profile (about 30%). No applicant counts.
- Keep the proxy off: Apify datacenter proxy is blocked on SEEK's job details (Dec 2026).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/seek-jobs-scraper](https://apify.com/benchmarked/seek-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
