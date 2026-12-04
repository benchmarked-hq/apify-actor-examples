# Career Site Jobs Scraper & Hiring Tracker (9 ATS)

<p><a href="https://apify.com/benchmarked/career-site-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-light.png" alt="Career Site Jobs Scraper (Greenhouse, Lever, Ashby, Workday) on Apify: price against the most used alternative" width="920"></picture></a></p>

Open jobs straight from company career sites on Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio and Teamtailor, in one schema with salary and plain-text description, for $0.50 per 1,000 jobs. That is $0.50 vs $12.00 per 1,000 for the most used alternative on the Store, and we charge no start fee.

**Run it on Apify: [benchmarked/career-site-jobs-scraper](https://apify.com/benchmarked/career-site-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "companies": [
    "https://boards.greenhouse.io/airbnb",
    "https://jobs.lever.co/spotify",
    "https://jobs.ashbyhq.com/ramp"
  ],
  "maxJobsPerCompany": 20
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~career-site-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "2a55d6c9-c564-443a-be3e-a3851db5a93b",
  "title": "Account Executive - Commercial, Spotify Technology",
  "company": "Spotify",
  "ats": "lever",
  "companyToken": "spotify",
  "location": "New York, NY",
  "locations": [
    "New York, NY"
  ],
  "country": "US",
  "isRemote": false,
  "workplaceType": "Hybrid",
  "department": "Operations and Business Support",
  "team": "Platform",
  "employmentType": "Full-time",
  "postedAt": "2026-10-23T15:00:40.768Z",
  "updatedAt": null,
  "salaryMin": 87069,
  "salaryMax": 124385,
  "salaryCurrency": "USD",
  "salaryPeriod": "YEAR",
  "salaryText": "$87,069-$124,385",
  "salarySource": "description",
  "description": "Spotify Technology is our business-to-business software team, helping organizations improve how they build and deliver software. Our products, including Backstage Portal, Confidence, and Xirp, support developers and AI-powered systems as th…",
  "jobUrl": "https://jobs.lever.co/spotify/2a55d6c9-c564-443a-be3e-a3851db5a93b",
  "applyUrl": "https://jobs.lever.co/spotify/2a55d6c9-c564-443a-be3e-a3851db5a93b/apply",
  "sourceUrl": "https://jobs.lever.co/spotify",
  "scrapedAt": "2026-12-03T21:23:01.384Z"
}
```

## Measured

| Measure | Result |
|---|---|
| Tested | 3 and 4 Dec 2026, on Apify (512 MB, no proxy) and locally |
| Sample | 100 inputs on 6 ATSs (3 Dec), then 30 boards on 9 ATSs (4 Dec); 11 wrong inputs on purpose |
| Real boards read | 78 of 80 (97.5%). Misses: 1 careers page that loads jobs with JavaScript, 1 Workday board blocked on an early build (fixed since) |
| Wrong inputs | 11 of 11 gave a clear free error row; the run did not fail |
| Links | 154 of 154 job and apply links opened the right job (103 jobs, 9 ATSs) |
| Max 500 per company | 500 unique jobs on each of 5 big boards, 98 s for 2,500 jobs with descriptions |
| Time per 100 jobs | about 4 to 6 s (105 jobs from 15 companies in 6.5 s) |
| Cost to you per 1,000 jobs | $0.50, description and salary included |
| Jobs with a salary | 29.9% (Ashby 53%, Lever 50%, Workday 43%, SmartRecruiters 20%, Greenhouse 18%, Workable 0%) |

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (test: 97.5%) |
| Most used alternative | $12.00 + $0.01 start | $0.01 | 99.9% |
| 2nd most used alternative | $4.00 + $0.00005 start | $0.00005 | 99.9% |
| 3rd most used alternative | $2.50 + $0.10 start | $0.10 | 99.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.50 per 1,000 ($0.0005 each) | One job saved, description and salary included |

Bronze, Silver and Gold pay less: $0.45, $0.40 and $0.35 per 1,000 (Gold $0.35). Not charged: the run start, all filters, error rows (board not found, no supported ATS, blocked request), boards with no open jobs, duplicate jobs, jobs already seen in only-new mode, and closed-job rows. Set "Maximum cost per run" and the run stops there.

Example: 1,000 jobs on the Free plan cost $0.50.

## What it can't do

- Careers pages that load their job list with JavaScript and show no ATS link (cloudflare.com in our test). You get a free error row that says which kind of URL to paste instead.
- Other ATSs (iCIMS, Taleo, SuccessFactors, BambooHR, viGlobal, CVMail and other niche legal ATSs) are not supported: they need a browser or a key, or we could not find public boards to test.
- `experienceLevel` is empty on 56% of jobs (most ATSs do not publish it). No "0 years of experience" filter; use keywords such as `intern`, `junior`, `graduate`.
- Keywords match the job title only, not the description.
- Location, remote and date filters on Workday and SmartRecruiters read the whole board first: a 2,000-job Workday board takes about 1.5 minutes.
- Workday sits behind Cloudflare. It worked without a proxy on 3 Dec 2026; if that changes, Workday inputs give free error rows.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/career-site-jobs-scraper](https://apify.com/benchmarked/career-site-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
