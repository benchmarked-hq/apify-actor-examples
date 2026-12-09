# Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach

<p><a href="https://apify.com/benchmarked/meta-ad-library-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-light.png" alt="Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach on Apify: price against the most used alternative" width="920"></picture></a></p>

Get the Facebook and Instagram ads of any advertiser or keyword from the public Meta Ad Library: ad text, headline, button, link, images, videos, start and end dates, platforms, and on request the EU / UK reach by country, age and gender. No Facebook login, no cookies, no browser. In our test 1,122 ads from 7 searches in 3 countries came back with 0 failed requests.

**Run it on Apify: [benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "advertisers": [
    "nike"
  ],
  "keywords": [],
  "country": "ALL",
  "activeStatus": "active",
  "mediaType": "all",
  "sortBy": "newest",
  "maxAds": 100,
  "includeEuDetails": false,
  "proxyConfiguration": {
    "useApifyProxy": true,
    "apifyProxyGroups": [
      "RESIDENTIAL"
    ]
  }
}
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
  "adArchiveId": "1057679207068133",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=1057679207068133",
  "pageId": "15087023444",
  "pageName": "Nike",
  "pageProfileUrl": "<hidden in this sample>",
  "pageProfilePictureUrl": "<hidden in this sample>",
  "pageLikeCount": 39488804,
  "pageCategories": [
    "Sportswear"
  ],
  "isActive": true,
  "startDate": "2026-08-31",
  "endDate": "2026-12-08",
  "daysRunning": 100,
  "publisherPlatforms": [
    "facebook",
    "instagram",
    "audience_network"
  ],
  "displayFormat": "DPA",
  "body": "Bring sports more fully into your day with the Nike App.",
  "title": "Nike Court Legacy Lift Women's Shoes",
  "linkDescription": "PHP3,149",
  "caption": "play.google.com",
  "linkUrl": "http://play.google.com/store/apps/details?id=com.nike.omega",
  "ctaText": "Install now",
  "ctaType": "INSTALL_MOBILE_APP",
  "imageUrls": [
    "https://scontent.fcps3-1.fna.fbcdn.net/v/t39.35426-6/547456930_1829374971006796_2370816594421802497_n.jpg?_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=oIuzS_7ofUwQ7kNvwFC-5sz&_nc_oc=AdrS2q7sdDBlkZaeoakZMOn1cBK6e5SMn8…",
    "https://scontent.fcps4-1.fna.fbcdn.net/v/t39.35426-6/514248256_2007842006679167_738662925823509757_n.jpg?_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=Z7MyPn7BYBsQ7kNvwEPvFtV&_nc_oc=AdpzNLF24152JcJ6YX5jtu2oIeOHk4iXZB2…",
    "https://scontent.fcps3-1.fna.fbcdn.net/v/t39.35426-6/547489510_2631332267217915_6290663163282196184_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=sweVEIfNUbMQ7kNvwGxd7dF&_nc_oc=AdqM7UXBkTh_33jXdSR_jDlFp5dRW0O41g…"
  ],
  "videoUrls": [],
  "videoPreviewImageUrls": [],
  "cards": [
    {
      "title": "Nike Court Legacy Lift Women's Shoes",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/court-legacy-lift-shoes-1zLxsK/DM7590-101",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent.fcps3-1.fna.fbcdn.net/v/t39.35426-6/547456930_1829374971006796_2370816594421802497_n.jpg?_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=oIuzS_7ofUwQ7kNvwFC-5sz&_nc_oc=AdrS2q7sdDBlkZaeoakZMOn1cBK6e5SMn8…",
      "videoUrl": null
    },
    {
      "title": "Nike J Football Shinguards",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/j-football-shinguards-8MpGrw/SP0040-419",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent.fcps4-1.fna.fbcdn.net/v/t39.35426-6/514248256_2007842006679167_738662925823509757_n.jpg?_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=Z7MyPn7BYBsQ7kNvwEPvFtV&_nc_oc=AdpzNLF24152JcJ6YX5jtu2oIeOHk4iXZB2…",
      "videoUrl": null
    },
    {
      "title": "Nike Sportswear Club Essentials Women's T-Shirt",
      "body": "Bring sports more fully into your day with the Nike App.",
      "linkUrl": "https://www.nike.com/ph/t/sportswear-club-essentials-t-shirt-d4gKTP/DX7903-100",
      "ctaText": "Install Now",
      "imageUrl": "https://scontent.fcps3-1.fna.fbcdn.net/v/t39.35426-6/547489510_2631332267217915_6290663163282196184_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=sweVEIfNUbMQ7kNvwGxd7dF&_nc_oc=AdqM7UXBkTh_33jXdSR_jDlFp5dRW0O41g…",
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
  "scrapedAt": "2026-12-09T08:12:26+00:00"
}
```

## Measured

| Test (local, 8 Dec 2026) | Result | Time per 100 ads |
|---|---|---|
| Page ID, US, active (library count 185) | 185 / 185 | 17 s |
| Facebook page URL, US, active (library count 37) | 37 / 37 | 30 s (lookup included) |
| Page name, GB, with EU reach (library count 329, max 200) | 200 / 200, EU reach on 200 | 27 s |
| Ad Library URL, DE, active + inactive, with EU reach (max 200) | 200 / 200 | 24 s |
| Keyword "running shoes", US (max 300) | 300 / 300 | 20 s |
| Keyword "protein powder", GB, with EU reach (max 200) | 200 / 200 | 26 s |
| Page name with 0 active ads in the US | 0 ads, not charged | |
| Sort newest first | 6 / 6 searches in start-date order | |

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Ad | $0.50 | Each ad saved |
| EU / UK reach | +$0.50 | Only for ads where the library shows EU / UK reach (`includeEuDetails` on) |

Free: the run start, failed searches, pages not found, searches with 0 ads, ads outside your start-date range, ads without EU data.

Example: 1,000 ads = $0.50. 1,000 ads shown in the EU, with reach = $1.00.

## What it can't do

- **Spend and impressions of normal ads.** Meta publishes them only for political and social-issue ads.
- **EU reach outside the EU and UK.** Ads shown only in other countries have no reach data (not charged).
- **Exact page names every time.** A name or page URL is matched to the page whose ads appear under that name in the library; a brand with several country pages may match one of them. Use the page ID or an Ad Library URL to be exact.
- **Newest first across everything.** Newest first sorts the ads collected for each search. When an advertiser has more ads than your max, the library decides which ones come first; raise the max to cover them all.
- **Very large runs from one IP.** In our test Meta started answering every search with 0 ads after about 1,400 quick requests from one IP, for at least 35 minutes. The actor stops with a clear error when that happens (never a silent 0); a proxy lets it switch IP.
- **Format changes.** Meta can rename its internal queries; searches would then fail with an error until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
