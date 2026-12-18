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
  "adArchiveId": "1093753449889637",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=1093753449889637",
  "pageId": "15087023444",
  "pageName": "Nike",
  "pageProfileUrl": "<hidden in this sample>",
  "pageProfilePictureUrl": "<hidden in this sample>",
  "pageLikeCount": 39473232,
  "pageCategories": [
    "Sportswear"
  ],
  "isActive": true,
  "startDate": "2026-08-31",
  "endDate": "2026-12-18",
  "daysRunning": 110,
  "publisherPlatforms": [
    "facebook",
    "instagram",
    "audience_network"
  ],
  "displayFormat": "DPA",
  "body": "Bring sports more fully into your day with the Nike App.",
  "title": "The Best of Nike - Personalized to You",
  "linkDescription": "Unlock the latest from Nike & Jordan. Shop sneakers & apparel for all athletes.",
  "caption": "play.google.com",
  "linkUrl": "http://play.google.com/store/apps/details?id=com.nike.omega",
  "ctaText": "Install now",
  "ctaType": "INSTALL_MOBILE_APP",
  "imageUrls": [
    "https://scontent-qro3-1.xx.fbcdn.net/v/t39.35426-6/552291476_31527738480203136_1727299533847958683_n.jpg?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=sU4PL3fortEQ7kNvwGpmPz3&_nc_oc=AdpiKNQufE2azzhrqO33sGz6xx8-APmBUji…",
    "https://scontent-qro1-1.xx.fbcdn.net/v/t39.35426-6/553480375_792409036712439_125191449059019409_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=QhFYni5CHU0Q7kNvwEytoW9&_nc_oc=Adq-EkofhTrt8w3mhtw5-gqUWhUWVPVESpQHq5…",
    "https://scontent-qro1-1.xx.fbcdn.net/v/t39.35426-6/554038606_740568282296004_3309299604898446788_n.jpg?_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=062-_CskxYQQ7kNvwERdSu0&_nc_oc=Adq8gzKY8ZqBidL0R3LMLkHZVsPZ7j1cyLw7S…"
  ],
  "videoUrls": [],
  "videoPreviewImageUrls": [],
  "cards": [
    {
      "title": "The Best of Nike - Personalized to You",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/court-legacy-lift-shoes-1zLxsK/DM7590-101",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent-qro3-1.xx.fbcdn.net/v/t39.35426-6/552291476_31527738480203136_1727299533847958683_n.jpg?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=sU4PL3fortEQ7kNvwGpmPz3&_nc_oc=AdpiKNQufE2azzhrqO33sGz6xx8-APmBUji…",
      "videoUrl": null
    },
    {
      "title": "The Best of Nike - Personalized to You",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/guard-stay-2-football-sleeve-3CHkLx/SE0047-001",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent-qro1-1.xx.fbcdn.net/v/t39.35426-6/553480375_792409036712439_125191449059019409_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=QhFYni5CHU0Q7kNvwEytoW9&_nc_oc=Adq-EkofhTrt8w3mhtw5-gqUWhUWVPVESpQHq5…",
      "videoUrl": null
    },
    {
      "title": "The Best of Nike - Personalized to You",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/j-football-shinguards-8MpGrw/SP0040-419",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent-qro1-1.xx.fbcdn.net/v/t39.35426-6/554038606_740568282296004_3309299604898446788_n.jpg?_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=062-_CskxYQQ7kNvwERdSu0&_nc_oc=Adq8gzKY8ZqBidL0R3LMLkHZVsPZ7j1cyLw7S…",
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
  "country": "ALL",
  "scrapedAt": "2026-12-18T20:07:40+00:00"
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
