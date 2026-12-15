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
  "jobId": "eTGwPAYL7EpVF5gxAAAAAA==",
  "googleJobsUrl": "https://www.google.com/search?ibp=htl;jobs&q=nurse+jobs+in+Chicago&htidocid=eTGwPAYL7EpVF5gxAAAAAA%3D%3D&hl=en-US",
  "position": 1,
  "scrapedAt": "2026-12-15T10:26:59.347847+00:00",
  "title": "Registered Nurse - Plastic Surgery, BSN OR RN LICENSE REQUIRED",
  "employmentType": "Full-time",
  "employmentTypes": [
    "Full-time"
  ],
  "scheduleType": "Full-time",
  "isRemote": false,
  "workArrangement": "on-site",
  "company": "TLKM Plastic Surgery, LLC",
  "location": "Chicago, IL",
  "city": "Chicago",
  "state": "IL",
  "country": "US",
  "latitude": 41.85,
  "longitude": -87.65,
  "coordinatesPrecision": "city",
  "postedAgo": "13 hours ago",
  "postedAt": "2026-12-14T21:26:59.347847+00:00",
  "postedAtEstimated": true,
  "postedDaysAgo": 0,
  "postedHoursAgo": 13,
  "salaryText": "$1,440–$2,227 a week",
  "salaryMin": 1440,
  "salaryMax": 2227,
  "salaryCurrency": "USD",
  "salaryPeriod": "week",
  "salaryYearlyMin": 74880,
  "salaryYearlyMax": 115804,
  "salaryDisclosed": true,
  "salarySource": "google",
  "descriptionIsPreview": false,
  "description": "A renowned plastic surgery practice in the heart of Michigan Ave. in downtown Chicago is looking for an experienced nurse to work in a beautiful office setting. Any experience with plastic surgery or related surgical sub-specialties is pref…",
  "highlights": {
    "qualifications": [
      "A commitment to patient care, willingness to work well as a team, and an energetic and positive attitude is a must",
      "Great communication skills with a warm and friendly demeanor that inspires trust",
      "Excellent interpersonal skills both verbal and written"
    ],
    "benefits": [
      "We offer a competitive salary commensurate with experience",
      "Medical and Dental Insurance",
      "401K"
    ],
    "responsibilities": [
      "Daily tasks would include patient care, in-office procedure preparation and assistance, pre-operative visits and post-operative checks, management of office medical supplies, 2D and 3D photography, and developing a warm rapport with patient…",
      "Provide essential patient pre- and post-operative education",
      "Handle phone follow-ups and answering complicated or unique patient questions or problems"
    ]
  },
  "benefitTags": [
    "Dental insurance",
    "Health insurance",
    "Paid time off"
  ],
  "extensions": [
    "13 hours ago",
    "1,440–2,227 a week",
    "Full-time"
  ],
  "applyOptions": [
    {
      "publisher": "Indeed",
      "url": "https://www.indeed.com/viewjob?jk=c8a745f1a55a9cf6&utm_medium=organic",
      "isDirect": true
    },
    {
      "publisher": "Jooble",
      "url": "https://jooble.org/rjdp/2363160480790296799?utm_medium=organic",
      "isDirect": false
    },
    {
      "publisher": "SimplyHired",
      "url": "https://www.simplyhired.com/job/PmWuX_-isqFCHQ32f9FI9-niWK0AkyhV4GdsgJSH7GQZT_5wgO4PEg?utm_medium=organic",
      "isDirect": false
    }
  ],
  "applyUrl": "https://www.indeed.com/viewjob?jk=c8a745f1a55a9cf6&utm_medium=organic",
  "applyLinkCount": 5,
  "via": "Indeed",
  "searchQuery": "nurse",
  "searchLocation": "Chicago",
  "language": "en",
  "googleDomain": "google.com",
  "matchedQuery": "nurse",
  "keywordMatchScore": 100
}
```

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-jobs-scraper](https://apify.com/benchmarked/google-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
