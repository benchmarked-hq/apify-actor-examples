# Remote Jobs Aggregator: 5 Boards, New Jobs Only

<p><a href="https://apify.com/benchmarked/remote-jobs-aggregator"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-remote-jobs-aggregator-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-remote-jobs-aggregator-light.png" alt="Remote Jobs Aggregator on Apify: price against the most used alternative" width="920"></picture></a></p>

Remote jobs from five boards in one run (Himalayas, Jobicy, Remote OK, We Work Remotely, Working Nomads), with salary as numbers, allowed countries, time zones and the full description, for $0.50 per 1,000 jobs. That is $0.50 vs $1.99 per 1,000 for the most used alternative on the Store, and neither of us charges a start fee.

**Run it on Apify: [benchmarked/remote-jobs-aggregator](https://apify.com/benchmarked/remote-jobs-aggregator)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keywords": [
    "python"
  ],
  "maxJobs": 50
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~remote-jobs-aggregator/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "title": "Director, Credit Service Operations",
  "company": "Altisource",
  "source": "Remote OK",
  "sourceId": "remoteok",
  "jobKey": "altisource|directorcreditserviceoperations",
  "url": "https://remoteOK.com/remote-jobs/remote-director-credit-service-operations-altisource-1138654",
  "applyUrl": "https://remoteOK.com/remote-jobs/remote-director-credit-service-operations-altisource-1138654",
  "location": "US Only",
  "locationRestrictions": [],
  "timezoneRestrictions": [],
  "worldwide": false,
  "jobType": null,
  "employmentType": null,
  "seniority": null,
  "experienceLevel": "director",
  "category": null,
  "categoryNormalized": "management-operations",
  "tags": [
    "exec"
  ],
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "postedAt": "2026-12-06T07:40:04.000Z",
  "expiresAt": null,
  "companyLogo": null,
  "companyWebsite": null,
  "companyProfileUrl": null,
  "contactEmail": null,
  "excerpt": null,
  "description": "Company Description\nLenders One is a leading national mortgage cooperative serving independent mortgage bankers, banks, credit unions, and financial institutions across the United States. Through an extensive network of strategic partnershi…",
  "descriptionHtml": "<h3>Company Description</h3><p>Lenders One is a leading national mortgage cooperative serving independent mortgage bankers, banks, credit unions, and financial institutions across the United States. Through an extensive network of strategic…",
  "matchedKeywords": [],
  "alsoOn": [],
  "attribution": "Job from Remote OK (https://remoteok.com). Link back to the job URL when you show it.",
  "sourceJobId": "1138654",
  "scrapedAt": "2026-12-07T07:59:23.488Z"
}
```

## Measured

| Measure | Result |
|---|---|
| Tested | 3 and 4 Dec 2026, Apify runs (256 MB, no proxy) |
| Sample | 100 keywords in one run: 40 common, 40 niche (c++, nurse, lawyer...), 20 wrong or odd on purpose |
| Real keywords that returned jobs | 80 of 80 (100%); nonsense matched 0 jobs and cost nothing |
| Jobs saved | 2,000 of 2,000 asked, with 100 keywords and with none |
| Time | 2,000 jobs with no keyword in 106 s (5.3 s per 100); 100 keywords in 233 s; `{}` in 7 s |
| Cost to you per 1,000 jobs | $0.50 |
| Jobs with a salary | 48% with keywords, 31% of the 2,000 newest; 100% have a description |

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (test: 100%) |
| Most used alternative | $1.99 | none | 97.8% |
| 2nd most used alternative | $5.00 + $0.001 start | $0.001 | 99.9% |
| 3rd most used alternative | $4.50 + $0.00005 start | $0.00005 | 99.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.50 per 1,000 ($0.0005 each) | Each unique job saved |
| Run start | free | |

Bronze, Silver and Gold pay $0.45, $0.40 and $0.35 per 1,000. Free: filters, descriptions, empty searches, duplicates, failed boards, jobs already seen in only-new mode. A maximum cost per run stops the actor there.

Example: 1,000 jobs on the Free plan cost $0.50.

## What it can't do

- **Only what the boards publish in their public feeds.** Himalayas and Jobicy are searched by keyword; Remote OK gives ~100 plus tag feeds, We Work Remotely ~1,900, Working Nomads ~40. Newest first, so with no keyword most rows are Himalayas (1,934 of 2,000 in our test).
- **Word-based matching** on title, tags, category, company and description. Wide words (`ai`, `growth`) match many jobs.
- Time zones and country lists come only from Himalayas. Salary only when the employer shows it.
- 100 keywords take about 4 minutes.
- Himalayas and We Work Remotely pages show a Cloudflare check to scripts: links work in a browser, a plain GET gets 403. Link test: Jobicy 10/10 and Remote OK 10/10 answer 200, Working Nomads 7/10 (3 end on an employer site that blocks scripts).
- With a date filter, a job without a date is left out (0 such jobs in our tests).
- `companyWebsite` and `contactEmail` only when the ad itself has them; no extra requests are made.
- Not LinkedIn, Indeed or career pages.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/remote-jobs-aggregator](https://apify.com/benchmarked/remote-jobs-aggregator) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
