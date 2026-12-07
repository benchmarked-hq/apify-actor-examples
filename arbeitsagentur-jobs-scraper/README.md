# Arbeitsagentur Jobs Scraper & New Jobs Monitor

<p><a href="https://apify.com/benchmarked/arbeitsagentur-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-arbeitsagentur-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-arbeitsagentur-jobs-scraper-light.png" alt="Arbeitsagentur Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Jobs from the Bundesagentur für Arbeit Jobbörse (about 1 million German job ads) with employer, salary, address with GPS, working time, contract, start date and the full description, for $0.50 per 1,000 jobs ($0.35 on Gold). That is $0.50 vs $0.79 per 1,000 for the most used alternative on the Store, with the full description included and no start fee.

**Run it on Apify: [benchmarked/arbeitsagentur-jobs-scraper](https://apify.com/benchmarked/arbeitsagentur-jobs-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "keywords": "Pflegefachkraft",
  "location": "Berlin",
  "radiusKm": 25,
  "maxItems": 100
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~arbeitsagentur-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "refnr": "12122-988259507-S",
  "title": "Pflegefachkraft (m/w/d)",
  "employer": "persona service AG & Co. KG Berlin-Mitte",
  "occupation": "Pflegefachmann/-frau (Altenpflege)",
  "allOccupations": [
    "Pflegefachmann/-frau (Altenpflege)"
  ],
  "offerType": "arbeit",
  "location": "10179, Berlin",
  "city": "Berlin",
  "postalCode": "10179",
  "street": null,
  "region": "Berlin",
  "country": "Deutschland",
  "latitude": 52.513227933001,
  "longitude": 13.415723718,
  "otherLocations": [],
  "distanceKm": 1,
  "salaryText": "EUR 28 - 30 per hour",
  "salaryMin": 28,
  "salaryMax": 30,
  "salaryCurrency": "EUR",
  "salaryPeriod": "hour",
  "salarySource": "employer field",
  "workingTime": [
    "full-time"
  ],
  "fullTime": true,
  "partTime": false,
  "miniJob": false,
  "homeOffice": false,
  "contract": null,
  "contractMonths": null,
  "startDate": "2026-12-03",
  "publishedAt": "2026-12-03",
  "onlineSince": "2026-12-03",
  "updatedAt": "2026-12-03T17:47:15.715",
  "careerChangersWelcome": false,
  "privateAgency": false,
  "tempAgency": true,
  "disabilityRequired": false,
  "cipherNumber": "JN-10212026-144611",
  "partnerName": "persona service",
  "partnerUrl": "www.persona.de",
  "externalUrl": null,
  "employerHash": "ulLm11xcbKrgOf6O5rIdxb5B5ymdj1a-NIVQQcsEEis=",
  "url": "https://www.arbeitsagentur.de/jobsuche/jobdetail/12122-988259507-S",
  "searchKeywords": "Pflegefachkraft",
  "searchLocation": "Berlin",
  "scrapedAt": "2026-12-07T08:10:18Z",
  "detailsMissing": false,
  "emails": [],
  "phones": [],
  "websites": [],
  "drivingLicence": false,
  "drivingLicenceClasses": [],
  "languages": [
    "German"
  ],
  "description": "#### ​\n\nDu suchst den perfekten Job? Wir haben ihn! Spannende Stellen mit tariflich garantierten Löhnen und persönlicher Betreuung ab dem ersten Tag – das ist unser Versprechen an dich. Wir gestalten deine Arbeit flexibel nach deinen Bedürf…"
}
```

## Measured

Runs on Apify, 256 MB memory, no proxy (the Jobbörse API is public).

| Tested | Inputs | Searches answered | Jobs | Run time | Time per 100 jobs | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | 99: 21 keywords in Berlin, 60 keyword + city URLs, 15 filter URLs, 3 wrong URLs | 96 / 96 (100%) | 1,693 | 124 s | 7.3 s | $0.50 |
| 4 Dec 2026 | Tischler, Leipzig, 25 km (Jobbörse total 95) | 1 / 1 | 95 of 95 | 7 s | 7.4 s | $0.50 |
| 4 Dec 2026 | Lagerhelfer, all of Germany, max 500, with descriptions | 1 / 1 | 500 of 500 | 41 s | 8.3 s | $0.50 |
| 4 Dec 2026 | Verkäufer, all of Germany (85,872 jobs), max 3,000, no descriptions | 1 / 1 | 3,000 of 3,000 | 121 s | 4.0 s | $0.50 |
| 4 Dec 2026 | 3 overlapping keywords, Berlin 10 km | 3 / 3 | 1,418 unique (963 found twice, free) | 77 s | 5.4 s | $0.50 |

On 4 Dec: 6,260 jobs, 0 duplicates. Filters checked row by row: published within 3 days 300/300, part-time 40/40, fixed-term 8/8, apprenticeship 40/40, employer 40/40, no temp agencies 28/28; radius 10 km: 141 jobs, all within 11.3 km of Hamburg's centre (50 km: 327).

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (tests: 96 of 96 searches) |
| Most used alternative | $0.79 | $0.00005 | 99.7% |
| 2nd most used alternative | $1.125 | $0.00005 | 99.7% |
| 3rd most used alternative | $1.99 | $0.0025 | 99.2% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.0005 ($0.50 per 1,000) | One job returned, full description included |

Bronze, Silver and Gold pay less: $0.35 per 1,000 on Gold. No start fee. Free: error rows, empty searches, jobs found twice, filters. Example: 1,000 jobs with descriptions = $0.50.

## What it can't do

- One search pages through at most 10,000 jobs (a Jobbörse limit). Split bigger pulls by location, keyword or occupation field.
- The Jobbörse home-office filter returns 0 jobs on its own (Dec 2026), so it is not offered; each row has a `homeOffice` flag, set on few ads.
- No contact person, open positions, industry or qualifications fields: the current API does not give them. Emails, phones, languages and driving licence come from the ad text, so they are only as complete as the ad.
- Salary only when the employer states it, in the salary field or the text (49% of 95 Tischler jobs, 83% of 500 Lagerhelfer jobs).
- The Jobbörse's "published within" filter lets older ads through: we drop those rows (free), so a 3-day search returns fewer jobs than its Jobbörse total.
- Depends on the public jobsuche API and its client key. If the Bundesagentur changes it, runs fail until we update; failed rows are free.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/arbeitsagentur-jobs-scraper](https://apify.com/benchmarked/arbeitsagentur-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
