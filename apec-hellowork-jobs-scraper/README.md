# APEC & HelloWork Jobs Scraper: New French Jobs Monitor

<p><a href="https://apify.com/benchmarked/apec-hellowork-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-light.png" alt="APEC & HelloWork Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

French job listings from apec.fr (managers and executives) and hellowork.com (all jobs) in one run, with salary min/max, contract (CDI, CDD, interim...), telework level, posted date and the full description, for recruiters, staffing agencies and salary analysts: $0.60 per 1,000 jobs ($0.45 on Gold), against $0.80 for the most used alternative (one board only), with no start fee.

[![APEC & HelloWork Jobs Scraper: New French Jobs Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-jobs-france.png?signature=10uZ0OKtXL7CJiSwcafCL&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/apec-hellowork-jobs-scraper](https://apify.com/benchmarked/apec-hellowork-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~apec-hellowork-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "82986866",
  "site": "hellowork",
  "title": "Data Analyst H/F",
  "company": "GRADIANT",
  "salaryText": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryPeriod": null,
  "salaryCurrency": null,
  "salaryYearlyMin": null,
  "salaryYearlyMax": null,
  "salaryIsEstimate": false,
  "location": "Île-de-France",
  "city": null,
  "postalCode": null,
  "department": null,
  "region": "Île-de-France",
  "latitude": null,
  "longitude": null,
  "contract": "CDI",
  "contractLabel": "CDI",
  "contractDurationMonths": null,
  "remote": null,
  "experience": "Exp. 5 ans min.",
  "education": "Bac +5",
  "industry": [
    "Services aux Entreprises"
  ],
  "category": "Data et IA",
  "skills": [
    "Excel",
    "Business Intelligence",
    "Anglais"
  ],
  "postedAt": "2026-12-04T23:06:40Z",
  "validThrough": "2027-01-03T23:06:40Z",
  "description": "Les missions du poste\n\nPassionné par la Data et ses enjeux, vous savez faire parler les données et souhaitez intégrer un cabinet d'expert sur toute la chaine de création de valeur de la Data, et vous impliquer dans des projets innovants ! L…",
  "profile": null,
  "companyDescription": null,
  "companyLogo": "https://f.hellowork.com/img/entreprises/160_160/206669.png",
  "url": "https://www.hellowork.com/fr-fr/emplois/82986866.html",
  "search": "data analyst | Paris",
  "scrapedAt": "2026-12-15T19:20:47Z",
  "reference": "6edf7dc598fbcae1903b50fddf763228",
  "companyId": "158110",
  "companyLegalName": null,
  "companyUrl": "https://www.hellowork.com/fr-fr/entreprises/gradiant-158110.html",
  "companyAddress": null,
  "employerType": "direct",
  "employerTypeLabel": "entreprises",
  "sectorDetail": null,
  "workingTime": "full_time",
  "experienceYears": 5,
  "jobFunction": "Informatique",
  "occupation": "Data analyst",
  "executiveStatus": null,
  "isExecutive": null,
  "startDate": null,
  "firstPublishedAt": null,
  "updatedAt": null,
  "positions": null,
  "languages": null,
  "travel": null,
  "externalApply": true,
  "applyType": "external",
  "descriptionHtml": "<h2>Les missions du poste</h2><p><br />Passionné par la Data et ses enjeux, vous savez faire parler les données et souhaitez intégrer un cabinet d'expert sur toute la chaine de création de valeur de la Data, et vous impliquer dans des proje…",
  "duplicateOf": null,
  "detailError": null,
  "keywords": "data analyst",
  "searchLocation": "Paris"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor (2 boards) | $0.60 | none | new (test: 110 of 110 searches) |
| Most used alternative (1 board) | $0.80 | $0.005 | 99.4% |
| 2nd most used alternative (1 board) | $1.00 | $0.008 | 99.0% |
| 3rd most used alternative (1 board) | $1.00 | $0.008 | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Job returned, Free plan | $0.60 per 1,000 ($0.0006 each) |
| Job returned, Bronze / Silver / Gold | $0.55 / $0.50 / $0.45 per 1,000 |

A run that finds nothing at all because of the input (no jobs match, nothing new, only wrong URLs) returns one summary row with the reason, charged as one job ($0.0006); a run blocked on our side costs $0. Otherwise not charged: searches with no jobs and error rows (when the run also returns data), jobs your filters skip, jobs found twice, jobs whose page failed (`detailError`), jobs already seen in only-new mode. Filters, description and proxies are included.

Example: 1,000 jobs = $0.60.

## What it can't do

- APEC job detail pages sometimes fail (in our latest runs all of them). Those rows still come with the list fields and a free `detailError`, and the run goes on.
- Only APEC offers and HelloWork offers. No applying, no company reviews, no Indeed or France Travail.
- Labels (experience, education, industry, contract label) stay in French as the boards write them.
- Salary is often missing: APEC shows "A négocier" on many offers, and HelloWork sometimes shows only its own estimate (marked `salaryIsEstimate: true`).
- The same offer posted twice (on both boards, or reposted by an agency on HelloWork) keeps both rows, each charged; the second carries `duplicateOf`. In a 300-job Paris run: 64 rows flagged (3 across boards, 47 HelloWork reposts, 14 APEC).
- If both boards block a run, it fails with a clear message (nothing charged) instead of finishing empty.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/apec-hellowork-jobs-scraper](https://apify.com/benchmarked/apec-hellowork-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
