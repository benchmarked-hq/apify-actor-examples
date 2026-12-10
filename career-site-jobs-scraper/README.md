# Career Site Jobs Scraper & Hiring Tracker (9 ATS)

<p><a href="https://apify.com/benchmarked/career-site-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-light.png" alt="Career Site Jobs Scraper (Greenhouse, Lever, Ashby, Workday) on Apify: price against the most used alternative" width="920"></picture></a></p>

Open jobs straight from company career sites on Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio and Teamtailor, in one schema with salary and plain-text description, for job boards, recruiters and sales teams: $0.50 per 1,000 jobs, against $12.00 for the most used alternative, with no start fee.

[![Career Site Jobs Scraper & Hiring Tracker (9 ATS): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-career-sites.png?signature=1LcmRiRUZkHFmP8yh78Tp&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/career-site-jobs-scraper](https://apify.com/benchmarked/career-site-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~career-site-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "8365363",
  "title": "Account Executive (Hotels)",
  "company": "Airbnb",
  "companyLogo": null,
  "ats": "greenhouse",
  "companyToken": "airbnb",
  "location": "Barcelona, Spain",
  "locations": [
    "Barcelona, Spain"
  ],
  "country": "Spain",
  "countryCode": "ES",
  "city": "Barcelona",
  "region": null,
  "isRemote": false,
  "workplaceType": "Hybrid",
  "department": "Geos",
  "team": null,
  "employmentType": null,
  "experienceLevel": null,
  "requisitionId": "REQ52611",
  "postedAt": "2026-11-10T09:49:33.000Z",
  "updatedAt": "2026-12-09T20:52:56.000Z",
  "salaryMin": 63000,
  "salaryMax": 73000,
  "salaryCurrency": "EUR",
  "salaryPeriod": "YEAR",
  "salaryText": "€63,000 to €73,000",
  "salarySource": "description",
  "description": "Airbnb was born in 2007 when two hosts welcomed three guests to their San Francisco home, and has since grown to over 5 million hosts who have welcomed over 2 billion guest arrivals in almost every country across the globe. Every day, hosts…",
  "jobUrl": "https://careers.airbnb.com/positions/8365363?gh_jid=8365363",
  "applyUrl": "https://job-boards.greenhouse.io/embed/job_app?for=airbnb&token=8365363",
  "sourceUrl": "https://boards.greenhouse.io/airbnb",
  "scrapedAt": "2026-12-10T16:48:15.848Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | $0 | new (tests: 97.5%) |
| Most used alternative | $12.00 | $0.01 | 99.9% |
| 2nd most used alternative | $4.00 | $0.00005 | 99.9% |
| 3rd most used alternative | $2.50 | $0.10 | 99.8% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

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
