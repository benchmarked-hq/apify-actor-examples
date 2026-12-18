# Indeed Jobs Scraper: New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/indeed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-light.png" alt="Indeed Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Indeed jobs from 58 country sites with salary min/max, company rating, job type, remote flag and full description, for recruiters, job boards and salary analysts: $0.08 per 1,000 jobs ($0.05 on Gold), against $0.10 plus a start fee for the most used alternative, with no start fee.

[![Indeed Jobs Scraper: New Jobs Only + Salary Stats: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-indeed.png?signature=m4txxkVzzSIE85Sorpf5&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/indeed-jobs-scraper](https://apify.com/benchmarked/indeed-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~indeed-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobKey": "c3740684bc94b89e",
  "title": "New Grad Software Engineer",
  "company": "Authentic Insurance Services, Inc.",
  "companyRating": null,
  "companyReviewCount": null,
  "companyUrl": "https://www.indeed.com/cmp/Authentic-Insurance-Services,-Inc.",
  "companyIndustry": null,
  "companySize": null,
  "companyRevenue": null,
  "companyWebsite": "https://authenticinsurance.com/",
  "companyLogo": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/0eb33e672676f7190a97f11c76e93893",
  "location": "New York, NY",
  "city": "New York",
  "region": "NY",
  "postalCode": null,
  "countryCode": "US",
  "latitude": 40.71427,
  "longitude": -74.00597,
  "salaryText": "USD 130,000 - 145,000 per year",
  "salaryMin": 130000,
  "salaryMax": 145000,
  "salaryCurrency": "USD",
  "salaryPeriod": "year",
  "salaryIsEstimate": false,
  "salaryYearlyMin": 130000,
  "jobTypes": [
    "Full-time"
  ],
  "remote": false,
  "postedAt": "2026-12-09T22:53:01Z",
  "firstPublishedAt": "2026-11-02T06:00:00Z",
  "snippet": "Authentic is a tech-enabled MGA (managing general agent). We design and run insurance programs for specific kinds of businesses, like restaurants, gyms, and power producers. Brokers bring us the businesses that need coverage, and carriers b…",
  "attributes": [
    "Software engineering",
    "UI development",
    "Computer Science"
  ],
  "occupations": [
    "Software Development Occupations",
    "Technology Occupations",
    "Software Development & Architecture Occupations"
  ],
  "url": "https://www.indeed.com/viewjob?jk=c3740684bc94b89e",
  "applyUrl": "https://grnh.se/dtjyb2tl9us",
  "searchKeywords": "software engineer",
  "searchLocation": "New York, NY",
  "searchCountry": "us",
  "workSetting": "on-site",
  "hybrid": false,
  "experienceLevel": "Entry level",
  "benefits": [
    "Paid parental leave",
    "Health insurance",
    "Unlimited paid time off"
  ],
  "easyApply": true,
  "urgentlyHiring": false,
  "highVolumeHiring": false,
  "expired": false,
  "expiresAt": null,
  "postedAtTimestamp": 1796856781376,
  "normalizedTitle": "software engineer",
  "language": "en",
  "jobSource": "Authentic",
  "countryName": "United States",
  "streetAddress": null,
  "companyId": "1d17d6197527ea51",
  "companyDescription": "Authentic builds the infrastructure that program insurance runs on. We partner with leading brokerages to design and manage custom insurance programs, backed by A and A- rated carriers operating natio",
  "companyCeo": null,
  "companyHeadquarters": null
}
```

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

Not charged: error rows when the run also returns data, runs blocked on our side, filtered jobs, jobs found twice. A run that finds nothing at all because of the input (empty searches, wrong URLs, nothing new in only-new mode) returns one `type: "empty"` summary row, charged as one job ($0.00008). Filters and the description are included. Example: 1,000 jobs on the Free plan cost $0.08.

## What it can't do

- Indeed ends a search after a few hundred to ~1,000 jobs (US "warehouse": 614). Split by location or keyword.
- "Posted within" uses the date posted on Indeed; reposts keep an older `firstPublishedAt` (18 of 100).
- Date filter plus job type or remote: the date filter runs on our side and stops after 2 pages with nothing recent.
- Only-new mode may miss a new job Indeed's loose date order puts after a mostly known page.
- `benefits` reads English tags only; `experienceLevel` was empty in UK, German and Indian samples (150 jobs). Job types tagged on ~half of jobs.
- No employee reviews; local-language labels on non-English sites.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/indeed-jobs-scraper](https://apify.com/benchmarked/indeed-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
