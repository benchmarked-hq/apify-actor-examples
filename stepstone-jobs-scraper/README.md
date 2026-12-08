# StepStone Jobs Scraper & New Jobs Monitor (DE, AT, BE, NL)

<p><a href="https://apify.com/benchmarked/stepstone-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-stepstone-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-stepstone-jobs-scraper-light.png" alt="StepStone Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Job listings from StepStone Germany, Austria, Belgium and the Netherlands (title, company, location, dates, home office, labels and, on request, the full description with contacts and coordinates) for $0.30 per 1,000 jobs. The most used alternative charges $0.40 plus a $0.001 start fee; we charge no start fee.

**Run it on Apify: [benchmarked/stepstone-jobs-scraper](https://apify.com/benchmarked/stepstone-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keywords": [
    "python"
  ],
  "location": "Berlin",
  "radius": 30,
  "country": "de",
  "maxJobs": 100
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~stepstone-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "14764498",
  "jobGlobalId": "89d5e9b4-abc5-43b8-a991-043c26aee62d",
  "title": "Backend-Softwareentwickler Python (m/w/d)",
  "companyName": "lekker Energie GmbH",
  "companyId": "19266",
  "companyUrl": "https://www.stepstone.de/cmp/de/lekker-energie-gmbh-19266/jobs",
  "companyLogo": "https://www.stepstone.de/upload_DE/logo/L/logolekker-Energie-GmbH-Berlin-19266DE.gif",
  "location": "Berlin",
  "locations": [
    "Berlin"
  ],
  "postalCode": null,
  "postedAt": "2026-12-03T10:03:10.497Z",
  "postedAgo": "4 days ago",
  "validUntil": "2026-12-18T09:22:55.953Z",
  "salaryText": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "workFromHome": null,
  "homeOffice": null,
  "employmentType": null,
  "labels": [
    "Schnelle Bewerbung"
  ],
  "labelTypes": [
    "QUICK_APPLY"
  ],
  "quickApply": true,
  "applyType": "stepstone",
  "matchType": "main",
  "snippet": "lekker Energie ist ein Energieversorger mit etwa 230 Mitarbeitenden und rund 400.000 Kund*innen. Gesucht wird ein Backend-Softwareentwickler Python (m/w/d) zur Weiterentwicklung der zentralen API-Plattform mit Python und FastAPI. Fundierte…",
  "benefits": "Arbeite bei einer Top Company\nZum fünften Mal in Folge sind wir Top Company bei kununu – weil wir das leben, was wir versprechen: Zusammenhalt, Vertrauen und Energie, die verbindet. Überzeuge dich selbst vom lekker Spirit.\n Erwarte eine fai…",
  "benefitsList": [
    "Arbeite bei einer Top Company",
    "Genieße ein Team, das Persönlichkeit lebt"
  ],
  "isSponsored": false,
  "isTopJob": false,
  "isAnonymous": false,
  "searchRank": 1,
  "jobUrl": "https://www.stepstone.de/stellenangebote--Backend-Softwareentwickler-Python-m-w-d-Berlin-lekker-Energie-GmbH--14764498-inline.html",
  "country": "de",
  "searchKeyword": "python",
  "searchLocation": "Berlin",
  "searchUrl": "https://www.stepstone.de/jobs/python/in-berlin?radius=30",
  "scrapedAt": "2026-12-08T05:34:08.572Z"
}
```

## Measured

| Tested | Inputs | Search pages blocked | Time per 100 jobs |
|---|---|---|---|
| 3 Dec 2026, 6 runs, 256 MB, no proxy | 86 (keywords, URLs, 4 countries, filters, wrong inputs) | 0 of 91 | 2.4 to 9 s (list), 94 s (details) |
| 4 Dec 2026, 31 runs, 256 MB, no proxy | 9 × one search, 1,000 jobs Germany-wide, umlauts, filters, 4 countries, details, only-new | 0 of 118 | 7.7 s (list), 44 s (details) |

Sample: 1,016 jobs (3 Dec), 1,275 jobs + 125 full job pages, all 125 loaded (4 Dec); stepstone.de, .at, .be, .nl.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.30 | none | new (test: 100%) |
| Most used alternative | $0.40 + $0.001 start | $0.001 | 99.5% |
| 2nd most used alternative | $1.00 + $0.005 start | $0.005 | 98.9% |
| 3rd most used alternative | $0.70 + $0.004 start | $0.004 | 98.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.30 per 1,000 ($0.0003 each) | One job saved to the dataset |
| Job details | $0.30 per 1,000 ($0.0003 each) | Only with "Full job details" on, only for job pages that loaded |

Gold pays $0.22 per 1,000 for each. Not charged: the run start, empty searches, wrong inputs, duplicates, look-alike jobs (unless asked for), known jobs in only-new mode, failed job pages.

Example: 1,000 jobs on the Free plan cost $0.30; with full details for all of them, $0.60.

## What it can't do

- stepstone.fr no longer exists (it redirects to the StepStone group site), so France is not offered.
- Salaries: 0 of 2,291 test jobs had a public salary (StepStone hides them), so `salary*` is usually empty and there is no salary summary. Full details add StepStone's own estimate (80% of pages).
- Home office on stepstone.de cards is usually blank: use the "Home office" filter or full details.
- StepStone's age filter has only 1, 7 and 30 days; for 3 and 14 the actor drops older jobs itself (free).
- stepstone.nl is small (about 1,400 jobs on 3 Dec; "projectmanager" had 3).
- `contactPerson` is a pattern match on the ad text and can catch a team name.
- Full details take about 0.45 s per job (44 s per 100): StepStone's firewall answers 403 to bursts, so the actor paces itself.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/stepstone-jobs-scraper](https://apify.com/benchmarked/stepstone-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
