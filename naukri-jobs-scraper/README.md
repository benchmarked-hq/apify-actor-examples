# Naukri Jobs Scraper: New Jobs Only + Salary Stats

<p><a href="https://apify.com/benchmarked/naukri-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-naukri-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-naukri-jobs-scraper-light.png" alt="Naukri Jobs Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Job listings from Naukri.com (India) with title, company, AmbitionBox rating, salary in INR, experience, skills, work mode and apply link, for recruiters, HR-tech products and salary researchers: $0.30 per 1,000 jobs, against $0.40 for the most used alternative, with no start fee.

[![Naukri Jobs Scraper: New Jobs Only + Salary Stats: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-naukri.png?signature=HkZcBSGECSkMNXyYQvcm&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/naukri-jobs-scraper](https://apify.com/benchmarked/naukri-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~naukri-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "300826005147",
  "title": "Java Developer",
  "companyName": "Infosys",
  "companyId": "410527",
  "companyRating": 3.5,
  "companyReviewsCount": 55986,
  "companyReviewsUrl": "https://www.ambitionbox.com/reviews/infosys-reviews?utm_campaign=srp_ratings&utm_medium=desktop&utm_source=naukri",
  "companyLogo": "https://img.naukimg.com/logo_images/groups/v1/13832.gif",
  "locations": [
    "Hyderabad",
    "Bengaluru",
    "Delhi / NCR"
  ],
  "workMode": null,
  "experienceText": "8-13 Yrs",
  "experienceMin": 8,
  "experienceMax": 13,
  "salaryText": "Not disclosed",
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": "INR",
  "salaryDisclosed": false,
  "salaryVariablePct": null,
  "skills": [
    "Java",
    "Spring Boot",
    "Microservices"
  ],
  "descriptionSnippet": ". We are seeking a motivated Java Developer with 5-11 years of experience in designing,developing,and maintaining Java-based applications\nThe candidate should have strong knowledge of Core Java,object-oriented programming concepts,and web a…",
  "postedAt": "2026-12-10T08:01:33.719Z",
  "postedTimestamp": 1796889693719,
  "postedLabel": "Today",
  "jobUrl": "https://www.naukri.com/job-listings-java-developer-infosys-hyderabad-bengaluru-delhi-ncr-8-to-13-years-300826005147",
  "applyType": "naukri",
  "applyUrl": null,
  "walkIn": false,
  "walkInDetails": null,
  "openings": 30,
  "roleCategoryId": "1028",
  "roleCategory": "Software Development",
  "companyGroupId": "13832",
  "companyPageUrl": "https://www.naukri.com/infosys-jobs-careers-11244",
  "consultantJob": false,
  "hiringFor": null,
  "tags": [
    "women"
  ],
  "source": "jp",
  "searchKeyword": "java developer",
  "searchLocation": null,
  "scrapedAt": "2026-12-10T17:18:22.366Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.30 | none | new (test: 100%) |
| Most used alternative | $0.40 + $0.001 start | $0.001 | 99.9% |
| 2nd most used alternative | $1.50 + $0.001 start | $0.001 | 99.4% |
| 3rd most used alternative | $0.39 + $0.001 start | $0.001 | 99.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Job | $0.30 per 1,000 ($0.0003 each) | Each job saved to the dataset |
| Job details | $0.50 per 1,000 ($0.0005 each) | Only with Full job details on, only when the job page loaded |
| Run start | free | |

Total per 1,000 jobs on the Free plan: $0.30 without full details and $0.80 with full details, nothing else.

Bronze, Silver and Gold pay less: on Gold, $0.22 per 1,000 jobs and $0.35 per 1,000 details. Not charged: empty searches, wrong inputs, duplicates, jobs dropped by "Posted within", jobs already seen in Only new mode, failed job pages.

## What it can't do

- **Many jobs hide the salary:** 259 of 700 showed one on 4 Dec (18% of Java developer, 84% of sales executive jobs).
- **Pasted URLs follow Naukri's date rule** ("Last 3 days" = up to 3 days 23 hours). The **Posted within** field is strict (N × 24 hours), so it can return fewer jobs than Naukri counts.
- **Naukri's firewall sometimes blocks one Apify IP** (1 of 14 test runs). The scraper then retries through Apify's datacenter proxy (100 of 100 jobs through it in our test).
- **A few thousand jobs per search at most** (tested to 3,000). For more, split by city, experience or salary.
- **Access key.** Naukri wants a signed key per search. A swapped key is read from the site by itself (tested 4 Dec: fixed in 9 s); a new way of building it stops runs until we fix it by hand.
- Rare or misspelled keywords still return Naukri's closest matches, like the website.
- Only naukri.com (India), not NaukriGulf. No candidate profiles.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/naukri-jobs-scraper](https://apify.com/benchmarked/naukri-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
