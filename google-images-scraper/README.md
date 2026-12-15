# Google Images Scraper: Full-Size Image URLs

<p><a href="https://apify.com/benchmarked/google-images-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-images-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-images-scraper-light.png" alt="Google Images Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Google Images results for any search term, with the full-size image URL, width and height, source page, site and title, and Google's own size, color, type, time and license filters, for dataset builders, brand teams and SEO analysts: $0.40 per 1,000 images plus $0.005 per results page (about $0.45 per 1,000 at 100 per search), against $3.50 for the most used alternative, with no start fee.

[![Google Images Scraper: Full-Size Image URLs: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-images.png?signature=1cauJcRJ8AJBxS1BbinwQ&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-images-scraper](https://apify.com/benchmarked/google-images-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-images-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "query": "red fox",
  "position": 1,
  "title": "Species Spotlight - Red Fox (U.S. National Park Service)",
  "imageUrl": "https://www.nps.gov/articles/images/red-fox_Ed-Sharron-copy.jpg",
  "imageWidth": 582,
  "imageHeight": 605,
  "thumbnailUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBZuN_zTO6CR1z57yMEY69BA14kIfrWCH3qnrqAv_XSw&s=10",
  "thumbnailWidth": 438,
  "thumbnailHeight": 456,
  "sourcePageUrl": "https://www.nps.gov/articles/species-spotlight-red-fox.htm",
  "sourceDomain": "www.nps.gov",
  "sourceName": "National Park Service",
  "fileSize": "212KB",
  "dominantColor": "rgb(144,80,29)",
  "credit": "Ed Sharron",
  "imageId": "ELtbArEhSxawjM",
  "imageFormat": "jpg",
  "isProduct": false,
  "licenseUrl": null,
  "licenseAcquireUrl": null,
  "copyrightNotice": null,
  "relatedQuery": null,
  "fromRelatedSearch": false,
  "duplicateOfQuery": null,
  "page": 1,
  "searchUrl": "https://www.google.com/search?q=red+fox&tbm=isch&hl=en&gl=us",
  "scrapedAt": "2026-12-15T19:16:54Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.40 (+ $0.005 per page) | none | new (test: 100% of 28 terms) |
| Most used alternative | $3.50 | $0.00005 | 97.6% |
| 2nd most used alternative | $0.10 | $0.00001 | 95.3% |
| 3rd most used alternative | $2.00 | none | 100.0% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. Alternative prices are as listed; we did not add any page or proxy fee to them.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Image | $0.40 per 1,000 ($0.0004 each) | Each image row returned |
| Search page | $0.005 | Each Google results page that gave you at least one new image (up to ~100 images) |

Bronze, Silver and Gold plans pay less: Gold is $0.28 per 1,000 images. Free: rows with an error when the run also returns data, runs blocked on our side, all filters. A run that finds nothing at all because of the input returns one `type: "empty"` summary row, charged as one image ($0.0004).

With a max charge set, the page fee is taken only after a page's images are saved, so you never pay a page fee for a page that gave you no image.

Example: 1 term x 100 images = $0.045. 10 terms x 50 images = $0.25.

## What it can't do

- Google shows about 100 images per search. Above 100, the actor adds images from Google's own related searches (for "mountain lake": "mountain lake wallpaper"). They are close to your term but not the same search; `relatedQuery` marks them. A term with few related searches can return fewer images than you asked for.
- Google's aspect-ratio and "photo / face" type filters are gone from Google Images, so they are not offered.
- Size and time filters are Google's own: with "large", 46 of 50 images were at least 1,024 px wide (smallest 848 px). Google gives no date per image, so the time filter cannot be checked row by row.
- Usage rights come from Google's filter. Check the license on the source page before you reuse an image.
- Titles are page titles. Google does not give the image's alt text in its results.
- Some full-size URLs point to sites that block hotlinking or need a login (Instagram, Facebook).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-images-scraper](https://apify.com/benchmarked/google-images-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
