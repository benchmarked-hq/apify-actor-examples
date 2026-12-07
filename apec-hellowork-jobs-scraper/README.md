# APEC & HelloWork Jobs Scraper: New French Jobs Monitor

<p><a href="https://apify.com/benchmarked/apec-hellowork-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-apec-hellowork-jobs-scraper-light.png" alt="APEC & HelloWork Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

French job listings from apec.fr (managers and executives) and hellowork.com (all jobs) in one run, with salary min/max, contract (CDI, CDD, interim...), telework level, posted date and the full description, for $0.60 per 1,000 jobs ($0.45 on Gold). That is 25% under the most used alternative on the Store ($0.80, one board only), with no start fee.

**Run it on Apify: [benchmarked/apec-hellowork-jobs-scraper](https://apify.com/benchmarked/apec-hellowork-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "site": "both",
  "keywords": "data analyst",
  "location": "Paris",
  "maxItems": 50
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~apec-hellowork-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "179807740W",
  "site": "apec",
  "title": "Data Analyst Sénior F/H",
  "company": "ELMARK",
  "salaryText": "40 - 60 k€ brut annuel",
  "salaryMin": 40000,
  "salaryMax": 60000,
  "salaryPeriod": "year",
  "salaryCurrency": "EUR",
  "salaryYearlyMin": 40000,
  "salaryYearlyMax": 60000,
  "salaryIsEstimate": false,
  "location": "Paris 01 - 75",
  "city": "Paris 01",
  "postalCode": null,
  "department": "75",
  "region": "Île-de-France",
  "latitude": 48.8625854,
  "longitude": 2.336428,
  "contract": "CDI",
  "contractLabel": "CDI",
  "contractDurationMonths": null,
  "remote": null,
  "experience": "Minimum 5 ans",
  "education": null,
  "industry": "Activités informatiques",
  "category": null,
  "skills": [
    "Qualité rédactionnelle",
    "Autonomie",
    "Capacité d'analyse"
  ],
  "postedAt": "2026-11-14T17:22:58Z",
  "validThrough": null,
  "description": "Nous recherchons un(e) Analyst Data H/F en CDI sur Paris pour une grande maison de luxe\nVous aurez la charge de :\n- Récolter et analyser les besoins exprimés par les lignes de métier concernées\n\n- Rédiger les spécifications fonctionnelles d…",
  "profile": "En tant que Business Analyst vous disposez d'une:\n- Python : manipulation, transformation des données\n\n- Power BI pour la conception et la visualisation des dashboards\n\n- Maitrise de SQL, pour interroger, analyser et exploiter les données.…",
  "companyDescription": "Nous sommes le premier industriel de la donnée en Europe. Notre métier est de créer, manager et exploiter le patrimoine data de nos clients.\nNous avons la conviction que chaque entreprise peut adopter une démarche innovante de gestion de la…",
  "companyLogo": "https://www.apec.fr/media_entreprise/763665/logo_JEMS_763665_1181294.png",
  "url": "https://www.apec.fr/candidat/recherche-emploi.html/emploi/detail-offre/179807740W",
  "search": "data analyst | Paris",
  "scrapedAt": "2026-12-07T08:09:24Z",
  "reference": "9qtt695vop",
  "companyId": "763665",
  "companyLegalName": "JEMS",
  "companyUrl": null,
  "companyAddress": "9 PLACE MARIE JEANNE BASSOT, 92300, LEVALLOIS PERRET",
  "employerType": "direct",
  "employerTypeLabel": "Entreprise",
  "sectorDetail": "CONSEIL EN SYSTÈMES ET LOGICIELS INFORMATIQUES",
  "workingTime": "full_time",
  "experienceYears": 5,
  "jobFunction": "Système, réseaux, données",
  "occupation": "Data analyst",
  "executiveStatus": "Cadre du secteur privé",
  "isExecutive": true,
  "startDate": "asap",
  "firstPublishedAt": "2026-11-14T17:22:58Z",
  "updatedAt": "2026-11-14T17:35:18Z",
  "positions": 1,
  "languages": [
    "Anglais",
    "Français"
  ],
  "travel": "Pas de déplacement",
  "externalApply": true,
  "applyType": "both",
  "descriptionHtml": "<p>Nous recherchons <strong>un(e) Analyst Data H/F en CDI sur Paris pour une grande maison de luxe</strong></p><p>Vous aurez la charge de :</p><ul><li><p>Récolter et analyser les besoins exprimés par les lignes de métier concernées</p></li>…",
  "duplicateOf": null,
  "detailError": null
}
```

## Measured

Runs on Apify, 256 MB memory. HelloWork through the Apify datacenter proxy, APEC through Apify residential proxy in France (included in the price).

| Tested | Inputs | Searches answered | Jobs | Run time | Time per 100 jobs | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 4 Dec 2026 | Default input (`{}`), 5 runs in a row | 10 / 10 (100%) | 500 (250 per board) | 11–54 s | 11–54 s | $0.60 |
| 4 Dec 2026 | HelloWork "commercial", all of France, max 1,000 | 1 / 1 | 1,000 unique | 269 s | 27 s | $0.60 |
| 4 Dec 2026 | APEC "commercial", all of France, max 100 | 1 / 1 | 100 | 11 s | 11 s | $0.60 |
| 4 Dec 2026 | 21 search URLs, one filter value each (contract, telework, 3 days) | 21 / 21 | 207 | 40 s | 19 s | $0.60 |

Filters checked row by row: every contract and telework value 10 of 10 per board, 0 of 80 rows older than "3 days", 0 of 60 under "50k minimum", 200 of 200 with a salary under "only with salary". "Lyon": 50 of 50 per board in Lyon or its suburbs.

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

Not charged: searches with no jobs, error rows, jobs your filters skip, jobs found twice, jobs whose page failed (`detailError`), jobs already seen in only-new mode. Filters, description and APEC's residential proxy are included.

Example: 1,000 jobs = $0.60.

## What it can't do

- APEC blocks datacenter IPs, so APEC searches go through a French residential proxy (included in the price).
- Only APEC offers and HelloWork offers. No applying, no company reviews, no Indeed or France Travail.
- Labels (experience, education, industry, contract label) stay in French as the boards write them.
- Salary is often missing: APEC shows "A négocier" on many offers, and HelloWork sometimes shows only its own estimate (marked `salaryIsEstimate: true`).
- The same offer posted twice (on both boards, or reposted by an agency on HelloWork) keeps both rows, each charged; the second carries `duplicateOf`. In a 300-job Paris run: 64 rows flagged (3 across boards, 47 HelloWork reposts, 14 APEC).
- If both boards block a run, it fails with a clear message (nothing charged) instead of finishing empty.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/apec-hellowork-jobs-scraper](https://apify.com/benchmarked/apec-hellowork-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
