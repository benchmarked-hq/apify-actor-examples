# Indeed Jobs Scraper: New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/indeed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-light.png" alt="Indeed Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Indeed jobs from 58 country sites with salary min/max, company rating, job type, remote flag and full description, for recruiters, job boards and salary analysts: $0.08 per 1,000 jobs ($0.05 on Gold), against $0.10 plus a start fee for the most used alternative, with no start fee.

[![Indeed Jobs Scraper: New Jobs Only + Salary Stats: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-indeed.png?signature=m4txxkVzzSIE85Sorpf5&v=4)](https://github.com/benchmarked-hq/scrapeoff)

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
  "jobKey": "cf146a5da3b4ea1f",
  "title": "Software Engineer 1",
  "company": "Intuit",
  "companyRating": 4.1,
  "companyReviewCount": 2513,
  "companyUrl": "https://www.indeed.com/cmp/Intuit",
  "companyIndustry": null,
  "companySize": "10,000+",
  "companyRevenue": "more than $10B (USD)",
  "companyWebsite": "http://www.intuit.com/careers/glassdoor",
  "companyLogo": "https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/5388bed6b12abd3ccb0f931de42cb205",
  "location": "New York, NY 10003",
  "city": "New York",
  "region": "NY",
  "postalCode": "10003",
  "countryCode": "US",
  "latitude": 40.729885,
  "longitude": -73.99023,
  "salaryText": "USD 55.50 - 78 per hour",
  "salaryMin": 55.5,
  "salaryMax": 78,
  "salaryCurrency": "USD",
  "salaryPeriod": "hour",
  "salaryIsEstimate": false,
  "salaryYearlyMin": 115440,
  "jobTypes": [],
  "remote": false,
  "postedAt": "2026-10-16T19:13:13Z",
  "firstPublishedAt": "2026-10-16T05:00:00Z",
  "snippet": "Overview This role is for engineers at the start of their careers who are eager to learn, grow, and make an immediate impact. It’s a general posting, so we’ll get to know your skills, interests, and career goals and align you with a team wh…",
  "attributes": [
    "Agile product development",
    "Responsive design",
    "Software engineering"
  ],
  "occupations": [
    "Software Development Occupations",
    "Technology Occupations",
    "Software Development & Architecture Occupations"
  ],
  "url": "https://www.indeed.com/viewjob?jk=cf146a5da3b4ea1f",
  "applyUrl": "https://dsp.prng.co/toDa_Db",
  "searchKeywords": "software engineer",
  "searchLocation": "New York, NY",
  "searchCountry": "us",
  "workSetting": null,
  "hybrid": false,
  "experienceLevel": "Mid-level",
  "benefits": [],
  "easyApply": false,
  "urgentlyHiring": false,
  "highVolumeHiring": false,
  "expired": false,
  "expiresAt": null,
  "postedAtTimestamp": 1792177993322,
  "normalizedTitle": "software engineer",
  "language": "en",
  "jobSource": "Intuit",
  "countryName": "United States",
  "streetAddress": "51 Astor Pl FL 3",
  "companyId": "dd1f4f40a8b6c439",
  "companyDescription": "Intuit is the global financial technology platform that powers prosperity for the people and communities we serve with TurboTax, Credit Karma, QuickBooks, and Mailchimp.",
  "companyCeo": "Sasan Goodarzi",
  "companyHeadquarters": "Mountain View, CA"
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
