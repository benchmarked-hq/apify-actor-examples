# Website Contact Details Scraper: Emails, Phones, Socials

<p><a href="https://apify.com/benchmarked/website-contact-details-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-website-contact-details-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-website-contact-details-scraper-light.png" alt="Website Contact Details Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Paste a list of websites and get one row per site with its emails, phones, social profiles, contact page and address, for sales teams, agencies and researchers: $1.50 per 1,000 sites where contacts are found, against $2.00 per 1,000 pages for the most used alternative, which charges per page. Failed sites and sites with nothing found are free, with no start fee.

[![Website Contact Details Scraper: Emails, Phones, Socials: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-contact-details.png?signature=1jRZ49sO69DC5QZBTmu7c&v=2)](https://github.com/benchmarked-hq/scrapeoff)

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
  "input": "https://www.cucs.org/",
  "website": "https://www.cucs.org/",
  "domain": "cucs.org",
  "companyName": "CUCS",
  "status": "contacts-found",
  "email": "<hidden in this sample>",
  "phone": "<hidden in this sample>",
  "contactPageUrl": "https://www.cucs.org/contact/",
  "contactFormFound": true,
  "address": null,
  "emails": [
    "<hidden in this sample>"
  ],
  "emailsDetailed": [
    {
      "email": "<hidden in this sample>",
      "sourceUrl": "https://www.cucs.org/contact/",
      "type": "personal",
      "sameDomain": true
    }
  ],
  "phones": [
    "<hidden in this sample>",
    "<hidden in this sample>"
  ],
  "linkedin": [
    "https://www.linkedin.com/company/spectrumnetworks",
    "https://www.linkedin.com/in/dawn-pinnock-84a893123",
    "https://www.linkedin.com/company/48672"
  ],
  "facebook": [
    "https://www.facebook.com/CUCSnyc"
  ],
  "instagram": [
    "https://www.instagram.com/cucs_nyc"
  ],
  "twitter": [
    "https://x.com/CUCSnyc"
  ],
  "youtube": [],
  "tiktok": [],
  "pinterest": [],
  "github": [],
  "whatsapp": [],
  "telegram": [],
  "discord": [],
  "siteTitle": "Center for Urban Community Services | CUCS",
  "metaDescription": "CUCS provides integrated programs that link housing, health and social services for New York City's most vulnerable people.",
  "language": "en-US",
  "sources": {
    "(212) 801-3300": "https://www.cucs.org/",
    "(212) 635-2191": "https://www.cucs.org/",
    "devcom@cucs.org": "https://www.cucs.org/contact/",
    "https://www.linkedin.com/company/spectrumnetworks": "https://www.cucs.org/",
    "https://www.linkedin.com/in/dawn-pinnock-84a893123": "https://www.cucs.org/",
    "https://www.linkedin.com/company/48672": "https://www.cucs.org/",
    "https://www.facebook.com/CUCSnyc": "https://www.cucs.org/",
    "https://www.instagram.com/cucs_nyc": "https://www.cucs.org/",
    "https://x.com/CUCSnyc": "https://www.cucs.org/"
  },
  "pagesCrawled": 2,
  "crawlSeconds": 0.6,
  "error": null
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $1.50 | none | new (test: 1 of 1 run) |
| Most used alternative | n/a (charges per page) | none | 97.8% |
| 2nd most used alternative | $1.00 | $0.00005 | 99.4% |
| 3rd most used alternative | $0.90 | $0.03325 | 97.7% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Site with contacts | $1.50 ($0.0015 each) | At least one email, phone or social profile found |

Bronze, Silver and Gold plans pay less: on Gold it is $1.00 per 1,000 sites.

Free: sites with nothing found, failed sites (403, timeout, dead domain), invalid input, duplicates. No charge per page and no start fee.

Worked example: 1,000 sites submitted with 82% having contacts = 820 charged = about $1.23.

## What it can't do

- About 10% of sites in our tests (mostly big online shops behind Cloudflare, Akamai or Shopify's bot wall) block Apify servers with HTTP 403 or 429, and which ones changes from run to run. Apify datacenter proxy fixed 2 of 3 sites with 429 and none with 403.
- Many businesses publish only a contact form, no email. Of 99 test sites, 9 that opened fine still had no email anywhere we could read (2 of them were bot-check or JavaScript-only pages): `contactFormFound` tells you a form exists.
- Pages built only with JavaScript give few or no contacts: there is no browser.
- Phone numbers in national format without a "Phone" or "Tel" label are hidden by default to avoid junk (`includeUncertainPhones` turns them on).
- It respects robots.txt by default, so some contact pages may be skipped.
- It does not verify or guess emails, or search outside the website you give.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/website-contact-details-scraper](https://apify.com/benchmarked/website-contact-details-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
