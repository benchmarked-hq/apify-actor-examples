# LinkedIn Jobs Scraper: Salary + Company Data, No Login

<p><a href="https://apify.com/benchmarked/linkedin-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-linkedin-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-linkedin-jobs-scraper-light.png" alt="LinkedIn Jobs Scraper: Salary + Company Data, No Login on Apify: price against the most used alternative" width="920"></picture></a></p>

LinkedIn jobs with the full description, seniority, employment type, applicants, pay found in the text and optional company details, for recruiters, job boards and market researchers: $0.30 per 1,000 jobs, against $2.00 for the most used alternative, with no start fee. No login, no cookies, no LinkedIn account.

[![LinkedIn Jobs Scraper: Salary + Company Data, No Login: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-linkedin-jobs.png?signature=2pmxdIohvriZiFBOAg6A&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/linkedin-jobs-scraper](https://apify.com/benchmarked/linkedin-jobs-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~linkedin-jobs-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "jobId": "4499443926",
  "title": "Software Engineer, Backend Python",
  "company": "Venmo",
  "companyUrl": "https://www.linkedin.com/company/venmo",
  "companyLogo": "https://media.licdn.com/dms/image/v2/C560BAQFqYO6c_JfA5A/company-logo_100_100/company-logo_100_100/0/1630671648627/venmo_logo?e=2147483647&v=beta&t=Fi0eAWLUnQZSiwbMnfpJ8zsELjGcPFfJpi38G0DEBK8",
  "companyId": "552278",
  "location": "San Jose, CA",
  "city": "San Jose",
  "region": "CA",
  "country": "United States",
  "postedAt": "2026-12-07",
  "postedAtRelative": "1 week ago",
  "salaryText": null,
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "salaryPeriod": null,
  "experienceLevel": "Not Applicable",
  "employmentType": "Full-time",
  "industries": "Financial Services",
  "applicantsCount": 200,
  "applicantsBound": "min",
  "jobClosed": false,
  "repostedFrom": null,
  "alsoPostedIn": [],
  "jobInsights": [],
  "url": "https://www.linkedin.com/jobs/view/software-engineer-backend-python-at-venmo-4499443926",
  "search": "python developer | United States",
  "searchKeywords": "python developer",
  "searchLocation": "United States",
  "slice": null,
  "scrapedAt": "2026-12-15T19:24:43Z",
  "descriptionSalaryText": "$116,500.00 - $173,250.00 Annually",
  "descriptionSalaryMin": 116500,
  "descriptionSalaryMax": 173250,
  "descriptionSalaryCurrency": "USD",
  "descriptionSalaryPeriod": "year",
  "yearsExperienceMin": 1,
  "visaSponsorship": false,
  "remoteMentioned": "hybrid",
  "description": "The Company\nPayPal has been revolutionizing commerce globally for more than 25 years. Creating innovative experiences that make moving money, selling, and shopping simple, personalized, and secure, PayPal empowers consumers and businesses i…"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.30 | none | new (graded tests: 400 of 400 searches) |
| Most used alternative | $2.00 | none | 98.4% |
| 2nd most used alternative | $0.40 + $0.001 start | $0.001 | 97.4% |
| 3rd most used alternative | $0.70 + $0.005 start | $0.005 | 99.2% |

Source: public Apify Store prices and run statistics, read 13 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Bronze | Silver | Gold |
|---|---|---|---|---|
| Job returned, per 1,000 | $0.30 | $0.28 | $0.25 | $0.22 |
| Company details, per 1,000 companies | $0.50 | $0.45 | $0.40 | $0.35 |
| AI enrichment, per 1,000 jobs with a valid result | $1.00 | $1.00 | $1.00 | $1.00 |

Company details are charged once per company per run, only when the option is on and the page was read. Not charged: error rows when the run also returns data, jobs dropped by filters, jobs found twice, jobs already returned in earlier runs (only-new mode), jobs whose details LinkedIn did not return. A run that finds nothing at all because of the input (only empty searches, wrong URLs, nothing new, every job filtered out) returns one summary row with the reason, charged as one job ($0.0003). A run blocked on our side costs $0. The full description is included; turning it or its HTML on or off does not change the price. Example: 1,000 jobs on the Free plan cost $0.30.

## What it can't do

- **No external apply link.** LinkedIn shows it only to signed-in users, and we never sign in. We do not guess whether a job is Easy Apply either.
- **No remote / hybrid field from LinkedIn.** Its public pages do not show it. `remoteMentioned` comes from the description text only.
- **One LinkedIn search shows at most about 1,000 jobs.** When you ask for more, the actor goes past it by itself and returns every job once, but very big searches take time: "software engineer" in the US gave 5,546 jobs in a one-hour run, while LinkedIn showed 11,000+. `COVERAGE` and the status message say when a search may be incomplete.
- **No people data at all:** no poster, recruiter or employees. E-mail addresses inside descriptions are replaced with `[e-mail removed]`.
- LinkedIn's own salary box is rare (about 7% of jobs); the pay we parse from the text depends on the employer writing it.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/linkedin-jobs-scraper](https://apify.com/benchmarked/linkedin-jobs-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
