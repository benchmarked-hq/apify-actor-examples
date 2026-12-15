# StepStone Jobs Scraper & New Jobs Monitor (DE, AT, BE, NL)

<p><a href="https://apify.com/benchmarked/stepstone-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-stepstone-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-stepstone-jobs-scraper-light.png" alt="StepStone Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Job listings from StepStone Germany, Austria, Belgium and the Netherlands (title, company, location, dates, home office, labels and, on request, the full description with contacts and coordinates), for recruiters, sales teams and labour-market analysts: $0.30 per 1,000 jobs, against $0.40 plus a $0.001 start fee for the most used alternative, with no start fee.

[![StepStone Jobs Scraper & New Jobs Monitor (DE, AT, BE, NL): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-stepstone.png?signature=yEBYoL0TYqG4GJRqjaJ5&v=4)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/stepstone-jobs-scraper](https://apify.com/benchmarked/stepstone-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~stepstone-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "14858333",
  "jobGlobalId": "808dfd5e-9307-4f18-afea-850e0aa0e6c8",
  "title": "Senior Fullstack Developer (m/w/d) – Python & TypeScript",
  "companyName": "HAPEKO Deutschland GmbH",
  "companyId": "22545",
  "companyUrl": "https://www.stepstone.de/cmp/de/hapeko-deutschland-gmbh-22545/jobs",
  "companyLogo": "https://www.stepstone.de/upload_DE/logo/F/logoHAPEKO-Hanseatisches-Personalkontor-GmbH-22545DE-2207151306.gif",
  "location": "Hamburg, Kiel, Bremen, Hannover, Berlin, Schwerin, Lübeck",
  "locations": [
    "Hamburg",
    "Kiel",
    "Bremen"
  ],
  "postalCode": null,
  "postedAt": "2026-12-09T06:21:36+01:00",
  "postedAgo": "6 days ago",
  "validUntil": null,
  "salaryText": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "workFromHome": "Partial home office",
  "homeOffice": true,
  "employmentType": null,
  "labels": [
    "Anschreiben nicht erforderlich"
  ],
  "labelTypes": [
    "NO_COVER_LETTER"
  ],
  "quickApply": false,
  "applyType": null,
  "matchType": "main",
  "snippet": "HAPEKO gehört zu den führenden Personalberatungen Deutschlands. Seit unserer Gründung 2003 haben wir uns zu einem der größten Anbieter für die Besetzung von Fach- und Führungspositionen im deutschen Mittelstand entwickelt. Heute arbeiten ru…",
  "benefits": "- Sicherheit und Perspektive: Ein langfristig angelegter Arbeitsplatz in einem wirtschaftlich stabilen Unternehmen, das seit über 20 Jahren erfolgreich am Markt ist und kontinuierlich in seine technologische Zukunft investiert.\n- Flexibilit…",
  "benefitsList": [
    "Flexibilität und Vertrauen: Bis zu 95 % Remote-Arbeit, wenn du möchtest, Vertrauensarbeitszeit und viel Eigenverantwortung bei der Gestaltung deines Arbeitsalltags.",
    "Zeit für dich: 28 Urlaubstage plus zwei zusätzliche freie Tage für deine persönliche Erholung und eine gute Vereinbarkeit von Beruf und Privatleben."
  ],
  "isSponsored": false,
  "isTopJob": false,
  "isAnonymous": false,
  "searchRank": 1,
  "jobUrl": "https://www.stepstone.de/stellenangebote--Senior-Fullstack-Developer-m-w-d-Python-TypeScript-Hamburg-Kiel-Bremen-Hannover-Berlin-Schwerin-Luebeck-HAPEKO-Deutschland-GmbH--14858333-inline.html",
  "country": "de",
  "searchKeyword": "python",
  "searchLocation": "Berlin",
  "searchUrl": "https://www.stepstone.de/jobs/python/in-berlin?radius=30",
  "scrapedAt": "2026-12-15T19:14:59.765Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.30 | none | new (test: 100%) |
| Most used alternative | $0.40 | $0.001 | 99.5% |
| 2nd most used alternative | $1.00 | $0.005 | 98.9% |
| 3rd most used alternative | $0.70 | $0.004 | 98.9% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.30 per 1,000 ($0.0003 each) | One job saved to the dataset |
| Job details | $0.30 per 1,000 ($0.0003 each) | Only with "Full job details" on, only for job pages that loaded |

Gold pays $0.22 per 1,000 for each. A run that finds nothing at all because of the input (empty search, wrong inputs, nothing new) returns one summary row (`type: "empty"`, with the reason), charged as one job; a run blocked on our side costs $0. Not charged: the run start, duplicates, look-alike jobs (unless asked for), known jobs in only-new mode, failed job pages.

Worked example: 1,000 jobs on the Free plan cost $0.30; with full details for all of them, $0.60.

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
