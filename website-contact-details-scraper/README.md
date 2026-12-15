# Website Contact Details Scraper: Emails, Phones, Socials

<p><a href="https://apify.com/benchmarked/website-contact-details-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-website-contact-details-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-website-contact-details-scraper-light.png" alt="Website Contact Details Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Paste a list of websites and get one row per site with its emails, phones, social profiles, contact page and address, for sales teams, agencies and researchers: $0.70 per 1,000 sites where contacts are found, against $1.00 for the most used alternative that also charges per site (the most used one overall charges per page: $2.00 per 1,000 pages). Failed sites are free when the run also returns data, and there is no start fee.

[![Website Contact Details Scraper: Emails, Phones, Socials: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-contact-details.png?signature=1jRZ49sO69DC5QZBTmu7c&v=4)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/website-contact-details-scraper](https://apify.com/benchmarked/website-contact-details-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~website-contact-details-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "input": "basecamp.com",
  "website": "https://basecamp.com/",
  "domain": "basecamp.com",
  "companyName": "Basecamp",
  "status": "contacts-found",
  "email": "<hidden in this sample>",
  "phone": null,
  "contactPageUrl": null,
  "contactFormFound": false,
  "address": null,
  "emails": [
    "<hidden in this sample>",
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "emailsDetailed": [
    {
      "email": "<hidden in this sample>",
      "sourceUrl": "https://basecamp.com/",
      "type": "personal",
      "sameDomain": true
    },
    {
      "email": "<hidden in this sample>",
      "sourceUrl": "https://basecamp.com/",
      "type": "personal",
      "sameDomain": false
    },
    {
      "email": "<hidden in this sample>",
      "sourceUrl": "https://37signals.com/policies/privacy",
      "type": "role",
      "sameDomain": false
    }
  ],
  "phones": [],
  "linkedin": [],
  "facebook": [],
  "instagram": [],
  "twitter": [],
  "youtube": [],
  "tiktok": [],
  "pinterest": [],
  "github": [],
  "whatsapp": [],
  "telegram": [],
  "discord": [],
  "siteTitle": "Basecamp",
  "metaDescription": "Trusted by millions, Basecamp puts everything you need to get work done in one place. It’s the calm, organized way to manage projects, work with clients, and communicate company-wide.",
  "language": "en",
  "sources": {
    "jason@basecamp.com": "https://basecamp.com/",
    "julie.young@hey.com": "https://basecamp.com/",
    "privacy@37signals.com": "https://37signals.com/policies/privacy"
  },
  "pagesCrawled": 6,
  "crawlSeconds": 1,
  "error": null,
  "fetchedVia": "direct"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.70 | none | new (test: 1 of 1 run) |
| Most used alternative (charging per site) | $1.00 | $0.00005 | 99.3% |
| Most used overall (charges per page) | $2.00 per 1,000 pages | none | 98.0% |
| 3rd most used alternative | $0.90 | $0.03325 | 98.6% |

Source: Apify Store public data, read 13 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Site with contacts | $0.70 ($0.0007 each) | At least one email, phone or social profile found |

Bronze, Silver and Gold plans pay less: on Gold it is $0.45 per 1,000 sites.

Free when the run also returns data: sites with nothing found, failed sites (403, timeout, dead domain), invalid input, duplicates. A run that finds nothing at all because of the input returns one summary row charged as one site with contacts ($0.0007); a run with a failed site and no contacts anywhere costs $0. No charge per page and no start fee.

Worked example: 1,000 sites submitted with 82% having contacts = 820 charged = about $0.57.

## What it can't do

- About 10% of sites in our tests (mostly big online shops) block Apify servers with HTTP 403 or 429, and which ones changes from run to run.
- Many businesses publish only a contact form, no email. Of 99 test sites, 9 that opened fine still had no email anywhere we could read (2 of them were bot-check or JavaScript-only pages): `contactFormFound` tells you a form exists.
- Pages built only with JavaScript give few or no contacts.
- Phone numbers in national format without a "Phone" or "Tel" label are hidden by default to avoid junk (`includeUncertainPhones` turns them on).
- It respects robots.txt by default, so some contact pages may be skipped.
- It does not verify or guess emails, or search outside the website you give.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/website-contact-details-scraper](https://apify.com/benchmarked/website-contact-details-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
