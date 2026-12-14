# Google Jobs Scraper: Direct Apply Links, Salary, Monitor

<p><a href="https://apify.com/benchmarked/google-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-jobs-scraper-light.png" alt="Google Jobs Scraper: Direct Apply Links, Salary, Monitor on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Jobs listings for recruiters, job boards and market researchers: many keywords across many cities in one run, the full description, pay as Google shows it, a direct apply link on every job, and a monitor mode that returns only jobs you have not seen. 0.49 $ per 1,000 unique jobs, no start fee (monitor mode adds 0.004 $ per search checked; the two company add-ons are optional and priced below). No login, no cookies, no Google account.

**Run it on Apify: [benchmarked/google-jobs-scraper](https://apify.com/benchmarked/google-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "eMuRAa47p2zi03A8AAAAAA==",
  "googleJobsUrl": "https://www.google.com/search?ibp=htl;jobs&q=Krankenpfleger+Jobs+in+Berlin&htidocid=eMuRAa47p2zi03A8AAAAAA%3D%3D&hl=de-DE",
  "position": 1,
  "scrapedAt": "2026-12-14T20:27:09.725698+00:00",
  "title": "Gesundheits- & Krankenpfleger (m/w/d) in Berlin – Direktvermittlung",
  "employmentType": "Full-time",
  "employmentTypes": [
    "Full-time",
    "Part-time"
  ],
  "scheduleType": "Full-time",
  "company": "biac Personalservice GmbH NL Medizin/ Soziales",
  "companyLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAEUIspYj2g2TrqINNnOhsrRiiVIBoWbfkvLZA&s=0",
  "location": "Berlin",
  "city": "Berlin",
  "country": "DE",
  "latitude": 52.524,
  "longitude": 13.411,
  "coordinatesPrecision": "city",
  "postedAgo": "vor 5 Tagen",
  "postedAt": "2026-12-09T20:27:09.725698+00:00",
  "postedAtEstimated": true,
  "postedDaysAgo": 5,
  "postedHoursAgo": 120,
  "salaryDisclosed": false,
  "descriptionIsPreview": true,
  "description": "Gesundheits- & Krankenpfleger (m/w/d) in Berlin – Direktvermittlung\n\nStandort: Berlin\nAnstellungsart(en): Teilzeit, Vollzeit\n\nbiac Medizin & Soziales – miteinander. nebeneinander. füreinander.\n\nWieder einspringen statt abschalten?\nBereit fü…",
  "extensions": [
    "vor 5 Tagen",
    "Vollzeit und Teilzeit"
  ],
  "applyOptions": [
    {
      "publisher": "Bundesagentur Für Arbeit",
      "url": "https://www.arbeitsagentur.de/jobsuche/jobdetail/17803-GHV3331O3AR0POXZ-S?utm_medium=organic",
      "isDirect": true
    },
    {
      "publisher": "Jooble",
      "url": "https://de.jooble.org/jdp/515964174301289404/Gesundheits+-%26-Krankenpfleger-Operationsdienst-(m%2Fw%2Fd)-in-Berlin-Berlin?utm_medium=organic",
      "isDirect": true
    },
    {
      "publisher": "Adzuna.de",
      "url": "https://www.adzuna.de/details/5802926284?utm_medium=organic",
      "isDirect": false
    }
  ],
  "applyUrl": "https://www.arbeitsagentur.de/jobsuche/jobdetail/17803-GHV3331O3AR0POXZ-S?utm_medium=organic",
  "applyLinkCount": 8,
  "via": "Bundesagentur Für Arbeit",
  "searchQuery": "Krankenpfleger",
  "searchLocation": "Berlin",
  "language": "de",
  "googleDomain": "google.com",
  "matchedQuery": "Krankenpfleger",
  "keywordMatchScore": 100
}
```

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-jobs-scraper](https://apify.com/benchmarked/google-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
