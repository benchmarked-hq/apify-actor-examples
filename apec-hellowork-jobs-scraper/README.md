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
  "id": "179859891W",
  "site": "apec",
  "title": "Data Analyst F/H",
  "company": "MAÏKI",
  "salaryText": "A négocier",
  "salaryMin": null,
  "salaryMax": null,
  "salaryPeriod": null,
  "salaryCurrency": null,
  "salaryYearlyMin": null,
  "salaryYearlyMax": null,
  "salaryIsEstimate": false,
  "location": "Paris 13 - 75",
  "city": "Paris",
  "postalCode": null,
  "department": "75",
  "region": "Île-de-France",
  "latitude": 48.8283932,
  "longitude": 2.3622583,
  "contract": "CDI",
  "contractLabel": "CDI",
  "contractDurationMonths": null,
  "remote": null,
  "experience": "Minimum 3 ans",
  "education": null,
  "industry": [
    "Agroalimentaire"
  ],
  "category": null,
  "skills": [
    "Autonomie",
    "Capacité d'analyse",
    "Rigueur"
  ],
  "postedAt": "2026-11-23T15:04:22Z",
  "validThrough": null,
  "description": "Vous intégrez le pôle Études et Développements applicatifs d'une direction des systèmes d'information, en tant que garant(e) de la cohérence, de la fiabilité et de la bonne exploitation des données. Rattaché(e) au responsable du pôle, vous…",
  "profile": "De formation supérieure (Bac +4/5) en Data ou Informatique, avec une expérience de minimum 3 ans en Data Analytics et un goût marqué pour la technique et l'automatisation.\nQualités :\n- Esprit analytique rigoureux et sens de la qualité et de…",
  "companyDescription": "Maïki, labellisé BCORP, est un cabinet de recrutement permanent et temporaire spécialisé, dont les équipes expérimentées et engagées vous accompagnent sur des postes cadres et non cadres en cdi, cdd et travail temporaire.\n\nPour notre client…",
  "companyLogo": "https://www.apec.fr/media_entreprise/814182/logo_MAIKI_814182_1571611.png",
  "url": "https://www.apec.fr/candidat/recherche-emploi.html/emploi/detail-offre/179859891W",
  "search": "data analyst | Paris",
  "scrapedAt": "2026-12-15T10:23:28Z",
  "reference": "2021-ab51f459522417b",
  "companyId": "814182",
  "companyLegalName": "MAIKI",
  "companyUrl": null,
  "companyAddress": "37 RUE DE CHATEAUDUN, 75009, PARIS 09",
  "employerType": "temp_agency",
  "employerTypeLabel": "Agence d'emploi",
  "sectorDetail": "ACTIVITÉS D'AGENCE DE TRAVAIL TEMPORAIRE",
  "workingTime": "full_time",
  "experienceYears": 3,
  "jobFunction": "Système, réseaux, données",
  "occupation": "Data analyst",
  "executiveStatus": "Cadre du secteur privé",
  "isExecutive": true,
  "startDate": "asap",
  "firstPublishedAt": "2026-11-23T15:04:22Z",
  "updatedAt": "2026-12-10T17:18:43Z",
  "positions": 1,
  "languages": null,
  "travel": "Pas de déplacement",
  "externalApply": false,
  "applyType": "on_board",
  "descriptionHtml": "<p>Vous intégrez le pôle Études et Développements applicatifs d'une direction des systèmes d'information, en tant que garant(e) de la cohérence, de la fiabilité et de la bonne exploitation des données. Rattaché(e) au responsable du pôle, vo…",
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

Not charged: searches with no jobs, error rows, jobs your filters skip, jobs found twice, jobs whose page failed (`detailError`), jobs already seen in only-new mode. Filters, description and proxies are included.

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
