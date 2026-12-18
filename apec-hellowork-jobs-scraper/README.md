# APEC & HelloWork Jobs Scraper: New French Jobs Monitor

<p><a href="https://apify.com/benchmarked/apec-hellowork-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-light.png" alt="APEC & HelloWork Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

French job listings from apec.fr (managers and executives) and hellowork.com (all jobs) in one run, with salary min/max, contract (CDI, CDD, interim...), telework level, posted date and the full description, for recruiters, staffing agencies and salary analysts: $0.60 per 1,000 jobs ($0.45 on Gold), against $0.80 for the most used alternative (one board only), with no start fee.

[![APEC & HelloWork Jobs Scraper: New French Jobs Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-jobs-france.png?signature=10uZ0OKtXL7CJiSwcafCL&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "id": "180003536W",
  "site": "apec",
  "title": "DATA ANALYST F/H",
  "company": "COS",
  "salaryText": "45 - 60 k€ brut annuel",
  "salaryMin": 45000,
  "salaryMax": 60000,
  "salaryPeriod": "year",
  "salaryCurrency": "EUR",
  "salaryYearlyMin": 45000,
  "salaryYearlyMax": 60000,
  "salaryIsEstimate": false,
  "location": "Paris 03 - 75",
  "city": "Paris",
  "postalCode": null,
  "department": "75",
  "region": "Île-de-France",
  "latitude": null,
  "longitude": null,
  "contract": "CDI",
  "contractLabel": "CDI",
  "contractDurationMonths": null,
  "remote": null,
  "experience": "Minimum 2 ans",
  "education": null,
  "industry": [
    "Santé - action sociale"
  ],
  "category": null,
  "skills": [
    "Confidentialité",
    "Capacité à prendre des décisions",
    "Capacité d'analyse"
  ],
  "postedAt": "2026-12-16T15:16:35Z",
  "validThrough": null,
  "description": "Sous l’autorité du Directeur des Systèmes d'Information, vous êtes le garant de la valorisation des données de la Fondation. Vous accompagnez les directions métiers au Siège (Direction Générale Finances, RH, Qualité) dans leur prise de déci…",
  "profile": "Profil recherché :\n- De formation Bac+3 à Bac+5 en Informatique, Décisionnel (BI), Data Science, Statistiques Contrôle de gestion avec une forte appétence IT.\n- Vous justifiez d'une première expérience réussie (2 ans minimum) sur un poste s…",
  "companyDescription": "La Fondation COS Alexandre Glasberg reconnue d’utilité publique est engagée dans les secteurs sanitaire, médico-social et social, et accompagne des personnes âgées, des personnes en situation de handicap, des demandeurs d’asile et des perso…",
  "companyLogo": null,
  "url": "https://www.apec.fr/candidat/recherche-emploi.html/emploi/detail-offre/180003536W",
  "search": "data analyst | Paris",
  "scrapedAt": "2026-12-18T16:16:53Z",
  "reference": null,
  "companyId": "120075",
  "companyLegalName": "FONDATION COS ALEXANDRE GLASBERG",
  "companyUrl": null,
  "companyAddress": null,
  "employerType": "direct",
  "employerTypeLabel": "Entreprise",
  "sectorDetail": "TOUTES LES AUTRES ACTIVITÉS D'ACTION SOCIALE SANS HÉBERGEMENT N.C.A.",
  "workingTime": "full_time",
  "experienceYears": 2,
  "jobFunction": "Système, réseaux, données",
  "occupation": "Data analyst",
  "executiveStatus": "Cadre du secteur privé",
  "isExecutive": true,
  "startDate": "asap",
  "firstPublishedAt": "2026-12-16T15:16:35Z",
  "updatedAt": "2026-12-16T15:35:45Z",
  "positions": 1,
  "languages": null,
  "travel": "Nationale",
  "externalApply": false,
  "applyType": "on_board",
  "descriptionHtml": "<p>Sous l&rsquo;autorit&eacute; du Directeur des Syst&egrave;mes d&#39;Information, vous &ecirc;tes le garant de la valorisation des donn&eacute;es de la Fondation. Vous accompagnez les directions m&eacute;tiers au Si&egrave;ge (Direction G…",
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

A run that finds nothing at all because of the input (no jobs match, nothing new, only wrong URLs) returns one summary row with the reason, charged as one job ($0.0006); a run blocked on our side costs $0. Otherwise not charged: searches with no jobs and error rows (when the run also returns data), jobs your filters skip, jobs found twice, jobs whose page failed (`detailError`), jobs already seen in only-new mode. Filters and description are included.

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
