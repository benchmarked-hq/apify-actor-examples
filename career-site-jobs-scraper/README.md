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
  "jobId": "a7434f24-4a92-4771-9a5e-82d3f73da02f",
  "title": "2027 Summer Internship, Research Scientist - PhD, Content Platform (London)",
  "company": "Spotify",
  "companyLogo": "https://lever-client-logos.s3.us-west-2.amazonaws.com/0f50cbb4-b98b-444e-bf90-e2e61463d146-1738001983373.png",
  "ats": "lever",
  "companyToken": "spotify",
  "location": "London",
  "locations": [
    "London"
  ],
  "country": "United Kingdom",
  "countryCode": "GB",
  "city": "London",
  "region": null,
  "isRemote": false,
  "workplaceType": "Hybrid",
  "department": "Students",
  "team": "Students",
  "employmentType": "Internship",
  "experienceLevel": "Internship",
  "requisitionId": null,
  "postedAt": "2026-11-30T20:58:48.947Z",
  "updatedAt": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "salaryText": null,
  "salarySource": null,
  "description": "Spotify is looking for enthusiastic students/recent graduates with a passion for audiobooks, podcasts, or music and an ambition to go far. This isn't just any internship! Our paid internship program will give you the chance to gain in-depth…",
  "jobUrl": "https://jobs.lever.co/spotify/a7434f24-4a92-4771-9a5e-82d3f73da02f",
  "applyUrl": "https://jobs.lever.co/spotify/a7434f24-4a92-4771-9a5e-82d3f73da02f/apply",
  "sourceUrl": "https://jobs.lever.co/spotify",
  "scrapedAt": "2026-12-05T05:32:53.546Z"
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
