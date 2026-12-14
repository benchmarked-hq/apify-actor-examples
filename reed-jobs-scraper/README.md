# Reed Jobs Scraper (UK): New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/reed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-reed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-reed-jobs-scraper-light.png" alt="Reed Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Reed.co.uk job listings with salary min/max and period, contract type, full/part time, remote/hybrid/on-site, posted and expiry dates, for UK recruiters, agencies and salary analysts: $0.18 per 1,000 jobs ($0.12 on Gold), against $0.50 for the most used alternative, with no start fee.

[![Reed Jobs Scraper (UK): New Jobs Only + Salary Stats: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-reed.png?signature=UWTtZWG8kY4Q1Uv7Iw1E&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/reed-jobs-scraper](https://apify.com/benchmarked/reed-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~reed-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": 57622804,
  "title": "Software Developer Trainee",
  "company": "ITOL Recruit",
  "companyUrl": "https://www.reed.co.uk/jobs/itonlinelearning-0/p57826",
  "location": "North London",
  "county": "London",
  "salaryMin": 28000,
  "salaryMax": 35000,
  "salaryPeriod": "year",
  "salaryCurrency": "GBP",
  "salaryText": "£28,000 - £35,000 per year",
  "contractType": "Permanent",
  "fullTime": true,
  "partTime": false,
  "workingOption": "remote",
  "remote": true,
  "postedAt": "2026-11-30T06:19:59",
  "createdAt": "2026-11-30T06:19:59",
  "expiresAt": "2027-01-11T23:59:59",
  "category": "Developer",
  "occupation": "Apprentice Developer",
  "snippet": "Looking to start a career in Software Development? We are offering a structured pathway into Software Development, designed to help you enter the tech industry with no prior experience. This opportunity includes training, support, and acces…",
  "easyApply": false,
  "externalApply": false,
  "applyUrl": "https://www.reed.co.uk/jobs/software-developer-trainee/57622804",
  "promoted": true,
  "trainingJob": true,
  "ukEligibilityRequired": true,
  "url": "https://www.reed.co.uk/jobs/software-developer-trainee/57622804",
  "search": "software engineer | London",
  "employerId": 582327,
  "employerProfileId": 57826,
  "companyLogo": "https://resources.reed.co.uk/profileimages/logos/thumbs/Logo_57826.png",
  "recruiterType": "<hidden in this sample>",
  "featured": true,
  "hybrid": false,
  "salaryHidden": null,
  "salaryYearlyEstimateMin": 28000,
  "salaryYearlyEstimateMax": 35000,
  "postedAtUtc": "2026-11-30T06:19:59Z",
  "postedAgo": "14 days ago",
  "updatedAt": "2026-12-12T06:32:16"
}
```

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
- On 3 Dec Reed stopped a search at page 75; on 4 Dec page 400 loaded. If Reed stops early, the actor works around it on its own; at most 5,000 per search.
- An unknown town is replaced by Reed with a near match ("Atlantis" became "Atlantis Close, IG11"); the status message says so.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/reed-jobs-scraper](https://apify.com/benchmarked/reed-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
