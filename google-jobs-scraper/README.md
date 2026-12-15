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
  "jobId": "4aGEtHsLfdipVw42AAAAAA==",
  "googleJobsUrl": "https://www.google.com/search?ibp=htl;jobs&q=nurse+jobs+in+Chicago&htidocid=4aGEtHsLfdipVw42AAAAAA%3D%3D&hl=en-US",
  "position": 1,
  "scrapedAt": "2026-12-15T19:25:02.367117+00:00",
  "title": "RN (Registered Nurse)",
  "employmentType": "Full-time",
  "employmentTypes": [
    "Full-time"
  ],
  "scheduleType": "Full-time",
  "degreeRequirement": "none",
  "experienceLevel": "entry",
  "yearsExperienceMin": 1,
  "company": "Continental Nursing & Rehabilitation Center",
  "companyLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF88qOaEURr5S0EJCSnbcR8ulrU2Rv6PH4QyAR&s=0",
  "location": "Chicago, IL",
  "city": "Chicago",
  "state": "IL",
  "country": "US",
  "latitude": 41.85,
  "longitude": -87.65,
  "coordinatesPrecision": "city",
  "postedAgo": "5 hours ago",
  "postedAt": "2026-12-15T14:25:02.367117+00:00",
  "postedAtEstimated": true,
  "postedDaysAgo": 0,
  "postedHoursAgo": 5,
  "salaryDisclosed": false,
  "descriptionIsPreview": false,
  "description": "Registered Nurse (RN)\n\nNow Hiring - RN (Registered Nurse) to join our TEAM!!!\n\nAt Continental Nursing & Rehabilitation Center, you will find compassionate and caring staff dedicated to providing exceptional care while promoting independence…",
  "highlights": {
    "qualifications": [
      "Graduate from an accredited nursing program; minimum of 1 year of previous long-term care experience; or an equivalent combination of education and experience",
      "Must be licensed in the state as a Registered Nurse (RN)"
    ],
    "responsibilities": [
      "The primary purpose of the Registered Nurse (RN) is to provide direct and individualized nursing care to residents",
      "The Registered Nurse (RN) will work as part of the nursing team to assess resident needs, plan and modify care and implement interventions",
      "REGISTERED NURSE (RN) ESSENTIAL JOB FUNCTIONS include the following"
    ]
  },
  "extensions": [
    "5 hours ago",
    "Full-time",
    "No Degree Mentioned"
  ],
  "applyOptions": [
    {
      "publisher": "Indeed",
      "url": "https://www.indeed.com/viewjob?jk=e806e3ef51ab6840&utm_medium=organic",
      "isDirect": true
    },
    {
      "publisher": "ZipRecruiter",
      "url": "https://www.ziprecruiter.com/c/Continental-Nursing-&-Rehabilitation-Center/Job/RN-(Registered-Nurse)/-in-Chicago,IL?jid=bef51a18b43c4d79&utm_medium=organic",
      "isDirect": true
    },
    {
      "publisher": "SimplyHired",
      "url": "https://www.simplyhired.com/job/pTVdUXa0gPuAKPfpjtbyEBHdeTb3yMLHrspF8jhyD5K0If344MJlGg?utm_medium=organic",
      "isDirect": false
    }
  ],
  "applyUrl": "https://www.indeed.com/viewjob?jk=e806e3ef51ab6840&utm_medium=organic",
  "applyLinkCount": 4,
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
