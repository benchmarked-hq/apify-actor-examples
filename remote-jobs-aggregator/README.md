# Remote Jobs Aggregator: 5 Boards, New Jobs Only

<p><a href="https://apify.com/benchmarked/remote-jobs-aggregator"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-remote-jobs-aggregator-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-remote-jobs-aggregator-light.png" alt="Remote Jobs Aggregator on Apify: price against the most used alternative" width="920"></picture></a></p>

Remote jobs from five boards in one run (Himalayas, Jobicy, Remote OK, We Work Remotely, Working Nomads), with salary as numbers, allowed countries, time zones and the full description, for job boards, newsletters and job seekers: $0.50 per 1,000 jobs, against $1.99 for the most used alternative, and neither of us charges a start fee.

**Run it on Apify: [benchmarked/remote-jobs-aggregator](https://apify.com/benchmarked/remote-jobs-aggregator)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~remote-jobs-aggregator/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "title": "VP, Counsel",
  "company": "Foodsmart",
  "source": "We Work Remotely",
  "sourceId": "weworkremotely",
  "jobKey": "foodsmart|vpcounsel",
  "url": "https://weworkremotely.com/remote-jobs/foodsmart-vp-counsel?utm_source=rss&utm_medium=feed&utm_campaign=all-other-remote-jobs",
  "applyUrl": "https://weworkremotely.com/remote-jobs/foodsmart-vp-counsel?utm_source=rss&utm_medium=feed&utm_campaign=all-other-remote-jobs",
  "location": "USA Only",
  "locationRestrictions": [],
  "timezoneRestrictions": [],
  "worldwide": false,
  "jobType": "Full-Time",
  "employmentType": "full-time",
  "seniority": null,
  "experienceLevel": "executive",
  "category": "All Other Remote",
  "categoryNormalized": null,
  "tags": [],
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "postedAt": "2026-12-10T17:00:20.000Z",
  "expiresAt": "2027-01-09T17:00:14.000Z",
  "companyLogo": "https://wwr-pro.s3.amazonaws.com/logos/0171/7093/logo.gif",
  "companyWebsite": null,
  "companyProfileUrl": null,
  "contactEmail": null,
  "excerpt": null,
  "description": "Headquarters: Remote (US)\n\nAbout Foodsmart:\nFoodsmart is the leading Foodcare platform in the U.S., built to deliver nutrition-driven healthcare at scale. Powered by a national network of Registered Dietitians, Foodsmart combines personaliz…",
  "descriptionHtml": "<img src=\"https://we-work-remotely.imgix.net/logos/0171/7093/logo.gif?ixlib=rails-4.0.0&w=50&h=50&dpr=2&fit=fill&auto=compress\" />\n\n<p>\n  <strong>Headquarters:</strong> Remote (US)\n</p>\n\n<div>\n<p><strong>About Foodsmart:</strong><br>Foodsma…",
  "matchedKeywords": [
    "customer support",
    "marketing",
    "sales"
  ],
  "searchQuery": "python, designer, customer support, data engineer, marketing, product manager, devops, react, technical writer, sales, machine learning, ruby, golang, content, recruiter, accountant, security, ios, qa, wordpress, javascript, typescript, nod…",
  "searchSources": [
    "himalayas",
    "jobicy",
    "remoteok"
  ],
  "alsoOn": [],
  "attribution": "Job from We Work Remotely (https://weworkremotely.com). Link back to the job URL when you show it.",
  "sourceJobId": "foodsmart-vp-counsel?utm_source=rss&utm_medium=feed&utm_campaign=all-other-remote-jobs",
  "scrapedAt": "2026-12-10T17:34:34.742Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (test: 100%) |
| Most used alternative | $1.99 | none | 97.8% |
| 2nd most used alternative | $5.00 | $0.001 | 99.9% |
| 3rd most used alternative | $4.50 | $0.00005 | 99.1% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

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
