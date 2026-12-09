# Reed Jobs Scraper (UK): New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/reed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-reed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-reed-jobs-scraper-light.png" alt="Reed Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Reed.co.uk job listings with salary min/max and period, contract type, full/part time, remote/hybrid/on-site, posted and expiry dates, for $0.18 per 1,000 jobs ($0.12 on Gold). That is $0.18 vs $0.50 per 1,000 for the most used alternative on the Store, and we charge no start fee.

**Run it on Apify: [benchmarked/reed-jobs-scraper](https://apify.com/benchmarked/reed-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keywords": "software engineer",
  "location": "London",
  "maxItems": 100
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~reed-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": 57655960,
  "title": "Software Engineer",
  "company": "Wissen Technology",
  "companyUrl": "https://www.reed.co.uk/jobs/wissen-technology-114134/p114134",
  "location": "London",
  "county": "London",
  "salaryMin": 40000,
  "salaryMax": 55000,
  "salaryPeriod": "year",
  "salaryCurrency": "GBP",
  "salaryText": "£40,000 - £55,000 per year",
  "contractType": "Permanent",
  "fullTime": true,
  "partTime": false,
  "workingOption": "on-site",
  "remote": false,
  "postedAt": "2026-12-07T09:46:30",
  "createdAt": "2026-12-07T09:46:30",
  "expiresAt": "2027-01-18T23:55:00",
  "category": "Engineer",
  "occupation": "Software Engineer",
  "snippet": "The Wissen team continues to expand its footprint in the USA, Canada, UK, Australia, and India. More openings to come as we continue to grow the team Please read below for a brilliant career opportunity. Seeking a Java Developer with 3-7 ye…",
  "easyApply": false,
  "externalApply": false,
  "applyUrl": "https://www.reed.co.uk/jobs/software-engineer/57655960",
  "promoted": true,
  "trainingJob": false,
  "ukEligibilityRequired": true,
  "url": "https://www.reed.co.uk/jobs/software-engineer/57655960",
  "search": "software engineer | London",
  "employerId": 702673,
  "employerProfileId": 114134,
  "companyLogo": null,
  "recruiterType": "<hidden in this sample>",
  "featured": true,
  "hybrid": false,
  "salaryHidden": null,
  "salaryYearlyEstimateMin": 40000,
  "salaryYearlyEstimateMax": 55000,
  "postedAtUtc": "2026-12-07T09:46:30Z",
  "postedAgo": "2 days ago",
  "updatedAt": "2026-12-07T09:46:30"
}
```

## Measured

Runs on Apify, 256 MB memory, Apify datacenter proxy.

| Tested | Input | Searches answered | Jobs | Run time | Time per 100 jobs | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 4 Dec 2026 | "manager" in London, up to 2,000 jobs | 1 / 1 (100%) | 2,000 (all unique) | 191 s | 9.5 s | $0.18 |
| 4 Dec 2026 | 10 Reed search URLs, one filter each | 10 / 10 (100%) | 300 | 23 s | 7.8 s | $0.18 |
| 4 Dec 2026 | Accountants in Birmingham with job page details | 1 / 1 (100%) | 60 (60 with description) | 33 s | 54 s | $0.24 |
| 4 Dec 2026 | 3 overlapping keywords in London | 3 / 3 (100%) | 240 (56 repeats skipped) | 19 s | 8.0 s | $0.18 |
| 4 Dec 2026 | `{}` (default search), 6 runs | 6 / 6 (100%) | 600 | 7–22 s each | 7–22 s | $0.18 |

Sample: 32 runs on 3–4 Dec 2026, over 7,000 jobs. Wrong inputs came back as free error rows. In the default run, 92 of 100 jobs had salary numbers.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.18 ($0.24 with full description) | none | new (test: 58 of 58 searches) |
| Most used alternative | $0.50 | none | 99.7% |
| 2nd most used alternative | $0.39 | $0.00005 | 99.6% |
| 3rd most used alternative | $0.198 | $0.005 | 99.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. The most used alternative's price includes the full description.

## Pricing

| Event | Free plan | Bronze / Silver / Gold |
|---|---|---|
| Job returned | $0.18 per 1,000 ($0.00018 each) | $0.16 / $0.14 / $0.12 per 1,000 |
| Job page details (add-on, only when turned on) | $0.06 per 1,000 | $0.055 / $0.05 / $0.045 per 1,000 |

Not charged: searches with no jobs, error rows, wrong URLs, jobs found twice, rows dropped by your filters, known jobs in only new mode, job pages that failed to load. All filters are included.

Example: 1,000 jobs = $0.18; with the full description $0.24.

## What it can't do

- Only reed.co.uk (UK jobs). No applying, no saved jobs, nothing behind a login.
- The full description needs the add-on. Hidden salaries ("Competitive salary") stay empty, and strict salary filters drop them.
- Distance is Reed's: Manchester within 5 miles gave 86 of 100 jobs in Manchester, Salford, Sale or "Greater Manchester", 9 in towns 6–10 miles out (7 promoted ads; `skipPromoted` drops those). Reed's pages have no coordinates, so we cannot cut by distance.
- Visa sponsorship has no field on Reed's pages: Reed's filter is passed on, not checked.
- No applicant counts, recruiter e-mails or phones (0 of 90 job pages had one).
- On 3 Dec Reed stopped a search at page 75; on 4 Dec page 400 loaded. If Reed stops early, the actor splits the search (contract type, posted by, date, salary band) on its own; at most 5,000 per search.
- An unknown town is replaced by Reed with a near match ("Atlantis" became "Atlantis Close, IG11"); the status message says so.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/reed-jobs-scraper](https://apify.com/benchmarked/reed-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
