# Arbeitsagentur Jobs Scraper & New Jobs Monitor

<p><a href="https://apify.com/benchmarked/arbeitsagentur-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-arbeitsagentur-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-arbeitsagentur-jobs-scraper-light.png" alt="Arbeitsagentur Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Jobs from the Bundesagentur für Arbeit Jobbörse (about 1 million German job ads) with employer, salary, address with GPS, working time, contract, start date and the full description, for recruiters, job boards and labour-market researchers: $0.50 per 1,000 jobs, against $0.79 for the most used alternative, with no start fee and the description included.

[![Arbeitsagentur Jobs Scraper & New Jobs Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-arbeitsagentur.png?signature=JywQnwSomfOyGBOsdlIn&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/arbeitsagentur-jobs-scraper](https://apify.com/benchmarked/arbeitsagentur-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~arbeitsagentur-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "refnr": "20342-412-1796886061-S",
  "title": "Pflegefachkraft (m/w/d)",
  "employer": "DRK-Region Hannover e.V.",
  "occupation": "Pflegefachmann/-frau (Altenpflege)",
  "allOccupations": [
    "Pflegefachkraft",
    "Pflegefachkraft in der ambulanten Pflege",
    "Pflegefachmann/-frau (Altenpflege)"
  ],
  "offerType": "arbeit",
  "location": "30982, Pattensen bei Hannover",
  "city": "Pattensen bei Hannover",
  "postalCode": "30982",
  "street": "Auf der Burg 1",
  "region": "Niedersachsen",
  "country": "Deutschland",
  "latitude": 52.263088144001,
  "longitude": 9.76337099,
  "otherLocations": [
    {
      "city": "Seelze",
      "postalCode": "30926",
      "street": "Weizenkamp 5a",
      "region": "Niedersachsen",
      "country": "Deutschland",
      "latitude": 52.394883848,
      "longitude": 9.581355364
    },
    {
      "city": "Hannover",
      "postalCode": "30559",
      "street": "Trautenauer Hof 13",
      "region": "Niedersachsen",
      "country": "Deutschland",
      "latitude": 52.350214423,
      "longitude": 9.824584364
    },
    {
      "city": "Springe, Deister",
      "postalCode": "31832",
      "street": "Hauptstraße 12",
      "region": "Niedersachsen",
      "country": "Deutschland",
      "latitude": 52.239353276,
      "longitude": 9.667049427
    }
  ],
  "distanceKm": null,
  "salaryText": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "salarySource": null,
  "workingTime": [
    "full-time",
    "part-time morning",
    "part-time afternoon"
  ],
  "fullTime": true,
  "partTime": true,
  "miniJob": false,
  "homeOffice": false,
  "contract": "permanent",
  "contractMonths": null,
  "startDate": "2026-12-10",
  "publishedAt": "2026-12-10",
  "onlineSince": "2026-12-10",
  "updatedAt": "2026-12-10T08:02:35.060",
  "careerChangersWelcome": false,
  "privateAgency": false,
  "tempAgency": false,
  "disabilityRequired": false,
  "cipherNumber": null,
  "partnerName": "DRK-Region Hannover e.V.",
  "partnerUrl": "www.drk-hannover.de",
  "externalUrl": null,
  "employerHash": "MMr0ISjW9nSwNoNA3Rz2k0d_D0QeVL3RMDE8K9D32g8=",
  "url": "https://www.arbeitsagentur.de/jobsuche/jobdetail/20342-412-1796886061-S",
  "search": "was=Pflegefachkraft",
  "searchKeywords": "Pflegefachkraft",
  "searchLocation": null,
  "scrapedAt": "2026-12-10T16:43:28Z",
  "detailsMissing": false,
  "emails": [
    "<hidden in this sample>"
  ],
  "phones": [
    "<hidden in this sample>"
  ],
  "websites": [],
  "drivingLicence": true,
  "drivingLicenceClasses": [],
  "languages": [],
  "description": "## Was den Job auszeichnet\n\n**Pflegen mit Sinn!**\n\nWertegeleitete Arbeit mit Herz und Kompetenz - bei den Menschen zuhause in verschiedenen Lebenslagen zu unterstützen. Eingebunden in ein starkes, multiprofessionelles Team - DRK eben.\n\nStru…"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (tests: 96 of 96 searches) |
| Most used alternative | $0.79 | $0.00005 | 99.7% |
| 2nd most used alternative | $1.125 | $0.00005 | 99.7% |
| 3rd most used alternative | $1.99 | $0.0025 | 99.2% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Gold |
|---|---|---|
| Job returned, full description included | $0.50 per 1,000 | $0.35 per 1,000 |

Bronze and Silver pay between the two. Free: the run start, error rows, empty searches, jobs found twice, every filter, the salary summary. Set a **max total charge** and the run stops cleanly when it is reached.

Worked example: 1,000 jobs with descriptions = $0.50 on the Free plan.

## What it can't do

- One search pages through at most 10,000 jobs (a Jobbörse limit). Split bigger pulls by location, keyword or occupation field.
- The Jobbörse home-office filter returns 0 jobs on its own (Dec 2026), so it is not offered; each row has a `homeOffice` flag, set on few ads.
- No contact person, open positions, industry or qualifications fields: the current API does not give them. Emails, phones, languages and driving licence come from the ad text, so they are only as complete as the ad.
- Salary only when the employer states it, in the salary field or the text (49% of 95 Tischler jobs, 83% of 500 Lagerhelfer jobs).
- The Jobbörse's "published within" filter lets older ads through: we drop those rows (free), so a 3-day search returns fewer jobs than its Jobbörse total.
- Depends on the public jobsuche API and its client key. If the Bundesagentur changes it, runs fail until we update; failed rows are free.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/arbeitsagentur-jobs-scraper](https://apify.com/benchmarked/arbeitsagentur-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
