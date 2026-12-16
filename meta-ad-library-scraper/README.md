# Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach

<p><a href="https://apify.com/benchmarked/meta-ad-library-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-light.png" alt="Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach on Apify: price against the most used alternative" width="920"></picture></a></p>

Facebook and Instagram ads of any advertiser or keyword from the public Meta Ad Library, with ad text, link, button, images, videos, dates and, on request, EU / UK reach by country, age and gender, for marketers and agencies watching competitors: $0.50 per 1,000 ads, against $5.80 for the most used alternative, with no start fee.

[![Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-meta-ad-library.png?signature=UDObb1nepMnZXQ7tw8PO&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~meta-ad-library-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "adArchiveId": "961697016789294",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=961697016789294",
  "pageId": "15087023444",
  "pageName": "Nike",
  "pageProfileUrl": "<hidden in this sample>",
  "pageProfilePictureUrl": "<hidden in this sample>",
  "pageLikeCount": 39482149,
  "pageCategories": [
    "Sportswear"
  ],
  "isActive": true,
  "startDate": "2026-11-18",
  "endDate": "2026-12-16",
  "daysRunning": 29,
  "publisherPlatforms": [
    "facebook",
    "instagram"
  ],
  "displayFormat": "DPA",
  "body": "Ball’s in your court. Get the gear that never misses.",
  "title": "Nike Air Monarch IV",
  "linkDescription": null,
  "caption": "NIKE.COM",
  "linkUrl": "https://www.nike.com/",
  "ctaText": "Shop now",
  "ctaType": "SHOP_NOW",
  "imageUrls": [
    "https://scontent.fbog2-4.fna.fbcdn.net/v/t39.35426-6/914558048_1569130598568838_1337012382391495723_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=FWS_2bgQyssQ7kNvwEVf-Dk&_nc_oc=AdpB4sC2jnSGpGt-Lqm9tMAZXehacbKexb…",
    "https://scontent.fbog2-4.fna.fbcdn.net/v/t39.35426-6/911398178_1679322707146705_1917290115815937462_n.jpg?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=6dcGp2Yx8hEQ7kNvwHoEV5S&_nc_oc=AdrnqNyyCsJpY-mEvFxGE4icRulwz82jAo…",
    "https://scontent.fbog2-3.fna.fbcdn.net/v/t39.35426-6/911726912_1714034610281044_3481714651830247791_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=dmIP1lcgg6UQ7kNvwEkOhIR&_nc_oc=Adqd4nfd-TJl23LTQHYZHwDD00tmyBwa-W…"
  ],
  "videoUrls": [],
  "videoPreviewImageUrls": [],
  "cards": [
    {
      "title": "Nike Air Monarch IV",
      "body": "Ball’s in your court. Get the gear that never misses.",
      "linkUrl": "https://www.nike.com/t/air-monarch-iv-mens-workout-shoes-extra-wide-p8qNlT/416355-001?dplnk=member",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.fbog2-4.fna.fbcdn.net/v/t39.35426-6/914558048_1569130598568838_1337012382391495723_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=FWS_2bgQyssQ7kNvwEVf-Dk&_nc_oc=AdpB4sC2jnSGpGt-Lqm9tMAZXehacbKexb…",
      "videoUrl": null
    },
    {
      "title": "Nike Air Monarch IV",
      "body": "Ball’s in your court. Get the gear that never misses.",
      "linkUrl": "https://www.nike.com/t/air-monarch-iv-mens-workout-shoes-extra-wide-p8qNlT/416355-101?dplnk=member",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.fbog2-4.fna.fbcdn.net/v/t39.35426-6/911398178_1679322707146705_1917290115815937462_n.jpg?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=6dcGp2Yx8hEQ7kNvwHoEV5S&_nc_oc=AdrnqNyyCsJpY-mEvFxGE4icRulwz82jAo…",
      "videoUrl": null
    },
    {
      "title": "Nike Air Monarch IV",
      "body": "Ball’s in your court. Get the gear that never misses.",
      "linkUrl": "https://www.nike.com/t/air-monarch-iv-mens-workout-shoes-extra-wide-p8qNlT/416355-102?dplnk=member",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.fbog2-3.fna.fbcdn.net/v/t39.35426-6/911726912_1714034610281044_3481714651830247791_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=dmIP1lcgg6UQ7kNvwEkOhIR&_nc_oc=Adqd4nfd-TJl23LTQHYZHwDD00tmyBwa-W…",
      "videoUrl": null
    }
  ],
  "variantCount": 1,
  "collationId": null,
  "containsAiMedia": false,
  "byline": null,
  "spend": null,
  "currency": null,
  "impressionsText": null,
  "reachEstimate": null,
  "targetedOrReachedCountries": [],
  "query": "nike",
  "queryType": "name",
  "country": "US",
  "scrapedAt": "2026-12-16T16:20:06+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | $0 | new (tests: 2 of 2 graded runs) |
| Most used alternative | $5.80 | $0 | 98.8% |
| 2nd most used alternative | $0.75 | $0.00005 | 99.8% |
| 3rd most used alternative | $0.50 | $0.005 | not shown |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Ad | $0.50 | Each ad saved |
| EU / UK reach | +$0.50 | Only for ads where the library shows EU / UK reach (`includeEuDetails` on) |

Free: the run start, failed searches when the run also returns ads, ads outside your start-date range, ads without EU data. A run that finds nothing at all because of the input (only pages not found, searches with 0 ads, no ad in your date range) returns one summary row (`type: "empty"`, with `input` and `reason`), charged as one ad ($0.0005). A run blocked on our side costs $0.

Example: 1,000 ads = $0.50. 1,000 ads shown in the EU, with reach = $1.00.

At your max charge the run stops exactly there: the EU / UK reach fee is only charged for ads that were really saved.

## What it can't do

- **Spend and impressions of normal ads.** Meta publishes them only for political and social-issue ads.
- **EU reach outside the EU and UK.** Ads shown only in other countries have no reach data (not charged).
- **Exact page names every time.** A name or page URL is matched through the Ad Library's own page search to the verified page that carries the name; a brand with several country pages may match one of them, and a brand whose page is called something else (WW is "WeightWatchers" on Facebook) is not found by the old name. Use the page ID or an Ad Library URL to be exact.
- **Newest first across everything.** Newest first sorts the ads collected for each search. When an advertiser has more ads than your max, the library decides which ones come first; raise the max to cover them all.
- **Very large runs.** In our test Meta started answering searches with 0 ads after a very large number of quick requests. The actor stops with a clear error when that happens (never a silent 0).
- **Format changes.** Meta can change its Ad Library; searches would then fail with an error until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
