# Career Site Jobs Scraper & Hiring Tracker (9 ATS)

<p><a href="https://apify.com/benchmarked/career-site-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-career-site-jobs-scraper-light.png" alt="Career Site Jobs Scraper (Greenhouse, Lever, Ashby, Workday) on Apify: price against the most used alternative" width="920"></picture></a></p>

Open jobs straight from company career sites on Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio and Teamtailor, in one schema with salary and plain-text description, for job boards, recruiters and sales teams: $0.50 per 1,000 jobs, against $12.00 for the most used alternative, with no start fee.

[![Career Site Jobs Scraper & Hiring Tracker (9 ATS): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-career-sites.png?signature=1LcmRiRUZkHFmP8yh78Tp&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "jobId": "6ed76ce8-4156-4b60-b120-403538bd66cd",
  "title": "Administrative Business Partner",
  "company": "Palantir Technologies",
  "companyLogo": "https://lever-client-logos.s3-us-west-2.amazonaws.com/b8300af6-ed1c-4d0b-8956-cee7839555b9-1586196845320.png",
  "ats": "lever",
  "companyToken": "palantir",
  "location": "Singapore, Singapore",
  "locations": [
    "Singapore, Singapore"
  ],
  "country": "Singapore",
  "countryCode": "SG",
  "city": "Singapore",
  "region": null,
  "isRemote": false,
  "workplaceType": "Hybrid",
  "department": null,
  "team": "Administrative",
  "employmentType": "Full-time",
  "experienceLevel": null,
  "requisitionId": null,
  "postedAt": "2026-08-11T17:38:11.368Z",
  "updatedAt": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "salaryText": null,
  "salarySource": null,
  "description": "A World-Changing Company\n\nPalantir builds the world’s leading software for data-driven decisions and operations. By bringing the right data to the people who need it, our platforms empower our partners to develop lifesaving drugs, forecast…",
  "jobUrl": "https://jobs.lever.co/palantir/6ed76ce8-4156-4b60-b120-403538bd66cd",
  "applyUrl": "https://jobs.lever.co/palantir/6ed76ce8-4156-4b60-b120-403538bd66cd/apply",
  "sourceUrl": "https://jobs.lever.co/palantir",
  "scrapedAt": "2026-12-16T16:05:14.858Z"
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

Bronze, Silver and Gold pay less: $0.45, $0.40 and $0.35 per 1,000 (Gold $0.35). Not charged: the run start, all filters, error rows when the run also returns jobs, duplicate jobs, jobs already seen in only-new mode, and closed-job rows. A run that finds nothing at all because of the input (board not found, no supported ATS, no open jobs, nothing new) returns one summary row, charged as one job ($0.0005); a run blocked on our side costs $0. Set "Maximum cost per run" and the run stops there.

Example: 1,000 jobs on the Free plan cost $0.50.

## What it can't do

- Careers pages that load their job list with JavaScript and show no ATS link (cloudflare.com in our test). You get an error row that says which kind of URL to paste instead (free when the run also returns jobs).
- Other ATSs (iCIMS, Taleo, SuccessFactors, BambooHR, viGlobal, CVMail and other niche legal ATSs) are not supported.
- `experienceLevel` is empty on 56% of jobs (most ATSs do not publish it). No "0 years of experience" filter; use keywords such as `intern`, `junior`, `graduate`.
- Keywords match the job title only, not the description.
- Location, remote and date filters on Workday and SmartRecruiters are slower on big boards: a 2,000-job Workday board takes about 1.5 minutes.
- If Workday changes its bot protection, Workday inputs give free error rows.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/career-site-jobs-scraper](https://apify.com/benchmarked/career-site-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
