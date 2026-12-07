# Chrome Web Store Scraper: Extensions, Reviews, Changes

<p><a href="https://apify.com/benchmarked/chrome-web-store-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-chrome-web-store-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-chrome-web-store-scraper-light.png" alt="Chrome Web Store Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Chrome Web Store extensions by keyword, category or URL, with full details on every row: users, rating, version, last update, developer email, permissions and optional latest reviews, for 0.80 $ per 1,000 extensions. That is 33% under the listing price of the most used alternative on the Store (1.20 $), with no start fee.

**Run it on Apify: [benchmarked/chrome-web-store-scraper](https://apify.com/benchmarked/chrome-web-store-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~chrome-web-store-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "id": "gphandlahdpffmccakmbngmbjnjiiahp",
  "name": "PDF Editor for Chrome:Edit, Fill, Sign, Print",
  "url": "https://chromewebstore.google.com/detail/pdf-editor-for-chrome-edit-fill-sign-pri/gphandlahdpffmccakmbngmbjnjiiahp",
  "users": 200000,
  "rating": 1.46,
  "ratingCount": 802,
  "shortDescription": "Edit, e-sign, print or fax PDFs directly from search engine results and webpages with the pdfFiller extension.",
  "website": "http://pdffiller.com/",
  "establishedPublisher": true,
  "featured": false,
  "category": "productivity/workflow",
  "categoryGroup": "productivity",
  "createdAt": "2014-07-15T21:22:09Z",
  "manifestVersion": 3,
  "permissions": [
    "storage"
  ],
  "hostPermissions": [
    "*://*/*"
  ],
  "optionalPermissions": [],
  "iconUrl": "https://lh3.googleusercontent.com/4NNfIy0U1Dty28ioDTfT819kznE2NQcM8R8id0LChCOC-o77x7jFX-Q_SwuUucCjxIC13X8CGNQSdHWx-7WXt2FvrZ8",
  "version": "0.5.8",
  "lastUpdated": "2026-10-21T05:16:39Z",
  "size": "1.87MiB",
  "languages": [
    "English"
  ],
  "description": "Create, edit, and manage PDFs for free with a 30-day trial at pdffiller.com or add the pdfFiller extension to Chrome!\n\nFind the PDF form or document you need in Google Chrome and instantly edit, annotate, sign, and share it online with the…",
  "developer": {
    "name": "PDFfiller, Inc.",
    "legalName": null,
    "email": "<hidden in this sample>",
    "phone": null,
    "address": null,
    "trader": false,
    "publisherId": "ubbffad9a427b30fbd7019407cce7dec3",
    "publisherUrl": "https://chromewebstore.google.com/publisher/pdffiller-inc/ubbffad9a427b30fbd7019407cce7dec3",
    "website": "http://pdffiller.com/",
    "contactName": null,
    "dunsNumber": null
  },
  "supportUrl": "https://www.pdffiller.com/en/support.htm",
  "privacyPolicyUrl": "https://www.pdffiller.com/en/privacy_policy",
  "media": [
    "https://lh3.googleusercontent.com/yU-1kdAfavMdtWVPzCqVn2p0Msa394RSjMLsC394mIhpR4ZI93EYEKJzP3_mC9eF1CXXn91TJQsx8smlEjIZ191PRco",
    "https://lh3.googleusercontent.com/NARepHSZdGGa-VH7qXJZBf6FnHnAEOaaKr8fhHf9eXo5KGgwpBEA2mnSIc3AOLDE0UhzZZGtfWxQe3oklP_ZxmLbzJ8",
    "https://lh3.googleusercontent.com/1hgn2bVjP3a8MvzrEoTBenRsHF71qsabZLipeaU0Y_yF_PrWmZ-9OU47dPv6htUI6UsXxbv2ecutmhN0yK2GW5X6"
  ],
  "screenshots": [
    "https://lh3.googleusercontent.com/yU-1kdAfavMdtWVPzCqVn2p0Msa394RSjMLsC394mIhpR4ZI93EYEKJzP3_mC9eF1CXXn91TJQsx8smlEjIZ191PRco",
    "https://lh3.googleusercontent.com/NARepHSZdGGa-VH7qXJZBf6FnHnAEOaaKr8fhHf9eXo5KGgwpBEA2mnSIc3AOLDE0UhzZZGtfWxQe3oklP_ZxmLbzJ8",
    "https://lh3.googleusercontent.com/1hgn2bVjP3a8MvzrEoTBenRsHF71qsabZLipeaU0Y_yF_PrWmZ-9OU47dPv6htUI6UsXxbv2ecutmhN0yK2GW5X6"
  ],
  "promoVideo": null,
  "languageCodes": [
    "en"
  ],
  "minChromeVersion": "88",
  "dataCollected": [],
  "relatedExtensionIds": [
    "ggacghlcchiiejclfdajbpkbjfgjhfol",
    "hfclpkkbpndfhcoabboelmfipnamahma",
    "danljjhmjagcpepjgboijniakfmkmbjp"
  ],
  "source": "search: pdf editor",
  "scrapedAt": "2026-12-07T08:06:56Z"
}
```

## Measured

| Date | Inputs | Success | Results | Run time | Time per 100 |
|---|---|---|---|---|---|
| 3 Dec 2026 | 63 (57 real, 6 wrong or removed on purpose) | 57 of 57 real inputs (100%) | 1,571 rows (1,565 extensions, 6 free error rows, 1,423 reviews) | 4 runs, 262 s in total | 12–20 s (4.5 s for the default 20) |
| 4 Dec 2026 | 21 runs: searches, a 500-item category, 30 mixed links, 500 reviews, German, only-new | 21 of 21 runs | 1,043 extensions in the 3 big runs, 500 of 500 reviews asked | 108 s for the 3 big runs | 9.4–12.4 s |

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | 0.80 $ (full details) | none | new (test: 57 of 57 inputs) |
| Most used alternative | 1.20 $ | 0.001 $ | 99.6% |
| 2nd most used alternative | 1.06 $ | 0.005 $ | 99.4% |
| 3rd most used alternative | n/a (no pricing set, you pay compute) | none | 25.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | Per 1,000 |
|---|---|---|
| Extension (full details) | 0.0008 $ | 0.80 $ |
| Review (only with "Include latest reviews") | 0.00008 $ | 0.08 $ |

Bronze, Silver and Gold plans pay less (Gold: 0.50 $ per 1,000 extensions, 0.05 $ per 1,000 reviews). Free: error rows (wrong URL, removed or unknown extension, the Store did not answer), searches or categories with no results, duplicates across your inputs, and there is no start fee.
Example: 1,000 extensions with 10 reviews each = 0.80 $ + 0.80 $ = 1.60 $; without reviews 0.80 $.

## What it can't do

- The theme gallery (`themes`) returned only 24 themes in our test; extension categories and searches page on (200 per input tested).
- A search ends where the Store ends it: "vpn" stops at 269–274 results even when you ask for 1,000 (the run log says so); a category went to 500 of 500.
- `users` is the Store's rounded count (e.g. 353,000,000), not an exact number.
- Reviews follow the Store language you pick: in a German run all 192 reviews were German, so fewer come back than in English.
- `dataCollected` is the developer's own declaration; the Store does not check it for you.
- No install counts over time, no ranking history: run it on a schedule and compare.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/chrome-web-store-scraper](https://apify.com/benchmarked/chrome-web-store-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
