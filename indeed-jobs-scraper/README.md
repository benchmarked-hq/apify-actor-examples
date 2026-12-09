# Indeed Jobs Scraper: New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/indeed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-light.png" alt="Indeed Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Indeed jobs from 58 country sites with salary min/max, company rating, job type, remote flag and full description, for $0.08 per 1,000 jobs ($0.05 on Gold): 20% under the most used alternative, no start fee.

**Run it on Apify: [benchmarked/indeed-jobs-scraper](https://apify.com/benchmarked/indeed-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keywords": "software engineer",
  "location": "New York, NY",
  "country": "us",
  "maxJobsPerSearch": 100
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~indeed-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobKey": "177a2f345faeafd5",
  "title": "Software Engineer I",
  "company": "Indeed",
  "companyRating": 4.2,
  "companyReviewCount": 1796,
  "companyUrl": "https://www.indeed.com/cmp/Indeed",
  "companyIndustry": null,
  "companySize": "10,000+",
  "companyRevenue": "$1B to $5B (USD)",
  "companyWebsite": "https://www.indeed.com",
  "companyLogo": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/ff794fb897747bee7ebc1325d4b7a7da",
  "location": "Austin, TX",
  "city": "Austin",
  "region": "TX",
  "postalCode": null,
  "countryCode": "US",
  "latitude": 30.26715,
  "longitude": -97.74306,
  "salaryText": "USD 94,000 - 142,000 per year",
  "salaryMin": 94000,
  "salaryMax": 142000,
  "salaryCurrency": "USD",
  "salaryPeriod": "year",
  "salaryIsEstimate": false,
  "salaryYearlyMin": 94000,
  "jobTypes": [
    "Full-time"
  ],
  "remote": false,
  "postedAt": "2026-09-15T13:03:11Z",
  "firstPublishedAt": "2026-09-15T05:00:00Z",
  "snippet": "Our Mission As the world’s number 1 job site*, our mission is to help people get jobs. We strive to cultivate an inclusive and accessible workplace where all people feel comfortable being themselves. We're looking to grow our teams with mor…",
  "attributes": [
    "Paid parental leave",
    "Open paid time off",
    "Quarterly bonus"
  ],
  "occupations": [
    "Software Development Occupations",
    "Technology Occupations",
    "Software Development & Architecture Occupations"
  ],
  "url": "https://www.indeed.com/viewjob?jk=177a2f345faeafd5",
  "applyUrl": "https://careers-indeed.icims.com/jobs/47845/job",
  "searchKeywords": "software engineer",
  "searchLocation": "Austin, TX",
  "searchCountry": "us",
  "workSetting": null,
  "hybrid": false,
  "experienceLevel": "Entry level",
  "benefits": [
    "Paid parental leave",
    "Open paid time off",
    "Quarterly bonus"
  ],
  "easyApply": true,
  "urgentlyHiring": true,
  "highVolumeHiring": false,
  "expired": false,
  "expiresAt": null,
  "postedAtTimestamp": 1789477391087,
  "normalizedTitle": "software engineer",
  "language": "en",
  "jobSource": "Indeed",
  "countryName": "United States",
  "streetAddress": null,
  "companyId": "a718462517070ed0",
  "companyDescription": "We help people get jobs.",
  "companyCeo": "Hisayuki \"Deko\" Idekoba",
  "companyHeadquarters": "Austin, TX",
  "description": "Our Mission\n\nAs the world’s number 1 job site*, our mission is to help people get jobs. We strive to cultivate an inclusive and accessible workplace where all people feel comfortable being themselves. We're looking to grow our teams with mo…"
}
```

## Measured

Runs on Apify, 256 MB memory, Apify datacenter proxy.

| Tested | Input | Searches answered | Jobs | Run time | Time per 100 jobs | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | 3 New York keywords, 6 URLs (UK, DE, IN, CA, US, nonsense word), 1 Google URL | 9 / 9 (100%) | 737 | 46 s | 6.2 s | $0.08 |
| 3 Dec 2026 | "engineer" on all 58 country sites, 6 more URLs | 62 / 62 (100%) | 1,229 | 80 s | 6.5 s | $0.08 |
| 3 Dec 2026 | Filters: last 3 or 7 days, full-time, remote, min 40,000 a year | 4 / 4 (100%) | 203 | 39 s | 19 s (most filtered out) | $0.08 |
| 4 Dec 2026 | 13 runs: UK / DE / IN, overlapping keywords, last 3 days, 300 and 1,000 per search, only-new | 19 / 19 (100%) | 3,076 | 3 to 69 s | 5.8 s | $0.08 |

Sample: 94 searches, 5,245 jobs; wrong inputs gave free error rows.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.08 | none | new (test: 100%) |
| Most used alternative | $0.10 + $0.001 start | $0.001 | 99.9% |
| 2nd most used alternative | $6.00 | none | 99.6% |
| 3rd most used alternative | $5.00 | none | 96.3% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Job returned, Free plan | $0.08 per 1,000 ($0.00008 each) |
| Job returned, Bronze / Silver / Gold | $0.07 / $0.06 / $0.05 per 1,000 |

Not charged: empty searches, error rows, filtered jobs, jobs found twice. Filters and the description are included. Example: 1,000 jobs on the Free plan cost $0.08.

## What it can't do

- Indeed ends a search after a few hundred to ~1,000 jobs (US "warehouse": 614). Split by location or keyword.
- "Posted within" uses the date posted on Indeed; reposts keep an older `firstPublishedAt` (18 of 100).
- Date filter plus job type or remote: the date filter runs on our side and stops after 2 pages with nothing recent.
- Only-new mode may miss a new job Indeed's loose date order puts after a mostly known page.
- `benefits` reads English tags only; `experienceLevel` was empty in UK, German and Indian samples (150 jobs). Job types tagged on ~half of jobs.
- No employee reviews; local-language labels on non-English sites.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/indeed-jobs-scraper](https://apify.com/benchmarked/indeed-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
